import { Cron } from 'croner';
import { describe, expect, it, vi } from 'vitest';
import { JOB_NAMES } from '../constants.ts';
import type { Healthcheck } from './healthcheck.ts';
import type { BatchRunStore } from './runner.ts';
import { createTriggerRunner, TRIGGERS } from './scheduler.ts';

const nextRun = (cron: string, timezone: string, from: string) =>
  new Cron(cron, { timezone, paused: true }).nextRun(new Date(from))?.toISOString();

function countingStore(): BatchRunStore {
  let n = 0;
  return {
    start: () => Promise.resolve(`run-${++n}`),
    finish: async () => {},
    failInterrupted: () => Promise.resolve(0),
  };
}

describe('TRIGGERS', () => {
  it('모든 작업이 하나 이상의 트리거에 있다', () => {
    const scheduled = new Set(TRIGGERS.flatMap((t) => t.jobs));
    expect([...JOB_NAMES].filter((job) => !scheduled.has(job))).toEqual([]);
  });

  it('일일 정산은 서머타임과 관계없이 16:05 CT 평일이다', () => {
    const { cron, timezone } = TRIGGERS.find((t) => t.jobs.includes('DAILY_SETTLE'))!;
    // CDT(UTC-5): 금요일 16:05 CT 다음은 월요일
    expect(nextRun(cron, timezone, '2026-10-23T21:06:00Z')).toBe('2026-10-26T21:05:00.000Z');
    // CST(UTC-6): 월요일 16:00 CT 다음은 같은 날 16:05 CT
    expect(nextRun(cron, timezone, '2026-11-30T22:00:00Z')).toBe('2026-11-30T22:05:00.000Z');
  });

  it('서머타임 전환 주에도 일일 정산은 16:05 CT 평일이다', () => {
    const { cron, timezone } = TRIGGERS.find((t) => t.jobs.includes('DAILY_SETTLE'))!;
    // 2026-03-08(일) 시작: 금요일은 CST(UTC-6), 월요일은 CDT(UTC-5)
    expect(nextRun(cron, timezone, '2026-03-06T22:06:00Z')).toBe('2026-03-09T21:05:00.000Z');
    // 2026-11-01(일) 해제: 금요일은 CDT, 월요일은 CST
    expect(nextRun(cron, timezone, '2026-10-30T21:06:00Z')).toBe('2026-11-02T22:05:00.000Z');
  });

  it('30분 간격 트리거는 서머타임 해제로 반복되는 01시대에도 두 번 돈다(croner 11)', () => {
    const { cron, timezone } = TRIGGERS.find((t) => t.cron === '0,30 * * * *')!;
    const runs = new Cron(cron, { timezone, paused: true })
      .nextRuns(5, new Date('2026-11-01T05:59:00Z'))
      .map((d) => d.toISOString());
    // 01:00·01:30 CDT, 01:00·01:30 CST, 02:00 CST
    expect(runs).toEqual([
      '2026-11-01T06:00:00.000Z',
      '2026-11-01T06:30:00.000Z',
      '2026-11-01T07:00:00.000Z',
      '2026-11-01T07:30:00.000Z',
      '2026-11-01T08:00:00.000Z',
    ]);
  });

  it('서머타임 시작으로 사라지는 02시대는 건너뛴다', () => {
    const { cron, timezone } = TRIGGERS.find((t) => t.cron === '0,30 * * * *')!;
    const runs = new Cron(cron, { timezone, paused: true })
      .nextRuns(3, new Date('2026-03-08T07:29:00Z'))
      .map((d) => d.toISOString());
    // 01:30 CST 다음은 03:00 CDT
    expect(runs).toEqual([
      '2026-03-08T07:30:00.000Z',
      '2026-03-08T08:00:00.000Z',
      '2026-03-08T08:30:00.000Z',
    ]);
  });

  it('ETP는 08:30 KST다', () => {
    const { cron, timezone } = TRIGGERS.find((t) => t.jobs.includes('ETP'))!;
    expect(nextRun(cron, timezone, '2026-10-27T00:00:00Z')).toBe('2026-10-27T23:30:00.000Z');
  });

  it(':00/:30에는 지연 발송이 장중보다 먼저다(D-026)', () => {
    const trigger = TRIGGERS.find((t) => t.cron === '0,30 * * * *')!;
    expect(trigger.jobs).toEqual(['DEFERRED_PUSH', 'INTRADAY']);
  });
});

describe('createTriggerRunner', () => {
  it('트리거의 작업을 적힌 순서대로 실행하고 등록되지 않은 작업은 건너뛴다', async () => {
    const order: string[] = [];
    const runTrigger = createTriggerRunner({
      store: countingStore(),
      handlers: {
        DEFERRED_PUSH: () => Promise.resolve(void order.push('DEFERRED_PUSH')),
        INTRADAY: () => Promise.resolve(void order.push('INTRADAY')),
      },
    });

    await runTrigger(['DEFERRED_PUSH', 'INTRADAY', 'ETP'], new Date());
    expect(order).toEqual(['DEFERRED_PUSH', 'INTRADAY']);
  });

  it('같은 작업이 실행 중이면 이번 차례를 건너뛴다', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    let release!: () => void;
    const handler = vi
      .fn(async () => {})
      .mockImplementationOnce(() => new Promise<void>((resolve) => (release = resolve)));
    const runTrigger = createTriggerRunner({
      store: countingStore(),
      handlers: { INTRADAY: handler },
    });

    const first = runTrigger(['INTRADAY'], new Date());
    await vi.waitFor(() => expect(handler).toHaveBeenCalledTimes(1));
    await runTrigger(['INTRADAY'], new Date());
    expect(handler).toHaveBeenCalledTimes(1);

    release();
    await first;
    await runTrigger(['INTRADAY'], new Date());
    expect(handler).toHaveBeenCalledTimes(2);
  });

  it('재시도까지 실패하면 마지막 실행으로 운영 알림을 부르고, 성공하면 부르지 않는다', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const opsAlert = vi.fn(() => Promise.resolve('SENT' as const));
    const runTrigger = createTriggerRunner({
      store: countingStore(),
      handlers: { ETP: () => Promise.reject(new Error('down')), INTRADAY: async () => {} },
      opsAlert,
      sleep: async () => {},
    });

    await runTrigger(['ETP', 'INTRADAY'], new Date());
    expect(opsAlert).toHaveBeenCalledTimes(1);
    expect(opsAlert).toHaveBeenCalledWith('ETP', 'run-2');
  });

  it('운영 알림이 실패해도 다음 작업을 계속한다', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const intraday = vi.fn(async () => {});
    const runTrigger = createTriggerRunner({
      store: countingStore(),
      handlers: { ETP: () => Promise.reject(new Error('down')), INTRADAY: intraday },
      opsAlert: () => Promise.reject(new Error('fcm down')),
      sleep: async () => {},
    });

    await runTrigger(['ETP', 'INTRADAY'], new Date());
    expect(intraday).toHaveBeenCalledTimes(1);
  });

  it('batch_run 기록이 실패해도 다음 작업을 계속한다', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const intraday = vi.fn(async () => {});
    const runTrigger = createTriggerRunner({
      store: { ...countingStore(), start: () => Promise.reject(new Error('db down')) },
      handlers: { DEFERRED_PUSH: async () => {}, INTRADAY: intraday },
    });

    await expect(runTrigger(['DEFERRED_PUSH', 'INTRADAY'], new Date())).resolves.toBeUndefined();
    expect(intraday).not.toHaveBeenCalled();
  });

  it('Healthchecks 신호는 재시도까지 묶어 /start 한 번, 최종 결과 한 번 보낸다', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const healthcheck = vi.fn<Healthcheck>(() => Promise.resolve());
    const etp = vi
      .fn(() => Promise.resolve())
      .mockImplementationOnce(() => Promise.reject(new Error('down')));
    const runTrigger = createTriggerRunner({
      store: countingStore(),
      handlers: { ETP: etp, BACKUP: () => Promise.reject(new Error('disk full')) },
      healthcheck,
      sleep: async () => {},
    });

    await runTrigger(['ETP', 'BACKUP'], new Date());
    expect(healthcheck.mock.calls.map(([job, signal]) => `${job} ${signal}`)).toEqual([
      'ETP start',
      'ETP success',
      'BACKUP start',
      'BACKUP fail',
    ]);
    const [etpStart, etpEnd, backupStart] = healthcheck.mock.calls.map((call) => call[2]);
    expect(etpEnd).toBe(etpStart);
    expect(backupStart).not.toBe(etpStart);
  });

  it('batch_run 기록이 실패하면 /fail을 보낸다', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const healthcheck = vi.fn<Healthcheck>(() => Promise.resolve());
    const runTrigger = createTriggerRunner({
      store: { ...countingStore(), start: () => Promise.reject(new Error('db down')) },
      handlers: { CALENDAR: async () => {} },
      healthcheck,
    });

    await runTrigger(['CALENDAR'], new Date());
    expect(healthcheck.mock.calls.map(([, signal]) => signal)).toEqual(['start', 'fail']);
  });
});
