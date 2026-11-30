# AGENTS.md

This file provides guidance to AI coding agents (Claude Code, Codex) when working with code in this repository.

## Project Overview

React Native 기반 Android/iOS 개인용 앱(사용자 본인 1명, 스토어 미배포, D-011). 서비스 상세는 `docs/product.md`. prod는 VM 배포·앱 OTA로 운영 중이고, 남은 단계·항목과 D-번호는 `TODO.md`

## 영역별 규칙

앱·서버 전용 규칙은 Claude Code에서는 해당 경로의 파일을 다룰 때 자동으로 로드된다. Codex나 파일을 아직 열지 않은 설계 단계에서는 직접 읽는다.

- `.claude/rules/mobile.md`: `apps/mobile` (스택, 레이어, 상태·i18n·SecureStore, export 규칙, 앱 명령)
- `.claude/rules/server.md`: `apps/server`·`packages/shared` (calc 원칙, config, 마이그레이션, ESM·타입 스트리핑, 라우트·배치 규약, 서버 명령)

## Docs

작업 전 관련 문서만 골라 읽는다 (항상 로드하지 않도록 `@` import 대신 경로로만 참조). 결정이 바뀌면 해당 문서도 함께 갱신한다.

- `TODO.md`: 남은 항목 체크리스트. 끝난 블록은 `docs/history.md`(완료 기록, 평소 읽지 않음)로 옮긴다
- `docs/product.md`: 서비스 기획 (개요, MVP 범위, 용어, 계산 정의, 사용자 흐름, 외부 연동)
- `docs/data-model.md`: 서버 DB 논리 모델 (Mermaid erDiagram)
- `docs/wireframes/screens.md`: 화면 와이어프레임(ASCII)과 화면별 세부 동작
- `docs/tech-stack.md`: 확정된 기술 스택과 버전 (결과만)
- `docs/architecture.md`: 디렉터리 구조, 레이어, API/에러 규약, 환경 분리
- `docs/decisions.md`: 결정 기록과 근거 (D-xxx, 2천 줄). 통째로 읽지 말고 `grep -n '^## D-' docs/decisions.md`로 목록을 본 뒤 필요한 항목만 읽는다
- `docs/ops.md`: 운영·기기 확인 명령 (배포, 백업, OTA, Android 배포, 접근 키, 성능 측정, 미러링)
- `docs/research/`: Step 2 리서치 결과 (소스 비교, 비용, 출처)

## Domain Context

용어 정의 전체는 `docs/product.md`의 "용어"·"계산 정의".

- CME 원자재 선물 데이터를 보는 앱. 모든 계산은 CME 공식 정산가(settlement) 기준이고, 날짜는 CME 거래일(미국 중부 17시에 바뀜)로 센다
- 화면: A 원자재 목록, C 원자재 화면(하단 탭), B 설정, rare 레벨 도달 푸시 알림. 화면 ID·이름·탭 순서는 `docs/wireframes/screens.md` 첫 화면 표가 원본이라 여기 적지 않는다
- 장 상태는 장중/휴장/정산 대기. 정산 대기는 거래일이 바뀐 뒤 직전 거래일 정산 배치가 끝나기 전까지 (D-022)

## 다른 클라이언트 (D-141)

- 같은 서버를 쓰는 앱을 형제 저장소 `../futureETP_Flutter`(Flutter)·`../futureETP_iOS`(Swift/SwiftUI)·`../futureETP_Android`(Kotlin)로 따로 만든다. 기능은 RN 앱과 같고, 앱 ID도 같다(한 기기에 한 앱만)
- 이 저장소가 제품·화면·API 계약 문서와 `packages/shared` 스키마의 원본이다. 형제 저장소는 상대경로로 읽기만 하고, 계약은 `packages/shared/contract/`의 JSON Schema 파일(`npm run contract:export`)로 읽는다 (D-142)
- API·shared 스키마·에러 코드·화면 동작을 바꾸면 세 형제 저장소의 `TODO.md`에 따라갈 항목을 한 줄씩 적는다. 문서는 그대로 두고 RN 앱 코드만 고친 버그 수정·동작 변경(`feat`·`fix`)도 형제 앱에 같은 문제가 있을 수 있으면 적는다

## Architecture

상세는 `docs/architecture.md`, 스택·버전은 `docs/tech-stack.md`.

- npm workspaces: `apps/mobile`(Expo), `apps/server`(API + 배치 한 프로세스), `packages/shared`. 의존은 앱·서버 → shared만 (D-040, D-051)
- TypeScript ~6.0 strict를 Expo SDK 고정 버전에 맞춰 서버·shared도 같이 쓴다. 세 workspace 모두 `noUncheckedIndexedAccess` 등을 켜고, 서버·shared는 `exactOptionalPropertyTypes`도 켠다 (D-028, D-050, D-051, D-127)
- 환경: dev는 로컬 Mac(스케줄러 꺼짐, 작업은 CLI 1회 실행), prod는 VM(Docker Compose + Caddy). 앱은 `APP_VARIANT`로 dev(`.dev` ID)·prod 두 변형이고, `development`가 아니면 모두 prod (D-034, D-043, D-052)
- API 응답은 항상 `{ success: true, data } | { success: false, error: { code, message } }` + 맞는 HTTP 상태. 앱은 shared zod 스키마로 응답을 검증하고, 사용자 문구는 에러 `code`의 i18n 키로 만든다 (D-042)

## Conventions

- commit message: Conventional Commits ('feat:', 'fix:', 'chore:')
- PR·머지: main은 보호돼 있어 브랜치 → PR → `check`·`server-image`·`audit` 통과 → squash 머지로만 반영한다. squash 커밋 제목이 PR 제목이므로 PR 제목을 커밋 메시지 규칙대로 쓴다 (D-145)
- 공유 체크아웃: 여러 세션이 이 폴더를 함께 쓴다. 브랜치를 만들거나 커밋·push하기 전에 `git status -sb`로 현재 브랜치가 내 작업 브랜치인지 확인하고, 새 브랜치는 `origin/main`에서 만든다(`git switch -c <브랜치> origin/main`). 다른 세션의 브랜치는 reset·force-push·삭제하지 않는다. 오래 걸리는 코드 작업은 worktree 세션으로 연다
- 커밋 전 `npm run check` 통과 (D-038). pre-commit hook은 lint·format만 보므로 대신하지 못한다. 직접 실행하거나 `test-runner`에 맡기고, 통과를 확인한 뒤 커밋한다
- `fix:` 커밋은 회귀 테스트를 함께 넣는다. 시각 조정만 예외로, 기기 확인으로 대신한다
- ESLint 9(루트 설정 하나) + Prettier. `*.md`는 Prettier 포맷 제외 (D-038, D-054)

## 에이전트 설정

Claude Code는 `.claude/`(hooks·agents·skills), Codex는 `.codex/`(hooks·agents)와 `.agents/skills/`에 같은 설정을 둔다. 한쪽을 고치면 다른 쪽도 함께 고친다.

- Stop hook(`hooks/typecheck-changed.sh`)이 응답을 마칠 때 변경된 workspace만 타입 검사하고 실패하면 되돌려 준다(D-057). 중간 확인용 typecheck는 따로 돌리지 않아도 된다
- PostToolUse hook(`hooks/sibling-sync-reminder.sh`)이 `git commit` 직후 그 커밋이 계약·화면 동작·공통 규칙 파일을 바꿨거나 `apps/mobile/src`를 바꾼 `feat`·`fix` 커밋이면 형제 저장소 `TODO.md` 반영을 알린다(D-141)
- 프로젝트 agent: 코드 탐색 `code-searcher`, 검사 실행 `test-runner`, calc 검토 `calc-reviewer`, 문서 갱신 초안 `docs-sync`
- 프로젝트 skill: 배포 절차 `/release`(사용자가 부를 때만), 실기기 화면·성능 확인 `device-check`

## Commands

모두 저장소 루트에서 실행한다. workspace 하나만 돌릴 때는 `-w apps/mobile`·`-w apps/server`·`-w packages/shared`. 영역별 명령은 각 rules 파일, 운영·배포·기기 확인 명령은 `docs/ops.md`.

전용 기기: iOS 시뮬레이터 `iPhone 17`(`npx expo run:ios --device "iPhone 17"`), Android 에뮬레이터 `Pixel_API_36`(`npx expo run:android --device Pixel_API_36`). 다른 저장소 기기에는 설치하지 않는다(앱 ID가 같아 덮어쓴다). 전체 배정은 `../AGENTS.md`

- `npm run check`: 타입 검사 → lint → knip(미사용 코드) → 마이그레이션 drift → 포맷 확인 → 전체 테스트(`test:gate`: 서버·shared는 커버리지 하한 포함) (D-127, D-129). 의존성 audit은 CI에서만
- `npm run lint` / `npm run format`(파일 수정, 확인만은 `npm run format:check`) / `npm run typecheck` / `npm test`
- 커버리지 측정: `npm run test:coverage`(서버·shared 하한은 각 `vitest.config.ts`, 앱은 추세만)
- pre-commit hook(husky + lint-staged)은 스테이징된 파일만 `eslint --fix` → `prettier --write`
- push 뒤 CI 확인: `npm run ci:wait`(HEAD의 check workflow가 끝날 때까지 대기, 실패하면 실패 줄 출력). 수 분 걸리므로 백그라운드로 돌리고 결과를 보고한다 (D-130)
- 미뤄 둔 업그레이드 조건 확인: `npm run deps:watch`(조건 목록은 `scripts/deps-watch.mjs`). CI가 매주 `--strict`로 돌려 충족되면 실패 알림이 온다 (D-130)
