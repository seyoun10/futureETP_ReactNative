// 조건이 걸려 미뤄 둔 의존성 업그레이드(D-xxx)가 이제 가능한지 npm 레지스트리로 확인한다(D-130).
//   npm run deps:watch               결과만 출력(항상 exit 0)
//   npm run deps:watch -- --strict   충족(READY)·확인 불가(UNKNOWN)가 있으면 exit 1 (CI 주간 job)
// 항목을 풀었거나 조건이 바뀌면 WATCHES와 해당 D-xxx를 함께 고친다.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

function npmView(spec, field) {
  const out = execFileSync('npm', ['view', spec, field, '--json'], { encoding: 'utf8' }).trim();
  return out === '' ? undefined : JSON.parse(out);
}

// 패키지를 내려받아 풀고 그 안의 파일 하나를 읽는다(package/ 아래 상대 경로)
function readPackedFile(spec, path) {
  const dir = mkdtempSync(join(tmpdir(), 'deps-watch-'));
  try {
    const file = execFileSync('npm', ['pack', spec, '--pack-destination', dir, '--silent'], {
      cwd: dir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
    execFileSync('tar', ['xzf', file], { cwd: dir });
    return readFileSync(join(dir, 'package', path), 'utf8');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const majorOf = (version) => Number(/^\D*(\d+)/.exec(version)?.[1]);

// semver 범위가 major M을 받는지 대략 판정한다. `||`로 나눈 각 항목의 하한·상한 major만 본다.
function rangeAcceptsMajor(range, major) {
  return range.split('||').some((part) => {
    const tokens = part.trim().split(/\s+/);
    let low = 0;
    let high = Infinity;
    for (const token of tokens) {
      const m = /^(\^|~|>=|>|<=|<|=)?v?(\d+)(?:\.(\d+|x|\*))?/.exec(token);
      if (!m) continue;
      const op = m[1] ?? '';
      const v = Number(m[2]);
      const minorZero = m[3] === undefined || m[3] === '0' || m[3] === 'x' || m[3] === '*';
      if (op === '' || op === '=' || op === '^' || op === '~') {
        low = Math.max(low, v);
        high = Math.min(high, v);
      } else if (op === '>=' || op === '>') low = Math.max(low, v);
      else if (op === '<') high = Math.min(high, minorZero ? v - 1 : v);
      else if (op === '<=') high = Math.min(high, v);
    }
    return low <= major && major <= high;
  });
}

const WATCHES = [
  {
    id: 'ESLint 10',
    decision: 'D-054',
    check() {
      const pending = ['eslint-plugin-react', 'eslint-plugin-import'].filter(
        (name) => !rangeAcceptsMajor(npmView(name, 'peerDependencies.eslint') ?? '', 10),
      );
      return pending.length === 0
        ? { status: 'READY', detail: '두 플러그인 최신판이 peer로 ESLint 10을 받는다' }
        : { status: 'WAIT', detail: `ESLint 10 미지원: ${pending.join(', ')}` };
    },
  },
  {
    id: 'victory-native 차트 제스처 hook API 이전',
    decision: 'D-128',
    check() {
      const version = npmView('victory-native', 'version');
      try {
        const source = readPackedFile(
          `victory-native@${version}`,
          'src/cartesian/CartesianChart.tsx',
        );
        return /customGestures\s*\?\?\s*Gesture\.Race\(/.test(source)
          ? {
              status: 'WAIT',
              detail: `${version}: customGestures를 아직 legacy Gesture.Race로 합친다`,
            }
          : {
              status: 'READY',
              detail: `${version}: legacy Gesture.Race 합성이 사라짐(peer·Skia 패키지도 확인)`,
            };
      } catch (error) {
        return {
          status: 'UNKNOWN',
          detail: `${version}: 소스 확인 실패(${error.message.split('\n')[0]})`,
        };
      }
    },
  },
  {
    id: 'FCM FID 등록(expo-notifications의 firebase-messaging 25.1.2+)',
    decision: 'D-146',
    check() {
      const version = npmView('expo-notifications', 'version');
      try {
        const gradle = readPackedFile(`expo-notifications@${version}`, 'android/build.gradle');
        const found = /firebase-messaging:(\d+)\.(\d+)\.(\d+)/.exec(gradle);
        if (!found) throw new Error('firebase-messaging 의존 줄이 없음');
        const [major, minor, patch] = found.slice(1).map(Number);
        const ready = major * 1e6 + minor * 1e3 + patch >= 25 * 1e6 + 1 * 1e3 + 2;
        const messaging = `${major}.${minor}.${patch}`;
        return ready
          ? {
              status: 'READY',
              detail: `${version}: firebase-messaging ${messaging}, FID API를 내는지 확인`,
            }
          : { status: 'WAIT', detail: `${version}: firebase-messaging ${messaging}` };
      } catch (error) {
        return {
          status: 'UNKNOWN',
          detail: `${version}: build.gradle 확인 실패(${error.message.split('\n')[0]})`,
        };
      }
    },
  },
  {
    id: 'TypeScript 7',
    decision: 'D-051',
    check() {
      const range = npmView('expo-template-default@latest', 'devDependencies.typescript');
      return majorOf(range) >= 7
        ? { status: 'READY', detail: `Expo 최신 템플릿 typescript ${range}` }
        : { status: 'WAIT', detail: `Expo 최신 템플릿 typescript ${range}` };
    },
  },
  {
    id: 'drizzle 1.0 정식판',
    decision: 'D-053',
    check() {
      const latest = npmView('drizzle-orm', 'dist-tags.latest');
      return majorOf(latest) >= 1
        ? { status: 'READY', detail: `latest ${latest}: 마이그레이션 폴더 구조 변경 확인 필요` }
        : { status: 'WAIT', detail: `latest ${latest}` };
    },
  },
];

const strict = process.argv.includes('--strict');
let flagged = 0;
for (const watch of WATCHES) {
  let result;
  try {
    result = watch.check();
  } catch (error) {
    result = { status: 'UNKNOWN', detail: error.message.split('\n')[0] };
  }
  if (result.status !== 'WAIT') flagged++;
  console.log(`${result.status.padEnd(7)} ${watch.id} (${watch.decision}): ${result.detail}`);
}
if (strict && flagged > 0) {
  console.error(`\n${flagged}건이 대기 상태가 아니다. 해당 결정을 다시 보고 WATCHES를 고친다.`);
  process.exit(1);
}
