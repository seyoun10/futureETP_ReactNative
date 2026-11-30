# 운영·기기 확인 명령

가끔 쓰는 명령 모음. 일상 개발 명령은 `CLAUDE.md`의 Commands. 모두 저장소 루트에서 실행한다.
배포 순서·사전 확인은 `.claude/skills/release`, 기기 확인 절차는 `.claude/skills/device-check` skill에 있다. 여기는 명령 문법만 둔다.

## 데이터 적재

- Databento 1회 적재(D-088): `npm run databento:download -w apps/server -- [--yes] [--out <폴더>]`(기본은 견적만, `--yes`면 과금 다운로드) → `npm run databento:import -w apps/server -- [--dry-run] [--data <폴더>]`

## 앱 빌드·배포

- 앱 OTA(EAS Update, `apps/mobile`·`packages/shared`를 마지막으로 바꾼 커밋의 제목 줄로 발행. 서버·docs 커밋이 뒤에 붙어도 메시지가 앱 변경을 가리킨다): `npm run update:prod`. `apps/mobile/package.json`의 `scripts`·의존성을 바꾸면 fingerprint(runtime version)가 바뀌어 설치된 빌드가 업데이트를 못 받으므로 새로 빌드해야 한다
- Android 기기 설치(Firebase App Distribution, D-039 보충): `npm run build:android:release -w apps/mobile` → `npm run distribute:android -- [릴리스 노트]`
- gradle을 직접 부를 때는 `APP_VARIANT=development ./gradlew ...`로 실행한다. 빠지면 패키지 ID는 `.dev`인데 내장 `app.config`가 prod라 접근 키 화면에 머문다. 확인은 `app/build/intermediates/assets/debug/mergeDebugAssets/app.config`의 `extra.variant`

## 서버 운영 (Mac, 설정은 `~/.config/futureetp/ops.env`)

- prod 배포: `npm run deploy`(D-048). 끝에 외부 `/v1/health`가 배포 커밋을 보내는지 확인한다(D-132)
- 서빙 중 커밋과 배포 안 된 서버 변경: `npm run deploy:status`(D-132)
- 되돌리기: `npm run deploy:rollback -- [커밋]`(기본 직전 배포본, VM에 남은 최근 3개만, 마이그레이션 개수가 같을 때만). VM 배포 기록은 `infra/deploys.log`(D-132)
- 배치 결과 보기(읽기 전용): `npm run batch:result -- [작업 이름(기본 SETTLE_BACKFILL)] [기록 개수(기본 5)]` — prod `batch_run` 최근 기록과 마지막 실행 동안의 그 작업 로그 줄(재시도 포함)
- VM 백업 내려받기: `npm run backup:pull`
- 거래일·휴장 달력 입력(D-061, D-143): dev는 `npm run calendar:import -w apps/server -- <연도> [cme|krx|nyse]`(기본 cme, 파일은 `scripts/calendar/<연도>.json`·`scripts/calendar/<시장>/<연도>.json`). prod는 배포로 이미지에 파일을 넣은 뒤 VM `infra`에서 `docker compose run --rm --no-deps server node src/db/importCalendar.ts <연도> [cme|krx|nyse]`. D-143 첫 배포 뒤에는 2026·2027년을 세 시장 모두 한 번 넣는다(cme도 다시 넣어야 `calendar_exception`이 찬다)
- 비밀 파일 백업(D-135): `npm run secrets:backup -- <Mac 밖 폴더>`. `~/.config/futureetp`(서명 키 포함)와 VM ssh 키를 AES-256 `futureetp-secrets-YYYYMMDD.dmg`로 묶고 열어서 SHA-256을 대조한다. 암호는 비밀번호 관리자에. 서명 키·VM 접속 정보를 바꾸면 다시 만든다
- dev DB에 덤프 복원: `npm run dev:restore -- [덤프 파일] [--yes]`(D-045)
- 첫 배포 뒤 빈 prod DB에 dev DB 넣기: `npm run prod:seed -- [--yes]`(D-100)
- 접근 키(D-080): 새 키·QR `npm run access-key`, 기존 키 QR `npm run access-key -- --show < 키 파일`

## CI·의존성 (D-130)

- push한 커밋의 CI 결과 기다리기: `npm run ci:wait -- [커밋(기본 HEAD)]`. 성공 0, 실패 1과 실패 표시 줄. 전체 로그는 출력된 `gh run view <id> --log-failed`
- 미뤄 둔 업그레이드 조건 확인: `npm run deps:watch [-- --strict]`. 항목은 READY(조건 충족)·WAIT·UNKNOWN(확인 실패)이고, `--strict`는 WAIT가 아닌 항목이 있으면 exit 1. CI 주간 job(`deps-watch`)은 GitHub Actions에서 `workflow_dispatch`로도 돌릴 수 있다
- GitHub Actions 버전: dependabot이 매월 action 업데이트를 PR 하나로 묶어 연다(D-134). CI가 통과하면 merge한다
- 서버 이미지 smoke(D-133): CI `server-image` job(arm64)이 push·PR마다 운영 이미지를 빌드해 빈 DB에 migrate하고 서버를 띄워 health·인증 요청을 확인한다. Docker가 있으면 로컬에서도 `bash scripts/server-image-smoke.sh`(Mac은 `colima start` 뒤)
- 배포 전 확인(D-131): `deploy`·`update:prod`·`distribute:android`는 먼저 `scripts/release-guard.sh`로 미커밋 변경 없음, HEAD가 `origin/main`에 있음, 그 커밋의 CI 성공을 확인한다. 급할 때만 `SKIP_CI_CHECK=1 npm run deploy`처럼 push·CI 확인을 건너뛴다
- 항목을 풀거나 새 대기 조건을 정하면 `scripts/deps-watch.mjs`의 `WATCHES`와 해당 D-xxx를 함께 고친다

## 기기 확인

- dev 변형 iOS 실기기 설치: `LANG=en_US.UTF-8 IOS_PERSONAL_TEAM=1 npm run ios:dev -w apps/mobile -- --device <UDID> --no-bundler`(Metro는 따로 `npm run start -w apps/mobile`). UTF-8 locale이 아니면 `pod install`이 멈추고, 무료 Apple ID(Personal Team)는 Push 권한을 서명하지 못해 `IOS_PERSONAL_TEAM=1`로 뺀다(D-039). Xcode → Settings → Accounts에 Apple ID가 있어야 하고, 처음 설치하면 기기에서 개발자 신뢰·로컬 네트워크 허용이 필요하다. API 주소는 `apps/mobile/.env.local`의 `DEV_API_URL=http://<Mac 이름>.local:3000`(`scutil --get LocalHostName`. dev 빌드 ATS는 `NSAllowsLocalNetworking`이라 `.local` http가 허용된다)이고, 앱 설정이 빌드에 들어가므로 바꾸면 Metro 재시작이 아니라 다시 빌드한다
- prod 변형 iOS 재설치(Personal Team 7일 만료): `npm run ios:prod-install -- <기기 이름|UDID>... [--keep]`(기기 이름은 `xcrun devicectl list devices`의 Name, 예: `14P 16PM`). HEAD를 임시 git worktree로 꺼내 prebuild → `pod install` → `xcodebuild` Release → 기기마다 설치·실행하고 worktree를 지운다(D-039 보충). 커밋하지 않은 변경은 들어가지 않는다. 처음 쓰는 기기는 맨 앞에 두면 빌드 대상으로 팀에 등록된다(`0xe8008012`가 나면 그 기기를 앞에 두고 다시). 설치 단계 동안 기기 잠금을 풀고 연결을 유지한다. 잠기거나 연결이 끊기면 `CoreDeviceError 3002`(`Connection invalid`)로 실패하고 빌드 산출물이 지워지니, 다시 할 때는 `--keep`을 붙여 worktree를 남겨 두면 실패해도 `xcrun devicectl device install app`으로 바로 다시 설치할 수 있다
- 성능 측정(dev 변형 iOS 기기): `npm run perf:collect -- [파일]`(포트 8099) 켜고 앱을 운영 번들로 실행 `xcrun devicectl device process launch --device <기기> --terminate-existing <dev 번들 ID> -- -RCT_enableDev NO -RCT_enableMinification YES`. 차트 진입·과거 데이터 로딩·제스처 프레임이 `[perf]` 줄로 들어온다(`src/lib/perfLog.ts`)
- 기기 화면 확인(iPhone 미러링 앱): `npm run mirror -- shot <파일>`(창을 point 크기 PNG로, 이미지 픽셀 = 조작 좌표) · `shot --clean <파일>`(README 스크린샷: 휴대폰만 잘라 폭 480px) · `tap X Y [누름ms]` · `drag X1 Y1 X2 Y2 [단계] [누름ms]` · `type 글자` · `key delete|return|esc`. 핀치·당겨서 새로고침·키패드 위 UI는 미러링으로 못 본다
