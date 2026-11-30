# 결정 기록 (Decision Log)

> 기술·설계 결정과 그 근거를 시간순으로 추가한다. 번복 시 기존 항목은 지우지 말고 상태를 `대체됨`으로 바꾼다.
> 일부만 바뀌면 원래 항목의 해당 줄 끝에 `(D-xxx로 대체)`를 붙이고, 새 항목의 영향에 "D-yyy의 ○○를 대체한다"를 적는다.

<!--
## D-001: <제목>
- 날짜: YYYY-MM-DD
- 상태: 확정 | 검토중 | 대체됨(D-xxx)
- 맥락:
- 선택지:
- 결정:
- 근거:
-->

## D-001: 화면 구조 재정의 (원자재 목록 + 원자재 화면 탭 4개)
- 날짜: 2026-10-22
- 상태: 확정
- 맥락: 초안은 홈 한 화면에서 원자재를 칩으로 전환하고 탭 4개(혼합 차트/커브/이격도/ETP)를 두었다. Step 1 역검증에서 사용자가 화면 구조를 새로 정의했고, 인베스팅·트레이딩뷰·증권사 MTS·가상자산 앱의 차트 화면과 비교해 세부를 다듬었다.
- 선택지: (1) 초안 유지 (2) 홈 = 원자재 목록, 원자재 화면 = title-bar + tab-bar 4개
- 결정: (2). 세부 내용은 `wireframes/screens.md`가 기준이다.
  - 홈(A)은 원자재별 만기순 5개 월물 시세 목록(금속은 활성 월물만, 2026-10-22 역검증에서 보완)
  - 원자재 화면(C) 탭: 이격도차트(C-a) / 월물커브(C-b) / 월물차트(C-c) / ETP 목록(C-d)
  - 혼합 차트 제거. 기준값 지수는 C-a 일봉 봉차트로 보여 준다.
  - 이격도는 별도 % 차트 대신 가격 차트 위 rare-level 밴드(이평선 × (1 + 레벨 이격도))로 보여 준다.
  - 커브는 실제 월물 x축, 기준일(D-1 기본, −/0/+ 이동) 대비 비교. 롤 수익률 요약은 유지한다. (비교 대상은 D-114로 대체)
  - 기간 버튼 10종(D-102로 6개로 줄임) + 핀치·드래그, C-a~C-c 가로 전환, 다크 전용, 등락 색 설정(기본값은 기기 지역 기준, 2026-10-22 역검증에서 변경)
- 근거:
  - 원자재 4종의 월물 시세를 한눈에 보는 목록이 진입점으로 더 유용하다.
  - 혼합 차트의 지수 흐름은 C-a 봉차트와 겹친다.
  - 가격 위 밴드는 "현재 가격이 얼마나 드문가"를 가격 단위로 바로 보여 주고, 유사 서비스의 익숙한 차트 형태와 맞는다.
  - 기준일 대비 커브는 하루 동안의 커브 변화를 직관적으로 보여 준다.

## D-002: 알림 판정의 rare 레벨 분포는 종가 기준 유지
- 날짜: 2026-10-22
- 상태: 확정
- 맥락: 분포는 일별 종가 이격도로 만들고 알림은 장중 고가·저가로 판정하므로, 알림이 p%보다 자주 울릴 수 있다. 초안은 분포도 고가·저가 이격도로 계산하자고 제안했다.
- 선택지: (1) 종가 분포 유지 (2) 위 방향은 고가, 아래 방향은 저가 이격도 분포 사용
- 결정: (1)
- 근거:
  - (2)를 쓰면 알림 레벨 가격이 C-a의 rare-level 선과 달라져 "차트 선에 닿지 않았는데 알림이 왔다"는 상황이 생긴다.
  - (1)이면 알림의 의미가 "오늘 봉의 꼬리가 차트의 그 선에 닿았다"로 명확하고 차트로 바로 확인할 수 있다.
  - 빈도 차이는 B-a 안내로 보완한다.

> D-003~D-008은 Step 1에서 확정했지만 기록을 남기지 않은 결정을 2026-10-22 교차 검증 때 소급 기록한 것이다. 세부 내용은 `product.md`가 기준이다.

## D-003: MVP 범위 (선물 기반 단일 원자재 ETP, 미국 선물만 수집)
- 날짜: 2026-10-22 (소급 기록)
- 상태: 확정
- 맥락: 원자재 ETP는 종류가 많고, 실물형·바스켓 상품은 월물 롤오버 정보가 필요 없다.
- 결정:
  - 원자재는 금(GC)·은(SI)·WTI(CL)·천연가스(NG)다. Brent는 이후 후보로 둔다.
  - 기초지수가 선물 지수이고 한 원자재만 추종하는 KRX·미국 ETP만 다룬다(스왑 보유 포함, 레버리지·인버스 포함).
  - 시세는 미국 선물(CME/NYMEX/COMEX)만 수집한다.
  - MVP는 한 번에 출시하고, 수익화만 이후 단계로 미룬다.
- 근거: 국내 ETP도 같은 미국 선물을 추종하므로 한 소스로 두 시장을 다룰 수 있다. 서비스의 차별점(롤 반영 지수, 커브)이 의미 있는 상품으로 범위를 좁힌다.

## D-004: 기준값 3종과 지수 산출 방식
- 날짜: 2026-10-22 (소급 기록)
- 상태: 확정
- 결정:
  - 대표월물은 전일 거래량 기준으로 정하고, 이전 월물로 되돌아가지 않는다. 최종 거래일에 도달하면 강제로 전환한다.
  - 한국형·미국형은 시장별로 상품 수 기준 다수 규칙을 쓴다. 동률이면 AUM이 큰 쪽을 쓴다.
  - 종가는 정산가를 쓴다. 지수는 세 기준값 모두 수익률 연결 지수(S&P GSCI 방식)로 만들고, 가격 수준 맞춤(back-adjusted)을 적용한다.
  - 혼합 가격이 0 이하인 날은 산출하지 않고, 다음 유효일은 직전 유효일 혼합 가격으로 이어 붙인다(2026-10-22 추가).
  - 해당 기준값의 상품이 없는 원자재는 대표월물로 대신 표시하고 안내한다.
- 근거:
  - 되돌아가지 않는 규칙은 거래량이 엎치락뒤치락할 때 반복 전환을 막는다.
  - 수익률 연결은 ETP NAV처럼 롤 시점의 가격 점프가 없다. 가격 수준 맞춤은 월물 원가격과 같은 단위로 보게 한다.

## D-005: 이격도와 rare 레벨
- 날짜: 2026-10-22 (소급 기록)
- 상태: 확정
- 결정:
  - 이격도는 종가 SMA 기준이다. 이평선은 20/50/100/200일(기본 100), 분포 기간 N은 3/5/10년/전체(기본 10년)다.
  - rare 레벨은 0.1~49.9 범위의 서로 다른 5개 값을 자유 입력한다(기본 5/10/15/20/25).
  - rare-level 선은 현재 분포의 레벨 이격도를 고정해 `이평선 × (1 + 레벨/100)` 밴드로 그린다.
  - 서버는 48개 시계열과 192개 정렬 분포를 미리 계산한다.
- 근거: 정렬 분포가 있으면 자유 입력 백분위도 바로 구할 수 있다. 50은 위·아래 선이 겹쳐 의미가 없다.
- 변경(2026-10-30): rare 레벨 기본값을 1/2/4/8/16으로 바꾼다(`app_settings.rare_levels` 컬럼 기본값, 마이그레이션 0005). 이미 있는 설정 행은 바꾸지 않는다.

## D-006: rare 레벨 알림 규칙
- 날짜: 2026-10-22 (소급 기록, 중복 방지 키는 2026-10-22 교차 검증에서 확정)
- 상태: 확정 ("로그인 사용자만" 항목은 D-011로 대체됨, 주기는 D-012로 변경)
- 결정:
  - 로그인 사용자만 쓸 수 있고, 대상 원자재는 1개다.
  - 1시간 배치로 판정하며 CME 거래 시간에만 돈다. (주기는 D-012에서 15분으로 바뀜) 배치 일정은 America/Chicago 기준이다.
  - 위 방향은 고가, 아래 방향은 저가로 판정한다(분포는 종가 기준, D-002).
  - 한 방향에서 여러 레벨에 닿으면 가장 드문 1건만 보낸다.
  - 중복 방지 키는 원자재 + 기준값 + 이평선 + N + 방향 + 레벨 값 + CME 거래일이다. (D-120로 기기 + 7개로 대체)
  - 일일 정산이 실패하면 판정을 멈춘다.
- 근거:
  - 휴장 중에는 시세가 바뀌지 않아 판정이 의미 없다. Chicago 시간대를 쓰면 서머타임이 바뀌어도 거래 시간과 어긋나지 않는다.
  - 키를 판정 조건 전체로 두면, 같은 날 설정을 바꿨을 때 새 조건의 알림이 막히지 않는다.

## D-007: 알림 거부 시간과 지연 발송
- 날짜: 2026-10-22 (소급 기록)
- 상태: 확정 (경계 시각은 D-026)
- 결정:
  - 기기 현지 시간 기준 30분 단위로 정하고, 자정을 넘는 구간도 허용한다. 사용자 IANA 시간대를 서버에 저장한다.
  - 거부 시간 중에도 판정은 하고 발송만 보류한다.
  - 종료 시각에 방향별로 가장 드문 1건을 보내고 "감지 시각 · 지연 발송"을 표시한다.
  - 지연 발송은 30분 배치로 하며 장 상태와 관계없이 돈다.
- 근거: 야간에 알림이 울리지 않게 하면서도 정보를 잃지 않는다. 판정을 계속해야 중복 방지 규칙이 일관되게 적용된다.

## D-008: 로그인과 계정
- 날짜: 2026-10-22 (소급 기록)
- 상태: 대체됨(D-011)
- 결정:
  - iOS·Android 모두 Apple·Google 로그인을 제공한다(Android의 Apple 로그인은 웹 방식). 계정 연결은 없다.
  - provider와 sub만 저장한다. 예외로 Apple은 계정 삭제 때 revoke하려고 refresh token을 암호화해 저장한다.
  - 게스트는 알림만 빼고 모든 기능과 설정(기기 저장)을 쓴다. 로그인하면 설정을 DB로 옮기고, DB에 값이 있으면 DB를 우선한다.
  - Kakao 로그인은 MVP 이후로 미룬다.
- 근거: 개인정보를 최소로 수집한다. 앱 안에서 계정을 삭제할 수 있어야 한다는 스토어 요구사항을 충족한다.

## D-009: 교차 검증에서 정한 화면 규칙
- 날짜: 2026-10-22
- 상태: 확정 (게스트·계정 삭제 항목은 D-011로 대체됨)
- 맥락: 문서 간 교차 검증에서 화면 흐름과 표기의 불일치, 공백을 찾았다.
- 결정:
  - 게스트가 B에서 알림을 누르면 B-b로 가고, 로그인하면 B-a로 간다.
  - 기준 시각 줄은 `현지 일시 기준 · 거래일 MM/DD · 지연 · 장중|휴장` 형식이다.
  - 기간 버튼은 50×44pt 고정 칩의 가로 스크롤 한 줄이다. 넘치면 `<` `>`를 두고, 끝에 닿은 방향은 비활성으로 표시한다. (D-102로 6개·스크롤 없는 한 줄로 대체)
  - 계정을 삭제하면 이격도차트 설정만 초기화한다.
- 근거:
  - 현지 날짜와 CME 거래일이 다를 수 있다.
  - 10등분한 버튼은 폭이 약 37pt라 권장 터치 크기 44pt에 못 미친다.
  - 게스트는 B-a를 쓸 수 없으므로 로그인 뒤에 원래 목적지로 보낸다.

## D-010: 데이터 모델 초안의 구조
- 날짜: 2026-10-22
- 상태: 확정 (사용자·Apple 토큰 항목은 D-011로 대체됨, `alert_record` 상태는 D-023, `roll_rule` 키는 D-024로 변경)
- 맥락: Step 2에서 product.md의 계산 규칙·배치·계정 규칙을 담을 논리 모델을 정했다. DB 종류는 아직 정하지 않았다(TODO 2단계).
- 결정: 세부는 `data-model.md`가 기준이다.
  - 데이터 모델은 product.md에서 분리해 `data-model.md`에 둔다.
  - 대표월물 이력은 별도 테이블 없이 `roll_weight`(basis=FRONT, 비중 1)로 표현한다. 세 기준값을 같은 구조로 다룬다.
  - 지수는 원래 값만 저장하고 가격 수준 맞춤 비율은 `index_scale` 한 행으로 둔다.
  - 커브는 저장하지 않고 `daily_bar`·`intraday_snapshot`으로 조회 시 만든다.
  - 알림 중복 방지 기록과 보류 큐를 `alert_record` 한 테이블로 처리하고, D-006 키 7개 + 사용자에 유니크 제약을 건다. 상태는 SENT/HELD/SUPPRESSED/FAILED다.
  - Apple refresh token은 `apple_credential`로 분리한다.
  - ETP는 상품(`etp_product`)과 시리즈(`etp_series`) 1:N으로 ETN 후속 시리즈를 표현한다.
  - 배치 실행 기록(`batch_run`)으로 마지막 성공 시각과 "일일 정산 실패 시 알림 판정 중지"를 판단한다.
- 근거:
  - 기준값별로 구조가 같아야 지수·이격도 계산 코드를 하나로 쓸 수 있다.
  - 맞춤 비율은 매일 바뀌므로 과거 지수를 매일 다시 쓰지 않으려면 비율을 따로 둬야 한다.
  - 커브는 원천 데이터로 바로 만들 수 있어 중복 저장할 이유가 없다.
  - 유니크 제약으로 중복 발송을 DB 수준에서 막고, 보류 건도 "그날 보낸 것"으로 같은 규칙을 적용할 수 있다.

## D-011: 개인용 앱으로 범위 전환
- 날짜: 2026-10-22
- 상태: 확정
- 맥락: Step 2 시세 소스 리서치 결과, CME 시세를 앱에 표시하려면 지연 시세라도 CME 배포 라이선스(연 $21,840부터)가 필요하다(`research/market-data.md`). "무료 API 수준"이라는 범위 전제와 충돌한다.
- 선택지:
  - 스토어 공개 + 라이선스 비용 감수
  - 스토어 공개 + 정산가(EOD)만 표시. EOD 요금은 CME 확인 필요
  - 개인용(사용자 본인 1명)으로 축소
- 결정: 개인용으로 축소한다.
  - 사용자는 본인 1명이다. 스토어에 배포하지 않는다. 플랫폼은 iOS·Android 모두이고, iOS는 Apple Developer 유료 계정으로 설치한다.
  - 시세는 업체의 개인용(non-pro) 요금제를 쓴다. 과거 데이터는 한 번 받아 저장하고, 이후에는 증분만 받는다. 장중 기능은 유지한다.
  - 로그인·게스트·계정 삭제를 없앤다. 서버 API는 단일 사용자용 비밀 값으로 보호한다(방식은 3단계).
  - 이격도차트·알림 설정은 서버에 한 벌만 두고 모든 기기가 공유한다. 표시 설정(언어, 등락 색)만 기기에 저장한다.
  - UI는 한국어·영어를 유지한다.
  - 빠지는 것: Apple·Google·Kakao 로그인, 화면 B-b·B-c, Apple refresh token, 첫 실행 고지(N), 개인정보처리방침·스토어 양식, 수익화(광고·도네이션, `ad_free`)
  - 데이터 출처 표기는 업체 약관을 지키려고 B에 남긴다.
- 근거:
  - 수익화 계획이 확실하지 않은 상태에서 연 $2만 이상의 고정비를 감수할 근거가 없다. 먼저 본인이 써 보며 쓸모를 확인한다.
  - 거래소 라이선스는 수집량이 아니라 표시·배포에 붙으므로, 저장 방식을 바꿔서는 비용을 줄일 수 없다.
  - iOS 무료 계정은 7일마다 재설치해야 하고 원격 푸시를 쓸 수 없다.
- 데이터 모델: `app_user`·`apple_credential`·`user_settings`를 단일 행 `app_settings`로 합치고, `device`·`alert_record`에서 사용자 키를 뺀다.
- 제약: 본인 외에 한 명이라도 쓰면 배포에 해당한다. 공개로 바꾸려면 CME 라이선스와 계정 기능을 다시 검토해야 한다.

## D-012: 비용 $0 시세 소스 구성과 장중 15분 주기
- 날짜: 2026-10-22
- 상태: 확정 (소스별 실측 후 조정 가능)
- 맥락: 개인용 앱(D-011)에서 데이터 비용을 없애려 한다. 장중 갱신을 1시간보다 짧게 할 수 있는지도 검토했다(`research/market-data.md`).
- 선택지:
  - Massive Starter($29/월, 10분 지연) + Databento 1회 적재
  - Massive Advanced($199/월, 실시간)
  - 무료 소스 조합
- 결정: 무료 소스 조합
  - 과거 일봉·거래량(2010-06~, 만기 월물 포함): Databento 무료 크레딧($125)으로 1회 적재. 크레딧은 가입 후 6개월에 만료되므로 적재 직전에 가입한다.
  - 일일 정산가·거래량·월물 정의(최종 거래일): Massive Basic(무료, 분당 5회, EOD). 정산가 필드가 없으면 Yahoo 일봉으로 대신하고 정확도를 검증한다(교차 검증에서 보완)
  - 장중 스냅숏: Yahoo Finance 비공식 API(약 10분 지연, 5분봉, 당일 고가·저가)
  - 장중 배치와 알림 판정 주기는 15분(:00/:15/:30/:45)이다.
- 근거:
  - 무료로 만기 월물 장기 이력을 주는 소스는 없지만, 크레딧으로 한 번만 받으면 이후에는 증분만 필요하다.
  - Massive Basic은 장중 데이터가 없는 것으로 보이고(flat file 문서 기준), Yahoo는 상장 중인 월물을 10분 지연으로 준다. 2026-10-22에 CLZ26·GCZ26·NGF27·SIZ26으로 확인했다.
  - 10분 지연에 15분 주기면 데이터가 최대 약 25분 늦는다. 1시간보다 빠르고 지연 발송 배치(30분)와 시각이 맞는다.
- 위험:
  - Yahoo는 공식 API가 아니라 막히거나 형식이 바뀔 수 있다. 이용 약관상 개인 용도에 한정된다. 대체 소스는 Massive Starter다.
  - Yahoo 일봉 거래량이 이틀 연속 같은 값으로 나오는 사례가 있었다. 거래량·정산가는 Massive를 기준으로 쓴다.
  - Databento(과거)와 Massive(이후) 정산가가 겹치는 기간에 일치하는지 적재 때 검증한다.

## D-013: 한국형·미국형 롤 규칙
- 날짜: 2026-10-22
- 상태: 확정 (④에서 국내 ETN 지수 계열 확인, 다수 판정 하한은 D-015)
- 맥락: 기준값 한국형·미국형을 원자재별로 정해야 한다(D-004). 근거는 `research/roll-rules.md`.
- 결정:
  - 한국형은 네 원자재 모두 S&P GSCI 일정이다. 5~9영업일(NYSE) 종가에 이전 월물 비중을 80·60·40·20·0%로 옮긴다.
  - 미국형: CL은 BCBCLI(UCO·SCO·OILK), NG·GC·SI는 BCOM 일정(BOIL·KOLD, UGL·GLL, AGQ·ZSL)이다.
  - 다수 판정은 지수 이름이 아니라 규칙(월물 일정·롤 시점)이 같은 상품끼리 묶어서 센다. DJCI는 GSCI와 같은 규칙으로 센다.
  - `roll_weight.weight`는 수량 기준 비중이고 날짜별 합을 1로 정규화한다. `roll_rule.params`는 leg 여러 개 + 영업일 달력 + 롤 일정 + 재조정으로 표현한다.
- 근거:
  - 국내 ETF는 모두 S&P GSCI 계열이고, 확인한 국내 ETN(DJCI, Solactive WTI, Bloomberg NG Single)도 같은 롤 규칙이다.
  - 미국은 상품 수로 ProShares 계열이 다수다. USO·UNG·USL·UNL·DBO는 규칙이 저마다 달라 각 1개다.
  - GSCI와 BCOM 공식을 서비스 공식에 맞추면 비중이 바뀌는 날이 같다(GSCI는 전일 CRW, BCOM은 6영업일 수익률에 0.8/0.2를 쓴다).
- 결과:
  - 금·은은 한국형과 미국형의 월물 일정과 롤 시점이 같다. 영업일 달력 차이로 드물게 하루 어긋나는 것 말고는 같은 지수다.
  - 미국형 CL은 한 날짜에 최대 3개(롤 중 6개) 월물을 담는다. C-a 십자선의 롤 비중 표시가 길어질 수 있다.
- 위험: 국내 금 ETN 중 기초지수 미확인 7종이 모두 Solactive 금 규칙이면 한국형 GC의 다수가 바뀐다. → ④에서 해소: Solactive 5-Day Roll 금도 GSCI와 같은 일정이다(`research/etp-sources.md`).

## D-014: 금·은의 미국형 표시
- 날짜: 2026-10-22
- 상태: 확정
- 맥락: D-013 결과로 금·은은 한국형과 미국형이 같은 지수가 된다.
- 결정: 미국형을 그대로 두고 같은 값을 보여 준다. 기준값 툴팁에 "한국형과 같음"을 안내한다.
- 근거: 기준값 설정은 원자재 공통이다. 원자재마다 대체 규칙을 다르게 두면 "기준값이 없는 원자재"의 대표월물 대체와 섞여 더 헷갈린다.
- 영향: D-013이 바뀌어 두 규칙이 달라지면 안내만 지운다.

## D-015: 다수 판정의 최소 순자산
- 날짜: 2026-10-22
- 상태: 확정 (판정이 바뀔 때의 처리는 D-024)
- 맥락: 미국 금에 DB 금 ETN 3종(DGP $200M, DGZ·DZZ 각 약 $1M, DBIQ Optimum Yield)이 있다. 상품 수만 세면 미국형 GC가 BCOM(UGL·GLL)에서 Optimum Yield로 바뀐다.
- 결정: 상품 수 기준은 유지하고, 순자산이 미국 $10M, 국내 10억 원 미만인 상품은 세지 않는다.
- 근거:
  - 거래가 거의 없는 상품(DGZ 하루 거래량 5주)이 다수를 정하면 안 된다.
  - 순자산 합계 기준으로 바꾸면 CL(USO $1.69B, BCBCLI $1.66B)과 NG(UNG $458M, BCOM $428M)가 뒤집히고, CL은 사실상 동률이라 결과가 자주 바뀔 수 있다.
  - Optimum Yield는 곡선 모양으로 월물을 고르는 규칙이라 재현 비용이 크다.
- 결과: 2026-10-22 기준 판정은 D-013과 같다.
- 위험: 하한 근처 상품의 순자산이 오르내리면 판정이 바뀔 수 있다. 판정은 ETP 배치에서 다시 계산하되, 바뀌면 알려 준다.

## D-016: 미국 ETP 반자동 분류
- 날짜: 2026-10-22
- 상태: 확정 (알림 빈도는 D-025, 속성 소스는 D-099로 수정)
- 맥락: 미국 상품은 기초지수·선물 기반 여부를 주는 구조화 필드가 없다. Yahoo에는 이름·설명 문장만 있고, 현물 ETP를 추종하는 레버리지 상품(UGLD·USLV, SHNY·DULL)과 커버드콜 ETN이 이름으로는 섞인다.
- 결정: 후보 발견(Nasdaq 스크리너)과 속성(Yahoo 순자산·보수·설정일)은 자동으로 받는다. 배수·원자재·규칙은 심볼 매핑표로 정한다. 매핑표에 없는 새 후보는 목록에서 빼 두고 확인 알림을 보낸다.
- 근거: 미국 대상 상품은 약 20개라 사람이 확인하는 비용이 작고, 오분류는 다수 판정까지 바꾼다.
- 영향: `product.md` 범위의 "완전 자동 수집"은 국내에만 해당한다.

## D-017: ETP 목록 정렬 선택
- 날짜: 2026-10-22
- 상태: 확정
- 맥락: C-d는 기본 정렬만 있었다. 순자산은 이미 수집하고(D-015), 일봉 거래량도 무료로 받을 수 있다.
- 결정:
  - 정렬 선택을 기본 / 순자산 / 평균 거래대금으로 둔다. 순자산·거래대금은 큰 순서다.
  - 통화가 달라 시장(KRX → US) 안에서만 정렬한다. 환율로 환산하지 않는다.
  - 평균 거래대금은 최근 20거래일 (종가 × 거래량)의 평균이고, ETN은 상장 중인 시리즈를 합산한다.
  - (2026-10-28 수정) 국내는 KRX Open API 일별 매매정보의 실제 거래대금(`ACC_TRDVAL`)을 쓴다. 목록 동기화(D-096)와 같은 소스라 네이버 `siseJson`을 쓰지 않는다. 기준일 포함 20거래일을 하루 2건씩(약 40건, 일 한도 10,000건) 받는다. 정렬은 시장 안에서만 하므로 미국(종가 × 거래량)과 식이 달라도 된다.
- 근거:
  - 국내 ETN 시가총액은 LP 보유분이 섞여 실제 투자자 규모보다 클 수 있다. 실제 유동성은 거래대금이 더 잘 보여 준다.
  - 하루 거래대금은 날마다 크게 흔들려(UNG 3개월 평균 1,935만 주, 10일 평균 2,794만 주) 평균을 쓴다. 20거래일은 약 한 달이다.
  - 종가 × 거래량은 실제 거래대금과 조금 다르지만(삼성 인버스2X WTI B 하루 2,894백만 원 vs 네이버 거래대금 2,952백만 원) 정렬에는 충분하고, 두 시장을 같은 식으로 계산할 수 있다.
- 영향: `etp_product.avg_trading_value` 추가. ETP 배치가 상품마다 일봉을 한 번씩 더 받는다(국내 약 90건, 미국 약 20건).

## D-018: 커브 월물 거래량 기준
- 날짜: 2026-10-22
- 상태: 확정 (M1 앞 월물은 D-026)
- 맥락: 커브는 먼 월물 중 거래량이 적은 월물을 빼기로 했지만(`product.md` 커브) 기준값과 개수 상한이 없었다.
- 선택지: (1) 평균 1,000계약 이상 (2) 평균 100계약 이상 (3) 최대 거래량 대비 비율 (4) 거래량 무관 고정 개수
- 결정: (2). 각 커브 날짜 기준 직전 20거래일 평균 거래량이 100계약 이상인 월물을 가까운 쪽부터 잇고, 처음 미달하는 월물에서 멈춘다. 최대 24개(D-112에서 12개로 바꿈), 대표월물(M1)과 M2는 항상 넣는다. 값은 서버 상수로 둔다.
- 근거:
  - Yahoo 실측(2026-10-22)에서 100계약 아래부터 거래량 0인 날이 나타난다(GCQ28 평균 26, 22일 중 8일 0). 거래가 없으면 현재가가 멈춰 변화율이 왜곡된다.
  - 1,000계약 기준이면 은이 3개뿐이다. 100계약이면 은 5개, 금 11개, CL·NG 24개(상한)로 1~2년을 덮는다.
  - 거래가 많은 먼 12월물(CLZ29 3,444)만 띄엄띄엄 넣으면 x축이 들쭉날쭉해져 연속 구간만 쓴다.
  - 20거래일은 D-017 평균 거래대금과 같은 창이다.
- 영향: `data-model.md` "리서치 후 확정할 항목"의 커브 기준 항목 해소. 세부는 `research/curve-settlement.md`.

## D-019: 일일 정산 배치 시각
- 날짜: 2026-10-22
- 상태: 확정(시각은 D-101에서 16:05 CT로 옮김)
- 맥락: 일일 정산 배치는 "확정 정산가 발표 후 1회"로만 정해져 있었다.
- 결정: 18:30 CT(America/Chicago)에 돈다. 소스에 그날 데이터가 없으면 기존 실패 규칙대로 1회 다시 시도한다. 거래량은 다음 날 배치에서 정산가 정정 확인과 함께 다시 받는다.
- 근거: CME 최종(final pre-clearing) 정산가는 18:00 CT에 게시된다. 잠정 정산가는 그 전까지 바뀔 수 있다. NYMEX·COMEX는 다음 날 미결제약정을 갱신한다.
- 영향: 한국 시간으로 서머타임 중 08:30, 겨울 09:30. Massive 반영 시각을 실측해 늦으면 시각을 옮긴다.

## D-020: C-b 기준일 하한
- 날짜: 2026-10-22
- 상태: 확정
- 맥락: C-b 기준일을 거래일 단위로 앞으로 옮길 수 있는데 하한이 "데이터 보관 범위"로만 적혀 있었다.
- 결정: 하한은 그 원자재의 가장 이른 `daily_bar.trade_date`다. 일봉은 Databento 적재 시작(2010-06-06, 첫 거래일 2010-06-07)부터 영구 보관한다. 지난 기준일 커브도 D-018 규칙을 그 날짜 기준으로 적용한다.
- 근거: 일봉은 원자재 4종 전체를 합쳐도 수십만 행 수준이라 잘라 낼 이유가 없다. 이격도 분포 기간 "전체"도 같은 데이터를 쓴다.

## D-021: C-b 기준일 직접 선택
- 날짜: 2026-10-22
- 상태: 확정
- 맥락: 기준일 하한이 2010-06(D-020)이라 −/+ 버튼으로 하루씩 옮겨서는 먼 날짜에 가기 어렵다.
- 결정: −/+ 사이에 현재 기준일을 `YYYY/MM/DD (D-n)`으로 표시하고, 누르면 년/월/일 휠 시트로 날짜를 고른다. 범위는 하한~D-1. 휴장일을 고르면 직전 거래일로 옮기고 안내한다. (표시는 D-115로 대체)
- 근거: 사용자 요청(2026-10-22). 휠에서 휴장일을 막는 것보다 확인 시 거래일로 옮기는 편이 iOS·Android 기본 피커로 구현하기 쉽다.

## D-022: 정산 대기 구간
- 날짜: 2026-10-22
- 상태: 확정 (해제 시각·감지 지연은 D-047로 정정, 정산이 개장 전 16:05 CT로 옮겨져(D-101) 대기는 정산이 늦거나 실패한 날만 생긴다)
- 맥락: CME 거래일은 17:00 CT에 바뀌지만 직전 거래일 정산가는 18:30 CT 일일 정산 배치(D-019)에서 들어온다. 그 사이 장중 배치는 전일 정산가·새 거래일 롤 비중·대표월물 전환 없이 돌게 된다(2026-10-22 교차 검증).
- 선택지: (1) 정산 전까지 장중 배치 중지 (2) Yahoo 잠정 종가로 대신 계산하고 18:30에 다시 계산 (3) 정산 구간 직후 잠정 정산가로 한 번 더 정산
- 결정: (1)
  - 정산 대기는 거래일이 바뀐 뒤부터 직전 거래일의 일일 정산이 성공할 때까지다. 직전 거래일 정산이 이미 끝났으면(예: 주말 뒤 일요일 재개) 대기가 없다.
  - 정산 대기 중에는 장중 배치(스냅숏 수집·알림 판정)를 돌리지 않는다. 정산이 성공하면 다음 장중 주기(보통 18:45 CT)부터 돈다. 정산이 재시도까지 실패하면 성공할 때까지 대기를 유지한다.
  - 대기가 끝난 첫 장중 배치는 소스의 당일 고가·저가(세션 시작부터)로 판정하므로, 대기 중에 닿은 레벨도 늦게 감지된다. 감지 시각은 그 배치 시각이다.
  - 화면의 장 상태에 `정산 대기`를 더한다. 대기 중에는 직전 거래일의 마지막 값과 그 기준 시각을 보여 준다.
  - 지연 발송 배치는 장과 무관하므로 계속 돈다.
- 근거:
  - 잠정값으로 판정하면 정산 뒤 이평선·분포가 바뀌어 잘못된 알림이 나갈 수 있고, 다시 계산하는 경로가 하나 더 생긴다.
  - 당일 고가·저가는 세션 누적값이라 대기 구간의 터치를 잃지 않는다. 늦어지는 시간은 최대 약 1시간 45분이고, 한국 시간으로 아침(서머타임 07:00~08:30, 겨울 08:00~09:30)이다.
- 위험: Yahoo 당일 고가·저가가 17:00 CT 세션 시작부터 누적되는지 개발 단계에서 확인한다. 아니면 대기 구간의 터치를 놓칠 수 있다.
  - 2026-10-28 확인: chart API `meta.regularMarketDayHigh`·`regularMarketDayLow`는 17:00 CT부터 누적이다(`docs/research/market-data.md` Yahoo 실측 2차). 위험 없음.
- 영향: 와이어프레임 기준 시각 예시를 정산 대기 밖인 `10/22 09:00`으로 바꿨다.

## D-023: 푸시 발송 실패 처리
- 날짜: 2026-10-22
- 상태: 확정 (재발송 문구·24시간 만료는 D-097)
- 맥락: `alert_record`는 상태가 4개인데 "세 상태 모두 그날 보낸 것으로 친다"고 적혀 있어 FAILED가 중복 방지에 들어가는지 알 수 없었다(2026-10-22 교차 검증).
- 결정:
  - 모든 기기에 발송이 실패하면 `RETRY`로 두고 그 배치의 다음 주기에 1회 다시 보낸다. 다시 실패하면 `FAILED`다. 한 기기라도 성공하면 `SENT`다. (D-120로 기록의 기기 하나 기준으로 대체)
  - 다시 보내기 전에 같은 방향에서 더 드문 레벨을 그날 이미 보냈으면 보내지 않고 `SUPPRESSED`로 바꾼다.
  - 모든 상태가 중복 방지 키를 차지한다. 그날 같은 키로는 새로 보내지 않는다.
- 근거: 외부 연동 표의 "그 밖은 다음 주기 재시도"와 맞춘다. 재시도를 1회로 묶어 APNs·FCM 장애가 길 때 같은 알림을 반복하지 않는다.
- 영향: `alert_record.status`에 `RETRY` 추가(D-010의 상태 목록 변경).

## D-024: 다수 판정이 바뀔 때의 처리
- 날짜: 2026-10-22
- 상태: 확정
- 맥락: D-015는 "판정이 바뀌면 알려 준다"고만 했다. 바뀐 규칙을 자동 적용할지 정하지 않았고, USO처럼 `params`가 없는 규칙이 다수가 되면 자동 적용할 수 없다. `roll_rule`과 `etp_product.roll_rule_ref`를 잇는 키도 없었다(2026-10-22 교차 검증).
- 선택지: (1) 알림 후 수동 반영 (2) params가 있는 규칙이면 자동 전환 (3) 판정 고정
- 결정: (1)
  - ETP 배치는 다수 판정을 다시 계산해 `roll_rule.majority_rule_id`에 기록한다. 적용 중인 `rule_id`와 다르고 직전 기록과도 다르면 푸시로 알린다.
  - 반영은 사람이 `roll_rule` 행(`rule_id`, `params`)을 바꿔서 한다. 다음 일일 정산 배치가 그 원자재·기준값의 `roll_weight`·`index_bar`·`index_scale`·`disparity`·`disparity_distribution`을 처음부터 다시 계산한다.
  - 규칙 이력을 두지 않는다. `roll_rule`의 키에서 `valid_from`을 뺀다.
- 근거:
  - 기준값은 "지금 다수 ETP가 따르는 흐름"이다. 과거도 같은 규칙으로 만들어야 이평선·분포가 한 규칙으로 일관된다.
  - 하한 근처 상품 때문에 판정이 오락가락해도 차트가 저절로 바뀌지 않는다.
- 구현(2026-10-28): ETP 작업 끝(`jobs/majorityAlert.ts`)에서 상장 중·확인 완료 상품으로 판정한다(calc `majorityRule.ts`). 미국은 매핑표 `roll_rule_ref`, 국내는 기초지수 이름으로 규칙을 정한다(S&P GSCI·DJCI·Bloomberg Single·Solactive는 `GSCI`, Enhanced는 `GSCI_ENHANCED`, 모르는 지수는 세지 않음). 순자산을 모르는 상품도 세지 않는다.
  - 셀 상품이 없으면 직전 기록을 둔다(순자산 수집 실패로 판정이 지워지지 않도록, 사용자 확인 2026-10-28).
  - 한 시장 동기화가 실패해도 저장된 상품으로 판정한다(순자산은 하루 사이 크게 바뀌지 않음, 사용자 확인 2026-10-28).
  - 바뀐 건은 한 알림으로 묶어 ops 채널로 보낸다(사용자 확인 2026-10-28, 처리가 DB 수정이라 D-025 새 후보와 같음). 한 기기에도 전달하지 못하면 바뀐 판정은 기록하지 않아 다음 작업에서 다시 보낸다. 판정이 적용 중 규칙으로 돌아오면 기록만 한다.
- 영향: D-015 "바뀌면 알려 준다"의 구체 규칙. `etp_product.roll_rule_ref`는 `roll_rule.rule_id`와 같은 식별자 체계이지만 FK는 아니다.

## D-025: 미국 ETP 새 후보 알림 빈도
- 날짜: 2026-10-22
- 상태: 확정
- 맥락: D-016의 확인 알림은 중복 방지 기록이 없어 `needs_review`인 동안 ETP 배치마다 다시 울릴 수 있었다(2026-10-22 교차 검증).
- 결정: 새 후보를 처음 발견한 배치에서 1회만 알린다(`etp_product.review_notified_at`). 한 배치에서 여러 개가 나오면 한 건으로 묶는다. ETP 새 후보 알림과 다수 판정 알림(D-024)은 누르면 A를 연다.
- 구현(2026-10-28): 처리가 코드 수정이라 운영 알림처럼 ops 채널로 보낸다(거부 시간 무관, D-045, 사용자 확인 2026-10-28). 한 기기에도 전달하지 못하면 기록하지 않아 다음 ETP 작업에서 다시 보낸다. 문구는 `미국 ETP 새 후보 2개 · 매핑표 확인 필요` / `NEWG, NEWW`(심볼 5개까지, 나머지는 `외 n개`). 영향: shared `push.ts`, `jobs/etpCandidateAlert.ts`
- 근거: 미국 대상은 약 20개라 새 후보가 드물다. 처리는 코드의 매핑표 수정이라 앱 화면이 필요 없다.

## D-026: 커브 앞쪽 월물과 알림 거부 시간 경계
- 날짜: 2026-10-22
- 상태: 확정
- 맥락: 2026-10-22 교차 검증에서 두 경계 조건이 비어 있었다.
  - 커브는 가까운 월물부터 잇다가 처음 미달하면 멈춘다(D-018). 그런데 M1보다 앞선 만기 직전 월물이 미달하면 M1 전에 멈춘다.
  - 거부 시간 종료 시각(예: 07:00)이 장중 판정·지연 발송 시각과 겹친다.
- 결정:
  - 커브: M1보다 만기가 이른 대상 월물은 거래량 기준 없이 넣는다. 미달 판정은 M1 다음 월물부터 한다. 상한 24개(D-112에서 12개)에는 함께 센다.
  - 거부 시간은 시작 시각은 포함하고 종료 시각은 뺀다. 종료 시각에 감지한 건은 바로 보낸다. 같은 시각에는 지연 발송을 장중 판정보다 먼저 처리한다.
- 근거:
  - 만기 직전 월물은 거래량이 빠지는 것이 정상이다. 이 월물 때문에 커브 전체가 끊기면 안 된다.
  - 지연 발송을 먼저 하면, 보류된 덜 드문 레벨 뒤에 새로 닿은 더 드문 레벨이 나가는 순서가 "같은 날 더 드문 레벨이면 다시 보냄" 규칙과 맞는다.

## D-027: 프레임워크 구성 — Expo + CNG
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계 첫 항목. 차트(log 축·핀치·십자선·햅틱), FCM·APNs 기기 토큰 등록, C-a~C-c 가로 전환, 다국어(한국어·영어)가 필요하다. 스토어에 배포하지 않고 본인 기기에만 설치한다(D-011).
- 선택지: Expo + CNG(Continuous Native Generation) / Expo + 네이티브 폴더 커밋 / React Native CLI
- 결정: Expo를 쓴다. 개발 빌드(development build)로 실행하고, `ios/`·`android/`는 prebuild로 생성하며 커밋하지 않는다. 네이티브 수정이 필요하면 config plugin으로 한다. 빌드는 EAS 무료 등급 또는 로컬 빌드로 $0을 유지한다(세부는 빌드/설치 항목).
- 근거:
  - React Native 공식 문서는 새 앱에 프레임워크(Expo)를 권장한다. 2026-10-22 웹 검색으로는 SDK 56(RN 0.85)까지만 확인됐으나, 2026-10-23 npm 기준 `expo` 최신은 58.0.17이다. 실제 SDK 버전은 스캐폴딩 시점의 최신으로 정한다.
  - 필요한 네이티브 기능은 모두 개발 빌드로 쓸 수 있다: Skia·Reanimated·Gesture Handler(차트), `expo-haptics`, `expo-screen-orientation`, `expo-notifications`의 `getDevicePushTokenAsync`(Expo 중계 없이 FCM·APNs 토큰 직접 사용 가능), `expo-localization`.
  - 혼자 관리하는 앱에서 RN 업그레이드 부담이 가장 작다. RN CLI의 이점(네이티브 코드 직접 관리)이 필요한 요구가 없다.
- 후속: Expo Router를 쓰면 route 파일에 default export가 필수라 CLAUDE.md의 "default export 금지"와 충돌한다. 내비게이션 항목에서 정한다.

## D-028: 언어와 패키지 매니저 — TypeScript(strict) + npm
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계. Expo(D-027) 기준으로 정한다. 로컬 환경은 Node v26.12.1·npm 11.20만 설치돼 있다(pnpm·bun·yarn·corepack 없음).
- 선택지: npm / pnpm / bun
- 결정: 앱 언어는 TypeScript(`strict: true`). 패키지 매니저는 npm(lock 파일 `package-lock.json`).
- 근거:
  - TypeScript는 `create-expo-app` 기본 템플릿이다.
  - npm은 이미 설치돼 있고 `create-expo-app`·EAS 기본값이라 추가 설정이 없다. pnpm은 Expo에서 hoisted linker(`.npmrc`)가 기본이고(SDK 54부터 isolated 지원) 1인 프로젝트에서 디스크 절약·엄격한 의존성의 이점이 작다.
  - 서버도 TypeScript로 정해 같은 저장소에 두게 되면 npm workspaces로 충분하다(Backend 항목에서 결정).
- 후속: Node 26은 2026-10 말 LTS 전환 예정. Expo 지원 Node 버전은 스캐폴딩 시점에 확인해 `.nvmrc`/`engines`로 고정한다.

## D-029: 내비게이션 — Expo Router, route 파일만 default export 예외
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계. 푸시를 누르면 원자재 화면(C)의 이격도차트(C-a) 탭을 열어야 한다. C는 C-a~C-c 탭을 가진다. CLAUDE.md 잠정 규칙 "default export 금지"는 Expo Router의 route 파일 요구사항과 충돌한다.
- 선택지: Expo Router / React Navigation 직접 구성
- 결정:
  - Expo Router(파일 기반 라우팅, typed routes)를 쓴다.
  - React 컴포넌트는 named export가 원칙이다. 예외로 `app/` 아래 route 파일(`_layout` 포함)은 Expo Router 요구에 따라 default export만 한다.
  - route 파일은 얇게 유지한다. 화면 구현은 `app/` 밖의 named export 컴포넌트에 두고 route 파일은 다시 내보내기만 한다. 예: `export { CommodityScreen as default } from '@/features/commodity/CommodityScreen'`
- 근거:
  - Expo Router는 URL 기반 딥링크를 기본 제공해 알림 → C-a 이동이 간단하다. `create-expo-app` 기본값이고 내부가 React Navigation이라 C의 상단 탭도 구성할 수 있다.
  - Expo 문서상 `app/` 아래 파일은 default export가 필수다(`_layout` 포함). 예외를 route 파일로 한정하면 나머지 코드는 named export 규칙을 지킨다.

## D-030: 상태 관리와 데이터 패칭 — TanStack Query + Zustand
- 날짜: 2026-10-23
- 상태: 확정 (persist 범위는 D-047로 넓힘)
- 맥락: TODO 2단계. 앱 데이터는 대부분 서버 조회다. 이격도차트·알림 설정은 서버에 한 벌 저장하고 모든 기기가 공유한다. 표시 설정(언어, 등락 색)만 기기마다 저장한다. 오프라인은 지원하지 않고, 오류는 다시 시도 화면을 보여 준다. A·C는 당겨서 새로고침과 장중 배치(15분) 뒤 자동 새로고침을 한다. (C 차트 탭은 당겨서 새로고침을 두지 않기로 함, 2026-11-17, `wireframes/screens.md`)
- 선택지: TanStack Query + Zustand / TanStack Query + React Context / TanStack Query + Zustand + react-native-mmkv
- 결정:
  - 서버 상태(조회 데이터, 서버 저장 설정)는 TanStack Query v5로 다룬다. 요청은 내장 `fetch` 래퍼로 하고, 에러는 `AppError`로 통일한다. 앱 복귀 시 재조회는 `focusManager` + `AppState`로 연결한다. 오프라인 미지원이라 조회 결과를 기기에 영속 저장하지 않는다.
  - 클라이언트 상태(표시 설정)는 Zustand v5 + `persist` 미들웨어로 다룬다. 저장소는 `expo-sqlite/kv-store`의 동기 API를 써서 앱 시작 때 언어·색이 바뀌며 깜빡이지 않게 한다.
- 근거:
  - 서버 상태가 대부분이라 캐시·재시도·새로고침·뮤테이션 후 무효화를 TanStack Query에 맡기는 것이 코드가 가장 적다.
  - 표시 설정은 값이 2개라 Context로도 되지만, `persist`로 저장·복원 코드를 직접 쓰지 않아도 된다.
  - MMKV는 더 빠르지만 Nitro Modules까지 네이티브 의존성이 2개 늘어난다. 값 2개에는 이점이 없다.
  - 2026-10-23 npm 기준 최신: `@tanstack/react-query` 5.104.5, `zustand` 5.0.16.
- 후속(TODO 3단계): 15분 배치 뒤 자동 새로고침의 시점 계산(서버가 다음 갱신 시각을 응답에 주는 방식 등), 차트 구간 데이터 로딩, 커브 조회 캐시.

## D-031: UI / 스타일링 — StyleSheet + 테마 토큰
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계. 테마는 다크 전용이다. 화면의 중심인 C-a~C-c 차트는 Skia로 그려서 색을 JS 값으로 넘겨야 한다. 등락 색(한국식/미국식)은 기기 설정(D-030)에 따라 바뀐다.
- 선택지: StyleSheet + 테마 토큰 / NativeWind(Tailwind) / Unistyles 3
- 결정:
  - React Native 기본 `StyleSheet`와 typed 테마 토큰 모듈(색·간격·글자 크기)을 쓴다. UI 키트는 쓰지 않는다.
  - 등락 색은 토큰이 아니라 표시 설정에서 고르는 값으로 둔다(차트·목록이 같은 함수로 읽는다).
  - 바텀 시트(C-b 기준일 선택)와 휠 피커는 개발 단계에서 고른다(→ D-091: OS 날짜 피커, 시트는 RN `Modal`).
- 근거:
  - 다크 전용이라 테마 전환이 없고, 화면 수가 적다. 추가 의존성과 빌드 설정이 없는 쪽이 가장 단순하다.
  - Skia 차트는 className을 쓸 수 없어 NativeWind를 써도 같은 색을 JS 토큰으로 따로 둬야 한다. NativeWind는 2026-10-23 기준 v4.2.7이 안정판이고 v5는 RC다.
  - Unistyles 3는 Nitro Modules 네이티브 의존성이 늘고, 장점인 테마·브레이크포인트 전환이 이 앱에 필요 없다.

## D-032: 차트 라이브러리 — Victory Native XL + Skia 커스텀 레이어
- 날짜: 2026-10-23
- 상태: 확정 (개발 초기 스파이크로 검증 → 통과, D-056)
- 맥락: TODO 2단계. C-a는 일봉 봉차트(log y축, 보이는 봉 기준 y 범위 자동 맞춤), 이평선, 이평선을 따라가는 rare-level 밴드 10개, 롤 음영·전환 마커, 우측 y축 라벨 겹침 우선순위, 고가·저가 꼬리표, 핀치·드래그, 길게 누르기 십자선과 봉 스냅 햅틱이 필요하다. '전체'는 2010-06부터라 봉이 약 4,000개다. C-b는 월물 카테고리 x축 선차트와 점 툴팁, C-c는 선 5개 겹침(선형 y축)이다.
- 선택지: Victory Native XL / 자체 구현(Skia + d3-scale) / TradingView lightweight-charts(WebView)
- 결정:
  - `victory-native`(Victory Native XL)를 쓴다. 축·스케일·핀치/드래그(`useChartTransformState`)·길게 누르기(`useChartPressState`)는 라이브러리에 맡긴다.
  - 라이브러리에 없는 요소(rare-level 밴드 음영, 롤 음영·마커, y축 라벨 겹침 처리, 꼬리표, 상세 박스)는 차트 안에 Skia 커스텀 레이어로 그린다. 햅틱은 press 인덱스가 바뀔 때 `expo-haptics`를 호출한다.
  - 개발 초기에 C-a 스파이크로 검증한다: log 축, x축만 핀치, 보이는 봉 기준 y 자동 맞춤, 봉 4,000개 성능, 십자선 스냅 햅틱. 하나라도 막히면 같은 기반(Skia·Reanimated·Gesture Handler) 위의 자체 구현으로 바꾼다.
- 근거:
  - 2026-10-23 확인한 `victory-native` 43.0.1 패키지에 log 축(`AxisScaleType = "linear" | "log"`), `Candlestick`, `AreaRange`, transform·press state가 들어 있다.
  - 자체 구현과 기반 라이브러리가 같아서, 스파이크가 실패해도 바꾸는 비용이 작다.
  - lightweight-charts는 log 축·십자선·자동 y 범위를 기본 제공하지만, WebView 브리지와 별도 번들이 필요하다. 햅틱이 브리지를 거쳐 늦게 오고, 시간 축 전용이라 C-b(월물 카테고리 축)에 맞지 않는다.
- 주의: `victory-native` 43.0.1(2026-10-20)의 peerDependencies는 `@shopify/react-native-skia`가 아니라 무관한 패키지 `react-native-skia`(>=2.15.1)를 가리킨다. 42.0.1은 정상이다. 스캐폴딩할 때 수정판이 나왔는지 확인하고, 없으면 42.x로 고정한다. Skia·Reanimated·Gesture Handler 버전은 `npx expo install`이 SDK에 맞춰 정한 값을 쓴다.

## D-033: i18n — i18next + react-i18next
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계. UI는 한국어·영어이고 처음부터 i18n을 적용한다(product.md). 언어 기본값은 기기 언어, 등락 색 기본값은 기기 지역을 따른다. 푸시 문구는 서버가 저장된 언어로 만든다.
- 선택지: i18next + react-i18next / Lingui
- 결정:
  - `i18next` + `react-i18next`를 쓰고, 기기 언어·지역은 `expo-localization`으로 읽는다. 번역 리소스는 앱에 번들로 넣는다(원격 로딩 없음).
  - 번역 키는 TypeScript 타입 검사(i18next 모듈 확장)로 오타를 막는다.
  - 숫자·날짜 형식은 `Intl`(Hermes 내장)로 한다. 원자재별 소수 자릿수 규칙은 앱 코드에 둔다.
- 근거:
  - React Native·Expo에서 가장 널리 쓰여 자료가 많고, 추가 빌드 단계가 없다. 2026-10-23 npm 기준 최신: `i18next` 26.5.5, `react-i18next` 17.1.2.
  - Lingui는 번들이 작지만 Babel 매크로와 추출 단계가 늘어난다. 문구가 많지 않은 앱이라 이점이 작다.
- 후속: 서버도 TypeScript로 정하면 푸시 문구 리소스를 앱과 공유할지 Backend 항목에서 정한다.

## D-034: 호스팅과 배치 스케줄러 — Oracle Always Free VM 1대, 프로세스 내 스케줄러
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계. 배치 4개(일일 정산 18:30 CT, 장중 15분, 지연 발송 30분, ETP 08:30 KST)를 시간대(America/Chicago, Asia/Seoul) 기준으로 돌려야 서머타임에도 어긋나지 않는다. 일일 정산은 Massive Basic 분당 5회 제한 때문에 약 40분 걸린다. 사용자는 1명이고 비용 목표는 $0이다(D-011, D-012).
- 선택지: Oracle Cloud Always Free VM / 유료 소형 VPS(월 $5 안팎) / 집의 상시 켜진 컴퓨터 / Supabase 무료
- 결정:
  - Oracle Cloud Always Free의 ARM VM(VM.Standard.A1.Flex) 1대에 Postgres·API 서버·배치 스케줄러를 Docker Compose로 올린다.
  - 배치는 API와 같은 Node 프로세스 안의 스케줄러(`croner`, 작업마다 IANA 시간대 지정)로 돌린다. 외부 cron 서비스는 쓰지 않는다.
  - 계정은 PAYG(종량제)로 전환해 유휴 회수 위험을 줄인다. Always Free 한도 안에서는 요금이 나오지 않는다.
  - 구성은 특정 클라우드에 묶지 않는다(Docker Compose만 사용). 회수·장애가 반복되면 유료 VPS로 그대로 옮긴다.
- 근거:
  - Supabase 무료는 7일 동안 사용이 없으면 일시 정지되고, Edge Function이 실행 시간 150초·CPU 2초로 제한되며(공식 문서), `pg_cron`이 GMT 고정이다. 40분짜리 정산과 시간대 스케줄에 맞지 않는다.
  - 집 컴퓨터는 전원·네트워크가 끊기면 배치와 알림이 멈추고, 외부 접속용 터널이 필요하다.
  - Oracle 공식 문서(2026-10-23 확인): A1 무료 할당은 Always Free 계정 기준 2 OCPU·12GB(2026-06 축소). 7일 동안 CPU(95번째 백분위)·네트워크·메모리 사용률이 모두 20% 미만이면 유휴 인스턴스로 보고 회수할 수 있다. 이 서버는 부하가 낮아 해당될 수 있다. 회수 규칙이 PAYG 계정에도 적용되는지는 문서에 없다.
- 후속: 백업(DB 덤프를 VM 밖에 보관), 운영자 실패 알림, 배포 방식은 3단계·빌드 항목에서 정한다. PAYG 전환 뒤에도 회수 경고 메일이 오는지 지켜본다.
- 실행(2026-10-31): 도쿄(ap-tokyo-1, AD 1개) A1 2 OCPU·12GB·boot 50GB, Ubuntu 26.04. Always Free 상태로는 약 21시간 동안 "Out of host capacity"만 났고, PAYG 전환 직후 생성됐다. 생성 재시도는 저장소 밖 스크립트(`~/.config/futureetp/oci-create-vm.sh`)로 했고, `instance launch`를 1~2초 간격으로 보내면 429가 나서 시도 간격을 3분으로 뒀다. 비용 감시는 OCI Budget(root compartment, 월 $1)로 한다.

## D-035: 서버 언어와 DB — TypeScript(Node) + PostgreSQL
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계. 앱은 TypeScript다(D-028). 서버는 API, 배치 계산(지수·이평선·분포·커브, 시계열당 봉 약 4,000개), 외부 소스 수집, 푸시 발송을 맡는다. 데이터 모델은 관계형이다(`data-model.md`). CME 휴장 달력은 Python 라이브러리 `pandas_market_calendars`가 있다(`research/cme-calendar.md`).
- 선택지: TypeScript(Node) / Python
- 결정:
  - 서버는 TypeScript(Node)로 쓰고, 앱과 한 저장소에서 npm workspaces로 관리한다. 응답 스키마(zod)·공용 타입·푸시 문구 리소스는 공유 패키지에 둔다.
  - DB는 PostgreSQL(Docker 공식 이미지)이다.
  - 라이브러리 기본값(스캐폴딩 때 최신 안정판 확인): HTTP 프레임워크 Hono, 스키마 검증 zod, DB 접근 Drizzle ORM, 스케줄러 croner. 2026-10-23 npm 기준 `hono` 4.13.13, `zod` 4.6.7, `drizzle-orm` 0.45.4(1.0은 RC), `croner` 10.0.1.
  - CME 휴장·조기 마감은 연 1회 CME 공지를 보고 `trading_day`에 직접 입력한다(필요하면 `pandas_market_calendars`로 1회 생성하는 보조 스크립트만 둔다). Databento 과거 일봉 1회 적재도 별도 스크립트로 하며, 언어는 제한하지 않는다.
- 근거:
  - 혼자 관리하는 앱이라 언어를 하나로 맞추면 타입·검증·문구를 공유해 앱과 서버 사이의 불일치를 컴파일 단계에서 막을 수 있다.
  - Python의 이점(달력 라이브러리, Databento 공식 클라이언트, pandas)은 모두 연 1회나 1회성 작업에 해당한다. 배치 계산은 시계열당 수천 행이라 일반 TS 코드로 충분하다.
  - 데이터 모델이 관계형이고 데이터량이 작다(일봉 16년치, 장중 스냅숏 하루 약 9,000행). Postgres 하나로 충분하다.

## D-036: 서버 접근 보호 — HTTPS + 비밀 토큰 헤더
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계. 로그인 없는 단일 사용자 앱이고 서버 접근은 비밀 값으로 막는다(D-011).
- 선택지: HTTPS + 비밀 토큰 헤더 / Tailscale 사설망
- 결정:
  - 리버스 프록시 Caddy로 TLS를 자동 발급하고 API만 외부에 연다. Postgres 포트는 외부에 열지 않는다.
  - 앱은 모든 요청에 `Authorization: Bearer <비밀 값>`을 보낸다. 서버는 상수 시간 비교로 검사하고, 틀린 요청에 횟수 제한을 건다.
  - 도메인은 무료 DDNS 호스트명이나 저가 도메인 중에서 빌드·배포 항목에서 고른다.
- 근거:
  - Tailscale은 서버를 인터넷에 노출하지 않아 더 안전하지만, 폰에서 VPN이 켜져 있어야 앱이 동작한다. 매번 켜야 하는 불편이 크다.
  - 데이터는 공개 시세 기반 계산값이라 유출 피해가 작다. 비밀 값이 새면 교체하면 된다.
- 후속(TODO 3단계): 비밀 값을 앱에 넣는 방식(빌드 환경 변수 / 첫 실행 때 입력해 SecureStore 저장)과 교체 절차.
- 실행(2026-10-31): 도메인은 무료 DDNS `futureetp-api.duckdns.org`. deSEC(dedyn.io)를 먼저 골랐으나 신규 등록이 막혀 있었다. VM 공인 IP가 에페메럴이라 인스턴스를 멈췄다 켜면 바뀔 수 있어, VM cron이 30분마다 DuckDNS에 출발지 IP로 갱신한다(토큰은 VM `~/.config/duckdns/token`, 권한 600). duckdns.org는 Public Suffix List에 있어 Let's Encrypt 발급 한도를 다른 사용자와 나누지 않는다.

## D-037: 푸시 — FCM·APNs 직접 연동, Android 먼저
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계. 알림은 rare 레벨·ETP 새 후보·다수 판정 변경이다. 등록된 모든 기기로 보내고, 무효 토큰이면 기기를 지우며, 모든 기기에 실패하면 다음 주기에 1회 다시 보낸다(D-023). 사용자는 Apple Developer 유료 계정을 최대한 늦게 가입할 예정이다. 서버는 TypeScript다(D-035).
- 선택지: FCM·APNs 직접 연동 / Expo Push 중계
- 결정:
  - 앱은 `expo-notifications`의 `getDevicePushTokenAsync`로 네이티브 토큰(Android FCM, iOS APNs)을 받아 플랫폼과 함께 서버에 등록한다.
  - 서버는 Android에 `firebase-admin`(FCM HTTP v1), iOS에 `@parse/node-apn`(.p8 토큰 키)으로 보낸다. 두 경로는 같은 발송 인터페이스 뒤에 둔다.
  - Android를 먼저 구현한다. APNs 경로는 Apple Developer 가입 뒤에 추가한다.
  - 2026-10-23 npm 기준 최신: `firebase-admin` 14.5.0, `@parse/node-apn` 8.1.0.
- 근거:
  - 직접 연동은 발송 응답에서 바로 결과를 받는다(FCM `UNREGISTERED`, APNs 410). D-023의 무효 토큰 삭제·다음 주기 재시도를 한 번의 호출 결과로 처리할 수 있다.
  - Expo Push는 서버 코드가 가장 적지만, 결과가 ticket과 약 15분 뒤 receipt 두 단계로 나뉜다. receipt는 24시간 뒤 지워진다. 이 때문에 재시도·토큰 삭제 처리가 늘어나고, Expo 서비스와 Expo 계정에 의존하게 된다.
  - 어느 방식이든 iOS 푸시는 Apple 유료 계정의 APNs 키가 필요하다. 따라서 가입 전에는 Android만 동작한다는 점은 같다.
- 후속: Firebase 프로젝트 생성과 `google-services.json` 설정(config plugin), 서비스 계정 키는 서버 환경 변수로 둔다(개발 단계). Apple 가입 전에는 iOS를 무료 Apple ID 개발 빌드로만 설치할 수 있어 7일마다 다시 설치해야 하고 푸시를 쓸 수 없다(빌드/설치 항목에서 반영).

## D-038: 테스트·lint·format — ESLint + Prettier, jest-expo + Vitest, pre-commit은 lint·format만
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계. 저장소에 앱(Expo)·서버(Node)·공유 패키지가 있다(D-035). 지수·이평선·분포·롤 비중 같은 핵심 계산은 서버·공유 패키지에 있고, 앱은 화면 코드가 대부분이다. 전역 지침은 작은 단위 작업 → 테스트 → 커밋이다. CLAUDE.md는 default export를 금지하고 `app/` route 파일만 예외로 둔다(D-029).
- 선택지: lint/format은 ESLint + Prettier / Biome. 테스트는 앱 jest-expo + 서버·공유 Vitest / 전부 Jest. 커밋 hook은 lint·format만 / 전부 / 없음
- 결정:
  - lint: ESLint flat config. 앱은 `eslint-config-expo`(`npx expo lint`) 기반이고, 앱·서버 공통으로 `typescript-eslint` 타입 기반 규칙(`no-floating-promises` 등)과 `import/no-default-export`(`app/**` 예외)를 건다. (D-054로 ESLint 기본 규칙 `no-restricted-exports`)
  - format: Prettier. ESLint와 서식 규칙이 겹치지 않게 한다.
  - 테스트: 앱은 `jest-expo` + React Native Testing Library, 서버·공유 패키지는 Vitest. 핵심 계산은 공유·서버 쪽 단위 테스트로 검증한다.
  - Git hook: husky + lint-staged로 pre-commit에서 바뀐 파일만 `eslint --fix`·`prettier --write`. 타입 검사·lint 전체·테스트는 루트 `npm run check` 한 줄로 묶어 커밋 전에 실행한다.
  - 2026-10-23 npm 기준 최신: `eslint` 10.13.0, `eslint-config-expo` 58.0.4, `typescript-eslint` 8.72.0, `prettier` 3.9.10, `jest-expo` 58.0.12(jest 30), `@testing-library/react-native` 14.1.0, `vitest` 5.0.5, `husky` 9.1.7, `lint-staged` 17.6.0. 실제 버전은 스캐폴딩 때 `npx expo install`과 최신 안정판으로 정한다.
- 근거:
  - ESLint + Prettier는 Expo 기본 경로다. Hooks·Expo 전용 규칙과 타입 기반 규칙이 가장 충실하다. Biome은 빠르고 도구가 하나지만 Expo 전용·타입 기반 규칙이 약하다. 이 규모에서는 속도 차이가 문제 되지 않는다.
  - 앱 테스트는 RN 변환이 필요해 jest-expo가 기본이다. 서버·공유 패키지는 TS·ESM을 설정 없이 바로 돌리는 Vitest가 빠르고 단순하다. 전부 Jest로 통일하면 서버 쪽에 별도 변환 설정이 필요하다.
  - pre-commit에 테스트·타입 검사까지 넣으면 커밋마다 느려진다. 바뀐 파일의 lint·format만 강제하고, 나머지는 `npm run check`로 검증 단계에서 돌린다.
- 후속: E2E(Maestro 등)는 개발 단계에서 필요할 때 검토한다. CI에서 `npm run check`를 돌릴지는 빌드/설치 항목에서 정한다.

## D-039: 빌드·설치·배포 — Android 로컬 빌드, iOS는 가입 전 시뮬레이터만, EAS Update, 서버 스크립트 배포
- 날짜: 2026-10-23
- 상태: 확정
- 맥락: TODO 2단계. 스토어에 배포하지 않고 본인 기기에만 설치한다(D-011). Apple Developer 유료 계정은 최대한 늦게 가입한다(D-037). 로컬 환경(2026-10-23): M1 Pro·16GB, Xcode 27.1 있음, JDK·Android SDK·Docker·gh 없음. 원격 저장소는 앱을 기기에 설치해 쓸 수 있을 때 만든다(TODO 5단계). 서버는 Oracle ARM VM에서 Docker Compose로 돈다(D-034).
- 선택지
  - Android: 로컬 빌드 / EAS Build 클라우드
  - Apple 가입 전 iOS: 시뮬레이터만 / 무료 Apple ID로 실기기 설치
  - OTA: 쓰지 않음 / EAS Update
  - CI·서버 배포: 원격 저장소 생성 때 CI + 스크립트 배포 / CI에서 이미지 빌드 후 레지스트리(GHCR)
- 결정:
  - Android는 로컬 빌드가 기본이다. Android Studio(SDK·에뮬레이터)와 JDK를 설치한다. 개발 중에는 개발 빌드(`npx expo run:android`)를 쓰고, 평소 사용은 release APK를 adb나 파일로 설치한다. 서명 키(keystore)는 로컬에 두고 저장소 밖에 백업한다. EAS Build(무료: 월 Android 15회·iOS 15회, 낮은 우선순위 대기열)는 로컬 빌드가 막힐 때 쓰는 예비 수단이다.
  - iOS는 Apple 가입 전에는 시뮬레이터로만 동작을 확인한다. 실기기 설치와 APNs는 가입 뒤에 하고, 그때 설치 방식(Xcode 로컬 Release·ad hoc·TestFlight)을 정한다.
  - JS 변경은 EAS Update(무료 1,000 MAU)로 배포한다. 로컬 빌드를 쓰므로 `updates.url`·`runtimeVersion`·채널 요청 헤더(`expo-channel-name`)를 앱 설정에 직접 넣는다. `runtimeVersion`은 CNG에 맞춰 fingerprint 정책을 기본으로 하고, 네이티브가 바뀌면 다시 빌드·설치한다.
  - CI는 원격 저장소(GitHub, private)를 만들 때 GitHub Actions로 `npm run check`(D-038)만 돌린다. 앱 빌드는 CI에서 하지 않는다.
  - 서버 배포는 저장소의 배포 스크립트로 한다. 스크립트가 rsync로 소스를 VM에 옮기고, VM에서 `docker compose up -d --build`를 실행한다. (D-048로 이미지 빌드 → 덤프 → 일회성 컨테이너 migrate → 서버 교체, `infra/deploy-remote.sh`) VM이 ARM이라 VM에서 직접 빌드하면 크로스 빌드가 필요 없고, 로컬에 Docker를 설치하지 않아도 된다.
- 근거:
  - Android 에뮬레이터 확인(TODO 4단계)에 어차피 Android Studio가 필요하다. 로컬 빌드는 횟수 제한과 대기가 없다.
  - 무료 Apple ID 설치는 7일마다 다시 설치해야 하고 푸시 권한도 없다. 가입 전에 실기기에서 얻는 이점이 그 관리 비용보다 작다.
  - EAS Update: 사용자가 선택했다. 재설치 없이 JS 수정이 반영된다. 대신 Expo 계정과 expo-updates 설정이 필요하다.
  - CI는 원격 저장소가 없어서 지금 둘 곳이 없다. 1인 개발이라 검증 단계의 `npm run check`가 먼저다. 레지스트리 방식은 재현성이 좋지만 CI가 먼저 있어야 한다.
- 주의: EAS Update 번들은 Expo 서버에 올라간다. 서버 접근 비밀 값을 빌드 환경 변수로 JS 번들에 넣으면 업데이트 번들에도 들어가므로, 비밀 값 전달 방식(TODO 3단계, D-036 후속)을 정할 때 함께 고려한다.
- 보충(2026-10-30): 가입 전에도 화면·제스처 실기기 확인용으로 무료 Personal Team 설치를 허용한다(평소 사용·푸시 확인은 여전히 가입 뒤). 무료 팀은 Push 권한을 서명하지 못해 `IOS_PERSONAL_TEAM=1`일 때 config plugin이 `aps-environment`를 뺀다(설치 7일 만료). `expo run:ios`를 `CI=1`로 돌리면 `-allowProvisioningUpdates`가 빠져 프로필을 만들지 못하므로 `xcodebuild -allowProvisioningUpdates` → `devicectl device install app`으로 설치하고, Metro는 `DEV_API_URL=http://<Mac LAN IP>:3000`으로 띄운다. `repo.reactnative.dev`(Maven Central도 큰 파일은 여기로 리다이렉트)가 막히면 `~/Library/Caches/ReactNative`의 tarball을 `HERMES_ENGINE_TARBALL_PATH`·`RCT_TESTONLY_RNCORE_TARBALL_PATH`로 넘긴다.
- 보충(2026-11-02): release 서명 키는 `~/.config/futureetp/android-release.jks`, 비밀번호는 같은 폴더 `android-release.properties`(권한 600)에 두고, `app.config.ts`의 `withReleaseSigning`이 CNG로 생성되는 `build.gradle`에 넣는다(파일이 없으면 release 빌드 실패, debug 키 서명 APK가 설치되는 것을 막음). Android 네이티브 라이브러리는 `withGradleBuildProperties`로 `arm64-v8a`만 넣는다(`reactNativeArchitectures`). 실기기와 Apple Silicon 에뮬레이터가 모두 arm64이고, 기본 4종(armeabi-v7a·arm64-v8a·x86·x86_64)이면 release APK가 180MB, arm64만이면 58MB다. x86_64 에뮬레이터·32비트 기기가 필요해지면 이 plugin을 고친다.
- 보충(2026-11-02, 설치 방식): Android 기기 설치는 Firebase App Distribution으로 한다. FCM용 Firebase 프로젝트(D-037)의 prod 앱에 `npm run distribute:android -w apps/mobile`(firebase-tools를 npx로 실행)로 올리고, 테스터 그룹 `owner`에 배포해 기기의 App Tester 앱으로 설치한다(USB·adb 없이 재설치 가능, 빌드 이력이 남음). 테스터 이메일은 저장소에 두지 않고 그룹 별칭만 쓴다. 템플릿 기본 gradle JVM(`-Xmx2048m -XX:MaxMetaspaceSize=512m`)이면 release 빌드의 expo-updates KSP가 `OutOfMemoryError: Metaspace`로 멈춰 `withGradleBuildProperties`에서 `org.gradle.jvmargs`를 `-Xmx4096m -XX:MaxMetaspaceSize=1024m`으로 올린다. `versionCode`는 1 그대로다(같은 값 재설치는 허용, JS 변경은 EAS Update).
- 보충(2026-11-03, 버전·배포 스크립트): App Tester에서 빌드를 구분하도록 `android.versionCode`를 `app.config.ts`에서 커밋 수(`git rev-list --count HEAD`, git이 없으면 1)로 정한다. main에서만 빌드해 단조 증가하고 따로 올려 커밋할 필요가 없다. fingerprint 기본 프리셋(`balanced`)이 `ExpoConfigVersions`를 빼므로 커밋이 늘어도 runtime version은 같다(추가 전후 Android fingerprint 동일 확인). 업로드는 루트 `npm run distribute:android -- [노트]`(`scripts/distribute-android.sh`)로 한다. 노트 기본은 앱 번들에 들어가는 `apps/mobile`·`packages/shared`를 마지막으로 바꾼 커밋이라 뒤에 붙은 docs 커밋을 가리키지 않고, APK가 그 커밋보다 오래됐으면 거부한다. 루트에 둔 이유는 `apps/mobile/package.json` `scripts`를 바꾸면 fingerprint가 바뀌어 설치된 빌드가 OTA를 못 받기 때문이다.
- 보충(2026-11-02, 원격 저장소·CI): 원격 저장소는 GitHub private `seyoun10/futureETP_ReactNative`다(2026-11-24 `futureETP`에서 이름 변경). push 전에 전체 이력에서 비밀 값 패턴과 `.env`·`google-services.json`·키 파일이 없음을 확인했다. CI는 `.github/workflows/check.yml`이 `main` push와 PR마다 `npm ci` → `npm run check`만 돌린다. clean clone에서 `.expo/types` 없이도 타입 검사가 통과한다. 저장소 생성과 push는 외부로 코드를 내보내므로 사용자가 직접 실행한다.
- 보충(2026-11-03, iOS prod 변형 직접 설치): Apple 가입 전에도 prod 변형 Release를 Personal Team으로 iPhone에 직접 설치해 쓴다(7일마다 재설치, 푸시는 여전히 가입 뒤). JS 번들이 앱에 들어가 Metro가 필요 없다. 순서는 `APP_VARIANT=production IOS_PERSONAL_TEAM=1 expo prebuild --clean --platform ios` → `pod install` → `xcodebuild -configuration Release -allowProvisioningUpdates DEVELOPMENT_TEAM=<팀 ID>` → 기기마다 `devicectl device install app`이다. 무료 팀 프로필에는 빌드 대상으로 쓴 적 있는 기기만 들어가므로, 처음 쓰는 기기는 `-destination 'platform=iOS,id=<UDID>' -allowProvisioningDeviceRegistration`으로 한 번 빌드해 등록한다. 등록이 안 된 기기에 설치하면 `0xe8008012`(This provisioning profile cannot be installed on this device)가 난다. 새 기기는 설정 > 일반 > VPN 및 기기 관리에서 개발자 앱을 신뢰해야 실행된다. 다른 작업과 겹치지 않도록 메인 트리의 dev 변형 `ios/`는 그대로 두고, prebuild·빌드는 별도 git worktree에서 한다.

## D-040: 디렉터리 구조 — apps/ + packages/ 모노레포, 공유 패키지는 API 계약만
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 3단계 첫 항목. 앱(Expo)·서버(Hono·배치)·공유 패키지를 한 저장소에서 npm workspaces로 관리한다(D-035). 계산은 모두 서버에서 미리 하고 앱은 조회만 한다(product.md). route 파일은 `app/` 아래에 얇게 두고 화면은 `app/` 밖 named export로 둔다(D-029). 서버는 VM에서 Docker로 빌드한다(D-039).
- 선택지
  - 최상위: `apps/` + `packages/` / 루트에 Expo 앱 + `server/`·`shared/` 하위 workspace
  - 공유 패키지 범위: API 계약만 / 계약 + 계산 순수 함수
- 결정:
  - 최상위는 `apps/mobile`(Expo), `apps/server`(API + 배치), `packages/shared`(공유), `infra/`(Compose·Caddyfile), `scripts/`(배포·1회성 적재)로 나눈다. 루트 `package.json`은 workspaces(`apps/*`, `packages/*`)와 `npm run check`만 둔다.
  - `packages/shared`에는 zod 응답 스키마, 공용 타입·enum, 푸시 문구 리소스만 둔다. 빌드 없이 TS 소스를 직접 export한다. 지수·롤 비중·이평선·이격도·분포·커브 계산은 `apps/server/src/calc`에 둔다.
  - 앱은 화면 단위 `features/`와 공용 계층(`components`·`charts`·`api`·`stores`·`theme`·`i18n`·`push`·`lib`)으로 나눈다. 서버는 역할 단위(`api`·`jobs`·`calc`·`sources`·`push`·`db`)로 나누고, `jobs`는 진입점만 두고 로직은 다른 계층을 호출한다.
  - 의존 방향은 mobile → shared, server → shared만 허용한다.
  - 세부 트리와 규칙은 `architecture.md` "디렉터리 구조"에 둔다.
- 근거:
  - Expo 공식 모노레포 가이드(https://docs.expo.dev/guides/monorepos/, 2026-10-27 확인)가 `apps/` + `packages/` 구조를 쓰고, `expo/metro-config`가 npm workspaces를 자동 지원한다. 루트에 앱을 두면 루트 `package.json`에 앱 의존성과 workspace 설정이 섞이고, 서버 Docker 빌드 문맥에 앱 파일이 들어간다.
  - 앱이 계산을 쓰지 않으므로 계산 코드를 공유 패키지에 두면 앱 번들 의존만 늘어난다. 공유는 앱·서버 사이의 계약(스키마·타입·문구)으로 충분하다.
- 후속(4단계 스캐폴딩 때 확인): `create-expo-app` 기본 템플릿의 route 폴더 위치(`app/` 또는 `src/app/`), 서버 실행 방식(Node 타입 스트리핑 / tsdown 번들)과 shared 소스 직접 참조 호환성, React Native 중복 설치 시 npm `overrides`.

## D-041: 레이어 구성 — 앱 4계층(route·UI·상태·데이터 접근), 서버는 조회 API와 배치를 분리
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 3단계. 디렉터리 구조(D-040), 서버 상태는 TanStack Query·표시 설정은 Zustand(D-030), route 파일은 재내보내기만(D-029). 계산은 모두 서버 배치가 미리 하고 앱은 조회만 한다(product.md).
- 선택지: 서버에 service·repository 계층을 따로 둠 / 진입점(api·jobs) → calc·sources·push·db로 바로 호출
- 결정:
  - 앱: route(`app/`) → 화면·컴포넌트(`features`·`components`·`charts`) → 상태(feature별 query·mutation hook, `stores`) → 데이터 접근(`api`: 엔드포인트 함수 + `fetch` 래퍼). 컴포넌트는 `fetch`를 직접 부르지 않고, 서버 데이터를 Zustand에 복사하지 않는다. 화면 일시 상태는 컴포넌트 상태로 둔다.
  - 서버: 진입점(`api` 라우트, `jobs` 배치)이 `calc`(순수 함수)·`sources`·`push`·`db`를 직접 조합한다. service·repository 계층은 두지 않는다. 조회 API는 계산하지 않고 배치가 저장한 값을 읽기만 한다. `calc`는 DB·네트워크·현재 시각에 의존하지 않는다.
  - 표와 세부 규칙은 `architecture.md` "레이어 구성"에 둔다.
- 근거:
  - 사용자 1명·화면 10개 규모라 계층을 더 나누면 파일만 늘어난다. 조회 API가 저장값을 읽기만 하므로 service 계층에 둘 로직이 없다.
  - 계산을 순수 함수로 분리하면 지수·이평선·분포 같은 핵심 로직을 DB 없이 Vitest로 검증할 수 있다(D-038). 현재 시각을 인자로 받으면 정산 대기·휴장 판정도 시각을 고정해 테스트할 수 있다.
- 변경(2026-10-27, D-046): 커브 조회만 원천값을 읽어 `calc` 함수를 부르는 예외를 둔다.
- 변경(2026-11-19): 앱 import 방향을 lint(`import/no-restricted-paths`, 루트 `eslint.config.mjs`)로 강제한다. feature끼리 import 금지(함께 쓰면 `components`·`api`·`lib`로 옮김), 하위 레이어(`api`·`components`·`lib`·`stores` 등) → `features`·`app` 금지, `features` → `app` 금지. 형제 저장소도 같은 방향을 각 플랫폼 검사로 강제한다(D-141).

## D-042: API 통신·에러 처리 규약 — 응답 봉투 + HTTP 상태, 앱에서도 zod 검증
- 날짜: 2026-10-27
- 상태: 확정 (`nextUpdateAt`의 휴장·정산 대기 값은 D-048)
- 맥락: TODO 3단계. CLAUDE.md는 응답을 `{ success, data, error }`로 잠정 규정했다. 앱 JS는 EAS Update로, 서버는 스크립트로 따로 배포해(D-039) 두 쪽 버전이 어긋날 수 있다. 오류는 다시 시도 화면, 장중 배치(15분) 뒤 자동 새로고침, 상단 기준 시각 줄이 필요하다(product.md, D-030 후속).
- 선택지
  - 응답 형태: 봉투 유지 + HTTP 상태 / 봉투 없이 HTTP 상태만
  - 앱 응답 검증: zod로 실행 중 검증 / 타입만 공유
- 결정:
  - 모든 응답은 `{ success: true, data } | { success: false, error: { code, message } }` 판별 유니언이고, HTTP 상태 코드도 맞춘다. 에러 코드는 shared enum(`UNAUTHORIZED`·`RATE_LIMITED`·`VALIDATION_FAILED`·`NOT_FOUND`·`INTERNAL`)이다. `message`는 로그용이고, 사용자 문구는 앱이 `code`를 i18n 키로 바꿔 만든다.
  - 앱 `fetch` 래퍼는 shared zod 스키마로 응답을 parse한다. 어긋나면 `AppError`(`SCHEMA_MISMATCH`)로 오류 화면을 보여 준다. 앱 전용 코드는 `NETWORK`·`TIMEOUT`·`SCHEMA_MISMATCH`다.
  - 경로는 `/v1` 접두사, 필드는 camelCase, 시각은 UTC ISO 8601, 거래일은 `YYYY-MM-DD`, 가격 등 수치는 JSON number(DB는 decimal)다.
  - A·C 조회 응답에 `freshness`(`asOf`·`tradeDate`·`delayed`·`marketState`·`nextUpdateAt`)를 넣는다. 앱은 `nextUpdateAt` + 1분에 다시 조회한다.
  - 재시도는 `NETWORK`·`TIMEOUT`·`INTERNAL`만 최대 2회, 타임아웃 15초.
  - 세부와 엔드포인트 초안은 `architecture.md` "API 통신 및 에러 처리 규약"에 둔다.
- 근거:
  - 봉투: 사용자가 선택했다. 래퍼가 성공·실패를 한 스키마로 파싱하고, 프록시(Caddy) 오류처럼 봉투가 아닌 응답은 HTTP 상태로 구분할 수 있다.
  - 앱 검증: 배포가 따로라 스키마가 어긋날 수 있다. 검증하지 않으면 화면 깊은 곳에서 `undefined` 오류로 드러나 원인을 찾기 어렵다. 봉 4,000개 규모는 zod 4로 부담이 작다.
  - 수치를 number로 보내는 이유: 앱은 계산하지 않고 표시만 한다(D-041). 표시 자릿수(최대 소수 3자리)에서 double 오차가 보이지 않는다.
  - `nextUpdateAt`을 서버가 주면 휴장·정산 대기·조기 마감 판단을 앱이 다시 할 필요가 없다.
- 후속: `UNAUTHORIZED` 화면 처리는 비밀 값 저장·교체 항목에서 정한다. 차트 구간 로딩·커브 캐시는 3단계 남은 항목에서 정한다.

## D-043: 환경 분리 — dev는 로컬 Mac, prod는 VM, 앱은 두 변형
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 3단계. 서버는 Oracle Always Free VM 1대(D-034), 로컬에는 Docker를 두지 않는다(D-039). 외부 소스 한도(Massive Basic 분당 5회 등)는 API 키 단위다(D-012). 평소에는 release APK를 쓰고 개발 중에는 개발 빌드를 쓴다(D-039). 앱 JS는 EAS Update로 배포한다.
- 선택지
  - dev 서버: 로컬 Mac / VM에 dev Compose 스택 추가 / dev 서버 없이 prod 사용
  - 앱: dev·prod 두 변형(다른 앱 ID) / 앱 ID 하나
  - dev 배치: 기본 꺼짐 + 수동 실행 / prod와 같은 스케줄
  - dev 데이터: prod 덤프 복원 / 적재 스크립트 재실행 / 시드 데이터만
- 결정(모두 사용자가 선택):
  - dev 서버는 로컬 Mac에서 Node와 로컬 Postgres로 돌린다. prod는 VM Compose 하나다. staging은 두지 않는다.
  - 앱은 `app.config.ts`의 `APP_VARIANT`로 dev(`.dev` 앱 ID, `futureETP Dev`)와 prod 두 변형을 만들어 한 기기에 함께 설치한다. 서버 주소는 변형별로 app config `extra`에 넣는다. dev 변형은 EAS Update를 받지 않는다.
  - dev는 스케줄러를 끄고(`SCHEDULER_ENABLED=false`) 작업 하나를 CLI로 1회 실행한다. 테스트는 fixture와 가짜 `sources`를 쓴다.
  - dev 데이터는 prod `pg_dump`를 복원해 채운다. 복원 뒤 `device`와 보류 알림을 비운다. 덤프 파일은 VM 밖 백업 사본을 겸한다.
  - 서버 설정은 `src/config.ts`에서 zod로 한 번 검증하고, dev·prod 차이는 모두 환경 변수로 준다. dev는 `apps/server/.env`, prod는 VM의 `infra/.env`(저장소·rsync 제외)다.
  - 세부는 `architecture.md` "환경 설정 분리 (dev / prod)"에 둔다.
- 근거:
  - 로컬 dev는 VM 무료 자원(2 OCPU·12GB)과 유휴 회수 판정에 영향을 주지 않고, 로컬 Docker도 필요 없다. 실기기는 같은 Wi-Fi에서만 dev 서버에 닿지만, 개발 빌드를 Metro로 쓰는 동안은 어차피 같은 망에 있다.
  - 두 변형으로 나누면 개발 빌드가 평소 쓰는 release 앱을 덮어쓰지 않는다. Expo 공식 app variant 방식이고(https://docs.expo.dev/build-reference/variants/, 2026-10-27 확인), 변형에 따라 이름·앱 ID만 바뀐다.
  - 소스 한도가 키 단위라 dev 스케줄이 돌면 prod 정산(약 40분)이 늦어지고 알림이 밀릴 수 있다.
  - prod 덤프를 복원하면 실제 데이터(봉 4,000개, 실제 분포)로 화면을 확인하고, 복원 절차도 함께 검증된다. `device`를 비우지 않으면 dev 서버가 prod 기기로 푸시를 보낼 수 있다.
- 후속: 기본 앱 ID와 prod 도메인(스캐폴딩·빌드 때), `eas update`의 환경 변수 읽기 방식 확인(스캐폴딩 때), DB 백업 주기·보관 위치(TODO 3단계 남은 항목).

## D-044: 서버 접근 키 — 첫 실행 때 QR·붙여넣기로 입력, SecureStore 저장
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 3단계(D-036 후속). 앱은 모든 요청에 Bearer 비밀 값을 보낸다. EAS Update 번들은 Expo 서버에 올라간다(D-039). D-042는 `UNAUTHORIZED` 화면 처리를 미뤘다. iOS 시뮬레이터에는 카메라가 없다.
- 선택지
  - 전달: 첫 실행 입력 + SecureStore / 빌드 환경 변수(`EXPO_PUBLIC_`)
  - 입력: 붙여넣기 / QR 스캔
- 결정:
  - 키는 앱 번들·app config·저장소에 넣지 않는다. 처음 실행할 때 B-b(접근 키) 화면에서 넣고, 서버에서 확인한 뒤 `expo-secure-store`에 저장한다.
  - 입력은 QR 스캔(사용자 선택)이 기본이고, 카메라를 쓸 수 없을 때를 위해 붙여넣기를 함께 둔다. QR 내용은 `futureetp-key:v1:<키>`, 키는 32바이트 난수 base64url이다. 키 생성·QR 표시는 `scripts/`의 스크립트가 한다.
  - `UNAUTHORIZED`면 앱은 B-b로 가서 오류를 보여 준다. 교체는 VM `infra/.env` 수정 → 서버 재시작 → 기기마다 새 QR을 읽는 순서다. 키는 하나만 받는다.
  - dev 변형만 `DEV_API_TOKEN`으로 입력을 건너뛸 수 있다(D-043).
  - 세부는 `architecture.md` "운영"과 `wireframes/screens.md` B-b에 둔다.
- 근거:
  - 번들에 넣으면 APK에서 뽑아낼 수 있고 Expo 서버의 업데이트 번들에도 남는다. 교체할 때마다 업데이트를 발행해야 하고, 이전 번들에는 옛 키가 그대로 있다.
  - 사용자 1명·기기 2대 안팎이라 교체 때 기기마다 다시 입력하는 수고가 작다. 그래서 두 키를 함께 받는 전환 기간은 두지 않는다.
  - QR은 43자 키를 폰에 옮기는 수고를 줄인다. 대신 `expo-camera`와 카메라 권한이 늘어난다. 붙여넣기는 iOS 시뮬레이터와 권한 거부 때의 대체 수단이다.

## D-045: 운영자 실패 알림과 백업 — 앱 운영 푸시 + Healthchecks.io, 매일 덤프 + Mac 수동 내려받기
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 3단계(D-034 후속, product.md 비공식 소스 위험). 서버는 VM 1대이고 유휴 회수 위험이 있다(D-034). 푸시 경로는 FCM 직접 연동이다(D-037). dev 복원은 prod 덤프를 쓴다(D-043).
- 선택지
  - 알림: 앱 푸시 + Healthchecks.io / 앱 푸시만 / 메일만
  - 백업 위치: Mac 수동 내려받기 / Oracle Object Storage(무료 Standard 10GB) / 둘 다
- 결정(모두 사용자가 선택):
  - 배치가 재시도까지 실패하면 앱으로 운영 알림을 보낸다. 같은 작업은 다시 성공할 때까지 거래일당 1회만 보낸다. 알림 설정·거부 시간을 따르지 않고, Android 알림 채널을 따로 둔다.
  - Healthchecks.io 무료 플랜(check 20개)에 스케줄 작업마다 check를 두고 시작·성공·실패 신호를 보낸다. 신호가 끊기면 메일이 온다.
  - `BACKUP` 작업이 매일 `pg_dump`로 덤프를 만들고 VM에 7개를 둔다. Mac의 스크립트가 주 1회 목표로 받아 8개를 둔다. 내려받기도 Healthchecks.io check로 감시한다.
- 근거:
  - 앱 푸시만으로는 서버나 VM이 멈춘 경우를 알릴 수 없다. 그런 경우가 회수·장애로 가장 피해가 큰 경우다. 외부 감시 서비스는 신호가 끊기는 것 자체를 감지한다. 무료 한도(20개)가 작업 수(7개 안팎)보다 넉넉하다(Capterra 요금표, 2026-10-27 확인).
  - 메일만 쓰면 SMTP 계정 관리가 늘고 서버 중단은 여전히 잡지 못한다.
  - Object Storage는 VM과 같은 Oracle 계정이라 계정 문제가 생기면 함께 잃는다. 일봉 원천은 다시 받을 수 있고 설정은 작아서 며칠치 손실은 감수할 수 있다. 덤프를 Mac에 받는 절차는 dev 복원과 같아 따로 관리할 것이 없다.
- 후속: 각 check의 cron 식·여유 시간은 배치를 구현할 때 정한다.

## D-046: 차트 데이터 로딩·데이터 보관·커브 — 전체 1회 로딩, 스냅숏 90일, 커브는 조회 시 calc 호출
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 3단계(product.md 차트 구간 로딩, data-model 보관 기간·커브 캐시). D-010은 커브를 저장하지 않고 조회할 때 만들기로 했다. D-041은 조회 API가 계산하지 않는다고 정해 두 결정이 충돌했다.
- 결정(사용자가 기본값 승인, 커브 방식 선택):
  - 차트 시계열은 전체를 한 번에 받고, 핀치·드래그로 추가 요청하지 않는다. 느리면 C-a 스파이크(D-032)에서 열 배열 응답으로 바꾼다. (D-104로 3년 단위 + 이어 받기로 대체)
  - 보관: `intraday_snapshot`·`index_snapshot` 90일, `alert_record`·`batch_run` 1년. `BACKUP` 작업이 덤프 뒤에 지운다.
  - 커브는 저장·캐시하지 않는다(D-010 유지). 커브 라우트만 원천값을 읽어 `calc` 커브 함수를 부른다(D-041 예외).
- 근거:
  - C-a 봉 4,000개는 압축 뒤 약 100KB다. 구간별로 받으면 이평선·밴드의 경계 처리와 캐시 키가 복잡해진다.
  - 장중 스냅숏은 하루 약 9,000행이라 90일이어도 약 80만 행이다. 30일과 용량 차이는 작고, 알림 판정을 되짚어 보기에 여유가 있다.
  - 커브는 기준일 하나에 약 600행만 읽으면 만들 수 있다. 미리 저장하면 16년치 백필과 정산 정정 때 재계산 경로가 늘어난다. 계산 코드가 `calc`에만 있어 테스트 방식(D-038)은 바뀌지 않는다.
- 변경(2026-10-29): 실데이터 C-a 응답(봉 4,125개)이 gzip 264KB로 가정의 2.6배였다. 주원인이 부동소수 끝자리라 열 배열 전환 대신 서버 응답에서 가격은 표시 자릿수+2, 이격도·꼬리 백분위(%)는 3자리로 반올림한다(gzip 124~134KB). rare-level·꼬리 백분위는 반올림 전 값으로 계산한다. 에뮬레이터(dev 빌드 Hermes)에서 JSON.parse + zod가 50~155ms라 행 객체를 유지하고 열 배열로 바꾸지 않는다.

## D-047: 3단계 교차 검증 정리 — 정산 순서, C 하단 탭, 달력 점검, 기기 UI 설정 persist
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: 3단계를 마친 뒤 문서 교차 검증에서 충돌을 찾았다.
  - 일일 정산은 약 40분 걸리는데(D-034) 정산 대기 해제를 18:45 CT로 적었다(D-022).
  - architecture는 C를 상단 탭으로, 와이어프레임은 하단 tab-bar로 그렸다. 상단 탭의 스와이프 전환은 차트 드래그·핀치와 충돌한다.
  - 거래일 달력은 사람이 입력하는데(D-035) 스케줄 배치로도 적혀 있어 그 작업이 할 일이 없었다.
  - 기간 버튼 선택은 기기에 기억하는데 Zustand persist 범위는 언어·등락 색뿐이었다(D-030).
  - `daily_bar.open_interest`는 2단계에서 정하기로 하고 미결로 남았다.
- 결정(사용자가 권장안 선택):
  - 일일 정산은 ① 당일 정산가·거래량(약 100건, 약 20분) 저장 → 계산 → 정산 대기 해제 ② 전일 정정 재확인(약 100건) 순서로 한다. 정정이 있으면 다시 계산한다. 장중 배치는 보통 19:00 CT부터 다시 돌고, 대기 중 터치의 감지 지연은 최대 약 2시간이다.
  - C의 tab-bar는 하단 탭이다. 스와이프로 탭을 바꾸지 않는다. C-d-a는 탭 밖 스택 화면이다.
  - 휴장일·조기 마감 입력은 `scripts/`로 한다. 스케줄 작업 `CALENDAR`는 매일 앞으로 60일 안에 `trading_day` 행이 비어 있으면 운영 알림을 보내는 점검만 한다.
    - 구현(2026-10-28): 휴장일은 행이 없어 날짜 단위로는 누락과 구분되지 않으므로, 60일이 걸친 연도마다 행이 하나라도 있는지 본다(입력이 연도 단위). 빠지면 작업 실패 → 운영 알림(`jobs/calendar.ts`). 거래일 수 점검은 두지 않는다(입력 때 연도 파일을 검증함, 사용자 확인 2026-10-28).
  - Zustand persist는 기기별 UI 설정(언어·등락 색·C-a/C-c 기간 선택)을 담는다. 서버 데이터는 넣지 않는다. (기간 선택은 D-107로 화면 상태로 옮김)
  - `daily_bar.open_interest`를 뺀다.
- 근거:
  - 정정은 드물고 당일 값은 화면·알림에 바로 쓰인다. 해제를 약 20분 앞당기면 한국 아침의 대기 구간이 줄어든다.
  - 하단 탭은 와이어프레임과 같고 차트 제스처와 겹치지 않는다.
  - 달력 입력 누락은 연말에 한 번 생기는 실수라 점검 작업이 잡는 편이 확실하다. 60일이면 CME 연간 공지 뒤 입력할 여유가 있다.
  - 미결제약정을 쓰는 기능이 없다. 필요해지면 컬럼을 추가하고 다시 적재한다.
- 영향: product.md 서버 배치·외부 연동·사용자 흐름(B-b 추가), architecture 라우트·jobs, data-model, tech-stack, CLAUDE.md.

## D-048: 3단계 교차 검증의 설계 공백 — 휴장 표시 값, 자동 새로고침, 운영 알림 기록, 달력 백필, 배포 마이그레이션, 시간대 경로, 지수 검증
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: D-047과 같은 교차 검증에서 정해지지 않은 동작 7개를 찾았다.
- 결정(모두 사용자가 권장안 선택):
  - 휴장·정산 대기 표시 값: 그 거래일 정산가가 있으면 정산가, 없으면 마지막 스냅숏이다. "마지막 정산가"로만 두면 16:00 CT 마감 뒤 정산 전(금요일 포함)에 그날 움직임이 사라지고 전일 값으로 되돌아간다. C-b의 D 값도 같은 규칙이다.
  - `nextUpdateAt`: 장중이 아니어도 다음 갱신 예상 시각을 준다. 정산 대기 중에는 일일 정산 ① 뒤 첫 장중 배치 완료 예상 시각이고, 아직 대기면 다음 주기로 미룬다.
  - 운영 알림 거래일당 1회는 `batch_run.ops_notified_at`으로 판단한다.
  - `trading_day` 과거 행(2010-06~)은 Databento 정산가가 있는 날짜로 만들고 `pandas_market_calendars`로 1회 대조한다. 과거 행은 세션·정지 시각을 비운다.
  - prod 마이그레이션은 배포 스크립트 단계(덤프 → 일회성 컨테이너로 migrate → 성공 시 서버 교체)로 한다. 서버 시작 때 자동으로 하지 않는다.
  - 시간대·언어는 `PATCH /v1/settings`로 올린다. `PUT /v1/devices`는 푸시 토큰이 있을 때만 부른다.
  - 지수 재현은 개발 단계에서 대표 ETP의 일일 수익률(NAV, 없으면 종가, 레버리지는 1x 환산)과 비교해 검증한다.
- 근거:
  - 정산 대기는 한국 아침(07~09시)이라 앱을 가장 자주 볼 때다. 이때 값이 되돌아가거나 자동 갱신이 멈추면 체감 품질이 크게 떨어진다.
  - 운영 알림 기록은 실패 실행 자체에 붙이면 테이블이 늘지 않는다.
  - 정산가가 있는 날이 곧 CME 거래일의 정의라, 실제 데이터로 백필하는 편이 라이브러리 규칙보다 정확하다. 과거에는 장중 판정이 없어 세션 시각이 필요 없다.
  - 배포 전 덤프와 마이그레이션 실패 시 교체 중단으로, 잘못된 마이그레이션이 서비스를 멈추지 않게 한다.
  - Apple 가입 전 iOS 시뮬레이터처럼 토큰이 없는 기기에서도 시간대가 서버에 올라가야 거부 시간이 맞다.
  - 공식 지수 일별 이력은 무료로 구하기 어렵고, ETP 일일 수익률은 이미 수집하는 소스(네이버·Yahoo)로 받을 수 있다. 실제로 사용자가 투자하는 대상과 비교하는 것이 서비스 목적에 맞다.
- 영향: product.md, wireframes/screens.md, architecture.md(freshness·엔드포인트·운영·배포), data-model.md(`batch_run`, `trading_day`), TODO 5단계.

## D-049: 월물 심볼 표준형과 소스별 변환
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: `contract.symbol`은 하나인데 소스마다 표기가 다르다. Yahoo는 `CLZ26.NYM`·`GCZ26.CMX`, Databento(Globex raw symbol)는 연도 1자리 `CLZ6`이고, Massive 형식은 가입 후 확인한다.
- 선택지: 소스별 심볼 컬럼을 `contract`에 둠 / 표준형만 저장하고 수집기에서 변환
- 결정: DB·API·화면은 표준형(루트 + 월 코드 + 연도 2자리, 예: `CLZ26`)만 쓴다. 소스별 표기는 `apps/server/src/sources`의 각 수집기가 변환 함수로 만든다. Databento의 연도 1자리는 계약 정의의 만기일로 연도를 정한다.
- 근거: 표기가 모두 규칙으로 정해져 컬럼을 두면 같은 정보를 소스 수만큼 중복 저장한다. 변환이 수집기 안에 있으면 소스를 바꿔도 DB가 바뀌지 않고, 변환 함수는 단위 테스트하기 쉽다.
- 영향: `data-model.md` `contract.symbol`, `architecture.md` 디렉터리 규칙.

## D-050: 스캐폴딩 1차 — Expo SDK 58, Node 26, route 폴더 `src/app/`, React 단일 설치, 앱 ID
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 4단계 스캐폴딩. D-028·D-032·D-040·D-043이 "스캐폴딩 때 확인"으로 미룬 항목 가운데 앱 쪽을 확인했다. 2026-10-27 기준 `expo` latest는 58.0.19(RN 0.88.0, React 19.3.0)다.
- 결정
  - Expo SDK 58, `create-expo-app` `default@sdk-58` 템플릿에서 예제 화면·웹 의존성(`react-dom`·`react-native-web`·`@expo/ui` 등)을 빼고 시작한다. 웹은 대상이 아니다.
  - Node: SDK 58 `expo`의 engines가 `^22.13.0 || ^24.3.0 || ^26.0.0 || >=27.0.0`이라 로컬 Node 26을 그대로 쓴다. `.nvmrc`는 `26`, 루트 `engines`는 `>=26.0.0`.
  - TypeScript: 앱은 템플릿이 고정한 `~6.0.3`을 쓴다(npm latest는 7.x지만 Expo가 SDK에 맞춰 정한 버전을 따른다). 서버·shared 버전은 서버 스캐폴딩 때 정한다.
  - route 폴더: 템플릿 기본값 `apps/mobile/src/app/`을 쓴다(architecture.md 초안의 `apps/mobile/app/`에서 바꿈). `@/` 별칭은 그대로 `src/`이고, default export 예외 범위는 `src/app/**`다.
  - React 중복: workspaces 설치에서 `@expo/devtools` 등의 optional peer `react`가 루트에 최신 19.3.1로 올라가고, 앱 안에는 고정 버전 19.3.0이 따로 설치됐다. 루트 `overrides`로 `react`·`react-native`를 앱 버전과 같게 고정했다.
  - victory-native: 43.0.1의 peerDependencies는 여전히 `react-native-skia`(>=2.15.1)를 가리킨다. 43.x는 고쳐지더라도 SDK 58의 Skia 2.14.0보다 높은 Skia를 요구한다. 42.0.1(peer: Skia `>=2.6.0 <3`, Reanimated `>=3.19.1`, RNGH `>=2`)은 SDK 58의 Skia 2.14.0·Reanimated 4.7.1·RNGH 3.3과 맞으므로 42.0.1로 고정한다. 설치는 C-a 스파이크 때 한다.
  - 기본 앱 ID: `io.github.seyoon.futureetp`(dev 변형은 `.dev`).
- 근거: 템플릿 기본 구조를 따르면 Expo 문서·도구(AGENTS.md, typed routes)와 경로가 어긋나지 않는다. React가 두 벌이면 런타임에 hook 오류가 난다.
- 검증: `tsc --noEmit`, `expo-doctor` 20/20, `expo export --platform android` 번들 생성 통과.
- 영향: CLAUDE.md Coding Conventions, `architecture.md` 디렉터리 구조·레이어 표, `tech-stack.md`. D-029·D-038·D-041 본문의 `app/`은 `src/app/`으로 읽는다.

## D-051: 서버 실행 방식 — Node 타입 스트리핑, 빌드 단계 없음
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 4단계 스캐폴딩, D-040 후속. 서버를 TS 그대로 실행할지(Node 26 기본 타입 스트리핑), 번들해서 실행할지(tsdown) 정하고, `packages/shared` TS 소스 직접 참조가 서버·앱 양쪽에서 되는지 확인한다.
- 선택지: Node 타입 스트리핑(`node src/main.ts`) / tsdown 번들 후 `node dist/main.js`
- 결정
  - 서버는 Node 타입 스트리핑으로 실행한다. dev는 `node --watch src/main.ts`, prod 컨테이너는 `node src/main.ts`. 빌드 단계와 번들러를 두지 않는다.
  - 서버·shared는 ESM(`"type": "module"`)이고, tsconfig는 `module`·`moduleResolution` `nodenext`, `allowImportingTsExtensions`, `erasableSyntaxOnly`, `verbatimModuleSyntax`, `noEmit`을 쓴다. 상대 import는 `.ts` 확장자를 붙이고, 타입만 가져올 때는 `import type`을 쓴다. TS `enum`·`namespace`·생성자 매개변수 속성은 쓰지 않는다(enum은 shared 상수 문자열, architecture.md API 규약과 같음).
  - 서버는 tsconfig `paths` 별칭을 쓰지 않는다(Node가 읽지 않음). 필요하면 `package.json` `imports`(`#/...`)를 쓴다.
  - shared는 `exports: { ".": "./src/index.ts" }`로 소스를 직접 내보낸다. 앱 tsconfig에 `allowImportingTsExtensions`를 추가했다(shared 안의 `.ts` 확장자 import 때문, 앱은 이미 `noEmit`).
  - TypeScript는 서버·shared도 앱과 같은 `~6.0.3`으로 맞춘다(npm latest 7.0.2). 한 저장소에 두 메이저가 섞이지 않게 하고, Expo가 7.x로 올릴 때 함께 올린다.
- 근거
  - Node 26은 타입 스트리핑이 기본(`process.features.typescript === 'strip'`)이라 별도 도구 없이 실행된다. 번들 단계가 없으니 Dockerfile·배포 스크립트가 단순하고 스택 트레이스가 소스 줄과 그대로 맞는다.
  - Node는 `node_modules` 아래 TS 파일의 타입 스트리핑을 거부한다(`ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING`). npm workspaces의 `node_modules/@futureetp/shared`는 `packages/shared`로 가는 심볼릭 링크이고 Node가 실제 경로로 풀기 때문에 동작한다.
- 검증(2026-10-27): 최소 골격(`packages/shared`의 zod 봉투 스키마, `apps/server/src/main.ts`)으로 `node src/main.ts` 실행, 서버·shared `tsc --noEmit`, 앱에서 shared import 후 `tsc --noEmit`·`expo export --platform android`(번들에 shared 포함) 통과. `--preserve-symlinks`로 실행하면 위 오류로 실패함을 확인했다.
- 주의: 서버 Dockerfile은 저장소 루트를 문맥으로 workspaces 구조 그대로 `npm ci`해서 shared를 심볼릭 링크로 둔다. shared를 `node_modules` 안으로 복사하거나 `--preserve-symlinks`를 쓰면 실행되지 않는다.
- 영향: `architecture.md` 디렉터리 구조 규칙, `tech-stack.md` Backend 행.

## D-052: 앱 변형 설정 — `app.config.ts`, 기본 production, 변형별 npm 스크립트, `eas update`는 `.env`를 읽지 않음
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 4단계 스캐폴딩, D-043 후속. `APP_VARIANT` 두 변형을 실제 설정으로 만들고, `eas update`가 로컬 `.env`를 읽는지 확인한다.
- 결정
  - `app.json`을 없애고 `apps/mobile/app.config.ts` 하나로 둔다. `APP_VARIANT`가 `development`가 아니면 모두 production이다.
  - dev 변형: 이름 `futureETP Dev`, ID `io.github.seyoon.futureetp.dev`, scheme `futureetp-dev`(두 앱이 같은 딥 링크를 가로채지 않게), `extra`에 `.env.local`의 `DEV_API_URL`·`DEV_API_TOKEN`. prod 변형 `extra`에는 서버 주소만 넣는다.
  - prod 서버 주소는 도메인 확정 전까지 `https://futureetp.invalid`로 둔다(첫 서버 배포 때 교체, D-036).
  - 앱은 `src/api/config.ts`에서만 `extra`를 읽는다. `DEV_API_URL`이 없으면 Android 에뮬레이터 `10.0.2.2`, iOS 시뮬레이터 `localhost`의 3000 포트를 쓴다(서버 `PORT` 기본값도 3000으로 맞춘다).
  - 앱 스크립트: `start`(dev), `prebuild:dev`·`prebuild:prod`(`--clean`), `android:dev`, `android:release`, `ios:dev`, `update:prod`. 빌드 스크립트는 매번 해당 변형으로 `prebuild --clean` 한 뒤 빌드해서 다른 변형의 네이티브 폴더가 남지 않게 한다. `expo start`도 dev 변형으로 띄운다(개발 빌드는 Metro가 주는 config를 쓰므로).
  - EAS Update 발행은 `eas update --channel production --environment production`이다. prod config는 `.env`·EAS 환경 변수 어느 것도 쓰지 않으므로 EAS `production` 환경에 변수를 둘 필요가 없다.
  - dev 아이콘 구분 표시는 아이콘을 만들 때 한다(지금은 이름만 다름).
- 근거
  - eas-cli 26.0.0 소스(`build/commands/update/index.js`): SDK 55 이상에서 `--environment`가 없으면 환경을 묻는다(비대화형이면 실패). `--environment`를 주면 EAS 서버의 그 환경 변수를 쓰고 `EXPO_NO_DOTENV=1`로 번들링해 로컬 `.env`·`.env.local`을 읽지 않는다. Expo 문서(https://docs.expo.dev/eas-update/environment-variables/, 2026-10-27 확인)도 `--environment`를 필수로 적는다.
  - 기본값을 production으로 두면 `eas update`처럼 변수가 없는 경로에서 dev 값이 prod 번들에 섞일 수 없다.
- 검증(2026-10-27): `expo config --type public`으로 두 변형의 이름·ID·scheme·`extra` 확인, prod 평가 때는 `.env.local`이 있어도 `devApiToken`이 빠짐. `prebuild:dev`(Android) 결과 `applicationId` `.dev`, 앱 이름 `futureETP Dev`, 평문 HTTP는 `debug`·`debugOptimized` 매니페스트에만 허용(release는 기본 차단). `prebuild:prod`(iOS) 결과 bundle ID 기본값, ATS는 Expo 기본(`NSAllowsArbitraryLoads` false, `NSAllowsLocalNetworking` true). 앱 `tsc --noEmit` 통과.
- 후속: expo-updates 설치·`eas init`(projectId)·`updates.url`·`runtimeVersion` 설정은 Expo 계정을 만들고 첫 release APK를 빌드할 때 한다(D-039).
- 보충(2026-11-02): Expo 개인 계정 `jungseyoon`(`owner`)에 프로젝트를 만들었다. 동적 config라 `eas init`이 projectId를 쓰지 못해 `app.config.ts`의 `EAS_PROJECT_ID`로 둔다. dev 변형은 `updates.enabled: false`(JS는 Metro). eas-cli는 의존성에 넣지 않고 `npx eas-cli@latest`로 실행한다.
- 영향: `architecture.md` 앱 변형 절.

## D-053: 서버 환경 변수와 마이그레이션 실행 — zod `config.ts`, 선택 키는 비워도 시작, 코드 `migrate()`, Postgres 18
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 4단계 스캐폴딩, D-043·D-048 후속. 서버 환경 변수 이름과 검증, Drizzle 마이그레이션 실행 방식(`drizzle-kit migrate` / 코드의 `migrate()`)을 정한다.
- 결정
  - 환경 변수(`apps/server/src/config.ts`): 필수 `NODE_ENV`(`development`·`production`), `DATABASE_URL`(postgres URL), `API_TOKEN`(32자 이상), `SCHEDULER_ENABLED`(zod `stringbool`). 기본값 `PORT` 3000, `LOG_LEVEL` info. 비워도 시작하는 것 `DATABENTO_API_KEY`·`MASSIVE_API_KEY`·`KRX_API_KEY`·`FCM_SERVICE_ACCOUNT_PATH`·`HEALTHCHECKS_PING_KEY`·`BACKUP_DIR`. 빈 문자열은 미설정으로 본다.
  - 선택 값이 없으면 그 값을 쓰는 작업이 실행될 때 실패한다(배치 실패 → 운영 알림, D-045). dev에서 가입하지 않은 소스 키 때문에 서버가 뜨지 않는 일을 막는다.
  - Healthchecks.io는 작업별 ping URL 대신 프로젝트 ping key 하나(`HEALTHCHECKS_PING_KEY`)와 slug URL(`https://hc-ping.com/<key>/<작업 이름>`)을 쓴다. check slug를 작업 이름의 소문자로 만든다(slug는 소문자·숫자·`_`·`-`만 허용, 예: `daily_settle`).
  - `parseConfig(env)`는 순수 함수로 두어 테스트하고, 모듈의 `config`는 import 때 검증해 실패하면 오류 목록(`z.prettifyError`)을 출력하고 exit 1 한다.
  - 마이그레이션: SQL 생성은 dev에서 `drizzle-kit generate`(`npm run db:generate -w apps/server`, 출력 `apps/server/drizzle/`, 커밋함)만 쓴다. 적용은 `src/db/migrate.ts`가 `drizzle-orm/node-postgres/migrator`의 `migrate()`로 한다(`npm run db:migrate`, `.env`가 있으면 읽음). prod 배포 스크립트는 새 이미지의 일회성 컨테이너에서 `node src/db/migrate.ts`를 실행한다(D-048).
  - 라이브러리: `drizzle-orm` 0.45.4(1.0은 RC라 안정판), `drizzle-kit` 0.31.11, 드라이버 `pg` 8.x(node-postgres).
  - Postgres major는 18로 한다. dev는 Homebrew `postgresql@18`(keg-only, `brew services`로 상시 실행, DB `futureetp`), prod Compose 이미지는 `postgres:18`, 서버 이미지의 `pg_dump`도 18(D-045).
- 근거
  - 코드 `migrate()`는 런타임 의존성(`drizzle-orm`·`pg`)만 써서 prod 이미지에 `drizzle-kit`(dev 도구, esbuild 포함)을 넣지 않아도 된다. 서버와 같은 `config`로 DB에 붙으므로 접속 설정이 한 곳이다.
  - Postgres 18은 2026-10-27 기준 최신 major(18.6)다. 새로 시작하는 프로젝트라 옮길 데이터가 없다.
- 검증(2026-10-27): 빈 환경·잘못된 값에서 항목별 오류와 exit 1, `.env.example` 값으로 정상 시작. 임시 테이블로 `db:generate` → `db:migrate` 적용, 재실행 시 중복 적용 없음(`drizzle.__drizzle_migrations` 1행). 확인 뒤 임시 테이블·마이그레이션 파일은 지웠다. 서버 `tsc --noEmit` 통과.
- 주의: `drizzle/` 폴더가 아직 없어서 첫 스키마를 generate하기 전에는 `db:migrate`가 실패한다. drizzle 1.0 정식판이 나오면 마이그레이션 폴더 구조가 바뀌므로 올릴 때 확인한다.
- 영향: `architecture.md` 서버 환경 변수·dev 표·prod 배포, `tech-stack.md` Backend 행.

## D-054: lint·format·test 설정 — 테스트 도구는 루트에 한 벌, 서버 테스트는 더미 환경 변수
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 4단계, D-038 후속. 서버 `config.ts`는 import 때 `process.env`를 검증하고 실패하면 exit 1 한다(D-053).
- 결정
  - Vitest 5.0.5는 루트 `devDependencies`에 한 벌만 둔다. 각 workspace는 `"test": "vitest run"` 스크립트만 갖는다.
  - 서버 `vitest.config.ts`의 `test.env`에 유효한 더미 값(`NODE_ENV`·`DATABASE_URL`·`API_TOKEN`·`SCHEDULER_ENABLED`)을 넣는다. `config`를 거쳐 import되는 모듈도 테스트할 수 있다. `parseConfig`는 인자로 받은 env만 검증하므로 테스트가 영향을 받지 않는다.
  - 루트 스크립트: `typecheck`(모든 workspace), `lint`(`eslint .`), `format`·`format:check`, `test`(`--if-present`), `check`(`typecheck` → `lint` → `format:check` → `test`).
  - ESLint는 9.39.5로 한다(D-038에 적은 10.x 아님). lint 도구는 모두 루트 `devDependencies`에 둔다.
  - ESLint 설정은 루트 `eslint.config.mjs` 하나다. `eslint-config-expo/flat`의 각 항목에 `basePath: 'apps/mobile'`을 붙여 React·Hooks·import 규칙을 앱에만 건다. import resolver에는 `apps/mobile/tsconfig.json`을 지정한다(루트에서 실행하면 `@/` 별칭을 못 푼다).
  - 모든 `.ts`·`.tsx`에 `typescript-eslint` `recommendedTypeChecked`(`projectService`)를 건다.
  - default export 금지는 `import/no-default-export` 대신 ESLint 기본 규칙 `no-restricted-exports`(`restrictDefaultExports`)로 건다. 예외는 `apps/mobile/src/app/**`와 `*.config.*`(도구가 default export를 요구)다.
  - Prettier: `singleQuote`, `printWidth` 100. `eslint-config-prettier`를 마지막에 둬서 서식 규칙이 겹치지 않게 한다. `*.md`는 포맷하지 않는다.
  - `app.config.ts`는 `process.env`를 `Partial<Record<string, string>>`로 받아 읽는다.
  - pre-commit: `husky` 9.1.7(`prepare` 스크립트) + `lint-staged` 17.6.0. `.husky/pre-commit`은 `npx lint-staged`만 실행한다. `.lintstagedrc.json`: 코드(`ts`·`tsx`·`js`·`mjs`·`cjs`)는 `eslint --fix --max-warnings=0 --no-warn-ignored` → `prettier --write` 순서, `json`·`yml`·`yaml`·`css`는 `prettier --write`만. 타입 검사·테스트는 넣지 않는다(D-038).
  - 앱 테스트: `jest-expo` 58.0.12(jest 30.5) + `@testing-library/react-native` 14.1.0 + `test-renderer` 1.3.0 + `@react-native/jest-preset` 0.88. 모두 앱 `devDependencies`, 설정은 앱 `package.json`의 `"jest": { "preset": "jest-expo" }`. 앱 tsconfig에 `"types": ["jest"]`를 둔다.
  - RNTL 14의 `render`는 Promise를 반환하므로 `await render(...)`로 쓴다. 매처(`toBeOnTheScreen` 등)는 RNTL을 import하면 자동 등록된다.
- 근거
  - ESLint 10: `eslint-config-expo` 58이 쓰는 `eslint-plugin-react` 7.37.5(peer `^9.7`까지)와 `eslint-plugin-import` 2.32.0(peer `^9`까지)이 ESLint 10을 지원한다고 선언하지 않았고, Expo CLI(`expo lint`)도 `eslint@^9.0.0`을 설치한다(2026-10-27 확인). 두 플러그인이 10을 지원하면 올린다.
  - 루트 설정 하나면 lint-staged가 루트에서 바뀐 파일을 한 번에 넘길 수 있다. ESLint 9는 설정 파일을 실행 위치(cwd) 기준으로 찾아서, workspace별 설정을 두면 루트 실행 때 읽히지 않는다.
  - `no-restricted-exports`는 플러그인 없이 서버·공유 패키지에도 같은 규칙을 걸 수 있다. `eslint-plugin-import`는 Expo 설정을 통해 앱에만 들어온다.
  - Markdown: 문서의 ASCII 와이어프레임·표를 Prettier가 다시 쓰면 손으로 맞춘 정렬이 깨질 수 있다.
  - `expo-modules-core`가 `process.env` 값을 `any`로 선언해서(`[key: string]: any`) 타입 기반 규칙(`no-unsafe-assignment`)에 걸린다.
  - jest-expo 설치: `npx expo install ... -- -D`가 SDK가 아는 패키지(`jest`·`jest-expo`·`@types/jest`)를 `dependencies`에 넣어서 `devDependencies`로 옮겼다. `jest-expo`가 `test-renderer` 1.3.0을 고정하므로 같은 버전으로 맞추고 `npm dedupe`로 한 벌만 남겼다(렌더러가 두 벌이면 RNTL과 preset이 다른 인스턴스를 쓸 수 있다).
  - lint-staged: 같은 파일에 ESLint와 Prettier를 서로 다른 glob으로 걸면 동시에 실행되어 서로 덮어쓸 수 있어 한 glob 안에서 순서대로 실행한다. `--no-warn-ignored`는 무시 대상 파일이 스테이징됐을 때 경고로 커밋이 막히지 않게 한다.
  - TypeScript 6은 `types` 기본값이 `[]`라 `@types/*`가 자동으로 포함되지 않는다.
- 근거(Vitest): workspace마다 vitest를 설치하면 npm이 peer인 `vite`를 workspace 아래에 중첩 설치하고 루트에 hoist된 `@vitest/mocker`가 찾지 못해 시작 오류가 난다(npm 11.20, 2026-10-27 확인). 루트 한 벌이면 중복도 없다.

## D-055: 네이티브 개발 환경 — Android는 Zulu JDK 17·명령줄 SDK·API 36 Play 에뮬레이터, iOS는 Homebrew CocoaPods
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 4단계, D-039 후속. Android 로컬 빌드와 에뮬레이터 실행에 JDK·Android SDK가 필요하다. 로컬은 M1 Pro(arm64).
- 결정
  - JDK: Azul Zulu 17(`brew install --cask zulu@17`, 17.0.21). Android Studio: `brew install --cask android-studio`(2026.2.1).
  - SDK 위치는 Android Studio 기본값 `~/Library/Android/sdk`. 첫 실행 마법사 대신 명령줄 도구(cmdline-tools 21.0, `cmdline-tools/latest`)의 `sdkmanager`로 설치한다: `platform-tools` 37.0.1, `emulator` 37.2.12, `build-tools;37.0.0`, `platforms;android-37.0`, `ndk;27.1.12297006`, `system-images;android-36;google_apis_playstore;arm64-v8a`. CMake 3.22.1은 첫 Gradle 빌드가 자동 설치했다.
  - 에뮬레이터: AVD `Pixel_API_36`(pixel_8, API 36 Google Play 이미지).
  - 셸(`~/.zshrc`): `JAVA_HOME`(zulu-17), `ANDROID_HOME`, `PATH`에 `emulator`·`platform-tools`·`cmdline-tools/latest/bin`.
- 근거
  - RN 0.88 Gradle 플러그인이 `jvmToolchain(17)`을 쓰고, Expo 문서(2026-10-27 확인)가 Zulu 17을 권장한다.
  - RN 0.88 `libs.versions.toml`이 compileSdk 37·Build-Tools 37.0.0·targetSdk 36·NDK 27.1.12297006·AGP 9.2.1이다. Expo 문서는 아직 Platform 36만 안내해서 37을 따로 설치했다.
  - Play 이미지: FCM 푸시(D-037) 테스트에 Google Play 서비스가 필요하다. 이미지 API는 targetSdk(36)에 맞춘다.
  - 명령줄 설치는 버전을 정확히 고르고 기록할 수 있다. Android Studio는 같은 SDK 위치를 쓰므로 나중에 열어도 그대로 인식한다.
- 검증(2026-10-27): `npm run android:dev -w apps/mobile` 첫 빌드 5분 52초(Gradle 9.4.1) 성공, dev 변형(`io.github.seyoon.futureetp.dev`) 설치·실행, JS 번들 실행(`Running "main"`, Fabric) 확인, 크래시 없음.
- 참고: prebuild가 `apps/mobile/.gitignore`(`expo-env.d.ts`)를 만들어 함께 커밋한다(지우면 다시 생긴다).
- iOS 시뮬레이터(같은 날 추가): Expo prebuild가 `pod install`을 실행하므로 CocoaPods 1.17.0을 Homebrew로 설치했다(시스템 Ruby 2.6에 gem 설치는 피함). Xcode 27.1, 시뮬레이터 iPhone 17(iOS 27.1)에서 `npm run ios:dev -w apps/mobile -- --device "iPhone 17"`로 빌드 성공, Pod 110개, dev 변형 설치·JS 번들 실행 확인, 크래시 없음.

## D-056: C-a 차트 스파이크 결과 — Victory Native XL 유지, y 맞춤·x축·범위 제한은 직접 구현
- 날짜: 2026-10-27
- 상태: 확정 (핀치 손동작·햅틱 촉감은 수동 확인 대기, 실기기 성능은 기기 설치 때 재확인)
- 맥락: TODO 5단계 첫 작업, D-032 검증 항목 5개. 스파이크 화면은 `apps/mobile/src/features/chart-spike/`(dev route `futureetp-dev://dev/chart-spike`, 시드 고정 합성 일봉 4,000개). (스파이크 코드는 C-a 본 구현 뒤 삭제, b73cd21)
- 결과
  - log 축: 통과. `axisOptions.axisScales.yAxisScale: 'log'`. 꼬리는 `wickStrokeWidth={0}`(Skia 헤어라인)이라 변환 행렬로 확대해도 1px로 유지된다.
  - x축만 핀치·드래그: 통과. `transformConfig`의 `dimensions: 'x'`. 단 라이브러리에 범위 제한이 없어 직접 넣었다(축소는 '전체'까지, 확대는 최소 20봉, 이동은 데이터 시작~끝).
  - 보이는 봉 기준 y 자동 맞춤: 라이브러리 기능은 없지만 구현 가능. 행렬이 바뀔 때마다 UI 스레드 `useAnimatedReaction`이 보이는 봉의 고가·저가 픽셀로 y 배율·이동을 다시 써 넣는다(`fitTransform`). log 축도 픽셀 공간에서는 선형이라 배율·이동만으로 맞는다. 봉 4,000개 순회 비용은 측정에서 차이가 없었다.
  - 봉 4,000개 성능: 통과(에뮬레이터 기준). 아래 측정.
  - 십자선 스냅 햅틱: 통과. `useChartPressState` + `chartPressConfig.pan.activateAfterLongPress`(300ms). 십자선은 press 위치(변환 전 좌표)를 행렬로 바꿔 UI 스레드 파생값으로만 그린다. `matchedIndex`가 바뀔 때 `expo-haptics` `selectionAsync`를 부른다(호출 횟수로 확인, 촉감은 실기기 필요).
- 직접 구현이 필요한 것(본 구현에 반영)
  - x축: 라이브러리 x축 라벨은 y 스케일 도메인 하단에 놓여서 y를 다시 맞추면 화면 밖으로 밀린다. x축은 끄고(`font: null`) 보이는 봉의 월 경계로 눈금을 고르는 Skia 레이어로 그린다(`monthTicks`, 1월은 연도).
  - y축도 끄고 직접 그린다(`YAxisLayer`). 라벨마다 십자선 라벨과 겹치는지 따로 판정해야 해서다. 눈금은 기본 y 스케일(log)을 보이는 가격 범위로 복사해 `ticks(6)`으로 고르고, 소수 자릿수는 눈금 간격에 맞춘다. victory-native가 노출하는 d3 스케일 타입을 쓰려면 `@types/d3-scale`(dev)이 필요하다.
  - 축 라벨 색과 겹침: 기본 눈금 텍스트는 회색(`#9e9e9e`). 십자선은 흰 점선 + 흰 박스·검은 글자 라벨로 구분한다(노랑·등락 색·보라는 용도가 정해져 있어 피함). 십자선 라벨과 겹치는 기본 눈금 텍스트는 UI 스레드 파생값(opacity)으로 숨긴다(격자선은 유지). rare-level·현재가·이평선 라벨도 같은 규칙(기본 눈금과 다른 색, 겹치면 기본 눈금 텍스트를 숨김)을 C-a 본 구현에서 적용한다.
  - 한글: Skia `matchFont`는 시스템 글꼴 대체(fallback)를 하지 않아 '월' 같은 한글이 □로 나온다. 차트 글자는 한글 글꼴을 번들해 `useFont`로 쓰거나 Skia Paragraph를 쓴다(본 구현 때 결정).
  - 십자선 유지·숨김: `press.isActive`는 손을 떼면 false라, 표시 여부를 별도 공유 값으로 두고 길게 누르면 켠다. 숨김은 `customGestures`의 탭 제스처로 하며, 길게 누르기·드래그와 Race라 그 제스처가 이기면 숨기지 않는다. victory-native 42의 `customGestures` 타입은 RNGH 3의 새 `ComposedGesture`를 가리키지만 런타임은 legacy `Gesture.Race`라서 타입만 변환한다.
  - '전체'(k=1)에서 드래그하면 제스처가 x를 바꾸고 보정이 되돌리는 쓰기 충돌로 FPS가 47~55로 떨어진다. 본 구현에서는 k=1이면 이동 제스처를 막는다.
- 성능 측정(디버그·release 빌드 같은 경향, UI 스레드 `useFrameCallback` 1초 평균, adb 스와이프 연속 입력)

  | 조건 | 드래그 중 FPS |
  |---|---|
  | 12M·4Y(데이터 4,000봉) | 57~60 |
  | 봉 500개 / y 맞춤 끔 | 57~60 (차이 없음) |
  | '전체' 드래그 | 47~55 (위 쓰기 충돌) |
  | 정지 | 60 |

- 주의: 에뮬레이터 `Pixel_API_36`은 기본이 `hw.gpu.enabled=no`라 SwiftShader(CPU 렌더링)로 돈다. 이때는 무엇을 하든 다시 그릴 때 약 25~30fps로 묶여 차트 성능을 잴 수 없다. 성능을 볼 때는 `emulator -avd Pixel_API_36 -gpu host`로 띄운다(M1 Pro GPU, `dumpsys SurfaceFlinger`의 GLES가 Apple이면 정상).
- 근거: 검증 항목 5개가 모두 라이브러리 위에서 해결됐고, 직접 구현한 부분(y 맞춤·x축·범위 제한·십자선)도 같은 기반(Skia·Reanimated·Gesture Handler)이라 D-032의 자체 구현 전환은 필요 없다. D-046의 열 배열 전환은 스파이크가 합성 데이터라 판단하지 못했다. API 연동 때 실제 응답으로 파싱 시간을 재서 정한다.
- 보충(2026-10-30, iPhone 14 Pro 확인): 핀치·드래그는 라이브러리 것을 끄고 `useChartViewport`에서 직접 만든다. 라이브러리 핀치는 손가락 가운데를 변환 전 좌표로 써서 확대된 상태에서 고정점이 어긋나고, 함께 도는 드래그가 행렬을 덮어써 시점이 튀었다. 핀치는 시작 때 손가락 가운데 날짜를 손가락 가운데에 두고(`pinchTransform`), 십자선이 보이는 동안은 드래그를 끄고 길게 누르기 없이 끌면 십자선이 따라온다.
- 보충(2026-11-23, iPhone 14 Pro 확인): 핀치하다 두 손가락을 댄 채 멈추면 십자선이 켜졌다. victory 십자선 Pan(`activateAfterLongPress`)은 손가락 수 제한이 없고(`chartPressConfig`에 `maxPointers` 없음), `Gesture.Race`인데도 iOS에서 핀치에 취소되지 않았다. `useChartViewport`가 핀치 시작 때 `pinchedInTouch`를 켜고 새 터치(십자선 지우기 탭의 `onBegin`)에서 끄며, 켜진 동안은 십자선 켜기·봉 스냅(햅틱·상세 박스)을 무시한다.

## D-057: 5단계 개발 순서와 개발 전략 — 서버·calc 먼저, 단일 세션 + 최소 harness
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5단계 세부 항목 정리. TODO에 후보로 적어 둔 "harness, agent-teams(frontend, backend, db, review, test) 구성"을 함께 정했다.
- 결정
  - 순서: 서버 기반 → calc(명세를 테스트로 먼저) → 일일 정산 흐름(가짜 소스) → 실데이터 적재·검증 → 화면별 수직 슬라이스(API + 화면) → 장중 배치 → 알림 → ETP → 운영·첫 배포. 앱 공통 기반은 실데이터 적재를 기다리는 동안 병행한다. 단위 작업 목록은 `TODO.md` 5단계.
  - 개발 전략: 메인 세션 하나가 구현한다. 서브에이전트는 두 곳에만 쓴다. ① calc 테스트를 구현과 따로 product.md 계산 정의만 보고 작성(구현과 같은 해석 오류가 테스트에 옮겨지는 것을 막음) ② 단계(5-x)가 끝날 때 `/code-review`.
  - harness: 기존 `npm run check`·pre-commit에 Claude Code Stop hook 하나를 더한다(`.claude/hooks/typecheck-changed.sh`). 턴이 끝날 때 커밋 전 변경에 TS 파일이 있는 workspace만 타입 검사하고, 실패하면 오류를 돌려줘 고치게 한다. workspace당 1~2초다.
- 근거
  - 화면은 배치가 계산해 둔 값을 읽기만 하므로(D-041) calc 정확성과 실데이터 검증이 먼저 끝나야 화면을 의미 있게 확인할 수 있다. 가짜 데이터로 화면을 먼저 만들면 응답 형태를 나중에 고칠 가능성이 크다.
  - agent-teams 5역할은 기각: 사용자 1명·단위 작업 순차 커밋이라 병렬로 돌릴 일이 거의 없고, 에이전트마다 문서 맥락을 다시 읽어 비용이 크며, 역할 간 넘겨주기에서 결정 기록과 코드가 어긋날 위험이 있다.

## D-058: DB 물리 타입 — enum은 text + TS 타입, 가격은 numeric(number로 읽음), 분포 배열만 double, snake_case 자동 변환
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-1 DB 스키마. `data-model.md`가 미룬 물리 타입(enum·decimal·배열·JSON)과 Drizzle 작성 방식을 정한다.
- 결정
  - enum 값(`commodity_code`·`basis`·`window` 등)은 Postgres enum 대신 `text` + Drizzle `text({ enum })` TS 타입으로 둔다. 값 목록은 API에도 나가는 것은 `@futureetp/shared`의 `domain.ts`, 서버 전용(소스·작업 이름·배치·알림 상태)은 `apps/server/src/constants.ts`의 상수 배열이다. DB 제약은 `app_settings`(단일 행, 거부 시간 범위·30분 단위·시작≠종료)에만 건다.
  - 가격·비중·이평선·이격도는 `numeric`(정밀도 지정 없음)으로 저장하고 Drizzle `mode: 'number'`로 읽는다. `rare_level`은 `numeric(3,1)`. `disparity_distribution.sorted_values`만 `double precision[]`이다(계산 결과이고 원자재·기준값·이평선·N마다 수천 개라 크기·속도 우선).
  - 날짜(`trade_date` 등)는 `date`를 `'YYYY-MM-DD'` 문자열로, 시각은 `timestamptz`로 읽는다. `roll_rule.params`·`index_snapshot.disparity_by_ma`는 `jsonb`, `active_month_rule.months`는 `integer[]`, id는 `uuid`(`gen_random_uuid()`).
  - 컬럼 이름은 Drizzle `casing: 'snake_case'`로 자동 변환한다(`client.ts`·`drizzle.config.ts` 둘 다 설정). `window` 컬럼은 Postgres 예약어라 직접 쓰는 SQL에서는 따옴표가 필요하다.
  - `app_settings` 기본 행은 커스텀 마이그레이션(`0001_app_settings_row.sql`, 값은 컬럼 기본값)으로 만든다. `commodity` 시드는 5-1 시장 기준 데이터에서 한다.
  - 작업 이름은 `data-model.md`의 `DAILY_SETTLE`·`INTRADAY`·`DEFERRED_PUSH`·`ETP`·`CALENDAR`·`BACKUP`으로 통일한다(TODO의 `DEFERRED_SEND`·`ETP_LIST` 표기 정정).
- 근거
  - Postgres enum은 값 추가는 쉽지만 삭제·이름 변경이 어렵고, 값 검증은 이미 API(zod)·calc에서 한다. 단일 사용자라 DB 제약으로 막을 동시 쓰기 경로도 거의 없다. 설정 행만은 앱 입력이 직접 들어가므로 제약을 둔다.
  - `numeric`을 문자열로 읽으면 calc 전에 매번 변환해야 한다. 가격 소수 자릿수(최대 3자리)와 double 정밀도(15~17자리)로 보아 읽을 때 number 변환의 오차는 표시·계산에 영향이 없고, 저장은 정밀 decimal이라 원천값은 그대로 남는다.
- 영향: `data-model.md`(물리 타입 메모), `apps/server/src/db/schema.ts`, TODO 작업 이름.

## D-059: Hono 앱 골격 — 에러 코드 shared enum, IP별 인증 실패 제한(15분 10회), 상수 시간 토큰 비교
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-1 Hono 앱 골격. D-036은 "틀린 요청에 횟수 제한"만 정했고 기준(키·횟수·기간)과 클라이언트 IP를 읽는 방법은 정하지 않았다.
- 결정
  - 구조: `apps/server/src/api/app.ts`의 `createApp({ token, authFailureLimit?, now?, clientIp? })`가 Hono 앱을 만든다(테스트는 `app.request`, 시각·IP 주입). `main.ts`는 `@hono/node-server`의 `serve`만 한다. 2026-10-27 npm 기준 `hono` 4.13.14(5.0은 RC), `@hono/node-server` 2.1.5.
  - 봉투: 라우트는 `ok(c, data)`로 응답하고, 실패는 `ApiException(code, message)`을 던진다. `onError`가 봉투로 바꾸고, Hono `HTTPException` 4xx는 `VALIDATION_FAILED`, 그 밖은 로그만 남기고 `INTERNAL`이다. `notFound`도 봉투다. 에러 코드는 shared `API_ERROR_CODES`이고 `errorSchema.code`도 이 enum으로 검증한다.
  - 인증: `/v1/health`만 인증 없이 열고, 그 밖의 `/v1/*`(없는 경로 포함)는 Bearer 검사가 먼저다. 인증 없이 없는 경로를 부르면 404가 아닌 401이라 경로 존재가 드러나지 않는다. 토큰은 양쪽 SHA-256 다이제스트를 `timingSafeEqual`로 비교한다(길이도 드러나지 않음).
  - 횟수 제한: IP별로 첫 실패부터 15분 안의 인증 실패를 메모리에 센다. 10회에 닿으면 그 창이 끝날 때까지 그 IP의 모든 요청(맞는 토큰 포함, health 제외)이 `429 RATE_LIMITED`다. 서버 재시작 때 초기화된다.
  - health: DB에 `select 1`을 보내 확인한다(`createApp`의 `checkDb`, 서버는 `db/client.ts`의 `pingDb`). 실패하거나 3초를 넘기면 로그를 남기고 `500 INTERNAL`(`Database unavailable`)이다. `pg` 풀은 기본 연결 타임아웃이 없어 시간 제한을 둔다. 배포 스크립트가 서버 교체 뒤 DB 연결까지 한 번에 확인할 수 있다.
  - 클라이언트 IP: `X-Forwarded-For`의 가장 오른쪽 값, 없으면 소켓 주소다. Caddy는 `trusted_proxies`를 두지 않으면 이 헤더를 실제 클라이언트 IP로 덮어쓰므로 위조할 수 없다. 서버 포트는 Caddy에만 열어야 한다(D-036).
- 근거
  - 토큰이 32바이트 이상이라 추측 공격은 사실상 불가능하다. 제한의 목적은 스캐너 소음과 부하를 줄이는 것이라 메모리 계수기로 충분하다(프로세스 하나, D-034).
  - 전역 계수기는 공격자가 사용자 본인까지 막을 수 있어 IP별로 센다. 막힌 IP에서 맞는 토큰을 통과시키면 막힌 동안에도 맞았는지 알 수 있어 모두 막는다. 사용자 본인 IP가 막혀도 15분 뒤 풀리고, 모바일 망은 IP가 자주 바뀐다.
- 영향: `docs/architecture.md`(API 규약), `packages/shared/src/envelope.ts`, `apps/server/src/api/`.

## D-060: 배치 러너 — 시도마다 `batch_run` 행, 재시도 간격은 작업별, 트리거 순서로 D-026 보장, CLI는 재시도 없음
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-1 배치 러너. 문서는 "실패 시 1회 재시도"·작업 시각(D-019, D-034)만 정했고, 재시도 간격, 기록 방식, 같은 시각 작업의 순서(D-026), 겹침·중단된 실행 처리, `CALENDAR`·`BACKUP` 시각은 정하지 않았다.
- 결정
  - 구조: `apps/server/src/jobs/runner.ts`의 `runJob(job, handler, { store, maxAttempts, retryDelayMs, scheduledAt?, asOf? })`를 스케줄러(`scheduler.ts`)와 CLI(`cli.ts`)가 같이 쓴다. 작업은 `JobHandler(ctx)`이고 `ctx.now`(기준 시각)를 받고, 처리한 CME 거래일을 알면 `ctx.tradeDate`에 채운다. 구현된 작업만 `handlers.ts`의 `JOB_HANDLERS`에 등록한다. `batch_run` 접근은 `BatchRunStore` 인터페이스로 주입한다(테스트는 메모리 구현).
  - 기록: 시도마다 행 하나(`attempt` 1, 2). 시작 때 `RUNNING`으로 넣고 끝날 때 `SUCCESS`/`FAILED`·`finished_at`·`trade_date`·`error`(메시지)를 채운다. 마지막 시도의 `FAILED`가 최종 실패(운영 알림 대상, 5-8·5-10에서 연결)다.
  - 재시도: 스케줄 실행은 최대 2회 시도. 간격은 `DAILY_SETTLE` 15분(소스 반영이 늦을 때, D-019), `INTRADAY`·`DEFERRED_PUSH` 1분(다음 주기가 곧 옴), `ETP`·`CALENDAR`·`BACKUP` 10분. (D-071로 `SETTLE_REVISION` 15분 추가, D-101로 `DAILY_SETTLE` 5분)
  - 일정(croner, 작업별 IANA 시간대): `DAILY_SETTLE` 평일 18:30 CT, `INTRADAY` 15분, `DEFERRED_PUSH` :00/:30 CT, `ETP` 08:30 KST, `CALENDAR` 16:15 CT, `BACKUP` 16:30 CT(16:00~17:00 CT 일일 정지 시간). 휴장 판단은 각 작업이 한다. (`DAILY_SETTLE`은 D-101로 평일 16:05 CT)
  - 순서: 트리거 하나에 작업 목록을 두고 적힌 순서대로 차례로 실행한다. :00/:30은 `[DEFERRED_PUSH, INTRADAY]` 한 트리거라 지연 발송이 장중 판정보다 먼저다(D-026). `INTRADAY`의 :15/:45는 따로 둔다.
  - 겹침: 같은 작업이 실행 중(재시도 대기 포함)이면 이번 차례는 로그만 남기고 건너뛴다. `batch_run` 기록 자체가 실패하면(DB 중단) 로그만 남기고 다음 차례에 다시 돈다.
  - 중단된 실행: 스케줄러 시작 때 `RUNNING`으로 남은 행을 `FAILED`(`Interrupted by server restart`)로 닫는다. 프로세스가 하나라 이 시점의 `RUNNING`은 모두 이전 프로세스의 것이다(D-034).
  - CLI: `npm run job -w apps/server -- <작업 이름> [기준 시각]`. 기준 시각은 오프셋이 있는 ISO 형식이고 `ctx.now`가 된다(`started_at`은 실제 시각, `scheduled_at`은 비움). 1회만 시도하고 실패하면 종료 코드 1이다. 등록되지 않은 작업은 기록 없이 종료한다.
  - `croner` 10.0.1. 2026-10-27 기준 최신은 11.0.0(2026-10-26 출시, 하루 지난 major)이라 10.x를 쓰고, 안정되면 올린다.
    - 2026-11-30 보충: 11.0.1로 올렸다(11.0.0 출시 34일, D-130 기준 30일). 쓰는 API(`timezone`·`currentRun()`·`nextRun(s)`)는 그대로다. 바뀐 DST 처리로 간격 트리거(`0,30 * * * *`·`15,45 * * * *` CT)는 서머타임 해제 때 반복되는 01시대(11월 첫 일요일)에 두 번 돈다. 그 시각은 CME 휴장이고, 재실행해도 RETRY·HELD는 이미 상태가 바뀌어 다시 잡히지 않고 첫 발송은 `alert_record` 중복 방지 키가 막아 결과가 같다. 고정 시각 트리거는 01~03시대에 없어 영향이 없다. 전환 주 동작은 `scheduler.test.ts`가 고정한다.
- 근거
  - 시도마다 행을 두면 `attempt` 컬럼(data-model)과 맞고, 실패 이력·재시도 결과가 덮어쓰이지 않는다. 최종 실패 판단은 "마지막 행이 `attempt = MAX`이고 `FAILED`"로 단순하다.
  - 소스에 그날 데이터가 아직 없는 실패(D-019)는 바로 다시 해도 같은 결과라 정산은 간격을 둔다. 15분 주기 작업은 간격이 길면 다음 주기와 겹친다.
  - 트리거 단위 순서는 같은 시각 두 작업의 경쟁을 코드 구조로 없앤다(락·지연 없이).
  - CLI는 dev 수동 실행이라 기다리는 재시도보다 바로 실패를 보고 다시 실행하는 편이 낫다. 외부 소스 한도를 dev와 prod가 공유한다(D-043).
- 후속: Healthchecks.io 신호·check 일정(5-10), 최종 실패 운영 알림(5-8·5-10)은 `runJob` 결과(`status`·`attempt`·`runId`)에 붙인다.

## D-061: 시장 기준 데이터 — 원자재·활성 월물은 마이그레이션 시드, 거래일 달력은 연도별 예외 입력 파일 + 생성 함수
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-1 시장 기준 데이터. `commodity`·`active_month_rule`을 넣는 방법, 달력 입력 스크립트(D-047)의 입력 형식·실행 위치·덮어쓰기 범위, 표준 심볼 유틸(D-049) 위치를 정하지 않았다.
- 결정
  - `commodity` 4행(이름·거래소·가격 소수 자릿수·순서·활성 월물 사용)과 `active_month_rule`(금 2·4·6·8·10·12월, 은 3·5·7·9·12월, `valid_from` 2010-01-01)은 커스텀 마이그레이션 `0002_market_seed.sql`로 넣는다(`ON CONFLICT DO NOTHING`).
  - 달력 입력: `scripts/calendar/<연도>.json`에 그해 예외만 적는다 — `closed`(전일 휴장), `halts`(공휴일 중간 정지, 정지 시각 `at` CT), `earlyCloses`(조기 마감 시각 `at` CT). 나머지 평일은 정규 세션(전날 17:00 ~ 당일 16:00 CT)이다.
  - 생성: `apps/server/src/calc/tradingCalendar.ts`의 `buildTradingDays`(순수 함수)가 행을 만든다. 중간 정지일 다음 거래일은 정지일 전날 17:00에 개장하고, 정지는 정지 시각부터 그 거래일의 정규 개장(전날 17:00)까지다. 금요일 정지면 재개가 일요일 17:00이다. CT → UTC는 `Intl`로 서머타임을 반영한다.
  - 실행: `npm run calendar:import -w apps/server -- <연도>`가 그 연도 범위를 한 트랜잭션에서 바꾼다(입력에서 빠진 날짜 삭제 + 나머지 upsert). 재실행해도 결과가 같다.
  - 2026·2027 파일은 `pandas_market_calendars` 5.2.4 `CMEGlobex_EnergyAndMetals` 규칙(크리스마스이브 조기 마감 없음, 1월 1일이 토요일이면 대체 휴일 없음, 노동절 12:00 정지)으로 만들었다. CME 공식 휴일 공지가 나오면 대조해 고친다.
  - 표준 심볼 유틸은 `apps/server/src/calc/contractSymbol.ts`(`toContractSymbol`·`parseContractSymbol`, 연도 2자리 = 2000년대)다. 소스별 표기(Databento 연도 1자리 등)는 수집기 몫이다(D-049).
- 근거
  - 원자재·활성 월물은 거의 바뀌지 않고 모든 환경에 같아야 해서 스키마와 함께 버전 관리되는 마이그레이션이 맞다.
  - CME 공지는 "휴장·정지·조기 마감 목록" 형태라 예외만 적는 입력이 옮겨 적기 쉽고 틀릴 곳이 적다. 세션·정지 시각 계산은 규칙이라 테스트되는 함수에 둔다.
  - 연도 범위 교체는 새로 생긴 휴장일(예: 국가 애도일)을 반영하고, 과거 연도 행(Databento 백필, D-048)을 건드리지 않는다.
- 영향: `architecture.md` `scripts/`, CLAUDE.md Commands, `CALENDAR` 작업(5-10)은 이 행들의 60일 공백을 점검한다.

## D-062: 거래일·장 상태 calc — 세션 행 + 마지막 정산 거래일을 받는 순수 함수, `nextUpdateAt`은 슬롯 탐색
- 날짜: 2026-10-27
- 상태: 확정 (`INTRADAY_EXPECTED_MS`는 실측 뒤 1분으로 줄임, 2026-10-30. 정산 시각·소요는 D-101로 16:05 CT·25분)
- 맥락: TODO 5-2 첫 항목. freshness(`marketState`·`tradeDate`·`nextUpdateAt`)와 배치(장중 실행 여부, 일일 정산 대상 거래일)가 같은 판정을 써야 한다(D-022, D-048).
- 결정
  - `apps/server/src/calc/marketState.ts`. 입력은 `now`, `trading_day` 행(오름차순, 호출자가 now 앞 2행 ~ 앞으로 약 10일을 넘김), 일일 정산 ①이 성공한 가장 최근 거래일 `lastSettledTradeDate`다. DB 조회는 호출자 몫(5-3). 세션 시각이 빈 과거 행은 판정에 쓰지 않는다.
  - `findSessionDay`: 세션(`open <= now < close`, 공휴일 중간 정지 포함)이 now를 포함하는 거래일. 장중 배치의 `ctx.tradeDate`다. `lastClosedTradeDate`: 세션이 끝난 가장 최근 거래일. 일일 정산 대상 판정에 쓴다.
  - `marketStatus`: 세션 D 안·정지 구간 밖이면, 직전 거래일 P가 미정산일 때 `SETTLEMENT_PENDING`(`tradeDate` = P), 아니면 `OPEN`(D). 정지 구간은 `CLOSED`(D)지만 P가 미정산이면 정지 중에도 `SETTLEMENT_PENDING`(P)이 먼저다(2026-10-27 5-2 리뷰), 세션 밖은 `CLOSED`(마지막으로 끝난 거래일). `tradeDate`는 표시 데이터가 속한 거래일이다. 평일 17:00 CT부터 정산 ① 성공까지는 매일 정산 대기이고, 금요일 정산이 끝났으면 일요일 재개 때는 대기가 없다.
  - `nextUpdateAt`: 장중 슬롯(CT :00/:15/:30/:45 = UTC 15분 배수)을 앞으로 훑어, 세션 안·정지 구간 밖이고 `s + 소요 > now`인 첫 슬롯의 `s + INTRADAY_EXPECTED_MS`. 그 세션의 직전 거래일이 미정산이면 슬롯은 `P 18:30 CT + 20분`(정산 ① 예상 완료, D-047. D-101로 `P 16:05 CT + 25분`) 뒤이고, 그 시각이 지났는데 아직 대기면 지금 다음 슬롯이다. 넘겨받은 행 안에서 못 찾으면 `null`(달력 누락).
  - 상수: `SETTLE_AT` 18:30(scheduler와 같음), `SETTLE_STEP1_EXPECTED_MS` 20분(D-101로 16:05·25분), `INTRADAY_EXPECTED_MS` 1분(처음엔 실측 전 임시값 5분이었다. dev 실측 `INTRADAY` 1회 7.4초(2026-10-28)·5.2초(2026-10-30)라 여유를 두고 1분으로 줄였다. 앱이 슬롯 뒤 1분에 새로고침한다).
- 근거
  - 정산 여부만 인자로 받으면 `batch_run` 조회 방식(5-3)과 무관하게 테스트할 수 있다.
  - 슬롯 탐색은 휴식·주말·휴장일·정지·조기 마감·정산 지연을 한 규칙으로 다루고, 세션 사이는 다음 개장으로 건너뛰어 반복이 적다.
- 영향: `architecture.md` freshness 절.

## D-063: 월물 목록 calc — 대상 월물은 월물 첫날 기준 규칙, 목록은 표시 거래일 기준 만기순 5개 + 대표월물
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-2 월물 목록. `active_month_rule`의 `valid_from`·`valid_to`를 월물의 어느 날짜에 맞출지, 목록의 "만기된 월물은 다음 CME 거래일에 빠진다"를 어떤 날짜로 판정할지 정하지 않았다.
- 결정
  - `apps/server/src/calc/monthList.ts`. `isTargetMonth(contractMonth, rules)`가 `contract.is_target`을 계산한다. 규칙이 없는 원자재(에너지)는 모두 대상, 금속은 월물 첫날(`YYYY-MM-01`)이 기간에 들어가는 규칙의 활성 월물만 대상이고 맞는 기간이 없으면 대상이 아니다.
  - `selectMonthList(contracts, tradeDate, frontSymbol)`: `is_target`이고 `last_trade_date >= tradeDate`인 월물을 만기순(최종 거래일, 같으면 월물)으로 5개 고르고, 대표월물이 없으면 6번째로 덧붙인다. 덧붙일 때는 대상·만기 여부를 다시 거르지 않는다.
  - `tradeDate`는 `marketStatus.tradeDate`(표시 데이터가 속한 거래일, D-062)다. 정산 대기 중에는 직전 거래일이라 최종 거래일을 맞은 월물이 정산 ① 끝까지 남는다.
- 근거
  - `is_target`은 월물마다 고정된 속성이라 조회 날짜가 아니라 월물 자체의 날짜로 규칙을 고른다. 활성 월물 달력이 바뀌어도 이미 상장된 월물의 판정이 날짜에 따라 흔들리지 않는다.
  - 표시 거래일을 쓰면 A 화면의 시세(마지막 정산가)와 월물 목록이 같은 거래일을 가리킨다.
  - 대표월물은 안전장치로 옮겨지기 전 하루 동안 만기된 월물일 수 있어, 덧붙일 때 거르지 않아야 화면에서 사라지지 않는다.
- 영향: 일일 정산 배치(월물 상장, 5-3)가 `isTargetMonth`로 `is_target`을 채운다. A·C-c API(5-6)가 `selectMonthList`를 쓴다.

## D-064: 대표월물 전환 calc — 정산 거래일 거래량으로 다음 거래일 대표월물, 첫날은 그날 거래량
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-2 대표월물 전환. product.md 규칙(D-004)에 적재 첫날(이전 대표월물 없음), 거래량 누락·동률, 다음 거래일에 거래되지 않는 후보, 옮길 월물이 없는 경우가 정해지지 않았다.
- 결정
  - `apps/server/src/calc/frontMonth.ts`. `nextFrontSymbol(contracts, tradeDate, volumes, currentSymbol)`이 정산이 끝난 거래일 `tradeDate`의 거래량으로 다음 거래일의 대표월물을 낸다.
  - 후보: `is_target`이고 현재보다 만기순(최종 거래일, 같으면 월물)으로 뒤이며 `last_trade_date > tradeDate`(다음 거래일에도 거래됨)인 월물. 거래량이 현재를 넘는 후보가 있으면 그중 최대로 옮긴다. 거래량 맵에 없는 월물은 0, 동률이면 만기가 가까운 쪽이다.
  - 안전장치: 현재 월물의 `last_trade_date <= tradeDate`이면 현재 월물 거래량과 비교하지 않고 후보 중 거래량 최대(모두 0이면 동률 규칙으로 만기순 다음), 후보가 없으면 `null`(월물 상장 누락). product.md의 "위 규칙으로 고른 월물"은 "현재를 넘는 후보 중 최대"로도 읽혀, 이 해석으로 product.md를 고쳤다.
  - `initialFrontSymbol`: 이전 대표월물이 없는 날(적재 첫 거래일)은 그날 만기되지 않은 대상 월물 중 그날 거래량 최대. 미래 정보를 하루 쓰지만 첫날 하루뿐이다.
  - `buildFrontSeries(contracts, days)`: 전체 재계산용. 첫날·직전 결과가 `null`인 날은 `initialFrontSymbol`, 나머지는 전일 `nextFrontSymbol`. 결과는 `roll_weight`(basis=`FRONT`, weight 1) 행이 된다(5-3).
- 근거
  - 일일 정산 ①(D-047)은 당일 정산 뒤 다음 거래일 대표월물을 정하므로 한 단계 함수가 배치와 전체 재계산에 같이 쓰인다.
  - 다음 거래일에 거래되지 않는 월물로 옮기면 하루 만에 안전장치로 다시 옮겨진다.
  - 최종 거래일의 현재 월물 거래량은 대개 바닥이라 비교 대상으로 의미가 없다. 비교하면 거래량이 더 많은 먼 월물을 두고 만기순 다음으로 옮기는 경우가 생긴다.
- 영향: 재계산 파이프라인·`DAILY_SETTLE`(5-3)이 `roll_weight` FRONT 행을 만든다.

## D-065: 롤 비중 calc — `roll_rule.params` 형태, 영업일 달력, BCBCLI 수량(CIM) 재현
- 날짜: 2026-10-27
- 상태: 확정 (5-4 지수 재현 검증에서 BCBCLI 수량·BCOM 영업일 확인, NYSE 예외는 KRX GSCI 지수 값으로 재검증해 2025-01-09를 뺌, D-089)
- 맥락: TODO 5-2 롤 비중. `roll_rule.params` 형태가 정해지지 않았고(D-013), BCBCLI 재조정을 "재조정일에 가치 비중을 수량으로" 바꾼다고만 적어 두어 새 수량이 언제 어느 월물에 붙는지, 영업일 달력별 예외를 어떻게 넣는지, 적재 첫 달·첫날을 어떻게 다루는지가 비어 있었다.
- 결정
  - `apps/server/src/calc/rollWeight.ts`. `params`(`RollRuleParams`, zod `rollRuleParamsSchema`)는 `{ calendar, rollDays, oldShares, rebalance, legs }`다.
    - `calendar`: `NYSE`/`BCOM`/`NYMEX`. `rollDays`·`oldShares`: 롤 영업일 순번과 그날 종가 뒤 이전 월물 비중(GSCI·BCOM `[5..9]`·`[0.8,0.6,0.4,0.2,0]`, BCBCLI `[2,3]`·`[0.5,0]`). 첫 롤일 앞은 1, 마지막 롤일 뒤는 마지막 값이다.
    - `rebalance`: `null` 또는 `{ months, businessDay }`(BCBCLI `{ months: [3, 9], businessDay: 1 }`). `legs`: `{ weight, hold }[]`, `hold`는 매월 1영업일 보유 월물 12칸(`'G'`, `'G+1'` = 다음 해 2월물).
  - 8개 규칙(원자재 4 × KR·US)은 `ROLL_RULE_SEEDS` 상수로 둔다(`research/roll-rules.md` 표 그대로). DB `roll_rule` 행은 5-3 재계산 파이프라인 때 이 상수로 넣는다.
  - 영업일: `NYMEX`·`BCOM`은 `trading_day` 그대로, `NYSE`는 `trading_day`에서 NYSE만 쉬고 S&P가 GSCI를 계산하지 않은 날(`NYSE_ONLY_CLOSED`: 2012-10-29·30 허리케인 샌디, 2018-12-05 국장일)을 뺀다. 2025-01-09 국장일도 NYSE만 쉬었지만 S&P가 GSCI를 계산하고 롤 영업일로 세서 넣지 않는다(D-089 재검증). BCOM 영업일은 지수 구성 원자재 비중 50% 넘게 거래되는 날이라 CME가 열린 날과 같게 본다. 영업일이 아닌 거래일은 직전 영업일 비중을 그대로 쓴다.
  - 월 m의 롤: leg마다 이전 월물 = `hold[m]`, 다음 월물 = `hold[m+1]`(12월이면 다음 해 1월 칸). 둘이 다르거나 m이 재조정 달이면 그 leg가 롤한다. 롤하는 leg가 있는 달의 `rollDays` 영업일이 롤 구간(`inRollPeriod`, `index_bar.in_roll_period`)이다.
  - 수량: leg마다 이전 월물 수량 `qOld`와 다음 월물 수량 `qNew`를 두고, 월물 비중 = Σ leg (share × q)를 날짜별 합 1로 정규화한다. 재조정 달이 아니면 `qNew = qOld`(롤해도 수량 유지, BCOM·BCBCLI의 CIM). 재조정 달은 `businessDay` 종가에 `V = Σ qOld_i × P(다음 월물_i)`, `qNew_i = weight_i × V / P(다음 월물_i)`로 정하고(방법론의 Adjustment Factor), 롤이 끝나면 `qOld := qNew`다. 그래서 다음 월물이 이전 월물과 같은 leg(3월 12월물, 9월 6월물)도 같은 월물 안에서 수량만 옮긴다.
  - leg가 하나인 규칙(GSCI·BCOM)은 수량이 정규화로 지워지므로 가격을 쓰지 않는다. 여러 leg 규칙에 필요한 가격이 없으면 오류를 던진다.
  - 적재 첫 달: 입력 첫 거래일보다 앞선 같은 달 평일은 영업일로 센다(2010-06-01~04, 공휴일 없음). 첫날 수량은 그날 종가 뒤 보유 기준 leg 가치가 `weight` 비율이 되게 정한다(실제 지수는 직전 재조정 뒤 drift가 있어 첫 재조정까지 조금 다를 수 있다).
  - 비중 0인 월물은 결과에서 뺀다. 결과는 월물 오름차순이다.
- 근거
  - BCBCLI 방법론(2021-03판, 2020-06-23 게시) "Index Rebalancing": CIM = Target Weight × 100 / 다음 월물 정산가 × AF, AF = Σ 이전 CIM × Roll In 정산가 / 100. WAV·PWAV가 이전 월물에 Lead CIM, 다음 월물에 Next CIM을 쓰고, Table 4(2020-03)에서 12월물 일정도 CLZ0 → CLZ0로 롤한다. 그래서 재조정은 1영업일 종가에 정하고 2~3영업일 롤로 옮겨진다.
  - NYSE만 쉰 날은 CME가 열렸어도 GSCI는 계산하지 않아 롤 영업일 순번이 밀린다(`research/roll-rules.md` 영업일 달력).
- 영향: `data-model.md` 롤 규칙 설명, `research/roll-rules.md` BCBCLI 재조정 문구. 재계산 파이프라인(5-3)이 `roll_weight` KR·US 행과 `index_bar.in_roll_period`를 만든다.

## D-066: 수익률 연결 지수 calc — 종가 뒤 비중, 산출 불가 판정과 이어 붙이기, 맞춤 비율은 마지막 유효일
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-2 수익률 연결 지수. product.md 공식의 `w(t-1)`이 `roll_weight`의 어느 행인지, 지수 시작값, 혼합 가격 0 이하 판정에 쓰는 값(분자 `Σ w(t-1)·P(t)`와 종가 혼합 `Σ w(t)·P(t)`), 무효일 뒤 분자 비중, 월물 시가·고가·저가가 없는 날, 전체 재계산 때 "직전 비율"이 정해지지 않았다. 또 `buildFrontSeries`(D-064)는 "그날 보유한 대표월물"을 내고 `expandRollWeights`(D-065)는 "그날 종가 뒤 비중"을 내어 같은 `roll_weight` 테이블에 다른 뜻이 섞일 수 있었다.
- 결정
  - `apps/server/src/calc/indexChain.ts`. `buildIndexBars(days)`가 거래일마다 `index_bar` 행을, `indexScaleRatio(bars)`가 `index_scale.ratio`를, `chainIndex`가 장중 지수(5-7)를 낸다.
  - `roll_weight` 행 t는 세 기준값 모두 **그날 종가 뒤 보유 비중** `w(t)`다(공식의 `w(t-1)` = 전 거래일 행). FRONT 행 t는 그날 정산으로 정한 다음 거래일 대표월물(`nextFrontSymbol(t)`, `buildFrontSeries`의 t+1 값)이다. 대표월물 전환일 표시(D-103 세로 점선)는 롤 구간처럼 비중이 바뀌는 종가의 날이다.
  - 혼합 가격 `blended_price(t) = Σ w(t)·settle(t)`. 무효일에도 저장한다.
  - 첫 유효일의 종가 지수 = 그날 혼합 가격, 시가·고가·저가는 같은 비중 `w(t)`로 혼합한다. 그 뒤 `close(t) = close(v) × Σ w(t-1)·settle(t) / blended_price(v)`(v = 직전 유효일). 무효일이 없으면 v = t-1이라 분자·분모 같은 비중 공식과 같다. 시가·고가·저가도 같은 식으로 근사한다.
  - 유효 조건: 지수(분자) > 0 이고 혼합 가격 > 0. 무효일은 OHLC null이고 다음 날의 기준 v가 되지 않는다. 무효일 다음 날 분자 비중은 v가 아니라 바로 전 거래일 `w(t-1)`이다(product.md "분모로 직전 유효일의 혼합 가격"을 그대로 따름, 이미 롤로 빠진 만기 월물 가격이 필요 없다).
  - 월물 시가·고가·저가가 없으면 그 월물은 정산가로 대신한다. 유효일인데 혼합 시가·고가·저가가 0 이하이면 그 필드만 null이다(log 축).
  - 비중이 있는 월물의 정산가가 없거나 비중이 비어 있으면 오류를 던진다(대표월물 `null` = 월물 상장 누락 포함).
  - 맞춤 비율 = 마지막 유효일의 `blended_price / close`. 마지막 날이 무효면 그 앞 유효일 값이라 "직전 비율 유지"와 같고, 전체 재계산 뒤에도 저장된 옛 비율에 기대지 않는다.
- 근거
  - 종가 뒤 비중으로 맞추면 맞춤 지수의 최신 값이 내일 보유할 월물 혼합 가격과 같아, 장중 맞춤 지수가 `Σ w(t)·현재가`와 정확히 같다.
  - 시작값을 혼합 가격으로 두면 원래 지수도 달러 단위 근처라 비율이 1 근처에 머문다.
- 영향: `data-model.md` `roll_weight`·`index_bar`·`index_scale` 설명. 재계산 파이프라인(5-3)이 FRONT 행을 `nextFrontSymbol(t)`로 넣는다.

## D-067: 이평선·이격도·분포 calc — 유효일만 이은 이평선, numpy 선형 보간, N년 경계, 역보간 꼬리 백분위
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-2 이평선·이격도·분포. product.md는 "산출 불가 기간은 이평선·이격도·분포에서 뺀다", "백분위는 선형 보간", "최근 N년", "가까운 꼬리 기준 상위·하위 p%"만 정해, 이평선 창에 산출 불가일이 끼는 경우, 보간 방식(정의가 여러 개), N년 경계, 현재 이격도를 백분위로 바꾸는 방법이 정해지지 않았다.
- 결정
  - `apps/server/src/calc/disparity.ts`. 지수는 맞춤 전 원래 지수(`index_bar.close`)를 쓴다. 이격도는 비율이라 맞춤 비율과 무관하다.
  - `buildDisparitySeries(bars, maPeriod)`: 입력은 거래일 오름차순 `{ tradeDate, close: number | null }`(null = 산출 불가). 산출 불가일은 행을 내지 않고 시계열에서 뺀다. 이평선은 그날까지 **유효 종가 K개**의 단순평균이다(창이 산출 불가일을 건너뛰어 이어짐, 다시 초기 기간을 두지 않음). 처음 유효일부터 K−1개는 `ma`·`disparity` 모두 null.
  - 이격도 = `(close / ma − 1) × 100`.
  - `windowStartExclusive(asOf, window)`: Y3/Y5/Y10은 기준 거래일에서 N년 뺀 날(2월 29일은 2월 28일), 그 날 **초과**인 거래일만 쓴다. ALL은 제한 없음.
  - `buildDistribution(series, asOfTradeDate, window)`: 기준 거래일 이하이고 경계 초과인 null 아닌 이격도를 오름차순으로 모은다. `actualStartDate` = 쓴 첫 표본의 거래일, `sampleCount` = 표본 수. 표본이 없으면 null(행 없음).
  - `percentile(sorted, q)`(q 0~100): numpy 기본 linear(`h = q/100 × (n−1)`, `v[⌊h⌋] + (h−⌊h⌋)(v[⌊h⌋+1] − v[⌊h⌋])`, Excel PERCENTILE.INC와 같음). 표본 1개면 그 값.
  - `rareLevelDisparity(sorted, direction, p)`: UP = `percentile(100 − p)`, DOWN = `percentile(p)`. `rareLevelPrice(ma, levelDisparity)` = `ma × (1 + levelDisparity / 100)`.
  - `percentileRank(sorted, x)`: `percentile`의 역함수(0~100). 값과 같은 표본이 여러 개면 그 순위 구간의 가운데, 범위 밖은 0 또는 100으로 자른다. 표본 1개면 50.
  - `tailPercentile(sorted, x)`: 가까운 꼬리 표시값. 순위 r > 50이면 `{ side: 'UP', pct: 100 − r }`(상위), 그 밖은 `{ side: 'DOWN', pct: r }`(하위).
  - `liveDisparity(prevCloses, price, maPeriod)`: 오늘 잠정 이격도. `prevCloses`는 직전 유효 종가(오래된 순)이고 마지막 K−1개 + 오늘 가격으로 이평선을 만든다. K−1개보다 적거나 가격·이평선이 0 이하이면 null. 알림 판정의 고가·저가 이격도도 같은 함수에 고가·저가를 넣는다(D-002).
- 근거
  - 유효일만 이으면 2020-04 같은 짧은 산출 불가 구간 뒤에 이평선이 K일 동안 사라지지 않는다. 산출 불가일은 몇 거래일뿐이라 창이 조금 길어지는 영향은 작다.
  - numpy 기본 보간은 가장 흔한 정의이고 표본 최솟값·최댓값을 0·100 백분위로 둔다.
  - 꼬리 백분위를 보간의 역함수로 구하면 rare-level 선에 닿은 가격이 정확히 그 레벨(예: 상위 5%)로 표시되어 차트 밴드와 좌하단 표시가 어긋나지 않는다.
  - 경계 초과로 두면 표본 기간이 정확히 N년이고 같은 날짜가 양쪽 끝에 들어가지 않는다.
- 영향: 재계산 파이프라인(5-3)이 `disparity`·`disparity_distribution`을 이 함수로 채운다. 장중 배치(5-7)·알림 판정은 `liveDisparity`·`rareLevelDisparity`를 쓴다.

## D-068: 커브 calc — 거래량 창, M2 미달 처리, 값 없는 월물, 0 이하 가격
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-2 커브. D-018·D-026은 월물 선택 기준만 정해, 커브 날짜의 M1이 `roll_weight`의 어느 행인지, M2가 거래량 미달일 때 그 뒤를 이을지, 그날 값이 없는 월물, 가격이 0 이하인 날(2020-04 CL)의 변화율·롤 수익률이 정해지지 않았다.
- 결정
  - `apps/server/src/calc/curve.ts`. 상수 `CURVE_MIN_AVG_VOLUME`(100)·`CURVE_VOLUME_DAYS`(20)·`CURVE_MAX_CONTRACTS`(24, D-112에서 12).
  - `volumeWindow(tradingDays, curveDate, settled)`: 커브 날짜까지 마지막 20거래일. 그날 정산이 없으면(D가 장중·정산 대기) 그날을 뺀다. `averageVolume`은 창 안에 일봉이 있는 날만 평균하고 없으면 0이다(`research/curve-settlement.md`).
  - `selectCurve(candidates, curveDate, frontSymbol)`: 대상이고 `last_trade_date >= curveDate`이며 그날 값(정산가, 없으면 최근 스냅숏)이 있는 월물을 만기순으로 잇는다. M1 앞 월물과 M1은 거래량 무관, M2는 항상 넣되 M2가 미달이면 M2에서 멈춘다. M3부터는 처음 미달한 월물을 빼고 멈춘다. 대표월물이 후보에 없으면 처음부터 거래량으로 판정하고 M1·M2는 없다.
  - `frontSymbol`은 커브 날짜에 보유한 대표월물 = 그 전 거래일의 FRONT `roll_weight` 행이다(D-066: 행 t는 다음 거래일 대표월물).
  - `compareCurves(base, current)`: 월물로 합쳐 만기순. 변화율은 두 커브에 모두 있고 기준일 값이 0보다 클 때만이다. 한쪽에만 있는 월물은 기간 중 만기·신규 상장뿐 아니라 거래량 기준으로 한쪽 커브에서 빠진 경우도 포함한다.
  - `curveSummary(m1, m2)`: 상태(shared `CURVE_STATES`: M2 > M1 `CONTANGO`, M2 < M1 `BACKWARDATION`, 같으면 `FLAT`), 스프레드 `(M2/M1 − 1) × 100`, 연환산 롤 수익률, 최종 거래일 사이 달력 일수. M1·M2가 없거나 가격이 0 이하이면 null(화면은 수치 요약 대신 "산출 불가").
  - 리뷰 수정(2026-11-13, 코드 리뷰): Massive는 거래 없는 날 봉을 주지 않고(D-095) 평일 정산은 드문 먼 월물을 건너뛰어(D-110) 두 가지가 어긋났다.
    - 미달 판정은 그날 값이 없는 월물도 한다. 값 없는 월물을 먼저 걸러내면, 처음 미달한 월물이 그날 봉이 없을 때 판정에서 빠지고 그 뒤의 거래 많은 먼 월물이 띄엄띄엄 들어왔다. 거래량이 충분한데 그날 값만 없는 월물은 빼고 이어 간다. M1 자리 월물에 그날 값이 없으면 대표월물이 없는 경우와 같이 처리한다. M2 자리 월물이 미달이고 값도 없으면 M1에서 멈추고 M2는 없다.
    - M2 면제(2026-11-21, 품질 리뷰 A1): 면제는 자리(M1 바로 다음)가 아니라 M1 다음으로 커브에 들어가는 첫 월물(= M2 정의)에 붙는다. M1 바로 다음 월물이 거래량은 충분한데 그날 값만 없어 빠지면, 그 뒤 첫 값 있는 월물이 M2로 면제되어 미달이어도 넣고 거기서 멈춘다. 자리로만 판정하면 이 경우 M2가 없어 커브 요약이 "산출 불가"가 됐다.
    - `averageVolume(bars, window, firstBarDate)`: 창에서 그 월물의 첫 일봉 날짜 이후 거래일 수로 나누고, 그 뒤 봉이 없는 날은 거래량 0으로 센다. 봉이 있는 날로만 나누면 20거래일 중 하루 150계약인 월물이 평균 150으로 100계약 기준을 통과했다(실제 7.5). 상장 직후 예외(있는 날만)는 첫 일봉 날짜로 그대로 둔다. 커브 store가 월물별 첫 일봉 날짜를 함께 읽는다.
- 근거
  - M2를 넣고도 뒤를 이으면 미달 월물을 건너뛴 셈이 되어 "처음 미달하면 멈춘다"(D-018 연속 구간)와 어긋난다.
  - 0 이하 가격에서는 비율이 의미 없다. 커브 점 자체는 실제 가격이라 그대로 그린다.
- 영향: 커브 라우트(5-6)가 `trading_day`·`daily_bar`·`intraday_snapshot`·FRONT `roll_weight`를 읽어 이 함수들을 부른다.

## D-069: 알림 판정 calc — 닿음은 경계 포함, 판정마다 방향별 1건, 더 드문 레벨이 덮음, 재시도·지연 발송 계획
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-2 알림 판정. D-006·D-007·D-023·D-026은 규칙만 정해, 레벨에 "닿음"의 경계, 설정을 바꿔 새 레벨이 생겼을 때 같은 날 이미 보낸 더 드문 레벨과의 관계, 재시도를 어느 배치가 하는지, 재시도 시각이 거부 시간일 때, 지연 발송을 묶는 단위가 정해지지 않았다.
- 결정
  - `apps/server/src/calc/alert.ts`. DB 조회·발송·`ctx.tradeDate`는 호출자(5-8 `INTRADAY`·`DEFERRED_PUSH`) 몫이다. 레벨 p는 작을수록 드물다.
  - `touchedLevels(sorted, levels, direction, disparity)`: UP은 고가 이격도 ≥ `rareLevelDisparity(UP, p)`, DOWN은 저가 이격도 ≤ `rareLevelDisparity(DOWN, p)`이면 닿음(경계 포함). 닿은 레벨을 드문 순(p 오름차순)으로 돌려준다. 이격도가 null이거나 분포가 비면 빈 배열.
  - `isQuietTime(now, timeZone, startMin, endMin)`: `now`의 그 시간대 현지 자정 기준 분 m으로 판정. start < end면 `start ≤ m < end`, start > end(자정 넘김)면 `m ≥ start || m < end`. 둘 중 하나라도 null이면 false.
  - 덮음(covered): 같은 조건(원자재·기준값·이평선·N·CME 거래일)·방향에서 더 드문 레벨의 기록이 `SENT`·`HELD`·`RETRY` 중 하나이면 그 레벨은 덮였다. `HELD`는 곧 보낼 것이고 `RETRY`는 다시 보낼 것이라 함께 센다. `SUPPRESSED`·`FAILED`는 세지 않는다.
  - `planDetections({ sorted, levels, highDisparity, lowDisparity, existing, quiet })`: `existing`은 같은 조건·거래일의 기록(방향·레벨·상태). 방향별로 닿은 레벨 중 가장 드문 r이 기록이 없고 덮이지 않았으면 r을 `SEND`(거부 시간이면 `HELD`)로, 닿았지만 기록 없는 나머지 레벨은 모두 `SUPPRESSED`로 넣는다. r이 이미 기록됐거나 덮였으면 기록 없는 닿은 레벨을 모두 `SUPPRESSED`로 넣는다. 결과 행마다 판정 이격도(UP 고가, DOWN 저가)를 붙인다.
    - 설정을 바꿔 새로 생긴 덜 드문 레벨은 그날 더 드문 레벨을 이미 보냈으면 보내지 않는다. 키가 다르면 새 조건이라는 D-006 규칙은 원자재·기준값·이평선·N 변경에만 그대로 적용된다.
  - `planRetries(retries, existing, quiet)`: `RETRY` 기록마다 덮였으면 `SUPPRESSED`, 아니면 `SEND`. 같은 조건·방향에 `RETRY`가 여럿이면 더 드문 `RETRY`가 덜 드문 것을 덮으므로 가장 드문 1건만 보낸다. 거부 시간이면 `HELD`로 바꾸지 않고 `WAIT`(`RETRY` 그대로)로 두어 거부 시간이 끝난 뒤 첫 배치에서 다시 판단한다(`HELD`로 바꾸면 지연 발송이 첫 발송으로 다뤄 재시도 횟수를 잃는다, 2026-10-27 5-2 리뷰). 재시도는 `RETRY`가 생긴 뒤 처음 도는 `INTRADAY`·`DEFERRED_PUSH` 중 먼저 오는 배치가 한다(같은 시각이면 D-026 순서대로 `DEFERRED_PUSH`). 거부 시간이 아니면 장 상태와 무관하게 30분 안에 다시 보낸다.
  - `statusAfterSend(delivered, isRetry)`: 한 기기라도 성공하면 `SENT`, 모두 실패면 첫 발송은 `RETRY`, 재시도는 `FAILED`(D-023). 지연 발송도 첫 발송으로 친다.
  - `planDeferred(held, quiet)`: 거부 시간이면 아무것도 하지 않는다. 아니면 `HELD`를 원자재·방향으로 묶어 가장 드문 1건을 `SEND`, 나머지를 `SUPPRESSED`로 한다. 같은 레벨이면 `detectedAt`이 늦은 쪽을 보낸다. CME 거래일·기준값·이평선·N은 묶음 기준이 아니다(보류 중 거래일이 바뀌어도 방향별 1건, product.md).
- 근거
  - 레벨 선에 꼬리가 "닿으면" 알림이라 같은 값도 닿은 것이다. rare-level 선과 꼬리 백분위가 같은 보간을 써서(D-067) 차트와 판정이 어긋나지 않는다.
  - 상위 5%를 받은 날 같은 방향으로 새로 추가한 12% 알림이 뒤늦게 오면 정보 없이 소음만 늘어난다. D-023의 재시도 억제와 같은 규칙으로 맞춘다.
  - 재시도를 `INTRADAY`에만 맡기면 정산 대기·휴장으로 몇 시간 밀릴 수 있다.
- 영향: product.md 6절(닿음 경계·새 레벨), data-model.md `alert_record` 설명(덮음 상태). 5-8에서 `INTRADAY`·`DEFERRED_PUSH`가 이 함수를 쓴다.

## D-070: 재계산 파이프라인 — 원자재·기준값 단위 전체 재계산, 기준값마다 트랜잭션, 규칙 행은 마이그레이션 시드
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-3 재계산 파이프라인. 5-2 calc 함수(D-064~D-067)를 잇는 순서, 대표월물 마지막 날의 종가 뒤 행, 대표월물의 `in_roll_period`, 계산 범위, 저장 단위와 실패 처리, `roll_rule` 초기 행을 넣는 방법이 정해지지 않았다.
- 결정
  - 순수 함수 `apps/server/src/calc/recompute.ts` `recomputeBasis(input)`: `daily_bar` → 롤 비중(FRONT는 `buildFrontAfterClose`, KR·US는 `expandRollWeights`) → `buildIndexBars`·`indexScaleRatio` → 이평선 4종 `buildDisparitySeries` → 마지막 거래일 기준 분포 16개(`buildDistribution`, 표본 없는 조합은 행 없음).
  - 계산 범위는 `trading_day` 중 그 원자재 일봉 첫날~마지막 날이다. 일봉이 없는 거래일도 넣어 영업일 순번을 세고, 보유 월물 정산가가 없으면 오류다. 거래일이 아닌 날의 일봉도 오류다(달력 누락).
  - `buildFrontAfterClose`(`frontMonth.ts`): 행 t = `buildFrontSeries`의 t+1 값, 마지막 날은 그날 거래량으로 `nextFrontSymbol`. `switched`(그날 보유 월물과 다름)를 대표월물 `index_bar.in_roll_period`로 둔다(전환일, D-066).
  - 조회·저장 `src/db/recompute.ts`, 흐름 `src/jobs/recompute.ts` `recomputeCommodity(db, code, now)`. 원자재 입력은 한 번 읽고, 기준값마다 한 트랜잭션에서 다섯 테이블(`roll_weight`·`index_bar`·`index_scale`·`disparity`·`disparity_distribution`)의 그 원자재·기준값 행을 지우고 다시 넣는다(5,000행씩). 한 기준값이 실패해도 나머지는 저장하고 실패를 모아 던진다. `roll_rule` 행이 없는 KR·US는 지우기만 한다(API가 FRONT로 대체, data-model.md).
  - 변경 감지 없이 매번 전체를 다시 쓴다. 규칙 변경(D-024)·정산 정정(D-047)도 같은 경로다. `roll_rule.params`는 기준값마다 `rollRuleParamsSchema`로 검사한다(사람이 고친 행). 한 행이 틀려도 그 기준값만 실패한다(2026-10-27 5-3 리뷰).
  - `roll_rule` 8행은 커스텀 마이그레이션 `0003_roll_rule_seed.sql`(`ROLL_RULE_SEEDS`에서 생성, `ON CONFLICT DO NOTHING`)로 넣는다. 이후 변경은 DB 행을 직접 고친다(D-024).
  - 1회 실행 CLI `npm run recompute -w apps/server -- [GC|SI|CL|NG ...]`(인자 없으면 4종).
- 근거
  - 원자재당 16년 약 4,000거래일이라 전체 재계산도 메모리·시간이 작다(가짜 CL 205거래일 3기준값 약 250ms). 증분 계산은 이평선 창·분포·이어 붙이기 기준을 따로 맞춰야 해 경로가 늘어난다.
  - 기준값마다 트랜잭션을 두면 한 규칙의 데이터 문제(예: 먼 월물 정산가 누락)가 대표월물 차트까지 막지 않는다.
- 영향: `data-model.md` 이격도 설명(통째로 다시 씀)과 같다. `DAILY_SETTLE`(5-3)·적재 뒤 전체 재계산(5-4)이 이 함수를 쓴다.

## D-071: 일일 정산 작업 — ①·② 두 작업으로 분리, 밀린 거래일 따라잡기, 정정 확인 실패 시 알림 판정 중지
- 날짜: 2026-10-27
- 상태: 확정 (실소스 연결은 5-4)
- 맥락: TODO 5-3 `DAILY_SETTLE`. 러너는 작업을 끝까지 돌린 뒤 `batch_run`을 성공으로 남기는데, 정산 대기 해제는 ① 성공 시점이어야 한다(D-047). 하루 정산이 재시도까지 실패한 다음 날의 처리, 평일 휴장일 트리거, "알림 판정 중지"의 조건, 실소스(Massive) 전의 소스가 정해지지 않았다. ① 실패는 정산 대기라 장중 배치가 이미 돌지 않으므로(D-022) 중지 플래그는 ② 실패에서만 뜻이 있다.
- 결정(사용자가 권장안 선택)
  - 작업 두 개: `DAILY_SETTLE`(①)과 새 `SETTLE_REVISION`(②). 한 트리거 `[DAILY_SETTLE, SETTLE_REVISION]`(평일 18:30 CT)로 차례로 돌고 둘 다 재시도 간격 15분이다(D-101로 평일 16:05 CT, ① 재시도 5분). `DAILY_SETTLE` 성공 행의 가장 큰 `trade_date`가 정산 대기 판정의 `lastSettledTradeDate`다(`db/settle.ts` `lastSettledTradeDate`).
  - ①: 대상은 세션이 끝난 가장 최근 거래일 T(`ctx.tradeDate`)다. 마지막 정산 거래일 다음부터 T까지 밀린 거래일을 모두 받는다(최대 5거래일, 넘으면 실패하고 사람이 기준 시각을 주어 나눠 돌린다). 정산 이력이 없으면 `daily_bar`의 마지막 날 다음부터 받고, 일봉도 없으면 T만 받는다(5-4 적재 직후). 이미 정산했으면(평일 휴장일) 소스를 부르지 않고 성공한다. 원자재마다: 소스 월물 정의로 `contract`에 없는 월물을 넣고(`is_target`은 `isTargetMonth`), 그날 거래되는 월물(최종 거래일 ≥ 그날, 첫 거래일 ≤ 그날, D-095로 최종 거래일이 가까운 26개로 줄임) 일봉을 upsert한 뒤 전체 재계산(D-070)한다. 그 원자재의 그날 일봉이 이미 있으면 받지 않는다(재시도·따라잡기 때 소스 호출 절약, 재계산은 함). 소스가 빈 일봉을 주면 반영 전으로 보고 실패한다. 일부 월물만 오는 응답은 받아들인다(거래량·미결제약정 없는 월물은 정산가가 게시되지 않음, `research/market-data.md`).
  - ②: 대상은 T의 직전 거래일 R이다. 이미 확인했으면 건너뛰고, R이 아직 정산 전이거나 저장된 월물 중 소스에서 빠진 것이 있으면(D-110 뒤로는 그날 지수에 쓴 월물이 빠지거나 받은 봉이 하나도 없을 때만, 받은 월물의 정정은 반영한 뒤) 확인하지 못한 것으로 실패한다(성공으로 남기면 중지가 풀리고 R이 확인된 것으로 쳐짐, 5-3 리뷰). 저장된 R 일봉의 월물을 다시 받아 OHLC·정산가·거래량이 바뀐 행만 `revised_at`과 함께 저장하고 그 원자재만 재계산한다(2026-11-09 고침: `revised_at`은 정산가가 바뀔 때만, D-110). `commodity.recompute_pending_at`이 남은 원자재는 소스를 부르기 전에 다시 계산한다(정정 저장 뒤 재계산이 실패하거나 프로세스가 끊긴 시도를 복구, D-110. 전에는 R에 `revised_at`이 있으면 다시 계산했다). upsert는 `revised_at`을 `coalesce`로 남겨 다시 받아도 정정 기록이 지워지지 않는다.
  - 두 작업 모두 원자재 하나가 실패해도 나머지를 끝내고 실패를 모아 던진다.
  - 알림 판정 중지: `SETTLE_REVISION`의 마지막으로 끝난 실행이 `FAILED`면 중지(`isAlertJudgmentSuspended`, 5-8 `INTRADAY`가 쓴다). 다음 ② 성공으로 풀린다. 스냅숏 수집은 계속한다.
  - 소스: `sources/settlement.ts` `SettlementSource`(`listContracts`·`fetchDailyBars`, 표준 심볼). 실소스 전에는 dev만 가짜 소스(`fakeSettlement.ts`, `source = 'FAKE'`, 날짜·월물로 정해지는 값)를 쓰고, prod는 실패하는 소스를 등록해 가짜 일봉이 들어가지 않게 한다.
- 근거
  - 작업을 나누면 러너·`batch_run`·marketState를 바꾸지 않고 ① 성공이 곧 대기 해제가 된다. 트리거 순서 규칙(D-060)이 ① 뒤 ②를 보장한다.
  - 따라잡기가 없으면 하루 정산이 끝내 실패한 뒤 다음 날 재계산이 보유 월물 정산가 누락으로 계속 실패한다(D-070).
  - 정정을 확인하지 못한 이평선·분포로 알림을 보내지 않는다(product.md 배치 실패 규칙). 최종 실패만 보지 않고 마지막 실행으로 판정해 재시도 대기 중에도 보수적으로 멈춘다. 장중 고가·저가가 세션 누적이라 늦게 감지할 뿐 놓치지 않는다.
- 영향: `data-model.md` `batch_run`, `constants.ts` `JOB_NAMES`·`SOURCES`. Healthchecks.io check가 `SETTLE_REVISION` 하나 늘어난다(5-10). 5-4에서 실소스의 일부 월물 누락이 보유 월물에 생기는지 확인한다(생기면 ① 재계산이 실패해 드러남).

## D-072: 앱 API 클라이언트 세부 — 토큰 getter 한 곳, 직접 만든 타임아웃, 봉투 아닌 응답은 HTTP 상태로
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-5 첫 항목 `src/api`. D-042가 래퍼의 책임(인증 헤더·15초 타임아웃·봉투·data 검증·`AppError`·재시도 규칙)을 정했지만, 접근 키를 SecureStore에 두기 전(5-5 마지막 항목) 주입 방법, RN 런타임에서 `AbortSignal.timeout`을 믿을 수 있는지, 봉투가 아닌 응답의 코드, 키가 없을 때의 동작이 정해지지 않았다.
- 결정:
  - 접근 키는 `src/api/accessToken.ts`의 async `getAccessToken()` 한 곳에서 읽는다. 지금은 dev 변형의 `devApiToken`을 돌려주고, D-044 항목에서 SecureStore 메모리 캐시로 바꾼다.
  - 키가 없는데 인증이 필요한 요청이면 보내지 않고 `AppError('UNAUTHORIZED')`를 던진다. B-b 이동은 같은 코드로 처리된다.
  - 타임아웃은 `AbortController` + `setTimeout`(15초)으로 만들고 호출자 `signal`을 연결한다. 호출자 취소는 원래 오류 그대로 던져 TanStack Query 취소 처리에 맡긴다.
  - 봉투가 아닌 응답은 HTTP 5xx면 `INTERNAL`(재시도 대상), 그 밖은 `SCHEMA_MISMATCH`. 모르는 에러 코드(서버가 더 새 버전)도 봉투 불일치로 `SCHEMA_MISMATCH`다.
  - 재시도 판정 `isRetryable`은 `AppError`만 대상이다. 그 밖의 예외(코드 버그)는 재시도하지 않는다.
  - query key는 `['commodities', code, ...]` 접두 계층이라 원자재 단위로 무효화한다. `focusManager` + `AppState`는 `queryClient.ts`의 `setupFocusManager()`를 루트 `_layout`에서 부른다.
  - shared에 `healthSchema`를 두고 `GET /v1/health`를 래퍼의 첫 엔드포인트(`auth: false`)로 쓴다. (2026-11-15 코드 리뷰: 앱이 부르지 않아 앱 `getHealth`와 shared `healthSchema`를 지웠다. 서버 `/v1/health`는 그대로)
- 근거:
  - 키 읽는 곳이 하나면 SecureStore 전환 때 래퍼·테스트를 바꾸지 않는다. 키 없이 보내면 서버 인증 실패 횟수 제한(D-059)만 쌓인다.
  - Hermes·RN의 `AbortSignal.timeout`·`AbortSignal.any` 지원이 확실하지 않고, 직접 만들면 Jest fake timer로 그대로 검증된다.
  - Caddy 502·503은 서버 재시작·배포 중에 생기므로 재시도할 가치가 있다. 2xx·4xx인데 봉투가 아니면 계약이 어긋난 것이다.
- 영향: `architecture.md` "앱 fetch 래퍼와 AppError". 앱 의존성 `@futureetp/shared`·`zod`·`@tanstack/react-query` 5.105.0.

## D-073: 앱 표시 설정·테마 토큰·i18n 세부 — 동기 kv-store, 순위별 rare-level 색, 표시 설정을 따르는 i18n 인스턴스
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-5 두 번째 항목. D-030·D-031·D-033·D-047이 도구와 범위를 정했지만 저장 값의 형태, 기기 기본값 판정, 등락·차트 색 값, i18n 초기화와 언어 연동 방법은 정하지 않았다.
- 결정:
  - 표시 설정 store(`src/stores/displaySettings.ts`)는 `language`(`ko`|`en`)·`upDownStyle`(`KR`|`US`)·`disparityPeriod`·`contractPeriod`(`3M`~`10Y`|`ALL`, 기본 12M)만 persist한다. 키 `display-settings`, version 1. (기간 목록·version은 D-102, 기간 persist는 D-107로 대체) 제스처로 기간 선택이 풀린 상태는 화면 상태라 저장하지 않는다.
  - 저장소는 `expo-sqlite/kv-store`의 `Storage`를 `getItemSync`·`setItemSync`·`removeItemSync`로 감싸 넘긴다. persist 복원이 동기라 첫 렌더부터 저장된 언어·색이다.
  - 기기 기본값: 첫 기기 언어가 `ko`면 한국어, 그 밖은 영어. 첫 기기 지역이 `KR`이면 한국식, 그 밖은 미국식.
  - 테마 토큰(`src/theme/tokens.ts`)은 `colors`(배경·표면·글자·차트: 격자·눈금·십자선·현재가 회색·이평선 노랑·rare-level 5색, 모달 배경 `backdrop`)·`spacing`·`fontSize`·`radius`·`size`(`touchTarget` 44pt)다. 최소 터치 영역·모서리 반경은 숫자 대신 토큰을 쓴다. rare-level 색은 연보라 → 진보라 5단계를 순위(0 = 가장 덜 드묾)로 고른다. 정확한 값은 차트 본 구현 때 실기기에서 조정한다.
  - 등락 색(`src/theme/upDownColor.ts`): 한국식 상승 `#ef5350`·하락 `#42a5f5`, 미국식 상승 `#26a69a`·하락 `#ef5350`, 0·NaN은 `colors.neutral`. 차트·목록은 `changeColor(change, palette)`와 `useUpDownPalette()`로 읽는다.
  - i18n은 `createInstance()` 인스턴스를 `setupI18n()`(루트 `_layout`에서 호출)으로 동기 초기화(`initAsync: false`)한다. 언어는 표시 설정을 따르고 store를 구독해 바꾼다. fallback은 `ko`.
  - 번역 기준은 `locales/ko.ts`이고 i18next 모듈 확장으로 키를 타입 검사한다. `en`은 `ko`와 같은 구조의 `Translation` 타입이라 키가 빠지면 타입 오류다. `errors`는 `Record<AppErrorCode, string>`이라 코드가 늘면 문구 누락이 타입 오류다.
  - Jest는 `apps/mobile/jest.setup.ts`에서 `expo-sqlite/kv-store`를 메모리 Map으로 mock한다.
- 근거:
  - 비동기 저장소면 복원 전 첫 렌더가 기기 기본값으로 그려져 언어·색이 깜빡인다(D-030의 이유). kv-store는 동기 API를 같은 객체에 갖고 있다.
  - 전역 기본 인스턴스 대신 `createInstance()`를 쓰면 default import의 멤버 접근 lint 경고가 없고, 테스트에서 같은 함수로 초기화된다.
  - 서버에 보내는 언어(푸시 문구용)는 설정 API가 생기는 5-6 B 화면에서 연결한다.
- 영향: `architecture.md` 앱 디렉터리, `tech-stack.md` 상태 관리·i18n 행. 앱 의존성 `zustand` 5.0.16, `expo-sqlite`, `expo-localization`, `i18next` 26.5.11, `react-i18next` 17.1.9.

## D-074: 앱 라우트 골격 — 탭 그룹 + 탭 밖 스택, JS 하단 탭, `anchor`로 A → C 스택, 레이아웃도 features에
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-5 세 번째 항목. D-029·D-047이 Expo Router·하단 탭·탭 밖 C-d-a를 정했지만 파일 배치, 탭 구현, 알림·딥 링크로 바로 들어올 때의 스택, C [←] 동작, 테스트 방법은 정하지 않았다.
- 결정:
  - 경로: A `/`, B `/settings`, B-a `/settings/alerts`, B-b `/settings/access-key`, 데이터 출처 `/settings/data-sources`, C `/commodity/[code]`(C-a), `/curve`(C-b), `/contracts`(C-c), `/etps`(C-d), C-d-a `/commodity/[code]/etp/[id]`.
  - C는 `commodity/[code]/_layout`(Stack) 아래 `(tabs)` 그룹(하단 탭 4개)과 `etp/[id]`(탭 밖 스택)를 둔다.
  - 하단 탭은 `expo-router/js-tabs`(JS 탭)다. `expo-router`의 `Tabs`는 SDK 58에서 deprecated이고, 네이티브 탭은 title-bar를 탭 위에 직접 그리고 가로 모드에서 높이를 줄이기 어렵다. 탭 아이콘 없이 문구만, `backBehavior="none"`.
  - 바로 들어온 경우(푸시 탭·딥 링크)에도 스택을 A → C, C 탭 → C-d-a로 만들도록 루트는 `unstable_settings.anchor = 'index'`, C 스택은 `anchor = '(tabs)'`다(SDK 58에서 `initialRouteName`은 deprecated).
  - C title-bar [←]는 `router.dismissTo('/')`로 탭 이력과 상관없이 A로 간다. 스택 화면 header는 공용 `ScreenHeader`([←] = `router.back()`).
  - 레이아웃 컴포넌트도 화면처럼 `src/features/`에 named export로 두고 route 파일은 재내보내기만 한다(D-029·D-050 규칙을 `_layout`에도 적용). 루트 `_layout`은 앱 전체 provider라 예외로 둔다.
  - 이동 테스트는 `expo-router/testing-library`의 `renderRouter({ appDir: 'src/app', overrides })`로 실제 route 트리를 쓴다. Skia를 불러오는 스파이크 route만 override로 뺀다(스파이크 삭제 뒤에는 테스트마다 필요 없는 화면을 override로 뺀다). Jest 기기 언어는 영어라 테스트에서 표시 설정 언어를 `ko`로 고정한다.
  - A의 원자재 이름 행, 각 화면 내용은 임시이고 5-6 이후 수직 슬라이스에서 채운다. 아이콘은 글리프 문자(`←`·`⚙︎`)로 두고 아이콘 세트는 디자인 단계에서 정한다.
- 근거:
  - 탭 그룹을 스택 안에 두면 C-d-a에서 하단 탭이 사라지고 [←]가 직전 탭으로 돌아온다(screens.md C-d-a).
  - mock 컴포넌트 대신 실제 route 트리로 테스트하면 파일 이름·그룹 배치 실수도 잡힌다.
- 영향: `architecture.md` 앱 디렉터리 route 줄. 가로 전환([⟲], C-a~C-c)은 별도 커밋(네이티브 모듈 설치·재빌드 필요).

## D-075: 앱 공용 조회 UI — freshness 스키마는 shared, 상태 분기 컴포넌트, 자동 새로고침은 화면 포커스 동안 최소 1분 간격
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-5 공용 UI 항목. architecture.md는 freshness 형식, 처음 로딩 실패만 오류 화면이라는 규칙, `nextUpdateAt` + 1분 재조회를 정했다. 시각 포맷, 예상 시각이 이미 지났을 때와 재조회가 실패했을 때의 동작은 정하지 않았다.
- 결정:
  - `freshnessSchema`(shared): `asOf`·`nextUpdateAt`은 오프셋 없는 UTC ISO(`z.iso.datetime()`), `tradeDate`는 `YYYY-MM-DD`, `marketState`는 `MARKET_STATES`. A·C 응답 스키마가 이것을 넣어 쓴다.
  - 기준 시각 줄 `FreshnessLine`: 언어와 상관없이 숫자 형식 `MM/DD HH:mm`(기기 현지, `Intl.DateTimeFormat#formatToParts`)이고, 거래일은 문자열을 잘라 `MM/DD`로 쓴다(시간대 변환 없음). `지연`은 `delayed`일 때만 넣는다.
  - `QueryStateView`: 데이터가 있으면 항상 데이터를 보여 준다. 없으면 실패 + 조회 중 아님 → `ErrorView`(`errors.<code>` + [다시 시도], `AppError`가 아니면 `INTERNAL` 문구), 그 밖(처음 로딩·다시 시도 중) → 스켈레톤(화면별 `skeleton`을 넘기지 않으면 공용 막대).
  - `useAutoRefresh(query)`(`src/api`): `useFocusEffect`로 화면이 보이는 동안만 `max(nextUpdateAt + 1분, 마지막 조회 + 1분)`에 `refetch`한다. 마지막 조회는 성공·실패 중 늦은 시각(`dataUpdatedAt`·`errorUpdatedAt`)이고, 조회가 끝날 때마다 다시 예약한다. 탭에 돌아왔을 때 두 시각이 모두 지났으면 바로 부른다. 앱이 백그라운드면 부르지 않는다(복귀 재조회는 focusManager). `null`이면 예약하지 않는다.
- 근거:
  - 최소 1분 간격이 없으면 서버가 지난 `nextUpdateAt`을 주거나 조회가 계속 실패할 때 바로 다시 부르는 반복이 생긴다. 실패 뒤에도 다시 예약해야 일시적인 네트워크 오류 뒤에 자동 새로고침이 멈추지 않는다.
- 후속: `UNAUTHORIZED` 시 B-b 이동은 접근 키 항목에서 `ErrorView`·query 오류 처리에 붙인다. `formatToParts`는 Hermes 실기기에서 첫 화면 연결(5-6 A) 때 표시를 확인한다.

## D-076: 가로 전환 — 앱은 세로로 잠그고 [⟲]만 가로로 잠근다, 레이아웃은 창 모양을 따른다
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-5 라우트 골격의 [⟲] 항목. screens.md는 C-a~C-c에서만 수동 가로 전환, ETP 탭에서 세로 복귀, 가로에서 title-bar·tab-bar 높이 줄임을 정했다. app config `orientation: 'portrait'`이면 iOS Info.plist가 세로만 허용해 가로 잠금이 거부된다.
- 결정:
  - `expo-screen-orientation` ~58.0.3(`npx expo install`). app config는 `orientation: 'default'`, 플러그인 `initialOrientation: 'PORTRAIT_UP'`(iOS 시작 방향), `ios.requireFullScreen: true`(iPad 잠금 조건). 루트 `_layout`이 시작할 때 `PORTRAIT_UP`으로 잠근다(Android 시작 방향).
  - `src/lib/orientation.ts`: `lockPortrait`·`lockLandscape`(실패는 무시), `useIsLandscape`(창 너비 > 높이). [⟲]는 지금 창 모양의 반대 방향으로 잠근다. 가로 레이아웃(title-bar 버튼 높이 32·제목 `body` 크기, tab-bar 높이 32 + 하단 inset)도 잠금 상태가 아니라 창 모양으로 정한다. (가로 tab-bar는 D-103으로 숨김)
  - [⟲]는 C title-bar에서 현재 탭이 `etps`가 아닐 때만 보인다. ETP 탭 `focus`와 탭 그룹이 포커스를 잃을 때(A·B·C-d-a로 이동) 세로로 잠근다.
- 근거:
  - Expo 문서는 iOS 27부터 크기 조절 가능한 앱(iPhone Mirroring·iPad)에서 잠금을 선호값으로만 취급한다고 안내한다. 창 모양으로 레이아웃을 정하면 잠금이 거부돼도 화면이 깨지지 않는다.
  - Expo Router `Stack.Screen`의 `orientation` 옵션은 화면마다 고정 방향이라, 같은 탭에서 버튼으로 바꾸는 수동 전환에는 맞지 않는다.
- 후속: Android 에뮬레이터·실기기에서 전환, ETP 탭 복귀, 가로 레이아웃 높이를 눈으로 확인한다(재빌드 필요).

## D-077: 접근 키 저장·입력 세부 — 시작 때 동기 읽기 + 메모리 store, 키가 없으면 루트가 스택 대신 B-b, 확인은 `token` 지정 요청
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-5 접근 키 B-b 첫 단계(D-044 후속). D-044는 SecureStore 저장과 QR·붙여넣기 입력을 정했지만, 앱 시작 때 키 유무 판정, 첫 실행 화면 진입 방법, 저장 전 확인 요청 방법은 정하지 않았다. 확인에 쓸 `GET /v1/settings`는 5-6에서 만든다.
- 결정:
  - `expo-secure-store` ~58.0.2(`npx expo install`), 플러그인 기본값(Android 자동 백업에서 SecureStore 값 제외). 저장 이름은 `access-key`.
  - `src/api/accessToken.ts`: 앱 시작 때 동기 `getItem`으로 한 번 읽어 zustand store(비저장)에 둔다. 저장된 키가 없으면 dev 변형의 `DEV_API_TOKEN`. 읽기 실패는 키 없음으로 본다. `getAccessToken()`은 이 값을 돌려주고, `saveAccessToken()`은 `setItemAsync`에 성공한 뒤에만 메모리 값을 바꾼다.
  - 키 형식은 base64url 43자. QR은 `futureetp-key:v1:` 접두사가 있어야 받고(`requirePrefix`), 붙여넣기는 접두사 없이 키만 넣어도 받는다. 형식이 아니면 서버에 묻지 않는다.
  - 키가 없으면 루트 `_layout`이 `Stack` 대신 `AccessKeyScreen`을 그린다([←] 없음). 저장하면 키 유무가 바뀌어 스택(A)이 그려진다. B > 접근 키로 들어온 경우는 저장 뒤 `router.back()`.
  - 확인은 `apiRequest`의 `token` 옵션(저장된 키 대신 이 키를 보냄)으로 `GET /v1/settings`를 부른다. 응답은 지금 `z.unknown()`이고 5-6에서 설정 스키마로 바꾼다. 저장에 성공하면 모든 query를 무효화한다. `UNAUTHORIZED`면 "키가 맞지 않습니다", 그 밖은 `errors.<code>` 문구이고 저장하지 않는다.
  - 붙여넣기는 `TextInput`(`secureTextEntry`) + [확인]이다. 클립보드 모듈은 쓰지 않는다. B 목록의 접근 키 행에는 키 값 대신 `설정됨`만 보인다.
  - Jest는 `jest.setup.ts`에서 `expo-secure-store`를 메모리 Map으로, `@/api/config`를 키 없는 prod 값으로 mock한다(Jest에는 app config `extra`가 없음).
- 근거:
  - 동기 읽기 한 번이면 첫 렌더부터 키 유무가 정해져 로딩 분기 없이 B-b 또는 A를 고른다. 이후는 메모리 값만 읽어 요청마다 키 저장소를 열지 않는다.
  - Expo Router `Stack.Protected`는 보호할 화면을 모두 나열해야 하고, 막혔을 때 어느 화면으로 가는지가 덜 명확하다. 루트에서 바꿔 그리면 경로 목록을 따로 관리하지 않는다.
  - `TextInput` 붙여넣기는 네이티브 모듈을 늘리지 않고, 키를 화면에 보여 주지 않는다.
- 후속: 5-6에서 `GET /v1/settings`가 생기기 전에는 실서버 확인이 `NOT_FOUND`로 실패한다(dev 변형은 `DEV_API_TOKEN`으로 건너뜀).

## D-078: 접근 키 QR 읽기 — `expo-camera` `CameraView`를 B-b 안에, 마이크 권한 없음, 카메라를 못 열면 붙여넣기 안내
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-5 접근 키 B-b 둘째 단계(D-044, D-077 후속). D-044는 QR 입력과 권한 거부·카메라 없음 때 붙여넣기 안내를 정했지만, 스캐너 방식과 권한 범위는 정하지 않았다. iOS 시뮬레이터에는 카메라가 없고, `CameraView.isAvailableAsync()`는 웹 전용이다.
- 선택지: `CameraView` 화면 안 미리보기 / `CameraView.launchScanner()` 시스템 스캐너(iOS 16+ `DataScannerViewController`, Android Google 코드 스캐너)
- 결정:
  - `expo-camera` ~58.0.12(`npx expo install`). 플러그인은 `cameraPermission` 문구만 주고 `microphonePermission: false`·`recordAudioAndroid: false`로 마이크 권한을 넣지 않는다.
  - [QR 읽기]를 누르면 `useCameraPermissions`의 요청 함수로 권한을 받고, 허용되면 B-b 안에 `CameraView`(`barcodeTypes: ['qr']`, 정사각형)와 [취소]를 띄운다(`QrScanner`). 거부되거나 요청이 실패하면 "카메라를 쓸 수 없습니다. 키를 붙여넣어 주세요."를 보여 준다.
  - `onMountError`(카메라 없음)도 카메라를 닫고 같은 안내를 띄운다. 붙여넣기는 언제나 쓸 수 있다.
  - 읽은 내용은 `parseAccessKey(data, { requirePrefix: true })`로 거른다. 접두사·형식이 아니면 "접근 키 QR이 아닙니다."를 보여 주고 계속 읽는다. 받아들인 QR은 ref로 한 번만 넘겨(카메라는 QR이 보이는 동안 이벤트를 계속 보냄) 카메라를 닫고 붙여넣기와 같은 확인·저장 흐름을 탄다.
  - Jest는 `jest.setup.ts`에서 `CameraView`를 props를 그대로 받는 `View`로, 권한 요청을 기본 허용으로 mock한다(`mockRequestCameraPermission`으로 결과를 바꿈).
- 근거:
  - 시스템 스캐너는 기기·Play 서비스 지원 여부에 따라 달라지고 모달 생명주기를 따로 다뤄야 한다. 화면 안 미리보기는 두 플랫폼에서 같은 흐름이고 Jest로 이벤트를 그대로 검증한다.
  - 녹화를 하지 않으므로 마이크 권한은 요청 이유가 없다.
- 영향: Android 권한 `CAMERA`, iOS `NSCameraUsageDescription`. 네이티브 모듈이라 재빌드가 필요하다.
- 보충(2026-10-30): iOS 권한 문구를 app config `locales`(ko·en, `InfoPlist.strings`)로 기기 언어에 맞춘다. 앱 안 언어 설정과는 따로이고, strings 파일에서는 `$(PRODUCT_NAME)`이 바뀌지 않아 앱 이름을 넣지 않는다. 플러그인의 `cameraPermission`은 strings가 없는 언어의 기본 문구로 남긴다. Android 권한 대화상자는 OS 문구라 따로 둘 것이 없다.

## D-079: 저장된 키 거절(`UNAUTHORIZED`) — 캐시 `onError`가 store에 표시, 루트 레이아웃이 B-b로 이동
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-5 접근 키 B-b 셋째 단계(D-044, D-077 후속). D-044·architecture는 어느 화면에서든 `UNAUTHORIZED`면 B-b로 보내고 저장된 키는 지우지 않는다고 정했지만, 이동을 어디서 하고 B-b 안의 새 키 확인 실패와 어떻게 구분할지는 정하지 않았다.
- 선택지: 캐시 `onError`에서 `router`로 바로 이동 / 캐시는 store에 거절 표시만 하고 루트 레이아웃이 이동 / 화면마다 `ErrorView`에서 이동
- 결정:
  - `createQueryClient`가 `QueryCache`·`MutationCache`의 `onError`로 `reportAuthError`를 부른다. `UNAUTHORIZED`면 접근 키 store(`useAccessKeyStore`)의 `rejected`를 true로 한다. 키는 지우지 않는다.
  - 루트 레이아웃이 키가 있고 `rejected`면 `router.navigate('/settings/access-key')`. 이미 B-b면 그대로다. B-b는 `rejected`인 동안 "키가 맞지 않습니다."를 보여 준다(확인 중에는 숨김).
  - B-b의 새 키 확인 mutation은 `meta: { checksNewKey: true }`로 빼서 저장된 키 거절로 보지 않는다(오류 줄만).
  - `rejected`는 새 키 저장(`saveAccessToken`)이나 B-b를 떠날 때(언마운트) 지운다. 새 키 없이 [←]로 떠나면 옛 키가 다시 거절될 때 또 B-b로 온다.
- 근거:
  - 이동을 한곳에 모으면 화면마다 처리하지 않아도 된다. `src/api`는 라우터를 모르고 store만 바꾸므로 레이어 방향(route → 화면 → query → `src/api`)을 지킨다.
  - 여러 query가 한꺼번에 거절돼도 표시는 하나라 이동은 한 번이다.
- 영향: `UNAUTHORIZED`는 재시도 대상이 아니므로(D-042) 이동 뒤 반복 요청은 없다. 네이티브 변경 없음.

## D-080: 접근 키 스크립트 — 루트 `scripts/access-key.mjs` + `toqr`, 기존 키는 stdin으로만
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-5 접근 키 B-b 넷째 단계(D-044 후속). D-044는 `scripts/`의 스크립트가 32바이트 base64url 키를 만들고 QR(`futureetp-key:v1:<키>`)을 터미널에 띄운다고만 정했다. Node에는 QR 인코더가 없고, 키는 하나라 두 번째 기기도 같은 키의 QR을 다시 읽어야 한다.
- 선택지: QR 인코더 — `qrcode` 패키지 / `toqr`(Expo CLI가 터미널 QR에 쓰는 것, 이미 lock에 있음) / Homebrew `qrencode` / 직접 구현. 기존 키 입력 — 명령 인자 / stdin
- 결정:
  - 루트 `scripts/access-key.mjs`(빌드 없이 `node`로 실행, 루트 devDependency `toqr` 0.1.1 고정). `npm run access-key`는 새 키, `npm run access-key -- --show < 파일`은 stdin의 기존 키(43자 형식 검사)로 QR을 띄운다.
  - 출력은 half-block QR(여백 2모듈, 어두운 배경 터미널 기준) → `API_TOKEN=<키>` 줄 → 넣을 곳 안내. 서버에는 `infra/.env`(dev는 `apps/server/.env`)의 `API_TOKEN`으로 넣는다.
- 근거:
  - `toqr`은 의존성 없는 작은 인코더이고 Expo CLI가 이미 받아 오므로 새로 받는 코드가 없다. 직접 의존으로 고정해 Expo CLI 버전이 바뀌어도 스크립트가 깨지지 않게 한다.
  - 키를 명령 인자로 받으면 셸 기록·프로세스 목록에 남는다.
  - 생성한 QR을 이미지로 그려 macOS CoreImage로 읽어 내용이 같음을 확인했다.
- 영향: ESLint Node 전역을 `scripts/**`에도 건다. 앱·서버 코드 변경 없음.

## D-081: 설정 API — shared 스키마 하나로 검증, `quietTime` 객체, 부분 PATCH, 전체 설정 응답
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-6 설정 첫 단계. product.md는 설정 값의 범위(rare 레벨 0.1~49.9·소수 첫째 자리·서로 다른 5개·저장 때 오름차순, 거부 시간 30분 단위·자정 넘김)만 정했고, architecture는 `GET·PATCH /v1/settings`만 적었다. 응답 모양, PATCH 범위, 검증 위치가 정해지지 않았다.
- 선택지: PATCH 범위 — 전체 교체(PUT) / 바꿀 필드만(부분). 거부 시간 — DB처럼 두 필드 / `quietTime: { startMin, endMin } | null`. 검증 — 서버만 / shared 스키마를 앱·서버가 함께
- 결정:
  - `packages/shared/src/settings.ts`: 응답 `settingsSchema`(`locale`·`timezone`·`basis`·`maPeriod`·`window`·`rareLevels`·`alertCommodity`·`quietTime`)와 본문 `settingsPatchSchema`(모든 필드 선택, 모르는 필드 거절, rare 레벨 정렬 transform). 범위 상수(`RARE_LEVEL_*`·`QUIET_*`)도 내보낸다.
  - 시간대는 `Intl.DateTimeFormat`이 받는 IANA 이름만 받는다. `updatedAt`은 응답에 넣지 않는다.
  - 서버 `api/settings.ts`의 `settingsRoutes(store)`를 `createApp`의 `settings` 옵션으로 연결한다. DB 구현은 `db/settingsStore.ts`(id=1 행 갱신 + `updatedAt`, `quietTime` ↔ 두 컬럼). PATCH는 바꾼 뒤의 전체 설정을 돌려준다. JSON이 아니거나 스키마 실패면 `VALIDATION_FAILED`(메시지 `z.prettifyError`).
  - 앱 `src/api/settings.ts`에 `getSettings`·`patchSettings`, B-b 키 확인(`verifyAccessKey`)은 응답을 `settingsSchema`로 검증한다.
- 근거:
  - 시간대(앱 실행)·언어(B)·이격도차트 설정(B)·알림 설정(B-a)을 서로 다른 화면이 따로 바꾸므로 부분 PATCH가 맞다. 전체 교체는 다른 기기가 바꾼 값을 덮는다.
  - `quietTime`을 객체로 두면 "둘 다 null이거나 둘 다 있음"(DB check)을 타입이 지킨다.
  - 같은 스키마로 앱 입력 오류를 그 자리에서 보이고(product.md) 서버도 같은 규칙으로 막는다.
- 영향: dev DB와 임시 dev 서버(curl)로 조회·부분 변경·정렬·거절을 확인했다. 네이티브 변경 없음.

## D-082: B 화면 선택 항목 — 낙관적 PATCH(scope 직렬), 언어는 기기 먼저, 공용 `SegmentedControl`
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-6 B 화면 첫 단계(rare 레벨 입력·시간대 PATCH는 다음 단계). screens.md B는 항목과 기본값만 정했고, 저장 시점·실패 처리·언어의 기기/서버 순서는 정하지 않았다.
- 선택지: 저장 — [저장] 버튼 / 고르면 바로 PATCH. 표시 — 서버 응답 뒤 / 낙관적 갱신. 언어 — 서버 성공 뒤 바꿈 / 기기 먼저 바꾸고 서버에 보냄
- 결정:
  - 고르면 바로 그 필드만 PATCH한다(`features/settings/useSettings.ts`의 `useUpdateSettings`). `onMutate`에서 캐시를 먼저 바꾸고, 성공하면 서버 응답으로 덮고, 실패하면 되돌린 뒤 화면 위에 오류 줄(`settings.saveFailed` + 에러 code 문구)을 띄운다. mutation `scope: { id: 'settings' }`로 연달아 바꿔도 보낸 순서대로 하나씩 간다.
  - 언어는 기기 설정을 먼저 바꾸고 `{ locale }`을 PATCH한다. 실패해도 기기 언어는 그대로다(오류 줄만). 등락 색은 기기에만 둔다.
  - 이격도차트 영역만 설정 조회에 묶는다. 조회 중에는 고른 칸 없이, 처음 조회 실패면 그 자리에 `ErrorView`(다시 시도)를 둔다. 표시 설정과 하위 화면 행은 늘 쓸 수 있다.
  - 알림 행 값은 대상 원자재 이름, 꺼져 있으면 `끔`.
  - `components/SegmentedControl`: 이름 + `radiogroup`/`radio`(checked) 칸. 테스트는 `getByRole('radio', { name, checked })`로 찾는다.
- 근거:
  - 선택 항목은 값이 몇 개뿐이라 바로 저장이 자연스럽고, 낙관적 갱신이면 네트워크 지연 동안 칸이 멈춘 것처럼 보이지 않는다.
  - 언어는 기기 UI 설정(D-047)이고 서버 값은 푸시 문구용 사본이라 서버 실패로 화면 언어를 막을 이유가 없다.
- 영향: B-b 테스트는 B가 설정을 조회하므로 `@/api/settings`를 mock한다. 네이티브 변경 없음.

## D-083: B rare-level 입력 — 칸을 벗어날 때 검증·정렬 저장, shared 스키마 재사용
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-6 B 둘째 단계. screens.md B는 범위 안내·오류·저장 막기·정렬만 정했고, 저장 시점과 검사 방식은 정하지 않았다.
- 선택지: 저장 시점 — 글자마다 / 칸을 벗어날 때 / [저장] 버튼. 검사 — 앱 따로 / shared 스키마
- 결정:
  - rare-level은 5칸 숫자 입력(`features/settings/RareLevelsInput`)이다. 칸을 벗어날 때(`onEndEditing`) 5개 모두 검사해, 맞으면 오름차순으로 정렬해 `PATCH { rareLevels }`(D-082의 낙관적 갱신·scope)하고 칸은 서버 값(정렬됨)으로 돌아간다. 저장된 값과 같으면 보내지 않는다.
  - 검사는 shared `rareLevelSchema`(범위 0.1~49.9·소수 첫째 자리)와 중복 검사다. 빈 칸·숫자 아님도 범위 오류로 본다. 소수점 쉼표(`30,5`)는 점으로 바꿔 읽는다.
  - 칸 아래 한 줄은 평소 범위 안내, 문제가 있으면 오류 문구(범위 / 중복)로 바뀐다. 오류가 있으면 저장하지 않고 입력한 값을 그대로 둔다. 다시 입력하면 오류를 지운다.
  - 조회 중에는 칸을 막는다. 저장 실패는 D-082와 같이 되돌리고 화면 위 오류 줄을 띄운다.
- 근거:
  - 한 칸을 바꾸는 동안 다른 칸과 잠시 중복될 수 있어(5→10으로 바꾼 뒤 10→12) 매 글자 검사·저장보다 칸 단위가 맞다. [저장] 버튼은 다른 항목이 모두 바로 저장이라 동작이 갈린다.
  - 서버와 같은 스키마를 써서 앱이 통과시킨 값을 서버가 거절하는 일을 없앤다.
- 영향: shared가 `rareLevelSchema`를 내보낸다. 네이티브 변경 없음.
- 보충(2026-10-30, 실기기 피드백): 저장 시점을 칸을 벗어날 때에서 키패드가 닫힐 때(`keyboardDidHide`)로 바꿨다. 칸마다 저장하면 다섯 칸을 차례로 입력하는 중에 정렬된 서버 값이 칸에 들어와 값이 바뀌었다. 키패드는 화면을 끌거나(`keyboardDismissMode="on-drag"`) iOS [완료] 줄(`components/KeyboardDoneBar`, 화면을 `KeyboardAvoidingView`로 감싸 키패드 위에 붙임)로 닫는다. `InputAccessoryView`는 RN 0.88에서 deprecated라 쓰지 않는다.
- 보충(2026-11-25, 사용자 요청): 키패드는 [완료](iOS 키패드 위 줄, Android 키패드의 완료 키)로만 닫는다. 화면을 끌거나 빈 곳을 눌러 닫히던 동작(`keyboardDismissMode="on-drag"`, `keyboardShouldPersistTaps="handled"`)을 `none`·`always`로 바꿨다. 다섯 칸을 고치다 스크롤만 해도 키패드가 닫히며 저장·검증이 돌던 것을 막는다. Android 시스템 뒤로 가기로 닫히는 것과 다른 화면으로 이동할 때 닫히는 것은 OS 동작이라 그대로다.
- 보충(2026-11-25, 사용자 요청): 키패드가 올라오면 포커스된 입력칸이 키패드·iOS [완료] 줄에 가리지 않게 ScrollView를 끌어올린다(`components/useKeepFocusedInputVisible`). `keyboardDidShow`에서 입력칸과 ScrollView를 `measureInWindow`로 재고, 보이는 아래(ScrollView 아래와 키패드 위 중 높은 쪽)보다 입력칸 아래 + 48pt(안내 한 줄)가 내려간 만큼 스크롤한다. iOS는 [완료] 줄이 늦게 나타나 ScrollView가 다시 줄므로 `onLayout`에서 한 번 더 맞춘다. Android는 창이 줄지 않는 경우에도 끌어올릴 여유가 있게 키패드가 열린 동안 내용 아래에 키패드 높이만큼 여백을 둔다. iPhone 14 Pro dev 빌드에서 칸과 안내 줄이 [완료] 줄 위에 보이는 것을 확인했다(2026-11-25, 사용자가 기기에서 직접. 미러링은 키패드를 띄우지 않는다). Android 에뮬레이터(Pixel_API_36, dev 빌드)에서도 키패드 위로 칸과 안내 줄이 보이고 완료 키로 닫으면 아래 여백이 사라지는 것을 확인했다(2026-11-25).


## D-084: 앱 실행 때 시간대 PATCH — 루트에서 설정 조회마다 비교, 시간대당 1회
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-6 B 셋째 단계. D-048은 "앱 실행 때 시간대가 바뀌었으면 `PATCH /v1/settings`"만 정했고, 비교 대상·시점·실패 처리는 정하지 않았다.
- 선택지: 비교 대상 — 서버 설정 값 / 기기에 저장한 마지막 전송 값. 시점 — 실행 1회 / 설정을 받을 때마다(앱 복귀 포함)
- 결정:
  - 루트 레이아웃이 접근 키가 있을 때만 `features/settings/TimezoneSync`(화면 없음, D-137에서 `DeviceSettingsSync`로 바꾸고 언어도 맞춤)를 띄운다. 설정 query(`useSettings`)를 받을 때마다 기기 시간대(`expo-localization` `getCalendars()[0].timeZone`)를 서버 값과 비교해, 다르면 `PATCH { timezone }`(D-082의 낙관적 갱신·scope)한다.
  - 같은 시간대는 프로세스당 한 번만 보낸다. 실패해도 오류 줄 없이 다음 실행에서 다시 시도한다. 시간대를 읽지 못하거나 shared 스키마(IANA)를 통과하지 못하면 보내지 않는다.
  - 설정 query는 앱 복귀 때 다시 조회되므로(D-030), 앱을 켜 둔 채 이동해도 복귀 때 갱신된다.
  - Jest는 기기 시간대를 Asia/Seoul로 고정한다(`jest.setup.ts`, jest-expo 기본은 America/New_York).
- 근거:
  - 서버 값과 비교하면 다른 기기나 서버 초기값과 어긋난 경우도 맞춰진다. 기기 저장 값은 서버가 바뀐 경우를 놓친다.
  - 실패 때 되돌림(`setQueryData`)이 다시 비교를 부르므로 시간대당 1회로 무한 반복을 막는다. 사용자가 고른 변경이 아니라 오류 줄을 띄우지 않는다.
- 영향: 네이티브 변경 없음(`expo-localization`은 이미 있음). 푸시 토큰 등록(5-8 `PUT /v1/devices`)과는 따로 간다(D-048).

## D-085: `GET /v1/commodities` — 거래일·대표월물·표시 값 고르는 규칙
- 날짜: 2026-10-27
- 상태: 확정
- 맥락: TODO 5-6 A 첫 단계(서버). product.md 월물 목록과 D-048 휴장 표시 값은 정했지만, 응답 필드, 어느 거래일 기준으로 고르는지, "현재 대표월물"이 roll_weight 어느 행인지, `asOf`·`delayed`를 어떻게 정하는지는 정하지 않았다.
- 결정:
  - 응답(shared `commoditiesSchema`): `{ freshness, commodities: [{ code, priceDecimals, alert, contracts: [{ symbol, contractMonth, price, change, changePct, noTrade, isFront }] }] }`. 원자재 이름은 보내지 않는다. 앱이 `commodities.<code>` i18n 키로 쓴다(D-033). 가격은 반올림하지 않고 앱이 `priceDecimals`로 맞춘다.
  - 기준 거래일 T = `marketStatus(now).tradeDate`(정산 대기면 직전 거래일). 정산 완료 거래일은 DAILY_SETTLE 성공 기록, 없으면 저장된 일봉의 마지막 날이다(`jobs/settle.ts`와 같음). T가 없으면(달력 없음) 500 `INTERNAL`이다.
  - 월물 목록: `selectMonthList(contracts, T, front)`. 대표월물은 roll_weight FRONT 중 T 이하 가장 최근 행이다. 장중에는 직전 거래일 행(그날 보유 월물), 정산이 끝나면 T 행(다음 거래일 보유 월물)이 된다.
  - 표시 값(`calc/quotes.ts` `buildQuotes`): T 정산가 → T의 최근 스냅숏 → 직전 거래일 정산가(`noTrade`) 순. 셋 다 없으면 `price: null`(2026-11-13 고침: 그 전 마지막 정산가까지 본다, 아래 리뷰 수정). 장 상태로 나누지 않는다(장중에는 T 정산가가 없음). `change`·`changePct`는 직전 거래일 정산가 대비이고, `noTrade`이거나 직전 정산가가 없으면 null이다.
  - `asOf` = 표시한 값 중 가장 늦은 시각(스냅숏 `capturedAt`, 일봉 `revisedAt ?? collectedAt`). 값이 하나도 없으면 조회 시각이다. `delayed` = 스냅숏을 하나라도 썼는지.
  - `alert` = 설정의 `alertCommodity`와 같은 원자재. 조회는 `db/commoditiesStore.ts`(`CommoditiesStore`), 조립은 `api/commodities.ts` `loadCommodities`이고, 라우트 테스트는 메모리 저장소로 한다.
  - 리뷰 수정(2026-11-13, 코드 리뷰, 사용자가 권장안 선택): 거래 없음 표시 값은 직전 거래일 정산가가 없으면 그 전 마지막 정산가다(store `lastBarsBefore`: 월물별 T 전 가장 최근 일봉). product.md 월물 목록·screens.md A의 "마지막 정산가"에 맞춘다. 적재 데이터는 거래 없는 날에도 봉이 있었지만 Massive는 주지 않아(D-095), 이틀 넘게 거래 없는 드문 월물(은 4~5번째 등)이 빈 값으로 보였다. 일봉이 하나도 없을 때만 `price: null`이다. 등락은 그대로 비운다.
- 근거:
  - 장 상태로 값을 나누지 않고 우선순위 하나로 고르면, 마감 뒤 정산 전(그날 마지막 스냅숏)과 정산 뒤(정산가)를 같은 코드가 처리한다(D-048).
  - 대표월물을 "T 이하 최근 행"으로 두면 장중에는 지금 보유 월물을, 주말에는 다음 개장 때 보유할 월물을 보여 준다. C-a 대표월물 전환일 점선(D-103)과도 같은 행을 쓴다.
- 영향: `createApp`에 `commodities` 저장소가 필수 인자로 늘었다(테스트는 `api/commodities.fixtures.ts`). 앱 화면은 다음 단계.

## D-086: `GET /v1/commodities/:code/disparity` — 설정은 query로, 잠정 봉·rare 레벨은 조회 때 calc
- 날짜: 2026-10-27
- 상태: 확정 (행 객체 유지 여부는 5-4 적재 뒤 실제 응답으로 확인, D-046)
- 맥락: TODO 5-6 C-a 첫 단계(서버). architecture.md 초안은 `?basis&ma&window`와 "지수 일봉, 이평선, rare-level 밴드, 롤 구간"만 정했다. rare 레벨을 어디서 읽는지, 밴드를 누가 그리는지, 오늘 잠정 봉·대체 기준값·십자선 월물 구성을 어떤 필드로 줄지 정하지 않았다.
- 결정
  - query: `basis`·`ma`·`window`·`levels`(쉼표 5개, shared `rareLevelsSchema`로 검증·정렬). 앱이 설정 값을 보낸다. 모르는 원자재는 404 `NOT_FOUND`, 잘못된 query는 400 `VALIDATION_FAILED`.
  - 응답(shared `disparityChartSchema`): `freshness`, `priceDecimals`, 실제 `basis`와 `fallback`, `maPeriod`·`window`, `distribution`(`actualStartDate`·`sampleCount` 또는 null), `rareLevels`(위 방향 오름차순 → 아래 방향 오름차순, `{ direction, level, disparity, price }`), `currentTail`(마지막 봉 이격도의 가까운 꼬리 백분위), `provisional`, `bars`(행 객체 `{ tradeDate, open, high, low, close, ma, disparity, inRoll, holdings }`).
  - 가격(OHLC·이평선·rare-level `price`)은 `index_scale.ratio`를 곱한 값이다. 산출 불가일도 봉 행을 두고 OHLC를 null로 준다.
  - 대체: `basis`가 KR·US인데 그 원자재의 `roll_rule`이 없으면 FRONT로 응답하고 `fallback: true`다.
  - `holdings`: 봉 t를 만든 보유 월물 = 직전 거래일 `roll_weight`(종가 뒤 비중) 행, 만기순 `{ contractMonth, weight }`. 첫 봉은 빈 배열. 대표월물 전환일(세로 점선, D-103)은 앱이 연속한 두 봉의 `holdings`가 바뀌는 곳(옛 월물의 마지막 날)에서 찾는다.
  - 오늘 잠정 봉: 기준 거래일 T(`marketStatus`, D-085)의 최근 `index_snapshot`이 저장된 마지막 봉보다 늦은 거래일이고 `last`가 있으면 붙인다(`provisional: true`). 이평선·이격도는 저장된 유효 종가로 `liveMovingAverage`·`liveDisparity`(D-067)를 그 자리에서 부른다. `inRoll`은 한국형·미국형이면 규칙의 영업일 순번으로 그날이 롤 영업일인지 정한다(`isRollPeriodDay`, 저장된 봉의 `in_roll_period`와 같은 판정). 대표월물은 전환이 그날 거래량으로 정해져 장중에는 모르므로 `false`다(2026-10-30 수정: 처음에는 보유 월물이 둘 이상인지로 정해 롤 첫날 장중을 놓치고, 3 leg인 미국형 CL BCBCLI는 늘 롤 중으로 나왔다).
  - rare 레벨·꼬리 백분위는 저장된 `disparity_distribution.sorted_values`로 조회 때 `rareLevelDisparity`·`tailPercentile`을 부른다. 기간별 rare-level 선은 보내지 않고 앱이 `ma(t) × (1 + disparity / 100)`로 그린다.
  - `asOf`: 잠정 봉이면 스냅숏 `capturedAt`(`delayed: true`), 아니면 `index_scale.updated_at`(마지막 재계산), 적재 전이면 조회 시각. 적재 전에는 빈 `bars`와 null 분포로 200을 준다.
  - 조회는 `db/disparityStore.ts`(`DisparityStore`), 조립은 `calc/disparityChart.ts` `buildDisparityChart`와 `api/disparity.ts` `loadDisparityChart`다.
- 근거
  - 설정을 query로 받으면 앱 query key(D-072)에 그대로 들어가 B에서 설정을 바꾸면 따로 무효화하지 않아도 다시 조회된다. 서버가 설정을 읽으면 PATCH 뒤 원자재 조회를 모두 무효화해야 한다.
  - rare 레벨은 사용자가 바꾸는 값이라 미리 저장할 수 없다. 그래서 커브(D-046)처럼 조회 때 calc를 부르는 예외에 C-a를 더한다. 계산은 정렬된 배열 백분위 몇 번이라 가볍다.
  - 기간별 밴드 10개를 보내면 봉 4,000개에 숫자 40,000개가 늘어 응답이 두 배 가까이 된다. 밴드는 비율 하나를 곱하는 표시 변환이라 앱에 둔다(LC·HC도 보이는 구간 기준이라 앱이 계산한다).
- 영향: D-041의 "조회 API는 읽기만" 예외가 커브·C-a 두 개가 된다. `createApp`에 `disparity` 저장소가 필수 인자로 늘었다(테스트는 `commodities.fixtures.ts` `UNUSED_DISPARITY`). shared `settingsPatchSchema.rareLevels`는 `rareLevelsSchema`를 쓴다.

## D-087: 차트 공용 부품(`src/charts/`) — 한글은 Skia Paragraph, 선은 UI 스레드 경로 변환
- 날짜: 2026-10-27
- 상태: 확정 (한글 표시·선 굵기·제스처 성능은 C-a 화면 연결 뒤 에뮬레이터·실기기에서 확인)
- 맥락: TODO 5-6 C-a 둘째 단계. D-056 스파이크가 넘긴 것: 한글 글꼴(번들 `useFont` 또는 Paragraph), y축 특수 라벨, '전체'에서 이동 막기, 스파이크 이관.
- 결정
  - 한글: 한글이 들어가는 캔버스 글자(x축 월 라벨, 최고가·최저가 꼬리표, 롤 마커)는 Skia Paragraph로 그린다. `Skia.ParagraphBuilder.Make()`는 시스템 글꼴 관리자에 대체 글꼴을 켜고 만들어(react-native-skia 2.14 `JsiSkParagraphBuilder`의 `enableFontFallback`) 글꼴을 번들하지 않아도 된다. 숫자만 쓰는 y축·십자선 라벨은 `matchFont`로 둔다. 같은 글자·색의 Paragraph는 캐시한다(`chartText.ts`). (2026-11-04 추가: iOS에서 `matchFont`는 Helvetica, Paragraph는 시스템 글꼴(SF)이라 x축 월 라벨 숫자와 y축 숫자 모양이 달랐다. 글꼴 이름을 `CHART_FONT_FAMILY` 상수 하나로 두고 Paragraph 글꼴 목록 맨 앞에도 넣어, 숫자는 같은 글꼴로, 그 글꼴에 없는 한글만 대체 글꼴로 그린다.)
  - 이평선·rare-level 밴드: 변환 그룹 안에서 그리면 x·y 배율만큼 선이 굵어진다. 변환 전 좌표로 경로를 한 번 만들고(`useMemo`), UI 스레드 `useDerivedValue`에서 `PathBuilder.MakeFromPath(path).transform(matrix)`로 화면 좌표로 바꾼다(D-106으로 보이는 구간만 점마다 변환하는 방식으로 대체). 봉은 스파이크대로 변환 그룹 안(꼬리 헤어라인)이다.
  - y 자동 맞춤은 봉 고가·저가가 아니라 봉마다 그날 이평선·밴드까지 포함한 위·아래 끝(`chartEnvelope`)으로 한다(screens.md "보이는 봉과 선이 모두 들어가게"). 이 두 값은 `CartesianChart`의 yKeys(`hi`·`lo`)라 기본 y 범위도 선을 포함한다.
  - y축 특수 라벨: 우선순위(현재가 → 이평선 → 현재가에 가까운 rare-level) 순으로 겹치지 않는 것만 그리고, 특수 라벨과 겹치는 기본 눈금 텍스트는 숨긴다(격자선 유지). 현재가는 회색 수평 점선을 함께 그린다.
  - 롤 음영·마커·꼬리표·축은 victory-native 변환 컨텍스트(JS)로 다시 그린다(개수가 적다). '전체'(k=1)에서는 `transformConfig.pan.enabled`를 꺼서 이동 제스처를 막는다.
  - 십자선 상세 박스는 캔버스가 아니라 RN View로, 봉에 붙을 때(햅틱과 같은 시점) 상태를 바꿔 손가락 반대편 절반에 띄운다. 내용은 화면이 `renderDetail(index)`로 준다(i18n·RN Text 그대로).
  - `CandleChart`는 C-a·C-c 공용이다(→ D-093: C-c는 `LinesChart`로 나누고 확대·이동·십자선만 공용 hook). 입력은 OHLC 봉, 위·아래 끝, 선 목록, 특수 라벨, 롤 음영·마커, 기간 봉 수(`PERIOD_BARS`, 월 21·연 252거래일), 보이는 범위 콜백.
  - 대표월물 전환 마커는 D-086대로 보유 월물이 바뀐 봉의 앞 봉(전환일)에 단다. 라벨은 새 월물의 월 번호(`2`)이고 앞 라벨과 겹치면 뺀다. 전체 월물명은 십자선 상세(`DEC26 → FEB27`)에서 보여 준다(2026-10-28 변경: 처음엔 `→FEB27`이었는데 12M에서 이웃 마커 라벨이 붙어 읽을 수 없었다). (마커는 D-103으로 전환일 세로 점선으로 대체, 월물명은 십자선 상세에 그대로)
- 근거: 글꼴 번들은 한글 글꼴 하나만 수 MB이고 굵기별로 늘어난다. Paragraph는 기기 시스템 글꼴을 그대로 써서 RN Text와 모양도 같다. 경로 변환은 봉 4,000개짜리 선 11개를 제스처 프레임마다 JS에서 다시 만들지 않으려는 것이다.
- 영향: `formatPrice`가 worklet이 됐다(십자선 가격 라벨이 UI 스레드에서 부른다). 테마 토큰에 `rollShade`·`rollMarker`·`extremeTag`, i18n에 `chart.months`·`chart.highTag`·`chart.lowTag`가 늘었다.

## D-088: Databento 1회 적재 — statistics로 거래일 OHLC, 연도 2자리 심볼, 과거 거래일
- 날짜: 2026-10-28
- 상태: 확정
- 맥락: TODO 5-4 첫 항목. 받은 원본(`~/futureetp-data/databento`, 저장소 밖)을 `contract`·`daily_bar`·과거 `trading_day`로 바꾸는 규칙이 필요했다. 받아 보니 `ohlcv-1d`는 UTC 날짜 봉(일요일 행 있음)이라 CME 거래일(전날 17:00 ~ 당일 16:00 CT)과 맞지 않았다. Databento에 거래일 기준 일봉 스키마는 없다(`metadata.list_schemas`). 또 연도 1자리 심볼(`CLZ6`)만 요청해 NG가 2025-05-28에서 끊겼다.
- 선택지(OHLC): 이미 받은 `statistics`의 시가·세션 고가·저가 메시지로 만듦(추가 비용 없음) / `ohlcv-1h`를 받아 CT 세션으로 묶음(약 $33.45)
- 결정
  - OHLC는 `statistics`에서 만든다. 고가(stat 5)·저가(4)는 세션 안 최대·최소, 시가(1)는 첫 체결(고가·저가 메시지) 전 마지막 값이고 같은 시각이면(MDP3) 그 뒤 첫 값이다. 메시지의 세션은 `ts_event`의 CT 시각이 16:45 이후면 다음 날이고, 그 날짜 이상 첫 거래일에 붙인다(휴일·주말 세션은 다음 거래일). 고가·저가 중 하나가 없거나 `저가 > 고가`, 시가가 범위 밖이면 OHLC를 비운다(D-066이 정산가로 대신함). `ohlcv-1d`는 쓰지 않는다.
  - 정산가(stat 3)는 `ts_ref`가 있는 메시지만, 같은 월물·거래일은 마지막 값. `ts_ref`가 2010-06-07 전(데이터셋 시작 전 재전송)이거나 주말(월물 1개짜리 잘못 붙은 재전송 2건)이면 버린다. 거래일 = 정산가가 있는 날짜. 단, 모든 월물 정산가가 직전 거래일과 같은 날은 휴장일 재전송이라 거래일이 아니고 그날 봉도 버린다(성금요일 7일·2010-12-24는 체결도 없음, 2015-07-03 독립기념일 대체 휴일은 중간 정지라 체결만 있음). 1차 읽기 끝에 판정해 ts_ref 없는 거래량도 직전 거래일에 붙는다.
  - 정산가·확정 거래량은 같은 월물에서 더 늦은 거래일(`ts_ref`)을 받은 뒤 이전 거래일로 오는 메시지를 버린다(파일은 수신 순서). 전수 조사에서 정산가 326건·거래량 882건 중 값이 다른 것은 2020-04-20 CLK0 확정 정산가(−37.63)가 04-17로 붙어 온 1건과 NG 2037년물이 없던 날짜(2024-11-11)로 온 4건뿐이었다(재계산 점검 때 CLK20 04-17이 −37.63이라 발견).
  - 확정 거래량(stat 6)은 `ts_ref`가 있으면 그 거래일의 마지막 값이다. 없던 시기(~2015-11)는 16:00 CT 뒤 처음 받은 값을 그 이하 마지막 거래일에 붙인다. 정산가가 없는 날(추수감사절 등)의 거래량은 버리고, 거래량 메시지가 없는 봉은 0이다(거래 없는 원월물).
  - 월물 매핑은 `instrument_id` → `definition`의 만기 연·월(`maturity_year`·`maturity_month`)로 표준 심볼(D-049)을 만든다. 최종 거래일은 `expiration`의 CT 날짜, 첫 거래일은 `activation`의 세션 날짜(실제 첫 거래일 이하, 수집 대상 필터에만 씀). 같은 `instrument_id`가 다른 월물로 나오면 적재를 멈춘다. `contract`는 봉이 있는 월물만 넣는다.
  - 연도 2자리 심볼: CL은 먼 월물(2030년 이후 만기), NG는 2025년부터 모든 월물이 `NGF27`처럼 연도 2자리다. 다운로드는 CL·NG에 연도 2자리 묶음(10~39년, `<연도>.2y.csv.zst`)을 더 받는다(약 $0.89). 금·은은 없다(요청하면 422). definition에서 단일 월물은 raw 심볼이 `원자재 코드 + 월 코드 + 연도 1~2자리`인 행이다. 같은 월물의 연도 1자리·2자리 심볼(`CLZ9`·`CLZ19`)은 `instrument_id`가 같아 봉이 겹치지 않는다.
  - 과거 `trading_day`는 어느 원자재든 정산가가 있는 날짜이고 세션 시각은 비운다(D-048). 달력 입력 행(2026~)은 건드리지 않고 겹치는 구간의 차이만 출력한다.
  - 실행: `npm run databento:import -w apps/server -- [--dry-run] [--data <폴더>]`. upsert라 다시 실행해도 같다. 결과에 없는 Databento 봉과 세션 시각 빈 과거 `trading_day` 행은 지운다(규칙이 바뀌어 빠진 날).
- 근거: 거래소 세션 통계라 CME가 공표하는 거래일 고가·저가와 같은 기준이고 비용이 없다. 2011·2024 CL 날짜별 최대 거래량 월물에서 정산가가 고가·저가 밖인 날은 0이고 시가는 2011년 5일만 빠졌다. 원월물은 거래 대부분이 스프레드라 정산가가 단일 월물 체결 범위 밖인 봉이 있다(원천 그대로 둔다).
- 검증(2026-10-28): 1차 적재(NG 2025-05까지) 4,131 거래일 2010-06-07~2026-10-26, 2026 구간이 달력 입력과 일치. GC·SI·CL 전체 재계산 각 3~4초, 산출 불가일 0, 지수 캔들의 종가가 고가·저가 밖인 날 기준값별 2~7일. 2차 적재(연도 2자리 묶음 추가): CL 320월물·415,352봉, NG 342월물·566,235봉, 모르는 `instrument_id` 0, NG 2025-06 이후 거래일마다 봉 있음.
- 달력 대조(2026-10-28): `pandas_market_calendars` `CMEGlobex_EnergyAndMetals`(4.6.1, 시스템 Python 3.9라 5.x 대신. 에너지·금속 휴일 규칙 파일은 5.2.4와 같고 시간대 표기만 다름)와 2010-06-07~2025-12-31 비교. 처음에는 DB에만 있는 날 8일(휴장일 재전송)이 나와 위 규칙을 넣었다(2014-04-18은 4/17 확정 거래량까지 가져가 4/17이 0이었다). 다시 적재 뒤 과거 거래일 3,917일, DB에만 있는 날 0. pmc에만 있는 105일 중 100일은 공휴일 중간 정지일(pmc는 거래일로 셈, 우리는 정산가가 없어 뺌)이다. 나머지 5일은 Databento 공백이라 거래일에서 뺀 채 둔다: 2014-09-23~25(statistics·ohlcv-1d 모두 메시지 없음), 2020-02-27·2020-06-30(체결은 있고 정산가 메시지 없음). 다음 거래일 수익률이 공백일을 합친 값이 되고 이평선 창이 최대 3봉 밀리지만, 모두 월말이라 롤 구간·만기와 겹치지 않는다. NYSE만 쉰 날 4일(2012-10-29·30, 2018-12-05, 2025-01-09)은 거래일에 있고, 원자재 일부만 빠진 거래일은 없다.
- 재계산 점검(2026-10-28, 위 규칙 반영 뒤 다시 적재): 4,122거래일, 4종 × 3기준값 재계산 13초, 산출 불가일 0. 2020-04-20 음수 정산가는 CLK20뿐인데 그날 대표월물·한국형은 이미 CLM20, 미국형은 CLN20·CLZ20·CLM21이라 산출 불가가 생기지 않는다. FRONT 지수 수익률은 전일 보유 월물 정산가 비율과 일치(차이 < 1e-15), 대표월물 되돌아감 0, 전환은 CL·NG 연 12회·GC·SI 연 5회, 최종 거래일 안전장치 전환은 NG 2회. 롤 비중 합은 모두 1. 금·은 한국형·미국형은 예상대로 거의 같다. 보유 월물 정산가가 전일과 같은 날(CL 66·NG 44·GC 18·SI 15)은 틱 크기로 본 우연 수준이고 표본(CLK20 2020-04-15·16 19.87)은 실제 값이다.
- 다운로드 사고: 외부 종료로 보였던 첫 다운로드 프로세스가 실제로는 살아 있어 재시작한 프로세스와 같은 `.part`에 동시에 썼다(약 28개 청크 중복 과금). 받은 파일은 모두 zstd·CSV 검사를 통과했다. 이제 `.part`를 요청(과금) 전에 배타 생성(`wx`)해 동시 실행은 과금 없이 실패한다. 받다가 실패하면 그 프로세스가 만든 `.part`를 지운다(처음에는 남겨 둬 같은 프로세스의 1회 재시도가 `EEXIST`로 실패했다, 연도 2자리 묶음 다운로드 때 발견). 강제 종료로 남은 `.part`만 손으로 지운다.
- 영향: `sources/databentoBars.ts`(규칙·테스트), `sources/databentoImport.ts`(CLI), `sources/databento.ts`(`LOAD_SCHEMAS`에서 `ohlcv-1d` 제외, `twoDigitRawSymbols`).

## D-089: 지수 재현 검증 — 미국형은 ProShares NAV와 일치, 한국형은 종가로는 판별 불가
- 날짜: 2026-10-28
- 상태: 미국형 확정, 한국형 CL·GC·SI는 S&P GSCI 지수 이력으로 확정(2026-10-28 재검증, `NYSE_ONLY_CLOSED`에서 2025-01-09 뺌), 한국형 NG는 비교 대상 없음
- 맥락: TODO 5-4. D-048의 지수 재현 검증. D-065의 `NYSE_ONLY_CLOSED`·BCBCLI 첫날 수량도 이 검증에서 확인하기로 했다.
- 방법: dev DB `index_bar`(Databento 적재 뒤 전체 재계산, D-088) 맞춤 전 종가의 일일 수익률을 ETP 일일 수익률(레버리지는 배수로 나눔)과 같은 날짜끼리 비교했다. 지표는 상관, 기울기, 잔차(ETP − 지수) 평균·표준편차를 롤 구간(그 기준값의 `in_roll_period`, 전일·당일 중 하나)과 그 밖으로 나눠 본다. 비교 기준으로 다른 기준값(FRONT 등)도 같이 계산한다. 1회성 분석이라 스크립트는 저장소에 넣지 않았다(Node TS, 의존성 없음).
  - 미국형: ProShares 공식 NAV 이력 CSV(`accounts.profunds.com/etfdata/ByFund/<티커>-historical_nav.csv`, 키 없음)의 `NAV Change (%)`. NAV가 정산가로 계산돼 시점이 맞는다.
  - 한국형: KODEX 대표 ETF의 네이버 `siseJson` 종가. 한국 거래일 d는 d 이전 마지막 미국 거래일에 붙인다. KRX Open API 인증키가 없고 S&P GSCI 지수 이력은 무료로 받지 못했다(Yahoo는 현재값만, S&P 사이트는 403).
- 결과(일일 잔차 표준편차, bp)
  | 비교 | 기간 | 상관 | 잔차 SD (롤 / 그 밖) | 판정 |
  |---|---|---|---|---|
  | UCO ÷2 vs CL US(BCBCLI) | 2021~ | 1.0000 | 0.5 / 0.4 | 일치 |
  | OILK vs CL US | 2021~ | 0.94 | 1.1(2022~ 연도별 0~1) / 74.6 | 롤 구간 일치. 그 밖 잔차는 분배락일(2021-06-22 등, Yahoo 분배 이벤트 날짜와 같음) |
  | BOIL ÷2 vs NG US(BCOM) | 2012~ | 1.0000 | 0.5 / 0.4 | 일치(연도별 모두 0~1) |
  | UGL ÷2 vs GC US | 2019~ | - | 연도별 0~2 | 일치. 2018 이전은 잔차 35~97 |
  | AGQ ÷2 vs SI US | 2019~ | - | 연도별 0~11 | 일치. 2018 이전은 잔차 120~350 |
  | KODEX WTI원유선물(H) vs CL KR | 2017~ | 0.70(주간 0.92) | 249 / 202 | FRONT(0.70)와 구분 안 됨, US(0.68·주간 0.82)보다는 가깝다 |
  | KODEX 골드선물(H)·은선물(H) vs GC·SI KR | 2011~ | 0.69(주간 0.92·0.93) | 74·163 / 87·157 | 같음(금속 KR·US 규칙이 같아 정밀 확인은 UGL·AGQ로 대신) |
- 결론
  - 미국형 규칙 3종(BCBCLI·BCOM NG·BCOM GC/SI)은 계산이 실제 ETP NAV와 하루 0.5bp 이내로 같다. 롤 구간 잔차가 그 밖과 같아 보유 월물 일정·롤 영업일·비중 이동이 모두 맞는다. BCBCLI는 3·9월 재조정을 10번 넘게 거쳐도 어긋나지 않아 재조정 수량과 적재 첫날 수량(D-065)이 문제없다. 2025-01-09(NYSE만 휴장)이 1월 금 롤 구간에 있는데 UGL과 일치해 BCOM 영업일 = CME 거래일 가정도 맞다.
  - 금·은 한국형(GSCI)은 미국형과 보유 월물 일정이 같고 차이는 `NYSE_ONLY_CLOSED`뿐이다(GC는 2025-01 롤에서 하루 밀려 KR·US 종가가 그 뒤 달라짐). 한국형 금·은은 미국형 검증으로 대신하고, NYSE만 쉰 날이 GSCI 영업일에서 빠지는지는 종가로 판별할 수 없어(차이가 롤 비중 20%의 하루 스프레드 변화) 방법론 근거(D-065)대로 둔다.
  - 한국형 CL·NG(GSCI 매월 롤)는 KODEX 종가가 정산 뒤 아시아 장 움직임과 환헤지를 포함해 일일 잔차가 200bp 수준이고, 이 정밀도에서는 FRONT와 구분되지 않는다. 롤 기계 장치는 미국형과 같은 코드라 일정 표만 남는 위험이다. NAV 이력(KRX Open API `etf_bydd_trd`)을 받으면 같은 방법으로 다시 확인한다.
  - 2018 이전 UGL·AGQ, 2020 이전 UCO 잔차는 우리 데이터 문제가 아니다. 같은 Databento 적재인 BOIL은 2012년부터 일치한다. UCO는 2020년 기초지수를 BCBCLI로 바꿨고(ProShares 424B3), 금·은은 NAV 산출 시각 차이로 추정한다(미확인).
- 재검증(2026-10-28, KRX Open API): `etf_bydd_trd`의 `OBJ_STKPRC_IDX`가 ETF 기초지수 값이라 S&P GSCI 지수 이력을 직접 받았다(KODEX WTI원유선물(H) 261220 = S&P GSCI Crude Oil Index ER, ACE 골드선물 레버리지 225130 = Gold ER, KODEX 은선물(H) 144600 = Silver TR). 한국 거래일 d의 값은 같은 날짜 d의 미국 종가 기준이다(전날로 붙이면 상관 0). 한국에 GSCI 천연가스 ETF가 없어 NG 한국형은 이 방법으로 확인할 수 없다.
  | 비교(2025-10-20~2026-10-27, 롤 12회) | 잔차 SD bp (롤 / 그 밖) | 판정 |
  |---|---|---|
  | GSCI Crude Oil ER vs CL KR | 0.2 / 0.2 | 일치(FRONT 21.5 / 20.7, US 189 / 187과 구분) |
  | GSCI Gold ER vs GC KR | 0.2 / 0.2 | 일치(FRONT 2.4 / 0.6) |
  | GSCI Silver TR vs SI KR | 0.8 / 0.9 | 일치(TR은 단기 금리 몫만큼 차이) |
  - NYSE만 쉰 날(D-065 `NYSE_ONLY_CLOSED`)은 S&P가 날마다 다르게 처리했다.
    - 2018-12-05(부시 국장일): GSCI 값이 전날과 같고(계산 안 함) 12월 롤이 하루 밀렸다. 지금 일정(제외)이 잔차 0.5bp 이내, 포함하면 −1.8bp까지 어긋난다.
    - 2025-01-09(카터 국장일): GSCI가 계산했고 롤 영업일로도 셌다. 포함하면 01-13~01-16 CL 잔차가 0.5bp 이내, 지금 일정(제외)은 −17·+10·−5bp다. 금 KR도 미국형(포함) 쪽이 GSCI Gold ER에 가깝다. 01-09·01-10의 ±60bp는 이틀 합이 1.5bp라 일정과 무관하고, 그날 S&P가 CL에 정산가와 다른 가격을 쓴 것으로 보인다(CME 조기 마감일).
    - 2012-10-29·30(허리케인 샌디)은 월말이라 롤 순번에 영향이 없고 KRX에 GSCI WTI ETF 이력이 없어 확인하지 않았다.
- 영향: D-065 상태(BCBCLI 첫날 수량·BCOM 영업일 확인), TODO 5-4. 재검증 결과로 `NYSE_ONLY_CLOSED`에서 2025-01-09를 뺐다(2026-10-28). 전체 재계산 뒤 2025-01-13~15 CL 한국형 잔차는 0.3bp 이내다.

## D-090: `GET /v1/commodities/:code/curve` — 기준일은 서버가 거래일로 맞추고 이동 날짜를 준다
- 날짜: 2026-10-28
- 상태: 확정
- 맥락: TODO 5-6 C-b 첫 단계(서버). architecture.md 초안은 `?baseDate`와 "기준일·현재 커브, 스프레드·롤 수익률, freshness"만 정했다. 휴장일을 고른 기준일을 누가 옮기는지(D-021), −/+ 버튼과 `D-n` 표시에 필요한 거래일을 앱이 어떻게 아는지, 적재 전 응답이 정해지지 않았다.
- 결정
  - query: `baseDate`(선택, `YYYY-MM-DD`). 없으면 D-1. 서버가 거래일로 맞춘다: D-1보다 뒤면 D-1, 휴장일이면 직전 거래일, 그 직전 거래일이 하한(그 원자재의 가장 이른 일봉 날짜)보다 앞이면 하한 이후 첫 거래일이다. 형식이 틀리면 400 `VALIDATION_FAILED`, 모르는 원자재·일봉 없음(적재 전)·D-1이 하한보다 앞이면 404 `NOT_FOUND`.
  - 응답(shared `curveSchema`): `freshness`(D = `tradeDate`), `priceDecimals`, 실제 `baseDate`, `baseOffset`(D부터 센 거래일 수 n), `prevBaseDate`·`nextBaseDate`(범위 끝이면 null), `minBaseDate`·`maxBaseDate`(D-1), `points`(만기순 `{ symbol, contractMonth, basePrice, currentPrice, changePct }`), `current`·`base`(M1→M2 `{ m1ContractMonth, m2ContractMonth, state, spreadPct, rollYieldPct }` 또는 null).
  - 앱은 요청한 날짜와 응답 `baseDate`가 다르면 휴장일 안내를 띄우고, −/+는 `prevBaseDate`·`nextBaseDate`로 다시 조회한다.
  - D 값: 그날 정산가 → 최근 스냅숏(D-048). 스냅숏을 하나라도 쓰면 `delayed: true`, `asOf`는 D 커브 값 중 가장 늦은 시각(값이 없으면 조회 시각). 정산 전·스냅숏 없음이면 D 커브는 비고 기준일 커브만 온다.
  - 보유 대표월물(M1)은 그 날짜 미만 가장 최근 FRONT `roll_weight` 행이다(D-068). 2010-06 첫날은 행이 없어 요약이 null이다.
  - 조회는 `db/curveStore.ts`(`CurveStore`), 기준일 해석·조립은 `calc/curve.ts` `resolveBaseDate`·`buildCurve`, 라우트는 `api/curve.ts` `loadCurve`다.
- 근거
  - 기준일 범위가 16년(약 4,100거래일)이라 앱에 거래일 목록을 보내면 화면 하나를 위해 응답이 커진다. 서버는 이미 `trading_day`를 읽으므로 맞춘 날짜와 이웃 날짜만 주면 앱은 달력을 몰라도 된다.
  - 휴장일 안내는 요청 날짜와 응답 날짜 비교로 충분하다.
  - dev DB 실측(2026-10-28): 조회 13~113ms(CL 24개·NG 24개·GC 11개·SI 5개 월물), 2020-04-17 CL 기준일은 M1 앞 MAY20(18.27)을 포함한다.
- 영향: `createApp`에 `curve` 저장소가 필수 인자로 늘었다(테스트는 `commodities.fixtures.ts` `UNUSED_CURVE`). 실소스(Massive)·`INTRADAY` 전에는 장중·정산 대기 동안 D 커브가 비어 있다.

## D-091: C-b 기준일 선택 — OS 날짜 피커(`@react-native-community/datetimepicker`)
- 날짜: 2026-10-28
- 상태: 확정
- 맥락: TODO 5-6 C-b 셋째 단계. D-031은 바텀 시트와 휠 피커를 개발 단계에서 고르기로 남겼다. 휠은 년·월·일 3개, 범위는 하한~D-1이고 범위 밖 값은 휠에 넣지 않는다(D-021, screens.md C-b).
- 선택지: OS 날짜 피커 / RN `Modal` + `ScrollView` 스냅 휠 직접 구현 / `@gorhom/bottom-sheet` + JS 휠 라이브러리
- 결정
  - `@react-native-community/datetimepicker`(9.2.1, `npx expo install`로 SDK 58 버전)를 쓴다. 범위는 `minimumDate`·`maximumDate`로 OS가 막는다.
  - Android: `DateTimePickerAndroid.open({ display: 'spinner' })`(Material 3가 아닌 기본 디자인, 년·월·일 spinner 다이얼로그). 확인은 `onValueChange`, 취소·바깥 누름은 `onDismiss`(바꾸지 않음).
  - iOS: RN `Modal`(아래에서 올라옴) 바텀 시트 안에 `display="spinner"` 피커, 범위 문구, 취소·확인. 배경을 누르면 취소다.
  - 날짜 문자열 ↔ `Date`는 기기 시간대 자정으로 바꾼다(`curveModel` `toPickerDate`·`fromPickerDate`).
  - 휴장일 안내: 시트에서 고른 날짜와 그 조회 응답의 `baseDate`(placeholder가 아닌 것)가 다르면 차트 위쪽(아래는 x축 라벨을 가림)에 `휴장일이라 10/15(목)로 옮겼습니다`를 3초 띄운다. 요일은 `Intl`. D-1을 고르면 기본값(null) 조회 key를 쓴다.
  - Android 다크: 라이브러리 spinner 스타일 `SpinnerDatePickerDialog`가 `DayNight`라 기기가 라이트 모드면 밝게 뜬다(앱 `userInterfaceStyle: 'dark'`가 다이얼로그에 닿지 않음, 에뮬레이터 확인 2026-10-28). `app.config.ts`의 작은 config plugin이 앱 `styles.xml`에 같은 이름을 `Theme.AppCompat.Dialog`(배경 `colors.surface`)로 다시 정의한다. 버튼 글자색은 라이브러리가 액티비티 테마에서 읽어 칠하므로 `positiveButton`·`negativeButton`의 `textColor`로 준다.
  - 라이브러리 config plugin(`withDateTimePickerStyles`)은 spinner 다이얼로그에 닿지 않아(spinner는 고정 스타일을 씀) 넣지 않는다.
- 근거
  - 사용자 선택(2026-10-28). D-021 근거가 이미 "iOS·Android 기본 피커로 구현하기 쉽다"였다. 범위 제한·관성·접근성을 OS가 맡는다.
  - 직접 구현은 의존성이 없고 와이어프레임과 같지만 코드 150~200줄과 휠 손맛 조정이 든다. 시트 라이브러리는 화면 하나에 의존성 2개다.
- 영향
  - Android는 와이어프레임의 바텀 시트가 아니라 OS 다이얼로그다(범위 문구 없음, 버튼 위치 OS 기본).
  - 네이티브 모듈이 늘어 개발 빌드를 다시 만들어야 한다. Jest에서는 테스트 파일이 피커를 `View`로 mock한다(jest-expo는 iOS 경로).

## D-092: `GET /v1/commodities/:code/contracts` — 공유 날짜 축 + 월물별 가격 열 배열
- 날짜: 2026-10-28
- 상태: 확정
- 맥락: TODO 5-6 C-c 첫 단계(서버). architecture.md 초안은 "월물 5개 원가격 시계열, freshness"만 정했다. 선 5개가 날짜 축을 공유하고(screens.md C-c), 월물마다 상장일이 달라 앞쪽이 비며, 오늘 잠정 값 처리가 정해지지 않았다.
- 결정
  - 응답(shared `contractsChartSchema`): `freshness`, `priceDecimals`, `dates`(거래일 오름차순), `provisional`, `contracts`(A와 같은 월물 목록 `{ symbol, contractMonth, prices }`). `prices`는 `dates`와 같은 길이이고 그날 값이 없으면(상장 전·일봉 누락) null이다. 스키마가 길이 일치를 검증한다.
  - 날짜는 그릴 월물 중 하나라도 일봉이 있는 날이다. '전체'는 가장 이른 월물의 첫 일봉부터다(screens.md "가장 긴 월물의 상장일부터", 2010-06 이전 상장은 적재 시작일부터).
  - 값은 정산가(`settle`)다. D 값은 그날 정산가 → 최근 스냅숏(D-048)이고 스냅숏을 하나라도 쓰면 D를 날짜 끝에 붙이고 `provisional`·`delayed`가 true다. `asOf`는 각 선 마지막 값 시각 중 가장 늦은 시각이다.
  - 월물 목록은 A와 같은 규칙(`selectMonthList`, 대표월물은 D 이하 최근 FRONT 행)이다. 모르는 원자재·일봉 없음은 404 `NOT_FOUND`. query는 없다(기간·제스처는 받은 데이터 안에서, architecture.md).
  - 조회는 `db/contractsStore.ts`(`ContractsStore`), 조립은 `calc/contractLines.ts` `buildContractLines`, 라우트는 `api/contracts.ts` `loadContracts`다.
- 근거
  - 행 객체(`{ date, prices: [5] }`)보다 열 배열이 키 반복이 없고, 앱 차트가 x를 날짜 인덱스로 쓰므로 바로 넘길 수 있다.
  - dev DB 실측(2026-10-28, 압축 전): CL 2,246일 95KB, NG 2,856일 122KB, GC 1,466일 64KB, 조회 30~130ms. D-046의 C-a 400KB보다 작다.
- 영향: `createApp`에 `contracts` 저장소가 필수 인자로 늘었다(테스트는 `commodities.fixtures.ts` `UNUSED_CONTRACTS`).

## D-093: C-c 월물차트 — 선형 `LinesChart` + 공용 `useChartViewport`, 끝값 라벨은 밀어 쌓기
- 날짜: 2026-10-28
- 상태: 확정 (선 색 구분·끝값 라벨 겹침·제스처는 에뮬레이터·실기기에서 확인)
- 맥락: TODO 5-6 C-c 둘째 단계. D-087은 `CandleChart`를 C-a·C-c 공용으로 정했지만, C-c는 봉이 없고 y축이 선형이며(screens.md C-c) 끝값 라벨이 범례라 하나도 숨기면 안 된다.
- 결정
  - `CandleChart`의 변환 보정·기간 범위·'전체' 이동 막기·보이는 범위 알림·십자선(햅틱, 한 번 더 누르면 사라짐)·상세 박스 위치를 `charts/useChartViewport.ts`로 뺐다. `CandleChart`(log y, 봉)와 새 `LinesChart`(선형 y, 선만)가 이 hook과 축·선·십자선 레이어를 같이 쓴다.
  - y 자동 맞춤은 날짜마다 그날 값이 있는 선들의 위·아래 끝(`contractChartModel` envelope)이다.
  - 끝값 라벨: 보이는 범위에서 각 선의 마지막 값에 월물명을 붙여(`3.402 JAN27`, `PriceLabel.suffix`) 선 색으로 쓴다(2026-10-28 변경: 처음엔 전체 마지막 값이라 과거로 옮기면 라벨이 화면 밖으로 빠져 범례가 사라졌다). 범위 안에 값이 없는 선은 라벨이 없다. 우측 라벨 자리는 이동해도 바뀌지 않게 선마다 글자가 가장 긴 값으로 잰다(`widestLabels`). `YAxisLayer` `labelLayout="stack"`이면 겹치는 라벨을 빼지 않고 위에서부터 아래로 밀고, 아래 끝을 넘으면 위로 되민다(`stackLabels`). 차트 위·아래 밖 라벨은 뺀다.
  - 선 색은 만기순 순번으로 테마 토큰 `chart.contractLines` 6색(6번째는 대표월물 안전장치 월물)에서 고른다. 이평선 노랑·등락 색과 겹치지 않게 골랐다.
  - 십자선 가로선·가격 라벨은 그날 값이 있는 첫 선(만기가 가장 가까운 월물)을 따라간다. 상세 박스는 날짜(오늘 잠정 값이면 `(잠정)`)와 그날 값이 있는 월물별 가격(선 색)이다.
  - 기간은 Zustand `contractPeriod`(최초 12M, C-a와 따로 기억, D-047)이고, 칩·제스처 동작은 C-a와 같다. (기억 방식은 D-107로 대체)
- 근거: 선형 y와 봉 없는 그리기를 `CandleChart` 옵션으로 넣으면 C-a 전용 입력(OHLC·롤·꼬리표)이 C-c에 빈 값으로 따라다닌다. 제스처 동작을 hook 하나로 두면 C-a·C-c가 같게 움직인다는 요구(screens.md C-c)를 코드로 보장한다. 월물 가격은 차이가 작아(콘탱고 몇 %) 끝값 라벨이 자주 겹치는데, 우선순위로 숨기면 범례가 사라진다.
- 영향: `CrosshairPress` 타입이 `close` 키만 요구한다(차트마다 y 키가 더 있어도 된다). `LONG_PRESS_MS`·`X_LABEL_HEIGHT`가 `useChartViewport.ts`로 옮겨졌다. jest 설정이 `LinesChart`도 mock한다.

## D-094: 장중 스냅숏 Yahoo 호출 — 지수 월물은 chart, 나머지 커브 월물은 spark
- 날짜: 2026-10-28
- 상태: 확정 (사용자가 권장안 선택)
- 맥락: TODO 5-7. Yahoo 실측 2차(`research/market-data.md`): `quote`는 crumb이 필요하고(401), `spark`는 인증 없이 20개씩 받지만 종가뿐이며, `chart`는 월물마다 1회지만 세션(17:00 CT~) 누적 고가·저가·거래량을 준다. 장중 대상은 커브 최대 24개 × 4 원자재(약 68~96개)다.
- 선택지: (A) 모두 `chart`(주기마다 약 68회, 하루 약 6,000회) (B) 지수에 쓰는 월물만 `chart`, 나머지는 `spark`
- 결정: (B)
  - `chart`(`interval=5m`, `period1` = 세션 시작 17:00 CT): 원자재마다 그날 지수에 쓰는 월물(대표월물·롤 중 다음 월물, 한국형·미국형 합집합). `meta.regularMarketPrice`·`regularMarketDayHigh`·`regularMarketDayLow`·`regularMarketVolume`·`regularMarketTime`을 쓰고, 시가는 17:00 CT 이후 첫 5분봉 시가다(정비 시간 봉은 `null`).
  - `spark`(`range=1d`, 20개씩): 나머지 커브 월물. 종가 배열의 마지막 값과 마지막 시각만 쓰고 `intraday_snapshot`의 시가·고가·저가·거래량은 비워 둔다.
- 근거: 커브는 현재가만 쓰므로 잃는 것이 없다. 주기마다 약 14회로 (A)의 1/5이라 비공식 API가 막힐 위험을 줄인다. 고가·저가가 세션 누적이라 정산 대기 구간의 터치도 놓치지 않는다(D-022 확인).
- 영향: `data-model.md` `intraday_snapshot`의 `day_open`·`day_high`·`day_low`·`volume`이 nullable이 된다(5-7 구현 때).
- 구현(2026-10-28, `jobs/intraday.ts`·`calc/intraday.ts`):
  - 대상: 거래일 T에 만기 전인 대상 월물을 만기순 24개(커브 상한, D-112에서 12개. 거래량 기준은 커브 조회가 적용) + 기준값별 보유 월물(T 미만 최근 `roll_weight` 행). 보유 월물만 `chart`, 나머지는 `spark`.
  - `spark`에서 그날 체결이 없는 월물은 `close: null`이다. 저장하지 않고 표시는 직전 정산가로 대신한다(D-085). `previousClose`를 현재가로 쓰지 않는다.
  - 잠정 지수: 직전 거래일 P의 `roll_weight`와 `index_bar`(마지막 유효일)에 `chainIndex`로 이어 붙인 원래 지수. 세션 값이 없는 월물은 현재가로 대신한다. 두 행의 날짜가 P가 아니면 그 기준값은 실패로 둔다(재계산 누락 시 틀린 지수 방지).
  - `captured_at`은 배치 슬롯(15분 내림) 시각이라 재시도는 같은 행을 덮는다. 원자재 하나가 실패해도 받은 스냅숏과 다른 기준값은 저장하고, 실패를 모아 배치를 실패로 남긴다.

## D-095: Massive 일일 정산 — 원자재마다 가까운 월물 26개, 거래 없는 날은 봉 없음, 거래량 기준은 그대로
- 날짜: 2026-10-28
- 상태: 확정 (사용자가 권장안 선택, 반영 시각은 2026-10-28 거래일 정산 뒤 실측. D-110으로 드문 먼 월물은 평일에 건너뛰고 주말 보충)
- 맥락: Massive Basic 실측(`research/market-data.md`): 정산가는 Databento와 모두 일치하지만, 월물마다 1회 호출에 분당 5회라 DB에 있는 월물 전부(335개)는 약 67분 걸린다. 거래가 없는 날은 세션 봉과 정산가가 없고, 거래량은 단일 월물 체결 합계라 Databento 확정 거래량(D-088)보다 10~15% 작다.
- 결정
  - 범위: 원자재마다 그날 거래되는 월물 중 최종 거래일이 가까운 26개(커브 상한 24개 + 2, D-018. 커브 상한이 12개가 된 뒤에도 그대로 둔다, D-112)만 일봉을 받는다(월물 정의 4회 포함 약 108회, 23분 안팎). 월물 정의(`listContracts`)는 원자재당 1회로 전부 받는다.
  - 거래 없는 날: 봉이 없으면 그 월물의 그날 일봉을 두지 않는다(D-071 ① 부분 응답 허용과 같음). 진행 중인 세션 봉처럼 `settlement_price`가 없는 봉은 아직 반영 전으로 본다.
  - 거래량: Massive `volume`을 그대로 쓰고 커브 100계약 기준(D-018)은 바꾸지 않는다. 전환 뒤 20거래일은 두 소스가 섞인 평균이다.
  - 티커: 소스 표기는 월물 정의의 `ticker`를 그대로 쓴다(CL·GC·SI는 2029년물까지 연도 1자리, NG는 2자리). 표준 심볼(D-049)과의 변환은 소스 구현이 한다.
- 근거: 지수는 대표월물·다음 월물, 커브는 가까운 쪽부터 최대 24개만 쓰므로 먼 월물 일봉은 화면·계산에 쓰이지 않는다. 거래량 기준을 비율로 보정하면 상수 하나가 소스에 묶인다. 경계 근처 월물 몇 개가 들고 나는 정도다.
- 구현(2026-10-28, `sources/massiveSettlement.ts`)
  - 26개 상한은 소스와 무관한 정책이라 `jobs/settle.ts` `MAX_SETTLE_CONTRACTS`에 둔다(최종 거래일, 같으면 심볼 순).
  - ② 정정 확인은 지금 소스(`source.name`)로 저장한 일봉만 다시 받는다. 적재(Databento) 일봉은 거래량 기준이 달라 모두 정정으로 잡히고, 거래 없던 월물은 Massive에서 빠져 확인이 실패하기 때문이다. 전환 첫날의 직전 거래일(적재분)은 확인하지 않는다.
  - 1자리 연도는 최종 거래일 연도 앞뒤 1년 중 끝자리가 같은 해로 풀고, 인도월이 최종 거래일 달부터 2개월 안이 아니면 그 월물을 건너뛴다(로그, 쓰지 않는 월물 하나로 원자재 전체가 실패하지 않게). 표준→Massive 티커 표는 월물 정의를 받을 때 채우고, 표에 없는 심볼(적재로만 들어온 월물 등)은 봉이 없는 것처럼 빠진다(로그).
  - 호출 사이 13초, 요청마다 30초 시간 제한, 429는 60초 기다려 최대 3회. 다음 페이지 주소가 다른 호스트면 실패한다(목록이 조용히 잘리지 않게).
  - 월물 정의는 원자재마다 1시간 동안 다시 쓴다(따라잡기 날짜마다 다시 받지 않음, 새로 상장된 먼 월물은 다음 실행에 들어옴). 월물마다 최근 10거래일 봉을 받아 1시간 동안 다시 쓰고, 지난 항목은 지운다. 받아 둔 봉에 그날 이후 정산가가 없으면(반영 전·거래 없음) 다시 받는다. 응답은 zod로 검증하고, 비어 온 거래량은 0이다.
  - 리뷰(2026-10-28)에서 남긴 문제: 일부 월물만 반영된 시점에 돌면 그 일부만 저장되고, 그날은 `already collected`라 나머지를 다시 받지 않는다. 반영 시각 실측(2026-10-28 거래일) 결과를 보고 정한다.
  - 해결(2026-11-15 코드 리뷰): 이미 받은 날이어도 전 거래일 지수 보유 월물(roll_weight, 그날 거래되는 것) 중 빠진 것이 있으면 그 월물만 다시 받는다. 여전히 없으면 실패로 남겨 재시도에 맡긴다. 지수에 쓰지 않는 월물의 빈 칸은 주말 보충(D-110)이 채운다.
  - `handlers.ts`: prod와 `MASSIVE_API_KEY`가 있는 dev는 Massive, 키 없는 dev만 가짜 소스다. dev DB에도 실데이터가 있어(D-088) 가짜 일봉이 섞이지 않게 했다.
  - 실 API 확인(2026-10-27 거래일): CL 그날 거래 월물 123개·NG 146개(DB 적재와 같은 수), CLZ26 정산가 99.9, 거래 없던 CLF30은 빠짐.
- 영향: D-019의 "약 40분"이 약 23분이 된다. D-071 ①의 "그날 거래되는 월물"이 가까운 26개로 줄어든다.

## D-096: 국내 ETN 만기일 — 수동 입력 선택 필드, 시리즈 묶기는 만기일 없이
- 날짜: 2026-10-28
- 상태: 확정 (사용자가 권장안 선택)
- 맥락: TODO 5-9. KRX Open API `etn_bydd_trd`에는 만기일·상장일이 없고(기초지수명 `IDX_IND_NM`은 있음), 추가 조사(`research/etp-sources.md`)에서도 무료·비로그인으로 만기일을 주는 소스를 찾지 못했다. 남은 것은 발행사 지수 문서(PDF, 주소 규칙이 발행사마다 다름)뿐이다.
- 선택지: (A) 발행사 PDF를 자동으로 읽음 (B) 로그인 세션으로 KRX 정보데이터시스템 수집 (C) 만기일을 빈 값 허용 필드로 두고 필요할 때 손으로 채움
- 결정: (C)
  - `etp_series.maturity_date`·`listed_date`는 nullable이고 수집기가 채우지 않는다. 필요하면 발행사 문서를 보고 손으로 넣는다. 화면은 값이 없으면 표시하지 않는다.
  - ETN 후속 시리즈 묶기는 만기일 없이 (발행사, 원자재, 배수, 환헤지)로 한다(`research/etp-sources.md`).
  - 기초지수명(`etp_product.underlying_index`)은 KRX `IDX_IND_NM`을 쓴다.
- 근거: 지금 국내 목록에서 겹치는 시리즈는 한 쌍뿐이라 손 입력 부담이 작다. PDF 파싱이나 로그인 세션 수집은 발행사·화면이 바뀌면 깨지기 쉽고, 만기일은 묶기·판정에 쓰지 않는 표시 정보다.
- 영향: `data-model.md` 리서치 후 확정 항목 정리, product.md 시리즈 표시(만기일은 있을 때만).

## D-097: `RETRY` 재발송 — 지연 발송 문구, 감지 후 24시간이면 `FAILED`
- 날짜: 2026-10-28
- 상태: 확정 (사용자가 권장안 선택)
- 맥락: TODO 5-8 재발송 구현 뒤 남은 두 가지. 재발송 알림은 첫 발송과 같은 문구(감지 시각만)였다. 서버가 오래 멈췄거나 거부 시간에 걸려 기다리던 `RETRY`는 기한 없이 다음 날 이후에도 보내질 수 있었다.
- 결정
  - 재발송은 늘 다음 주기(30분 이상 뒤)에 닿으므로 거부 시간 뒤 지연 발송과 같은 "HH:MM 감지 · 지연 발송" 문구로 보낸다.
  - 감지 후 24시간(`RETRY_EXPIRY_MS`)이 지난 `RETRY`는 보내지 않고 `FAILED`로 끝낸다. 더 드문 레벨이 덮었으면 기한과 상관없이 `SUPPRESSED`가 먼저다. 거부 시간이어도 기다리지 않고 끝낸다.
- 근거: 늦게 닿은 알림을 지금 시세로 읽지 않게 한다. 다음 날 장중에는 새 판정이 나오므로 하루 지난 신호는 의미가 없다. 거부 시간은 최대 23시간 30분이라 거부 시간이 끝난 뒤의 정상 재발송은 막지 않는다. 거래일 경계로 끊으면 장 마감 직전 감지 건이 재발송 기회 없이 끝날 수 있다.
- 영향: `calc/alert.ts` `planRetries`(`EXPIRED`), `jobs/rareAlert.ts`, product.md 알림 재시도, architecture.md 재발송.

## D-098: 국내 ETP 운용사 주소·총보수 소스
- 날짜: 2026-10-28
- 상태: 확정 (사용자 선택)
- 맥락: C-d-a의 총보수·운용사 페이지가 국내 상품에서 모두 비어 있었다. KRX Open API 증권상품 서비스는 일별 매매정보뿐이고 종목 기본정보는 주식만 있다. 네이버 모바일 `integration`은 ETF에만 총보수(`etfKeyIndicator.totalFee`)·운용사를 주고 ETN은 시세만 준다. 운용사 홈페이지 주소는 어느 소스에도 없다.
- 선택지: (A) 운용사 주소만 브랜드 고정표 (B) 고정표 + 네이버 ETF 총보수 (C) 그대로 둠
- 결정: (B)
  - 운용사 주소는 종목명 첫 단어(브랜드, 11개)를 홈페이지로 바꾸는 서버 상수(`sources/krxIssuerUrls.ts`)로 둔다. 표에 없는 새 브랜드는 null이다.
  - `ETP` 작업이 매일 상장 중인 ETF마다 네이버 `integration`을 1회 불러 총보수(%)를 저장한다. 실패하거나 값이 없으면 작업은 계속하고 그 상품은 저장된 값을 둔다.
  - ETN 총보수는 소스가 없어 비워 둔다.
- 근거: 국내 ETF는 9종이라 호출이 적고, 총보수는 잘 바뀌지 않아 하루 실패해도 저장값으로 충분하다. 비공식 API가 깨져도 목록·순자산 같은 핵심 값에는 영향이 없다.
- 영향: `jobs/etp.ts`(`EtpStore.setDetails`), `sources/naverEtf.ts`, `research/etp-sources.md` 국내 소스 표.

## D-099: 미국 ETP 속성 소스와 새 후보 판별
- 날짜: 2026-10-28
- 상태: 확정 (D-016 속성 소스 수정)
- 맥락: D-016은 미국 속성(순자산·총보수·설정일)을 Yahoo `quoteSummary`로 받기로 했지만, 이 API는 쿠키·crumb 절차가 필요해 쓰지 않는다(5-7 실측, D-094). 스크리너 이름에 원자재 단어가 있는 상품은 98개이고 대상은 17개라, 새 후보를 가르는 기준도 필요하다.
- 결정:
  - 순자산·총보수: Nasdaq `api/quote/{심볼}/summary?assetclass=etf`의 `AUM`(천 달러 단위, ×1000)과 `ExpenseRatio`(%). `MarketCap`은 상품마다 순자산과 크게 달라 쓰지 않는다.
  - 상장일·평균 거래대금: Yahoo `v8/finance/chart`(crumb 없음) 일봉 2개월. 상장일은 `meta.firstTradeDate`의 거래소 시간대 날짜, 거래대금은 종가 × 거래량(빠진 날 제외).
  - 새 후보: 스크리너 이름에 `crude`·`oil`·`natural gas`·`gold`·`silver`·`WTI`가 있고, 매핑표(`sources/usEtpMap.ts`의 `US_ETP_MAP`, 17개)·제외 목록(`US_ETP_EXCLUDED`, 44개)에 없으며, 광산·에너지 기업 주식 이름(`miners`·`oil & gas`·`oil services` 등)이 아닌 상품.
  - 운용사 주소는 운용사 4곳 고정표(`US_ISSUER_URLS`), 기초지수명은 매핑표에 둔다.
- 근거: 두 API 모두 인증 없이 받고, 2026-10-28 실측 순자산이 리서치 표(2026-10-22)와 맞는다. 광산 주식 ETF는 자주 새로 나와 이름으로 빼지 않으면 알림이 잦다. 그 밖의 비대상(현물 신탁·커버드콜 등)은 이름 규칙으로 빼면 새 선물 상품까지 놓칠 수 있어 심볼로 뺀다.
- 위험: Nasdaq도 비공식 API다. `curl` 기본 UA에는 응답하지 않았다(Node `fetch`는 응답). 막히면 ETP 작업의 미국 부분이 실패한다.
- 동기화(같은 날 추가): `ETP` 작업이 국내 다음에 미국을 처리한다(`jobs/etpUs.ts`). 매핑 상품은 `source` NASDAQ·`fx_hedge` NA·`name_lang` en으로 저장하고, 속성은 받은 값만 덮어쓴다(실패·빈 값은 저장된 값 유지). 목록에서 빠진 매핑 상품은 폐지일(뉴욕 날짜)·비활성으로 두고, 다시 나오면 되돌린다. 새 후보는 `needs_review` 행(원자재·배수 없음)으로 넣고, 매핑표에 오르면 같은 행을 확정하며, 제외 목록에 오르거나 목록에서 빠지면 지운다(확인 전이라 이력 없음). 매핑 상품이 매핑표의 절반 미만이거나 Nasdaq·Yahoo가 모든 상품에서 실패하면 미국 쪽은 반영하지 않는다. 한 시장이 실패해도 다른 시장은 반영하고 작업은 실패로 끝난다(운영 알림).
- 영향: `sources/nasdaqEtp.ts`·`sources/yahooEtp.ts`·`sources/usEtpMap.ts`·`jobs/etpUs.ts`, `research/etp-sources.md` 미국 소스 표.

## D-100: prod 초기 데이터 — dev DB를 첫 배포 때 한 번 넣는다
- 날짜: 2026-10-28
- 상태: 확정
- 맥락: 첫 배포(D-048)로 만든 prod DB는 마이그레이션만 적용돼 달력·시세·이격도 분포가 비어 있다. 과거 일봉은 Databento 1회 적재(D-088)로 dev에 넣고 재계산(D-070)까지 마쳤다.
- 선택지: dev DB를 prod에 복원 / VM에서 적재 CLI(`calendar:import`·`databento:import`·`recompute`) 재실행
- 결정(사용자가 선택): Mac의 `npm run prod:seed`가 dev DB를 덤프해 ssh로 VM의 빈 prod DB에 넣는다.
  - 대상 조건: dev와 prod의 마이그레이션 수가 같고, prod의 `daily_bar`·`disparity`가 비어 있다. 이미 운영 중인 prod는 덮어쓰지 않는다.
  - `device`(dev 기기 토큰)·`alert_record`(시험 알림)·`batch_run`(dev 실행 기록)은 행을 빼고 옮긴다. 설정(`app_settings`)·ETP는 옮긴다.
  - 넣는 동안 서버를 멈추고, 한 트랜잭션이라 중간 실패는 롤백된다.
- 근거: dev 값은 지수 재현 검증(5-4)을 거쳤다. VM에서 다시 만들면 Databento 원본 파일을 옮겨야 하고, ARM VM에서 재계산하는 시간이 걸리며, 같은 값이 나오는지 다시 확인해야 한다.
- 영향: `scripts/prod-seed.sh`, `scripts/dev-db.sh`(dev 복원과 dev 접속 문자열 확인 공유), `architecture.md` prod 초기 데이터.


## D-101: 일일 정산 시각 16:05 CT — Massive가 드문 월물 봉을 17:00 CT 뒤 다음 세션으로 넘김
- 날짜: 2026-10-29
- 상태: 확정 (D-110: 17:00 뒤 사라진 봉은 며칠 뒤 다시 나와 주말 보충이 채운다, 전 거래일 봉도 사라질 수 있어 ② 실패 조건을 고쳤다. 사용자가 권장안 선택. 2026-10-29 16:05 CT 실행이 GC 13·SI 9·CL 19·NG 25개를 저장했고, 빠진 38개는 다음 날에도 Massive에 봉이 없어 그날 거래 없는 월물로 확인, 2026-10-30)
- 맥락: D-095 리뷰에서 남긴 "일부 월물만 반영된 날"을 반영 시각 실측(`research/market-data.md`, 2026-10-28 거래일)으로 확인했다. 정산가는 13:00~13:35 CT에 이미 붙고, 17:00 CT 다음 세션이 열린 뒤 첫 체결이 생기면 드문 월물의 그날 봉이 다음 세션 봉으로 바뀌어 사라진다. 18:30 CT 실행은 가까운 26개 중 GC 13·SI 9·CL 18·NG 21개만 받았다(나머지 대부분은 그날 거래가 있던 월물).
- 선택지: (a) 마감 뒤·개장 전으로 당김 (b) 18:30 유지하고 빠진 월물은 봉이 다시 나오면 다음 실행에 월물 단위로 채움 (c) 관찰 뒤 결정
- 결정: (a) `DAILY_SETTLE`·`SETTLE_REVISION` 트리거를 평일 16:05 CT로 옮긴다.
  - 세션 마감(16:00) 뒤라 그날 거래량이 확정돼 있고, 17:00 전이라 드문 월물 봉도 남아 있다. 정산 ①은 약 23분이라 첫 실행은 16:30 전에 끝난다.
  - `SETTLE_AT` 16:05, `SETTLE_STEP1_EXPECTED_MS`는 실측(23분 17초)에 맞춰 25분. 정산 ① 예상 완료(16:30)가 개장보다 앞이라 평소에는 정산 대기(D-022)가 생기지 않는다.
- 근거: 지수(대표월물·다음 월물)는 18:30에도 받지만 커브(C-b, 최대 24개)의 먼 월물이 빠진다. (b)는 사라진 봉이 언제 다시 나오는지 모르고(관찰 중), 그동안 커브가 비고 `already collected` 판정도 월물 단위로 바꿔야 한다.
- 위험과 대응
  - 16:05에 받는 값은 잠정 정산가다(D-019의 18:00 CT 최종 게시 전). 실측에서 13:00·17:15·18:55 CT 값이 같았고, 정정은 다음 날 ②가 잡는다.
  - 재시도는 실패한 원자재만 다시 받는다(이미 받은 원자재는 `already collected`, 원자재당 약 6분). 재시도 간격을 15분에서 5분으로 줄여(2026-10-30) 첫 실행이 16:29쯤 실패해도 16:34에 다시 시작하고, 원자재 4개가 모두 실패한 경우에도 17:00 전(약 16:57)에 끝난다. 재시도까지 실패하거나 17:00을 넘기면 드문 월물 봉은 되찾지 못하고 운영 알림(D-045)으로 알게 된다. ② 재시도는 15분 그대로다(근거였던 "전 거래일 봉이 남아 있다"는 D-110에서 고쳤다).
  - 17:00 뒤 사라진 봉은 하루 가까이 다시 나오지 않았다(10/28 봉 7개, 10/29 12:24 CT까지). 사라지면 되찾을 수 없다고 보고 16:05 첫 실행을 놓치지 않는 것을 우선한다.
  - ②가 확인하는 전 거래일 봉은 다음 세션이 열린 뒤에도 남아 있다고 봤다(2026-11-04 고침: CLQ27 11/02 봉이 다음 날 사라졌다, D-110). 10/27 정정 확인(10/28 20:25 CT)은 저장된 62개를 모두 다시 받아 성공했고(`missing` 실패 없음), SI 드문 월물 2개(SIX26·SIF27)를 정정했다.
- 영향: `jobs/scheduler.ts` TRIGGERS, `calc/marketState.ts` 상수, `product.md` 배치 표. D-019의 18:30 CT를 대체한다.

## D-102: 기간 버튼 6개(2M~12M)·스크롤 없는 한 줄
- 날짜: 2026-10-30
- 상태: 확정 (사용자 요청)
- 맥락: C-a·C-c 기간 버튼은 10개(3M~10Y·전체)라 세로 화면에서 가로 스크롤과 `<` `>` 버튼이 필요했다.
- 결정: 기간 버튼을 2M·4M·6M·8M·10M·12M(봉 42~252개, 월 21일 어림)으로 줄이고, 칩이 줄 너비를 똑같이 나누는 스크롤 없는 한 줄로 둔다. 기본은 6M 그대로다.
  - 12M보다 긴 범위는 핀치로 축소해서 본다. 축소 한계(데이터 전체)와 전체에서 이동 막기는 그대로다.
  - 핀치 뒤 가장 가까운 기간 테두리는 12M보다 넓으면 12M이다.
  - 표시 설정 persist를 version 2로 올리고, 없어진 기간(3M·9M·2Y~10Y·전체)이 저장돼 있으면 6M으로 바꾼다.
- 영향: `stores/displaySettings.ts`, `charts/chartPeriods.ts`, `charts/PeriodChips.tsx`, i18n `chart.periods`(`scrollPrev`·`scrollNext` 삭제), screens.md C-a·C-c, product.md. D-073의 기간 목록·persist version과 D-102 이전 기간 버튼 모양(위 2026-10-22 역검증 항목)을 대체한다.

## D-103: 차트 하단 정리 — 대표월물 롤 마커 제거, 가로 모드는 title-bar와 차트만
- 날짜: 2026-10-30
- 상태: 확정 (사용자 요청)
- 맥락: C-a 대표월물 기준은 전환일마다 x축 위에 ▲와 월 번호를 그리는 마커 줄(16pt)이 있었고, 아래 정보 줄은 이 줄을 비켜 그 위에 떠 있었다(C-c도 같은 여백).
- 결정
  - 대표월물 기준의 전환 마커 대신 전환일에 세로 점선(토큰 `rollSwitch`, 반투명 청록)을 차트 위아래 전체에 긋는다. 전환일의 새 월물명은 십자선 상세(`DEC26 → FEB27`)에서 본다. 한국형·미국형 롤 음영은 그대로다.
  - 가이드 점선(십자선·현재가·전환일)은 `GUIDE_DASH`([2, 2])로 촘촘하게 통일한다. 십자선 점선은 라벨 상자보다 옅은 `crosshairLine`(흰색 60%)이다.
  - C 하단 기준 시각 줄은 freshness가 없을 때(탭 전환 중·첫 조회 중·ETP 탭)도 같은 스타일의 빈 Text(NBSP)를 그려 tab-bar가 흔들리거나 탭마다 위치가 달라지지 않게 한다. 숫자로 높이를 고정하면 기기 글자 크기에 따라 실제 줄과 어긋났다.
  - 한국형·미국형 롤 음영도 전환일 점선과 같은 청록(`rollShade`, 12%)으로 한다.
  - 마커 줄 자리(`ROLL_MARKER_ROW_HEIGHT`)를 없애 아래 정보 줄을 x축 라벨 바로 위에 붙인다(C-a·C-c).
  - 가로 모드(C-a~C-c)는 title-bar와 차트 영역만 남긴다. tab-bar·기준 시각 줄·차트 아래 줄(기간 칩, C-b 기준일 버튼, 스켈레톤의 같은 자리)을 숨기고 홈 인디케이터 여백만 둔다. 탭 전환·기간 선택·기준일 이동은 [⟲]로 세로로 돌아가서 한다. 기준 시각 줄이 없어 가로에서는 지연·장 상태가 보이지 않는다.
- 영향: `charts/RollLayer.tsx`(음영만), `charts/chartLayout.ts`, `CandleChart`·`LinesChart` 아래 줄 위치, `disparityChartModel`, 토큰 `rollMarker` 삭제, `CommodityTabsLayout`(가로 tab-bar 높이 32 삭제), `PeriodChips`·`ChartSkeleton`·`CurveScreen` 가로 숨김, screens.md C-a 롤 표시·C 가로 모드. D-087의 대표월물 마커와 D-076의 가로 tab-bar 유지를 대체한다.

## D-104: 차트 데이터는 3년 단위로 받고, 가장 과거 봉이 보이면 이전 3년을 더 받는다
- 날짜: 2026-10-30
- 상태: 확정 (사용자 요청. 앱에서 최근 5년만 그리기 → 서버 5년 단위 + 이어 받기 → 3년 단위로 바꿈)
- 맥락: iPhone dev 번들 측정에서 C-a 첫 그리기(봉 4,126개, 봉 경로·선 11개)가 JS 스레드를 약 1.6초 막았다. 응답 수신·파싱·zod·모델 계산은 합쳐 0.3~0.6초다. CartesianChart props 고정으로 반복 재계산은 없앴고(9~13초 → 0.6~2.3초), 남은 것은 봉 수에 비례하는 첫 그리기 비용이다. 기간 버튼은 최대 12M이다(D-102).
- 결정
  - 서버: `GET /v1/commodities/:code/disparity`·`/contracts`에 `before`(날짜, 선택)를 받는다. 전체를 계산한 뒤 `before`보다 이른 마지막 756거래일(3 × 252, `api/chartPage.ts`)을 주고, 그보다 이른 날이 남았는지 `hasMore`로 알린다. `before`가 없으면 최근 3년이다. 이평선·보유 월물·rare 레벨·꼬리 백분위·분포는 전체 기간 기준 그대로다.
  - 앱: C-a·C-c 조회는 `useInfiniteQuery`다. 다음 페이지 `before`는 받은 가장 이른 봉의 날짜이고, `select`가 페이지를 한 응답으로 합친다(C-c 월물은 최근 페이지 목록 기준, 이전 페이지에 없는 월물은 null). 새로고침은 모든 페이지를 차례로 다시 받는다.
  - 보이는 범위의 첫 봉이 순번 0(가장 과거 봉)이 되면(왼쪽으로 끌기·축소) 이전 3년을 받는다(`charts/useOlderPages.ts`). 범위가 바뀔 때만 확인해 실패해도 같은 자리에서 반복 요청하지 않는다.
  - 받는 동안 차트 왼쪽 가운데에 로딩 표시를 띄운다(`OlderDataIndicator`).
  - 앞에 봉이 붙으면 보던 날짜 범위를 같은 화면 위치에 다시 맞춘다(`fitTransform.shiftedView`). 봉 레이어가 좌표와 함께 날짜 구간(첫·마지막 날짜)을 알리고, 첫 날짜가 앞당겨지고 마지막 날짜가 같으면 늘어난 봉 수만큼 앞에 붙은 것으로 본다. 좌표 교체·행렬 보정·핀치 시작값 보정을 UI 스레드의 한 작업에서 한다.
  - 첫 기간 맞춤 전(기본 행렬 = 전체 봉)에는 보이는 범위를 알리지 않는다. 알리면 진입하자마자 가장 과거 봉이 보인다고 판단해 과거 데이터를 받았다.
  - 회전으로 차트 폭이 바뀌어도 같은 방법(`shiftedView`, 앞에 붙은 봉 0개)으로 화면 양 끝 날짜를 유지한다. 행렬의 이동값은 픽셀이라 그대로 두면 가로로 넓어질 때 과거 쪽으로 밀렸다. 기간 버튼으로 고른 상태면 이어서 최근 N봉으로 다시 맞춘다. 봉 x 좌표(폭·첫 봉 위치·간격·봉 수)가 그대로면 행렬을 건드리지 않는다(행렬을 바꾸면 차트가 다시 그려지며 좌표를 또 알려 끝없이 반복된다).
  - victory `useChartTransformState`는 렌더링마다 새 state 객체를 돌려준다. 첫 값으로 고정해 이 값에 의존하는 콜백·effect가 렌더링마다 다시 돌지 않게 한다(좌표 보고 → 렌더링 무한 반복).
- 근거: 처음 그리는 봉이 약 5분의 1이고 응답도 800KB → 약 150KB로 줄어 수신·파싱도 빨라진다. 오래된 구간은 필요할 때만 받는다.
- 위험: 좌표 교체와 보정을 따로 하면(JS effect + UI) 그 사이 새 좌표에 이전 행렬이 걸려 범위가 튀고 연달아 받았다. 봉이 붙는 순간 새 좌표에 이전 행렬이 한 프레임 적용돼 범위가 잠깐 튈 수 있다(실기기 확인 필요). 많이 받으면 그리기 비용도 다시 커진다.
- 영향: shared `disparityChartSchema`·`contractsChartSchema`(`hasMore`), 서버 `disparity.ts`·`contracts.ts`·`chartPage.ts`, 앱 `useDisparityChart`·`useContracts`·`chartCache`(무한 조회 freshness), `QueryStateView`·`useAutoRefresh`(무한 조회 결과 허용), `useChartViewport`, screens.md C-a 제스처·C-c x축, architecture.md. D-046의 차트 시계열 한 번에 받기를 대체한다.

## D-105: 쓸어서 뒤로 가기를 끈다
- 날짜: 2026-10-30
- 상태: 확정 (사용자 요청)
- 맥락: iOS native stack은 화면 왼쪽 가장자리에서 오른쪽으로 쓸면 이전 화면으로 간다. 쓸다가 왼쪽으로 되돌리면 화면 오른쪽에 흰 배경이 비쳤고, 차트를 과거 쪽으로 끄는 드래그와 시작 위치가 겹친다.
- 결정: 루트 Stack `screenOptions.gestureEnabled: false`. 모든 스택 화면에서 쓸어서 뒤로 가기가 없고, 뒤로 가기는 title-bar [←](Android는 시스템 뒤로 버튼도)로만 한다.
- 영향: `app/_layout.tsx`, screens.md 공통 규칙.

## D-106: 선 레이어는 보이는 구간만, 화면 1px에 점 하나 이하로 그린다
- 날짜: 2026-10-30
- 상태: 확정 (사용자 요청: 축소 시 끊김 개선)
- 맥락: 운영 번들 측정(iPhone 14 Pro, 120Hz)에서 진입 0.2~0.4초, 과거 3년 로딩 0.3~0.55초, 드래그 UI 60~114fps로 양호했다. 봉 1,500~4,000개를 핀치로 축소해 볼 때만 UI 20~45fps, 34ms 넘는 프레임 2~4개였다. 봉은 양봉·음봉 경로 하나씩을 행렬로 그려 프레임마다 다시 만들지 않지만, 선(C-a 이평선·rare-level 11개, C-c 월물 선)은 매 프레임 전체 경로를 복사·변환·획 그리기 했다.
- 결정: `LineLayer`는 프레임마다 보이는 봉 구간(앞뒤 1봉 포함)만 화면 좌표로 경로를 만든다. 봉 간격이 1px보다 좁으면 2의 거듭제곱 간격으로 건너뛰고, 시작 순번을 간격의 배수로 맞춰 드래그 중 선 모양이 흔들리지 않게 한다(`charts/lineSampling.ts`). 프레임당 점 수는 선마다 화면 폭(px) 정도로 묶인다.
- 위험: 건너뛴 구간의 짧은 봉우리(특히 C-c 월물 가격선)는 축소 화면에서 보이지 않는다. 확대하면 다시 보인다.
- 영향: `charts/LineLayer.tsx`, `charts/lineSampling.ts`. 봉(Candlestick)은 그대로다. D-087의 선 경로 변환(`MakeFromPath`)을 대체한다. 개선 뒤에도 축소가 끊기면 봉 묶어 그리기를 검토한다.

## D-107: C-a·C-c 기간은 원자재 화면에 있는 동안만 기억한다
- 날짜: 2026-10-30
- 상태: 확정 (사용자 요청)
- 맥락: 기간 선택은 Zustand persist로 기기에 기억해(D-047, D-073) 다른 원자재나 다음 실행에도 마지막 기간으로 열렸다.
- 결정: C-a·C-c 기간은 원자재에 들어올 때마다 6M으로 시작한다. 고른 기간은 원자재 스택(C 탭 4개·ETP 상세)이 떠 있는 동안 유지하고, 목록으로 나가면 잊는다. C-a와 C-c는 따로 고른다. 상태는 `CommodityLayout`의 `ChartPeriodProvider`(React state)에 두고 화면은 `useChartPeriod('disparity'|'contract')`로 읽는다. 표시 설정 store에서 `disparityPeriod`·`contractPeriod`를 빼고 persist version 3으로 올려 이전에 저장된 기간은 버린다. 기간 목록 `CHART_PERIODS`는 `charts/chartPeriods.ts`로 옮긴다.
- 영향: `features/commodity/ChartPeriodProvider.tsx`·`CommodityLayout.tsx`, `DisparityChartScreen`·`ContractChartScreen`, `stores/displaySettings.ts`, `charts/chartPeriods.ts`·`PeriodChips.tsx`, screens.md C-a·C-c, architecture.md, tech-stack.md. D-047·D-073의 기간 persist를 대체한다.

## D-108: 과거 데이터를 받는 동안 햅틱을 주고 차트 터치를 막는다
- 날짜: 2026-10-31
- 상태: 확정 (사용자 요청, iPhone 14 Pro 실기기 확인 뒤). 차단 범위·끝나는 조건은 D-139로 대체
- 맥락: 이전 3년을 받는 동안(D-104, 실측 0.3~0.5초) 차트 왼쪽 가운데에 로딩 표시만 떴다. 손가락이 차트에 있어 표시를 놓치기 쉽고, 받는 동안 계속 끌면 봉이 붙는 순간과 겹친다.
- 결정
  - 로딩 표시(`OlderDataIndicator`)가 뜰 때 `Haptics.impactAsync(Light)`를 한 번 준다. 십자선 봉 맞춤의 `selectionAsync`와 촉감을 구분한다.
  - 받는 동안(`isFetchingNextPage`) 차트에 `locked`를 넘긴다. `useChartViewport`는 핀치·드래그·십자선 끄기 탭을 `.enabled(false)`로 바꿔 진행 중인 제스처를 취소하고, 차트 컨테이너는 `pointerEvents="none"`으로 새 터치(victory 십자선·되돌리기 버튼 포함)를 받지 않는다. victory 십자선 제스처는 `enabled` 설정이 없어 컨테이너에서 막는다. 로딩 표시 위에 투명 덮개를 두는 방법은 Android RNGH가 배경 없는 View를 터치 대상으로 보지 않을 수 있어 쓰지 않는다.
  - 기간 칩·탭·뒤로 가기는 막지 않는다. 요청이 실패하거나 시간 초과(`fetch` 래퍼, D-072)되면 `isFetchingNextPage`가 false가 되어 풀린다.
- 영향: `charts/OlderDataIndicator.tsx`·`useChartViewport.ts`·`CandleChart.tsx`·`LinesChart.tsx`, `DisparityChartScreen`·`ContractChartScreen`, screens.md C-a 제스처.

## D-109: 주요 사용자 액션에 선택 햅틱을 준다
- 날짜: 2026-10-31
- 상태: 확정 (사용자 요청)
- 맥락: 햅틱은 C-a·C-c 십자선 봉 맞춤(D-056)과 과거 데이터 로딩(D-108)에만 있었다.
- 결정: `lib/haptics.ts`의 `tapHaptic()`(`Haptics.selectionAsync`)을 원자재 행(A)·ETP 행(C-d)·설정 이동 행(B), C 탭 변경(`Tabs` `screenListeners.tabPress`, 이미 보는 탭이면 주지 않음), 기간 칩·세그먼트(값이 바뀔 때만), `HeaderIconButton`(title-bar [←]·[⚙]·[⟲]·설정 되돌리기)에서 부른다. 공용 부품에 넣어 같은 부품을 쓰는 새 화면도 따라간다. 과거 데이터 로딩은 `impactAsync(Light)`로 구분한다. Android 시스템 뒤로 버튼은 OS 동작이라 넣지 않는다.
- 영향: `lib/haptics.ts`, `components/HeaderIconButton.tsx`·`SegmentedControl.tsx`, `charts/PeriodChips.tsx`, `CommodityListScreen`·`EtpListScreen`·`SettingsScreen`(`LinkRow`)·`CommodityTabsLayout`, screens.md 공통 규칙.

## D-110: 일일 정산 — 드문 먼 월물 건너뛰기와 주말 보충(`SETTLE_BACKFILL`)
- 날짜: 2026-11-03
- 상태: 확정 (사용자 제안: 건너뛴 월물을 휴일에 다시 받는 배치)
- 맥락: prod `DAILY_SETTLE`(11/02)이 23분 21초 걸렸다. Massive Basic은 분당 5회(호출 간격 13초)이고 원자재마다 가까운 26개를 받아 104회를 부른다(D-095). Snapshot 403·제품 단위 aggs 404라 일괄 조회는 안 된다. 사용자 체감은 없지만(16:30 전에 끝남) 재시도까지 실패하는 최악의 경우 16:57에 끝나 17:00 세션 경계 여유가 3분이었다(D-101).
- 관찰(2026-11-02, dev DB·Massive 읽기 전용 조회)
  - 16:05 실행(10/29·10/30)에서 이틀 모두 봉이 없던 월물은 28개(CL 6·GC 10·SI 12·NG 0)이고, 실제로 몇 주에 한 번 거래되는 먼 월물이다(CLJ8 최근 봉 10/23 12계약, GCF8 10/22 1계약, SIF8 8/18 1계약). 하루만 봉이 있던 월물도 최대 56계약이다.
  - Databento 거래량으로는 판단할 수 없다. Databento는 CL 가까운 26개가 거의 매일 거래량이 있는데 Massive는 그중 6~7개를 매일 봉 없이 준다(스프레드 체결 집계 차이로 추정, D-095 거래량 차이와 같은 원인).
  - **17:00 CT 뒤 "사라진" 봉은 며칠 뒤 다시 나온다.** D-101의 NGZ27·NGF28·CLZ8 10/28 봉이 11/02에 있었다(NGZ27 거래량 2,437·정산 4.003, 17:14 CT 관찰값과 같음). 다시 나온 시점은 10/29 12:24 CT~11/02 21:48 CT 사이로만 안다.
  - aggs `limit=10`은 봉이 있는 최근 10세션을 준다. 드문 월물은 1회로 몇 주~몇 달 치가 나온다.
- 결정
  - ① 평일 건너뛰기(`collectDay`): 가까운 26개 중 직전 10거래일(`SKIP_LOOKBACK_DAYS`) 동안 지금 소스로 저장된 봉이 하나도 없는 월물은 받지 않는다. 가까운 2개(지수 대표·다음 월물)와 가까운 대상 월물 5개(A·C-c)는 항상 받는다. 그 원자재의 직전 10거래일이 모두 지금 소스로 정산돼 있을 때만 건너뛴다(소스 전환·적재 직후에는 전부 받음).
  - ② 주말 보충 `SETTLE_BACKFILL`(토요일 10:00 CT, 재시도 15분): `DAILY_SETTLE`이 성공한 마지막 거래일까지 최근 10거래일(`BACKFILL_DAYS`)에서 가까운 26개 중 저장된 봉이 없는 (월물, 거래일)을 모아, 월물마다 한 번 받아(`SettlementSource.fetchRecentBars`) 그 칸만 채운다. 저장된 봉은 바꾸지 않고, 채운 원자재만 전체 재계산(D-070)한다(2026-11-09 고침: 지금 소스로 저장한 봉도 비교해 고친다, 아래 "보충의 값 비교"). 소스에도 없으면(거래 없던 날) 아무것도 하지 않고 성공한다.
  - 건너뛴 월물에 체결이 생기면 그 주 토요일 보충이 채우고, 이력이 생겨 다음 주부터 평일에도 받는다.
  - `SETTLE_STEP1_EXPECTED_MS`(25분)는 그대로 둔다. 건너뛰기는 Massive 정산일이 10거래일 쌓인 뒤(prod는 11/09 무렵)부터 동작하므로 실측 뒤 줄인다(2026-11-13 실측 뒤 25분 유지로 결정, 아래 "운영 실측과 예상 소요").
- 근거: 건너뛰는 월물은 관찰상 커브 기준(평균 100계약, D-018)에 못 미쳐 화면·계산에 거의 쓰이지 않고, 체결이 생겨도 보충으로 최대 6일 뒤 채워진다(영구 누락 아님). 보충은 건너뛰기와 별개로 17:00 경계 손실(재시도 실패 시)과 일부 월물만 반영된 날(D-095 리뷰)도 채운다.
- 위험: 건너뛴 날 체결된 봉은 보충 전까지 그날 C-b 커브 점이 빠진다. 다시 나오는 데 걸리는 시간을 정확히 모르므로 금요일 손실분이 토요일에 아직 없으면 다음 토요일(10거래일 안)에 채운다. 정정 확인 ②는 직전 거래일만 보므로 보충 봉은 정정 확인 대상이 아니다(며칠 지난 확정값).
- dev 확인(2026-11-03, 실제 Massive): 10/19~10/30 빈 칸 155개 중 9개를 채웠다(10/27 GCH27·GCM27·CLN27, 10/28 SIF27·NGN27·NGQ27·NGU27·NGV27·NGG28. 18:30 실행 때 놓친 봉). 나머지는 Massive에도 봉이 없었다. 호출 약 58회·12분 39초.
- 정정 확인 ② 빠진 월물(2026-11-04, 사용자가 권장안 선택): prod 11/03 `SETTLE_REVISION`이 `CL: 2026-11-02: missing from MASSIVE: CLQ27`로 재시도까지 실패해 알림 판정이 멈췄다. 16:05 CT에 저장한 CLQ27 11/02 봉(9번째 가까운 월물)이 다음 날 Massive에서 사라졌다(봉 목록이 10/30 → 11/03). 17:00 뒤 사라지는 현상이 전 거래일 봉에도 생긴다(D-101의 "전 거래일 봉은 남아 있다"를 고친다). 그래서 보호 월물(가까운 2개·대상 월물 5개)이 빠졌을 때만 실패하고, 나머지는 로그만 남기고 확인하지 않는다(저장된 16:05 값을 그대로 둔다).
  - 리뷰 수정(2026-11-09): 보호 월물이 빠져도 받은 월물의 정정을 저장·재계산한 뒤 실패한다(다음 날은 다음 거래일을 확인해 그 정정을 다시 보지 않는다). 받은 봉이 하나도 없으면 보호 월물이 저장되지 않은 원자재도 실패한다. Massive 봉 캐시는 그날 정산가가 있을 때만 다시 쓴다(더 뒤 정산가만 있으면 빠진 봉이 다시 나와도 재시도가 몰랐다). 그날 봉이 없는 월물은 호출마다 다시 받지만, 정상 경로에서는 빠진 월물이 드물어 호출이 거의 늘지 않는다.
  - 실패 기준 변경(2026-11-09, 사용자가 권장안 선택, 위 "보호 월물" 기준을 대체): ②는 그 거래일 `roll_weight`(FRONT·KR·US)에 있는 월물이 빠지거나 받은 봉이 하나도 없을 때만 실패한다. 가중치가 없으면 빠진 월물을 모두 지수 월물로 본다. 근거(dev DB, Massive 정산일 4일): 순번 기준은 지수에 쓰지 않는 드문 월물(GCQ27 거래량 1, SIN27 최소 3, GCM27 약 70)이 빠져도 알림 판정을 멈추고, 지수에 쓰는 CL US 기준 CLZ27(대상 월물 13번째)이 빠져도 멈추지 않는다. 화면용 월물(A·C-c)이 빠지면 저장된 16:05 값을 그대로 둔다. 평일 수집의 건너뛰기 기준(`isProtected`)은 그대로다. 비보호 월물을 나중에 다시 확인하는 일은 근거가 쌓일 때까지 보류한다(정정 이력 10/27 2건뿐).
  - 전일 비중 포함(2026-11-09, 코드 리뷰): 그날 지수 봉은 전일 `roll_weight`(`w(t-1)`, D-066), 혼합 가격은 그날 행으로 계산하므로 ②의 지수 월물은 두 거래일 행의 합집합이다. 그날 행만 보면 롤 당일 빠져나간 월물이 빠져도 통과했다. 가중치 없음 판정은 그날 행만 본다.
  - 운영 확인과 복구(2026-11-09): prod ②는 옛 기준으로 11/02(CLQ27)·11/04(GCJ27·GCM27·SIN27·SIU27)·11/05(SIK27)분이 실패했고, 빠진 월물은 모두 그날 지수에 쓰지 않았다. 최근 9거래일 지수 월물은 가중치가 있는 날 모두 Massive 봉이 저장돼 있고 최소 거래량은 1,297이다. 새 기준 배포 뒤 `SETTLE_REVISION`을 기준 시각을 지정해 11/04·11/05분으로 수동 실행해 알림 판정 중지를 풀었다(실행당 약 16분). 11/02 CL은 11/03분이 이미 성공해 작업이 건너뛰므로 확인하지 못했다.
  - Massive 값은 나중에 바뀐다(같은 복구에서 관찰): 며칠 뒤 다시 받은 11/04·11/05 봉 117행은 정산가 변경이 0건이고, 거래량은 모두 달랐으며(주요 월물 대체로 10~20% 감소, CLZ26 343,411 → 288,008), 시가·고가·저가는 43행이 달랐다. GCM27 11/05의 시가·저가는 전날 값(4052.4/4036.8)으로 저장돼 있다가 4179.4로 고쳐졌다. 재계산 결과 `roll_weight`·`disparity`·`disparity_distribution`은 같고 `index_bar` 8행만 달랐다. 다음 날 ②에서는 이런 변경이 잡히지 않았으므로 그보다 뒤에 바뀌는 것으로 보이며, 정확한 시점은 모른다.
  - 보충의 값 비교(2026-11-09, 사용자가 제안안 선택): `SETTLE_BACKFILL`은 빈 칸이 있는 월물과 함께 최근 10거래일에 지금 소스로 저장한 월물도 받아, 값(OHLC·정산가·거래량)이 다른 봉을 `revised_at`과 함께 고치고 바뀐 원자재만 재계산한다. 적재 등 다른 소스 봉은 받지도 고치지도 않는다(D-095). 10거래일을 보므로 한 봉을 토요일 두 번 비교한다. 호출은 약 104회(약 23분, 전에는 11/07 실행 기준 12분)이고, 창 안에 만기가 낀 월물만큼 더 늘 수 있다. 재시도는 소스의 봉 캐시(TTL 60분)에서 시작일 이후 정산가가 있는 월물을 다시 쓰므로(2026-11-09 코드 리뷰, 프로세스가 재시작되면 다시 받음. 그런 봉이 없는 월물만 다시 받는다) Healthchecks 여유 60분 안에 끝난다. `revised_at`과 `collected_at`은 정산가가 바뀔 때만 옮기므로(아래 "기준 시각") 거래량·OHLC만 고친 봉은 C 탭 기준 시각이 그대로다. 지금 소스로 저장한 봉이 있는데 그중 하나도 다시 받지 못하면(빈 칸의 봉만 온 경우 포함) 비교하지 못한 것으로 실패한다(2026-11-09 코드 리뷰). 소스가 비워 보낸 OHLC·거래량(`null`·0)은 저장된 값을 지우지 않는다(②와 보충 공통, 2026-11-09 코드 리뷰: 덮어쓰면 Databento 재적재 없이 되돌리기 어렵다. dev Massive 봉 270행에는 아직 없던 경우다). 재계산 복구는 원자재별 표시 `commodity.recompute_pending_at`으로 한다(2026-11-09 코드 리뷰, ②와 보충 공통): 봉을 저장하기 전에 남기고 재계산이 끝나면 지우며, 표시가 남은 원자재는 소스를 부르기 전에 다시 계산한다. 그래서 재계산 실패·프로세스 강제 종료 뒤에도 소스 응답과 상관없이 그 원자재만 복구하고, 저장 없이 끝난 실패 뒤에는 재계산하지 않는다. `DAILY_SETTLE`의 재계산도 표시를 지운다. 작업 단위 `batch_run` 실패는 끝난 실행만 보여 강제 종료를 놓치고 원인과 상관없이 모든 원자재를 재계산했고, `revised_at`은 계속 남아 복구 신호로 쓸 수 없다.
  - 기준 시각(2026-11-09 코드 리뷰, 수용 기록을 대체): ②와 보충 모두 정산가가 바뀐 봉만 `revised_at`을 찍고 `collected_at`을 옮긴다. 거래량·OHLC만 바뀐 봉은 값만 고치고 두 시각을 그대로 둔다. `data-model.md`의 `revised_at` 정의(정산가 정정 시)와 맞고, 세션이 없는 토요일에 가격이 갱신된 것처럼 보이지 않는다. 대신 거래량·OHLC 정정 시점은 저장되지 않고 작업 로그에만 남는다.
  - 운영 실측과 예상 소요(2026-11-13, 사용자가 권장안 선택): prod `DAILY_SETTLE`은 건너뛰기 전 매일 23분 21초, 11/10부터 매일 18분 48초(호출 약 104회 → 약 87회, 약 17개 건너뜀. 호출 간격 13초라 날마다 거의 같다)로 예상(28~35회 감소)보다 덜 줄었다. 11/07 토요일 보충(값 비교 도입 전 코드)은 11분 52초에 9개(10/27 GCH27·GCM27·CLN27, 10/28 NGQ27·NGU27·NGV27·NGG28·SIF27·NGN27, 18:30 실행 손실분)를 채웠다. `SETTLE_STEP1_EXPECTED_MS`는 25분을 유지한다. 건너뛴 월물이 다시 거래되면 다음 주부터 평일에도 받으므로 상한은 건너뛰기 전 23분 21초이고, 이 값은 정산 대기 중 다음 갱신 시각에만 쓰여 16:30이 17:00 개장보다 앞서는 한 줄여도 화면이 달라지지 않는다.
- 예상 효과: 평일 약 28~35회 감소(23분 → 16~17분), 최악 재시도 종료 16:57 → 약 16:43. 토요일 보충은 처음에 월물 30~40개 안팎(8분 안팎)으로 예상했으나, 값 비교를 넣은 뒤로는 약 104회(약 23분)다.
- 영향: `jobs/settle.ts`(`SETTLE_BACKFILL`, 건너뛰기 상수), `sources/settlement.ts`(`fetchRecentBars`)·`massiveSettlement.ts`·`fakeSettlement.ts`, `db/settle.ts`(`sourceBarDates`, `contracts`에 `isTarget`), `jobs/scheduler.ts`, shared `JOB_NAMES`·`push.ts`, Healthchecks check `settle_backfill`. D-095의 "가까운 26개를 모두 받는다"와 D-101의 "사라진 봉은 되찾을 수 없다"를 고친다.

## D-111: C 하단 탭 순서를 이격도차트 / 월물차트 / 월물커브 / ETP로 바꾼다
- 날짜: 2026-11-03
- 상태: 확정 (사용자 요청)
- 결정: 월물차트(C-c)와 월물커브(C-b) 탭 위치를 맞바꾼다. 화면 ID·경로(`curve`·`contracts`)·i18n 키는 그대로 둔다.
- 근거: 화면 ID는 문서·코드·테스트에 널리 쓰여 순서와 맞추려 바꾸면 비용만 크다.
- 영향: `CommodityTabsLayout.tsx`의 `Tabs.Screen` 순서, `screens.md` tab-bar 그림.

## D-112: 커브 월물 상한을 12개로 줄이고 x축 라벨을 숫자(`2701`)로 쓴다
- 날짜: 2026-11-03
- 상태: 확정 (사용자 요청, D-018의 상한 24개를 바꾼다. x축 라벨은 D-121이 대체)
- 결정: `CURVE_MAX_CONTRACTS`를 12로 한다(거래량 기준·M1 앞 월물 포함 규칙은 그대로). C-b x축 라벨은 `YYMM` 숫자(`FEB27` → `2702`)로 쓰고, 툴팁·수치 요약의 월물 표기는 CME 표기(`DEC26`)를 유지한다.
- 근거: 24개는 세로 화면에서 라벨이 촘촘해 건너뛰기 표시가 많았다. 1년이면 원자재 커브 모양을 보기에 충분하다.
- 영향: 장중 커브 월물 수집(`intradayCurveContracts`)도 같은 상수라 원자재당 12개로 준다. 정산 일봉 수집(`MAX_SETTLE_CONTRACTS` 26개)은 따로 두어 그대로다(나중에 상한을 다시 늘려도 과거 일봉이 있다).

## D-113: C-b·C-c y축을 log로, 상세 박스를 항목·값 양쪽 정렬로 맞춘다
- 날짜: 2026-11-03
- 상태: 확정 (사용자 요청)
- 결정:
  - C-c(`LinesChart`)는 C-a와 같은 victory-native `yAxisScale: 'log'`를 쓴다. C-b(`CurveChart`, Skia 직접 그림)는 y 좌표를 로그 공간에서 계산하고, 눈금 값은 기존 1·2·5 간격을 그대로 쓴다(커브 범위는 한 자릿수 배 안쪽이라 d3 log 눈금도 같은 결과).
  - 보이는 값 중 0 이하가 있으면(2020-04 CL 음수 정산) 두 차트 모두 선형으로 둔다.
  - 상세 박스(C-a 십자선·C-b 툴팁·C-c 십자선)는 공용 `charts/DetailBox`(`DetailBox`·`DetailRow`)로 그린다. 항목은 왼쪽, 값은 오른쪽, 사이는 최소 `spacing.md`이고 박스 너비는 가장 긴 줄에 맞춘다. C-b 툴팁 i18n(`curve.tooltip*`)은 값 없이 항목 이름만 둔다.
- 근거: 탭을 오가며 같은 가격 비율이 같은 높이로 보여야 비교하기 쉽다. d3-scale을 앱 의존성에 직접 넣으면 fingerprint가 바뀌어 새 빌드가 필요하다.

## D-114: C-b 비교 커브를 D가 아니라 기준일 다음 거래일로 둔다
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청)
- 맥락: 기준일을 옮겨도 비교 커브가 항상 D(현재)라, 먼 기준일에서는 몇 달·몇 년 누적 변화가 되어 "하루 동안의 커브 변화"(D-001 근거)를 볼 수 없었다.
- 결정:
  - 비교일 = 기준일 다음 거래일(`resolveBaseDate`의 `nextBaseDate`, 기준일이 D-1이면 D). 응답에 `compareDate`를 더하고, `points[].currentPrice`·`current` 통계는 비교일 값이다(필드 이름은 유지).
  - 비교일 값은 D와 같은 규칙(정산가 → 정산 전이면 최근 스냅숏, D-048), M1은 비교일 기준 `frontSymbol`, 거래량 창도 비교일 기준이다.
  - `freshness`는 D 기준 그대로다(`tradeDate`·`marketState`·`nextUpdateAt`). `asOf`는 비교일이 D일 때만 커브 값 시각이고, 지난 거래일이면 조회 시각이다(확정 정산가라 수집 시각을 보여 주면 헷갈린다).
  - 앱 범례·툴팁은 비교일이 D면 `현재`, 지난 거래일이면 `비교일 MM/DD 종가`·`비교일`이다.
- 근거: 기준일을 옮기는 목적은 그날의 커브 움직임을 보는 것이다. 누적 비교는 기준일만 바꿔서는 얻을 수 없지만, 하루 비교는 −/+로 날짜를 옮기며 이어 볼 수 있다.
- 영향: D-001의 "기준일 대비 비교" 대상(D)을 대체한다. 기준일 범위·`baseOffset`(D부터 센 거래일 수)은 바뀌지 않는다.

## D-115: C-b 기준일 표시·범례를 날짜만으로, `0` 버튼을 차트 되돌리기 버튼으로
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청)
- 결정:
  - 기준일 버튼은 `YYYY/MM/DD`만 쓴다(`(D-n)` 삭제). 범례는 `╌╌ 10/21   ── 10/22`처럼 선 모양과 날짜만 쓴다(`기준일 … 종가`·`현재`·`비교일` 문구 삭제). 상세 박스 항목(기준일/현재/비교일)은 그대로다.
  - 기준일 줄의 `0`(`page-last`) 버튼을 없애고, 기준일이 D-1보다 앞일 때만 C-a·C-c의 `ChartResetButton`(`restore`)을 같은 자리에 띄운다. 누르면 D-1로 돌아가고 십자선을 지운다. 접근성 이름은 `curve.reset`(`기준일을 최근 거래일로`)이다.
- 근거: 선 모양으로 두 커브가 구분되고 날짜가 바로 옆에 있어 문구가 중복이다. 되돌리기는 다른 차트 탭과 같은 방식이 익숙하고, 기본 상태에서는 버튼이 없어 기준일 줄이 단순해진다.
- 영향: D-021의 `YYYY/MM/DD (D-n)` 표시를 대체한다. 응답의 `baseOffset`은 앱에서 쓰지 않지만 스키마에 남긴다.

## D-116: C-b 상세 박스 항목도 날짜로 쓴다
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청)
- 결정: 상세 박스의 기준일·비교일 값 항목 이름을 `기준일`·`현재`·`비교일` 대신 범례와 같은 날짜(`formatLegendDate`, 올해가 아니면 연도 포함)로 쓴다. `curve.tooltipBase`·`tooltipCurrent`·`tooltipCompare` i18n 키를 지운다. 월물·변화율 항목은 그대로다.
  - 수치 요약의 롤 수익률 줄도 `(기준일 -86.7%/년)`에서 `기준일` 문구 대신 범례와 같은 기준일 날짜를 써 `(10/21 -86.7%/년)`로 쓴다(ko·en). 숫자만 두면 어느 날짜 값인지 알기 어려웠다(사용자 요청, 같은 날 보완).
- 근거: 범례가 날짜만 쓰므로(D-115) 상세 박스도 같은 날짜여야 어느 선의 값인지 바로 맞춰 볼 수 있다.
- 영향: D-114의 범례·툴팁 `현재`/`비교일` 문구 구분과 D-115의 "상세 박스 항목은 그대로"를 대체한다.

## D-117: 차트 탭 정보 줄을 모두 위쪽으로, 세 탭의 아래 줄 높이를 맞춘다
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청)
- 결정:
  - C-a 이격도 줄(이격도·저점대비·고점대비)과 C-b 콘탱고·롤 수익률 줄을 x축 위에서 차트 영역 위쪽 정보 줄(오늘 OHLC·범례 아래)로 옮긴다. `ChartOverlay`·`CandleChart`·`CurveChart`의 아래 정보 줄(`overlayBottom`)을 없앤다.
  - C-b x축 라벨 자리를 C-a·C-c와 같은 `X_LABEL_HEIGHT`(20)로, 기준일 버튼 줄을 기간 칩 줄과 같은 `PERIOD_CHIPS_HEIGHT`(44, 세로 여백 없음)로 둔다. 첫 조회 skeleton도 같다.
- 근거: 아래 정보 줄이 있으면 [↻]가 그 줄 높이만큼 떠서 탭마다 위치가 달랐다(C-c는 줄이 없음). 아래 줄 높이를 맞추면 탭을 오가도 차트 바닥·[↻]가 같은 자리에 있다.
- 영향: screens.md의 C-a 좌하단 줄·C-b 아래 정보 줄 배치를 대체한다. 상세 박스 영역의 아래 정보 줄 inset은 0이 된다(`OverlayInsets.bottom`은 남김).

## D-118: C-b 선 스타일·변화율 위치·요약 줄, C-c 선 색·범례·롤 수익률
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청)
- 결정:
  - C-b: 기준일 선을 실선, 비교일 선을 점선(`CURVE_DASH` = 3·2, 이전 4·3보다 촘촘)으로 맞바꾼다. 점 모양(기준일 빈 점·비교일 찬 점)은 그대로다. 범례 선 견본은 글자(`╌`·`─`) 대신 View로 그려(`LegendLine`, 18pt) 실선·점선 길이를 맞춘다.
  - C-b: 변화율 라벨은 오르면 점 위, 내리면 점 아래를 먼저 고른다(표시 자릿수로 반올림해 0이면 위). 겹치면 반대쪽 → 한 줄 더 바깥 순이다. (겹칠 때 처리는 D-122로 대체)
  - C-b: 위쪽 정보 줄에서 커브 상태(콘탱고/백워데이션)·M1→M2 스프레드 줄을 뺀다. 서버 응답(`current.state`·`spreadPct`)은 그대로 둔다.
  - C-c: 선 색을 만기순 빨·주·노·초·파(6번째 안전장치 월물은 회색)로 바꾸고, 차트 위쪽 정보 줄에 선 색 범례(가운데 정렬, 대표월물 `●`)를 둔다. y축 끝값 라벨은 값만 쓴다(`PriceLabel.suffix` 제거).
  - C-c: 상세 박스 맨 아래 `양끝 차이`(먼 / 가까운 − 1)를 `롤 수익률`로 바꾼다. 그날 값이 있는 가장 가까운·먼 월물로 `(near / far − 1) × 365 / 최종 거래일 간격 × 100`(%/년)이다. 이를 위해 C-c 응답 월물마다 `lastTradeDate`·`isFront`를 더한다.
- 근거: 비교일(최근) 커브가 주인공인데 실선이 기준일이라 눈에 덜 띄었고, 등락 방향을 라벨 위치로도 읽을 수 있게 한다. 콘탱고 여부는 커브 모양과 롤 수익률 부호로 읽힌다. C-c는 5개 선의 만기 순서를 색 순서로 바로 읽고, 월물명을 y축에서 빼 라벨 폭을 줄인다. 양끝 차이는 만기 간격이 달라 원자재·시기 사이 비교가 어려워 연환산한다(C-b와 부호 같음, 다만 C-b는 M1→M2, C-c는 양끝).
- 영향: D-090·D-092·D-093·D-113의 해당 표시 규칙을 대체한다. shared `contractLineSchema`에 필수 필드가 늘어 서버를 먼저 배포한 뒤 앱 OTA를 내야 한다(옛 서버 응답은 앱 검증에 실패).

## D-119: C-b 롤 수익률을 비교일 값만, 범례와 한 줄로
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청)
- 결정: 롤 수익률 줄의 괄호(기준일 날짜와 그 값, `(10/21 -86.7%/년)`)를 없애고 비교일 값만 쓴다(`롤 수익률 -89.0%/년`). 이 글자를 범례(기준일·비교일) 오른쪽 같은 줄에 두고 가운데 정렬한다. 폭이 모자라면 다음 줄로 넘긴다. 서버 응답의 `base` 통계는 그대로 둔다.
- 근거: 기준일 값은 비교 대상일 뿐이라 위쪽 정보 줄이 길었고, 두 줄이 차트를 그만큼 가렸다.
- 영향: D-116의 롤 수익률 괄호 표기를 대체한다.

## D-120: 설정을 기기별로 저장 — installation ID 키, `device`에 합침, 알림 판정·기록도 기기별
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청)
- 맥락: 이격도차트·알림 설정을 서버에 한 벌(`app_settings` 단일 행)만 두어 기기마다 다른 원자재·기준으로 알림을 받을 수 없었다. 언어·시간대도 마지막 기기의 값을 써서, 기기마다 다르면 다른 기기의 문구·거부 시간이 어긋났다.
- 선택지: 기기 키 (1) push token (2) 앱이 만든 installation ID / 저장 위치 (a) `device`에 합침 (b) `device_settings` 분리 / 새 기기 초기값 (가) 기본값 (나) 최근 기기 설정 복사
- 결정: (2), (a), (가)
  - 기기 키: 앱이 처음 실행될 때 UUID v4를 만들어 SecureStore에 두고, 모든 API 요청에 `X-Device-Id` 헤더로 보낸다. 앱을 지우면 새 기기가 된다.
  - `device.id`가 이 값이다. `push_token`은 nullable 유니크 속성이다. 등록 때 다른 기기 행이 같은 토큰을 갖고 있으면 그 행의 토큰을 비운다.
  - `app_settings`를 지우고 그 컬럼(locale, timezone, basis, ma_period, window, rare_levels, alert_commodity, quiet_start_min, quiet_end_min)을 기본값·CHECK 제약과 함께 `device`로 옮긴다. 새 기기는 기본값으로 시작한다.
  - 기기 행은 `PUT /v1/devices`(토큰 없이도 등록) 또는 헤더의 기기가 처음 보일 때 기본값으로 만든다.
  - `GET·PATCH /v1/settings`와 `GET /v1/commodities`(🔔)는 헤더 기기의 설정을 쓴다. 헤더가 없거나 UUID가 아니면 `VALIDATION_FAILED`다. C-a·C-b·C-c 조회는 그대로다(설정을 앱이 쿼리로 보냄).
  - 발송 결과가 `INVALID_TOKEN`이면 행을 지우지 않고 `push_token`만 비운다(설정 보존).
  - rare 레벨 알림: 장중 판정은 그 원자재를 알림 대상으로 둔 기기마다 그 기기 설정으로 한다. `push_token`이 없는 기기는 판정하지 않는다. `alert_record`에 `device_id`(기기 삭제 시 함께 삭제)를 더하고, 중복 방지 키를 기기 + 기존 7개로 한다. 발송·재시도·거부 시간 보류·지연 발송은 그 기록의 기기 하나에만 하고, 문구·거부 시간은 그 기기의 언어·시간대를 쓴다. 발송 결과는 그 기기 하나의 결과다.
  - 운영·다수 판정·ETP 후보 알림은 지금처럼 토큰이 있는 모든 기기로 보내되, 문구는 기기마다 그 기기의 언어로 만든다.
  - 마이그레이션: 기존 `app_settings`·`device`(서버가 만든 id)·`alert_record` 행은 옮기지 않고 지운다. 새 앱이 실행되면 기본값 설정으로 다시 등록된다.
- 근거: push token은 회전·재설치로 바뀌고, Apple 가입 전 iOS는 토큰이 없다. 설정은 늘 기기와 1:1이라 테이블을 나눌 이유가 없다. 기록을 기기별로 나눠야 기기별 거부 시간·재시도 흐름(D-023, D-069)을 그대로 쓸 수 있다. 사용자가 1명이라 같은 조건을 두 기기가 따로 판정해도 비용이 작다.
- 영향: D-011의 단일 행 설정, D-006의 중복 방지 키, D-023의 "한 기기라도 성공하면 `SENT`", D-037·D-048의 무효 토큰 행 삭제와 시간대·언어의 "마지막 기기" 규칙, D-058의 단일 행 제약을 대체한다. 헤더가 없는 옛 앱은 설정·A 목록·접근 키 확인이 실패하므로 서버 배포와 앱 업데이트를 함께 한다.

## D-121: x축 눈금을 겹치지 않는 한 촘촘하게, C-b x축 라벨을 월(1월은 연도)로
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청, D-112의 C-b x축 `YYMM` 라벨을 바꾼다)
- 결정:
  - C-a·C-c(`XAxisLayer`·`monthTicks`): 눈금 수 상한(5개)을 없애고, 월 간격(1·2·3·6·12·24·48개월) 중 이웃 눈금이 라벨 너비 + 8pt 이상 떨어지는 가장 촘촘한 간격을 고른다. 라벨 너비는 모든 월 라벨(1월은 연도) 중 가장 넓은 값이다. 간격은 연·월 일련번호로 나눠 1월(연도)이 늘 남는다.
  - C-b(`CurveChart`): x축 라벨은 C-a와 같은 월 이름이고 1월 월물은 연도(`11월 12월 2027 2월`)다. 한글이라 Paragraph로 그린다. 겹치면 n개마다 하나씩 쓰되, 첫 1월 월물이 빠지지 않게 그 칸에 맞춘다. 십자선 x축 라벨은 `YYMM`을 유지한다.
- 근거: 기간을 좁혀도 5개만 나와 날짜를 읽기 어려웠다. C-b도 C-a·C-c와 같은 표기로 맞추면 연도가 바뀌는 지점만 보면 된다.

## D-122: C-b 변화율 라벨은 방향 쪽에만, 겹치면 같은 쪽 바깥으로 밀어낸다
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청, D-118의 "겹치면 반대쪽 → 한 줄 더 바깥"을 바꾼다)
- 결정: 오르면(표시 자릿수로 0 포함) 점 위, 내리면 점 아래에만 둔다. 왼쪽부터 놓고, 이미 놓은 라벨과 겹치면 그 라벨 바깥(위 라벨은 더 위, 아래 라벨은 더 아래)으로 라벨 높이 + 간격만큼 밀어내기를 겹치지 않을 때까지 한다. 줄 수 상한(3줄)은 없애고, 밀려서 정보 줄 사이 영역을 벗어나면 그 끝에 붙인다.
- 근거: 라벨 위치로 등락 방향을 읽는데(D-118), 겹칠 때 반대쪽으로 넘기면 위치만 보고 방향을 잘못 읽는다.

## D-123: C-b 변화율 라벨이 선과 겹치면 좌우로 민다
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청, D-122에 더한다)
- 결정: D-122로 높이를 정한 라벨이 기준일·비교일 선분과 겹치면 1pt씩 오른쪽·왼쪽을 번갈아 보며 선·이미 놓은 라벨과 겹치지 않는 가장 가까운 x로 옮긴다. 점 x가 글자 폭 안에 남고 그림 영역 좌우를 넘지 않는 만큼만 밀고, 그런 자리가 없으면(점 양쪽으로 가파른 골짜기·봉우리 등) 그대로 둔다. 위·아래로는 선 때문에 밀지 않는다.
- 근거: 라벨이 선에 겹치면 숫자를 읽기 어렵다. 위·아래로 밀면 가파른 구간에서 점과 멀어지지만, 좌우로는 점에 붙은 채 비킬 수 있다.

## D-124: 알림 대상이 없으면 [⚙]에 빨간 점
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청)
- 결정: 이 기기 설정의 `alertCommodity`가 `null`이면 A·C title-bar의 [⚙] 아이콘 오른쪽 위에 빨간 점(`colors.badge`, 배경색 테두리)을 그리고 접근성 힌트 "알림 꺼짐"을 붙인다. 값은 루트 레이아웃이 이미 조회하는 설정 쿼리(`useSettings`)에서 읽어 요청을 늘리지 않는다. 설정을 받기 전이나 조회가 실패하면 그리지 않는다. 버튼은 `components/SettingsHeaderButton` 하나로 A·C가 함께 쓴다.
  - 알림 대상을 바꾸는 PATCH가 성공하면 A 목록 query(`commodities.list`)를 무효화한다. B는 A 위에 쌓여 A가 다시 마운트되지 않으므로, 무효화하지 않으면 🔔가 당겨서 새로고침·자동 새로고침·앱 복귀 때까지 옛 값으로 남고 [⚙] 점과 어긋난다.
- 근거: D-120로 설정이 기기별이라 새 기기·재설치 기기는 알림이 꺼진 채 시작한다. 숫자 배지는 셀 것이 없어 점으로 충분하다.

## D-125: 가로 차트는 좌우 safe area 안쪽에
- 날짜: 2026-11-04
- 상태: 확정 (사용자 요청)
- 결정: 가로 모드의 C-a~C-c 화면(탭 scene)에 `paddingLeft: insets.left`·`paddingRight: insets.right`를 준다(`CommodityTabsLayout`의 `sceneStyle`). header가 scene 안에 그려져 title-bar도 같은 폭만큼 안쪽으로 들어온다([←]·[⚙]이 섬·모서리에서 떨어짐). iOS는 좌우 inset을 같은 값으로 주므로 Dynamic Island 반대쪽(y축 쪽)도 같은 폭만큼 비운다.
- 근거: 2026-11-04 미러링 확인에서 가로 차트가 화면 끝까지 그려져, Dynamic Island 쪽 가장자리의 봉·선과 왼쪽 위 상세 박스 글자(C-c `APR27`·`롤 수익률`)가 가려졌다. 섬 쪽만 비우려면 회전 방향을 따로 감지해야 하는데, 차트 폭이 조금 줄어드는 것보다 복잡하다.

## D-126: DB 계층은 실제 PostgreSQL로 통합 테스트
- 날짜: 2026-11-09
- 상태: 확정 (사용자 승인)
- 결정: `apps/server/src/db`의 upsert·트랜잭션·제약은 `*.db.test.ts`에서 실제 PostgreSQL 18로 검증한다. Vitest project를 `unit`·`db`로 나누고 `db`는 파일을 순서대로 돌린다. `db`는 실행마다 `futureetp_test`(`TEST_DATABASE_URL`로 변경)를 지웠다 만들고 마이그레이션 전체를 적용한다. 테스트마다 시드 테이블(`commodity`·`active_month_rule`·`roll_rule`)을 뺀 테이블을 비운다. 이름이 `_test`로 끝나지 않는 DB는 연결 전에 거절한다. 로컬은 Homebrew 서버, CI는 `postgres:18` service를 쓰고, `npm run check`에 포함한다. 단순 조회와 일회성 스크립트(`importCalendar.ts` 등)는 대상에서 뺀다.
- 근거: 측정 당시 `db`의 커버리지가 0%였고, `jobs` 테스트는 메모리 store만 써서 `coalesce`·`onConflict`·외래 키·트랜잭션 되돌리기와 어긋나도 알 수 없었다. PGlite는 운영과 엔진이 달라 쓰지 않는다. 비용은 `npm run check`에 로컬 Postgres가 필요해지는 것인데, dev 환경에 이미 있다.

## D-127: 검증 강화 — 엄격한 TS 옵션, union switch 완전성, 서버·shared 커버리지 하한
- 날짜: 2026-11-15
- 상태: 확정 (사용자 승인)
- 맥락: D-038·D-054의 검증 체계(strict TS, `recommendedTypeChecked`, Vitest·jest, `npm run check`·CI)를 비용 대비 효과로 다시 측정했다. typed lint(`no-floating-promises` 등)는 이미 켜져 있었고, 서버 calc는 줄 커버리지 100%였다. 엄격 옵션별 오류 수(shared/서버/앱): `noUncheckedIndexedAccess` 0/278/105, `exactOptionalPropertyTypes` 0/8/37, `noImplicitOverride`·`noImplicitReturns`·`noFallthroughCasesInSwitch` 0/0/0. `strictTypeChecked` 추가 규칙은 `restrict-template-expressions` 157·`no-confusing-void-expression` 138·`no-unnecessary-condition` 67건이었다.
- 결정
  - TS: 세 workspace에 `noImplicitOverride`·`noImplicitReturns`·`noFallthroughCasesInSwitch`·`noUncheckedIndexedAccess`를 켠다. `exactOptionalPropertyTypes`는 서버·shared만 켠다. 앱 tsconfig는 fingerprint 대상이 아니라 OTA에 영향이 없다(변경 전후 해시 같음).
  - 인덱스 접근: 루프 범위나 앞선 검사로 보장되는 곳만 `!`를 쓴다. 빈 배열일 수 있는 첫·마지막 원소는 가드하거나 던진다. `percentile`·`percentileRank`는 빈 분포면 NaN 대신 `RangeError`를 던진다. 한 행이 꼭 돌아와야 하는 `returning()`은 `db/oneRow.ts`로 꺼낸다. Yahoo 응답의 길이 1 배열은 `z.tuple`로 검증하고, Databento 적재는 CSV 헤더에 필요한 열이 없으면 시작할 때 던진다.
  - 선택 값을 그대로 넘기는 옵션 타입은 `?: T | undefined`로 쓴다. 외부 타입(FCM `Message` 등)에는 조건부 spread로 키를 뺀다.
  - lint: `@typescript-eslint/switch-exhaustiveness-check`를 error로 건다(위반 0). `strictTypeChecked` 전체·`no-unnecessary-condition`·`restrict-template-expressions`는 위반 수에 비해 잡는 버그가 적어 켜지 않는다. `no-deprecated`(대부분 Gesture Handler 구 API)는 API 이전 작업과 함께 따로 한다 → D-128.
  - 커버리지 하한: `npm run check`의 마지막 단계를 `test:gate`로 바꿔 서버·shared는 `--coverage`로 돌린다. 하한은 각 `vitest.config.ts`에 두고 측정값을 내린 값이다. 서버 전체 lines·statements·functions·branches 80, `src/calc/**` lines·functions 100·statements 95·branches 90, shared lines·statements 75·functions·branches 90. `npm test`·단일 테스트 실행은 하한을 걸지 않는다. 앱은 하한 없이 `npm run test:coverage`로 추세만 본다.
  - mutation 테스트(StrykerJS 10.1.1 + vitest runner)는 의존성에 넣지 않고 필요할 때 저장소 밖에 설치해 1회 돌린다. `src/calc`만 대상으로 한다.
- 근거
  - 배열 인덱스 실수는 undefined가 NaN으로 조용히 퍼져 지수·이격도를 틀리게 하고, 테스트 데이터는 대개 그 경계를 만들지 않는다. 고치는 비용은 1회(서버 src 약 95곳, 대부분 기계적)다.
  - 앱 커버리지 모드는 부하가 크면 화면 테스트가 5초 시간 초과로 실패해 하한을 걸면 check가 불안정해진다. `apps/mobile/package.json`의 jest 설정을 바꾸면 fingerprint가 바뀌어 OTA를 받지 못한다.
  - mutation 1회 결과(2026-11-15, calc 2,068개): 점수 91.5%, 생존 165·미도달 8. 생존의 상당수는 오류 메시지 문자열이나 결과가 같은 동치 변이였다(예: `isLeapYear`는 N이 3·5·10년이라 윤년이 대상이 될 수 없다). 의미 있는 경계 누락(정산 따라잡기 한도와 첫 적재일, 시가·고가·저가만 바뀐 정정, N·B가 정확히 0인 지수, 롤 규칙 검증 경계, 월물 차트 스냅숏 필터)만 테스트로 보강했고, 그 네 파일의 생존은 57 → 39개다. CI에 넣지 않은 것은 실행이 수 분 걸리고 동치 변이 판정에 사람이 필요해서다.
- 영향: D-038·D-054의 `check` 순서에 커버리지 하한이 붙는다. `CLAUDE.md` Commands, `.claude/rules/server.md`·`mobile.md`, `docs/tech-stack.md`.

## D-128: deprecated API 금지(no-deprecated), 차트 제스처는 legacy 유지
- 날짜: 2026-11-15
- 상태: 확정 (사용자 승인)
- 맥락: D-127 후속. `@typescript-eslint/no-deprecated` 위반 14건은 TanStack Query 5.105의 `fetchQuery`·`prefetchQuery`·`ensureQueryData`·`prefetchInfiniteQuery` 3곳과 `charts/useChartViewport.ts`의 Gesture Handler 3 builder API(`Gesture.Tap`·`Pinch`·`Pan`·`Race`·`Simultaneous`)였다.
- 결정
  - `no-deprecated`를 error로 켠다.
  - TanStack Query는 `queryClient.query()`·`infiniteQuery()`로 옮긴다. `ensureQueryData`는 `query({ ...options, staleTime: 'static' })`, prefetch는 `.catch(() => {})`로 오류를 버린다.
  - C-a·C-c 차트 제스처(`useChartViewport`)는 builder API를 그대로 두고, 그 블록만 `eslint-disable`/`eslint-enable`로 예외를 둔다. victory-native가 hook API로 옮기면 이전한다. C-b(`CurveChart`)는 이미 hook API다.
- 근거
  - victory-native 42.0.1은 `customGestures`를 내부에서 legacy `Gesture.Race`로 자기 제스처(길게 누르기·변환)와 합친다. RNGH 3의 legacy 합성은 legacy 제스처 클래스만 다루고, hook 제스처는 다른 형식이라 넘길 수 없다.
  - victory-native 43은 Skia 패키지를 `react-native-skia`로 바꾸고(네이티브 재빌드) Gesture Handler를 2.x로 제한해 지금 RNGH 3.3과 맞지 않는다. (2026-11-16 재확인: 43.0.1은 RNGH `<4`를 허용하지만 `customGestures`는 여전히 legacy `Gesture.Race`로 합쳐 이전 조건이 안 된다. 보류)
  - customGestures를 버리고 차트 바깥 hook detector로 다시 짜면 victory-native 내부 길게 누르기와의 우선순위가 바뀔 수 있어 실기기 검증 비용이 크다. 줄 단위 예외면 동작 변화가 없다.

## D-129: 검증 강화 2차 — calc 속성 기반 테스트, 마이그레이션 drift·미사용 코드 검사, CI audit
- 날짜: 2026-11-16
- 상태: 확정 (사용자 승인)
- 맥락: D-127 후속. 남은 빈틈은 (1) calc 테스트가 예시 기반뿐이라 테스트 데이터가 만들지 않는 경계(mutation 생존 165개)를 못 잡음, (2) `schema.ts`를 바꾸고 `db:generate`를 빠뜨려도 검사가 모름, (3) 미사용 파일·export·의존성 검사 없음, (4) 의존성 취약점은 수동 `npm audit`뿐이었다.
- 결정
  - 속성 기반 테스트: fast-check 4.10.2(루트 devDependencies). calc 옆 `*.property.test.ts`(unit project, 기본 100회). 대상은 `percentile`·`percentileRank`(범위·단조·역함수), rare 레벨 ↔ 꼬리 백분위, 이격도 시계열 ↔ 잠정 이격도, 지수 연결(산출 불가일 건너뛰기를 명세대로 다시 계산해 비교·가격 배율 불변), 롤 비중(합 1·오름차순·롤 기간에만 변경, 월·연도 경계와 NYSE만 쉰 날 포함), 장 상태·다음 갱신 시각, 월물 심볼 왕복, 거부 시간 경계.
  - 마이그레이션 drift: `scripts/check-migrations.sh`(`npm run check:migrations`)가 `drizzle-kit generate` 전후 `apps/server/drizzle` 파일 해시를 비교하고 `drizzle-kit check`를 돌린다. 커밋 전 새 마이그레이션이 있어도 스키마와 맞으면 통과한다. DB 접속 없음.
  - 미사용 코드: knip 6.45.1(`knip.jsonc`, `npm run knip`). 같은 파일 안에서 쓰는 export는 제외(`ignoreExportsUsedInFile`), 앱 `@types/d3-scale`은 타입 전용이라 예외(D-056). 도입 시 위반은 이것 하나뿐이었다.
  - `npm run check` 순서: typecheck → lint → knip → check:migrations → format:check → test:gate.
  - audit: GitHub Actions `audit` job이 `npm audit --omit=dev --audit-level=high`(lockfile만, 설치 없음)를 push·PR과 매주 월요일 00:00 UTC에 돈다. schedule에서는 `check` job을 건너뛴다. 로컬 `check`에는 넣지 않는다.
- 근거
  - 속성 테스트를 numRuns 5000으로 돌려도 반례가 없었고, calc에 결함(거부 시간 종료 분 포함, 지수 연결에 당일 비중 사용)을 일부러 넣으면 실패했다. `calc-reviewer` 검토로 무효일·월 경계·정지 구간을 생성기에 넣었다.
  - audit 결과는 advisory DB 공개에 따라 코드 변경 없이 바뀐다. 로컬 check에 넣으면 같은 커밋의 재현성이 깨진다. moderate까지 막으면 지금도 개발 도구·Expo 간접 의존(TODO 5-12) 때문에 실패한다.
  - knip이 처음 보고한 미사용 export 63건은 모두 같은 파일에서 쓰는 상수·타입이라 코드 정리 효과보다 소음이 컸다.
  - 남은 약점: 장 상태 속성 테스트의 달력은 24시간 간격 연속 행이라 주말 공백·공휴일 정지 행·조기 마감·서머타임을 만들지 않는다(후속).
- 영향: `CLAUDE.md` Commands, `.claude/rules/server.md`, `docs/tech-stack.md`, `.github/workflows/check.yml`.

## D-130: 반복 확인 자동화 — 미뤄 둔 업그레이드 조건(deps-watch), push 뒤 CI 대기(ci:wait)
- 날짜: 2026-11-16
- 상태: 확정 (사용자 승인)
- 맥락: 조건이 걸려 미룬 업그레이드(D-054 ESLint 10, D-128 victory-native 제스처, D-051 TypeScript 7, D-060 croner 11, D-053 drizzle 1.0)를 매번 `npm view`·`npm pack`으로 손으로 확인했고, push 뒤 CI 결과도 `gh run list`로 직접 봤다.
- 결정
  - `scripts/deps-watch.mjs`(`npm run deps:watch`): 항목마다 조건을 레지스트리로 확인해 READY·WAIT·UNKNOWN을 출력한다. 조건은 ESLint 10 = `eslint-plugin-react`·`eslint-plugin-import` 최신판 peer가 10을 받음, victory-native = 최신판 `CartesianChart.tsx`가 `customGestures ?? Gesture.Race(`로 합치지 않음(peer·Skia 패키지 전환은 READY 뒤 사람이 확인), TypeScript 7 = `expo-template-default@latest`의 typescript가 7.x, croner 11 = 11.x 첫 판 출시 30일 경과(D-060의 "안정되면"을 이 기준으로 정함), (2026-11-30 충족, 11.0.1로 올리고 항목 삭제) drizzle = `drizzle-orm` latest가 1.x. 의존성 설치 없이 npm CLI만 쓴다.
  - CI `check.yml`에 `deps-watch` job: 주간 schedule·`workflow_dispatch`에서만 `--strict`로 돌아, 충족·확인 불가면 실패해 GitHub 알림이 온다. push·PR은 막지 않는다.
  - `scripts/ci-wait.sh`(`npm run ci:wait`): 커밋(기본 HEAD)의 check 실행을 최대 2분 찾은 뒤 `gh run watch --exit-status`로 기다린다. 실패하면 로그에서 실패 표시 줄(FAIL·●·error TS·[error] 등)만 추린다(로그 끝에 Postgres 서비스 로그가 붙어 끝부분은 쓸모없음). push 뒤 백그라운드로 돌리고, `/release`는 push한 배포 커밋이면 통과를 확인한다.
- 근거
  - 주간 audit과 같은 자리라 알림 경로를 새로 만들 필요가 없다. 조건 충족은 코드 변경 없이 바뀌므로 로컬 check·push CI에 넣으면 같은 커밋 결과가 달라진다(D-129 audit과 같은 이유).
  - 범위 판정은 semver 패키지 대신 `||` 항목별 하한·상한 major만 보는 작은 함수로 한다. 루트 의존성을 늘리지 않고, 판정 대상이 major 하나라 충분하다.
- 영향: `package.json` scripts, `.github/workflows/check.yml`, `CLAUDE.md` Commands, `docs/ops.md`, `.claude/skills/release/SKILL.md`, `TODO.md` D-128 후속.

## D-131: 배포 전 push·CI 통과 확인(release-guard)
- 날짜: 2026-11-16
- 상태: 확정 (사용자 승인)
- 맥락: D-130 후속. CI 통과 확인은 `/release` skill 안내에만 있어, `npm run deploy`·`update:prod`·`distribute:android`를 직접 부르면 push하지 않았거나 CI가 실패·진행 중인 커밋도 배포됐다. `deploy.sh`는 추적 중인 파일의 미커밋 변경만 막았고, OTA는 작업 트리를 그대로 번들로 올렸다.
- 결정
  - `scripts/release-guard.sh`를 세 배포 명령이 먼저 실행한다. ① `git status --porcelain`이 비어 있음(추적하지 않는 파일 포함), ② `git fetch origin main` 뒤 HEAD가 `origin/main`의 조상(main의 옛 커밋으로 되돌리는 배포도 통과), ③ 그 커밋의 check workflow 중 schedule이 아닌 가장 최근 실행이 `completed`·`success`.
  - `SKIP_CI_CHECK=1`이면 ②·③만 경고와 함께 건너뛴다(GitHub 장애 등). ①은 건너뛸 수 없다.
  - 실패 문구는 원인별로 다음 행동을 준다(진행 중 → `ci:wait`, 실패·취소 → `gh run view <id>`, push 안 됨 → push 후 `ci:wait`).
- 근거
  - 배포본 = push된 커밋 하나 = CI가 검증한 커밋으로 맞추면 VM·기기에서 도는 코드를 저장소에서 그대로 찾을 수 있다.
  - CI를 기다리지 않고 실패만 하는 쪽을 택했다. 대기는 `ci:wait`가 하고, 배포 명령은 결과가 정해진 상태에서만 돈다.
  - 연속 push로 cancel-in-progress에 취소된 옛 커밋은 cancelled라 거부된다. 그 커밋으로 되돌려야 하면 `gh run rerun`으로 다시 돌린다.
- 검증: 임시 worktree와 가짜 `gh`로 미커밋·push 안 함·진행 중·실패·실행 없음·gh 오류(모두 exit 1), 통과·SKIP·main 옛 커밋(exit 0)을 확인했다.
- 영향: `scripts/deploy.sh`·`scripts/distribute-android.sh`, 루트 `package.json`의 `update:prod`, `docs/ops.md`, `.claude/skills/release/SKILL.md`.

## D-132: 서버 배포 기록·되돌리기·외부 health 확인
- 날짜: 2026-11-16
- 상태: 확정 (사용자 승인)
- 맥락: D-131 후속. VM 이미지는 `futureetp-server:latest` 하나였고 `docker image prune -f`로 이전 이미지가 사라져, 되돌리려면 옛 커밋을 VM에서 다시 빌드해야 했다. 지금 도는 배포 커밋을 기록하는 곳이 없어 `/release`의 "마지막 배포 이후 바뀐 경로"를 기계적으로 알 수 없었다. `up -d --wait`는 컨테이너 안 health만 보고 Caddy·TLS·도메인 경로는 확인하지 않았다.
- 결정
  - 배포 커밋: `deploy.sh`가 짧은 해시를 `deploy-remote.sh <커밋>`에 넘기고, 빌드 인자 `GIT_COMMIT` → 이미지 `ENV`·`LABEL futureetp.commit` → `config.GIT_COMMIT` → `GET /v1/health`의 `data.commit`(없으면 `null`). dev는 `null`이다.
  - VM 기록: 교체가 끝나면 ⑥ `futureetp-server:<커밋>` 태그를 붙이고 `infra/deploys.log`에 `<UTC> deploy|rollback <커밋>`을 남긴다. 최근에 돈 커밋 3개(`IMAGE_KEEP`)의 태그만 남기고 나머지는 지운다. `deploys.log`는 rsync에서 제외(VM 전용). 공통 함수는 `infra/image-lib.sh`.
  - 되돌리기: `npm run deploy:rollback -- [커밋]`(기본 직전 배포본) → VM `infra/rollback-remote.sh`가 이미지 안 drizzle journal 항목 수를 지금 이미지와 비교해 같을 때만 태그를 바꾸고 `up -d --wait server`. 다르면 거부하고 옛 커밋 재배포나 predeploy 덤프 수동 복구를 안내한다. DB는 건드리지 않는다.
  - 외부 확인: `deploy`·`deploy:rollback` 끝에 Mac에서 `DEPLOY_URL`(기본 `https://futureetp-api.duckdns.org`, 앱 `PROD_API_URL`과 같은 값)의 `/v1/health`가 기대 커밋을 보낼 때까지 최대 60초 기다린다. 실패하면 exit 1.
  - `npm run deploy:status`: 서빙 중 커밋과 그 뒤 HEAD까지 서버 배포 대상 경로(`deploy.sh`의 `git archive` 경로)의 커밋을 보여 준다(읽기 전용).
- 근거
  - 마이그레이션은 앞으로만 간다(D-053). 스키마가 바뀐 배포를 코드만 되돌리면 옛 코드가 새 스키마에서 돌아 조용히 틀릴 수 있어, 자동 되돌리기는 스키마가 같을 때로 한정했다.
  - 기록의 기준을 VM 파일 하나와 health 응답으로 두었다. 로컬 git tag는 다른 경로(VM에서 직접 실행)로 바뀐 상태를 모른다.
  - health는 인증이 없으므로 커밋 해시가 외부에 보인다. 저장소가 public이라 코드는 이미 공개돼 있고, 해시는 어느 커밋이 도는지만 더 알려 준다. 개인용 서버라 이 정도는 받아들였다(처음엔 private으로 잘못 적었다가 D-133에서 바로잡음).
- 검증: 서버 health 테스트(커밋 있음·없음). 가짜 `docker`로 배포 5회 → 태그 3개만 남음, 되돌리기 기본 직전·같은 커밋 거부·지운 이미지 거부·마이그레이션 다름 거부·다시 앞으로. 가짜 `ssh`·`curl`로 `deploy:rollback` 성공·잘못된 인자·VM 거부. 실제 prod 배포(2026-11-16, `1608450`): release-guard 통과 → ⑥ 커밋 태그·`deploys.log` 기록 → 외부 health가 `1608450` 응답, 이미지 label 일치, `deploy:status` 변경 없음, `deploy:rollback`은 이전 기록이 없어 거부(정상). 두 번째 배포 `f3c4230` 뒤 실제 되돌리기: 기본값으로 `1608450`, 커밋 지정으로 다시 `f3c4230`, 둘 다 외부 health 일치·`deploys.log`에 rollback 두 줄·서버 로그 오류 없음, 서버 교체 시간 약 30초.
- 영향: `apps/server`(config·app·main·Dockerfile), `infra/`(compose·deploy-remote·rollback-remote·image-lib), `scripts/`(deploy·rollback·deploy-status·public-health), 루트 `package.json`, `docs/ops.md`, `docs/architecture.md`, `.claude/skills/release/SKILL.md`.

## D-133: CI에서 서버 운영 이미지 smoke(arm64)
- 날짜: 2026-11-16
- 상태: 확정 (사용자 승인)
- 맥락: D-131·D-132 후속. CI의 `check`는 소스를 Node로 바로 검사할 뿐 `apps/server/Dockerfile`을 빌드하지 않아, 이미지에서만 생기는 문제(COPY 누락, `--omit=dev`로 빠진 런타임 의존성, Alpine 패키지, 타입 스트리핑이 못 푸는 문법, 이미지 안 migrate)는 VM의 배포 ② 빌드·④ migrate에서야 드러났다. VM은 arm64(Oracle Ampere)다.
- 결정
  - `check.yml`에 `server-image` job을 둔다. push·PR·수동 실행마다(schedule 제외) `ubuntu-24.04-arm` 러너에서 `scripts/server-image-smoke.sh`를 돌린다. `check`와 병렬이라 전체 대기 시간은 늘지 않는다.
  - smoke: 빌드 인자 `GIT_COMMIT`으로 이미지 빌드(label 확인) → 빈 `postgres:18`에 이미지 안 `migrate.ts` 두 번(두 번째는 재배포처럼 할 일 없음) → 외부 키·FCM·스케줄러 없이 서버 시작 → `/v1/health`의 `commit`이 빌드 커밋인지, Bearer·`X-Device-Id`로 `GET /v1/settings`가 성공 봉투인지(인증·DB 조회), 틀린 토큰이 401인지. 실패하면 서버 로그를 출력하고, 컨테이너·네트워크는 항상 지운다.
  - release-guard(D-131)는 workflow 실행 전체 결론을 보므로 smoke 실패 커밋도 배포가 막힌다.
- 근거
  - 처음엔 서버 경로가 바뀔 때만 돌리자고 제안했지만 전부 돌리기로 바꿨다. 저장소가 public이라 표준 러너(arm 포함) 시간이 무료이고, `check`와 병렬이라 기다림이 늘지 않는다. 경로 조건은 연속 push로 앞 실행이 cancel되면 서버 변경 커밋을 건너뛸 수 있어 오히려 빈틈이 생긴다.
  - VM과 같은 arm64에서 빌드해야 네이티브 의존성·Alpine 패키지 차이까지 본다. amd64 러너 + QEMU는 느리다.
  - 스크립트로 두어 Docker가 있는 Mac(colima 등)에서도 같은 확인을 할 수 있다.
- 검증: 로컬 colima(aarch64)에서 통과(27초, 커밋 `8f46ca9`). CI `ubuntu-24.04-arm`에서 첫 실행 통과(32초, `4e099a1`). 실패 경로: API_TOKEN이 짧으면 migrate 단계에서 exit 1, 서버가 바로 종료하면 "서버 컨테이너가 종료됐습니다"와 서버 로그 출력 후 exit 1, 두 경우 모두 컨테이너·네트워크가 남지 않음.
- 영향: `.github/workflows/check.yml`, `scripts/server-image-smoke.sh`, `docs/ops.md`, `TODO.md`. D-132 근거의 저장소 공개 여부 오기를 바로잡았다.

## D-134: dependabot은 GitHub Actions 버전만
- 날짜: 2026-11-16
- 상태: 확정 (사용자 승인)
- 맥락: D-133 후속. workflow의 `actions/checkout`·`actions/setup-node` 메이저 버전은 사람이 기억해서 올려야 했다. npm 의존성은 Expo SDK가 버전을 고정하고(D-028), 미뤄 둔 업그레이드는 deps-watch가 조건으로 본다(D-130).
- 결정: `.github/dependabot.yml`에 `github-actions` 생태계만 둔다. 매월 확인하고, 한 달치 업데이트를 PR 하나로 묶으며(`groups`), 커밋 접두사는 `ci`. PR은 CI(check·server-image)가 통과하면 사람이 merge한다.
- 근거
  - npm까지 켜면 Expo SDK가 맞춰 둔 버전과 어긋나는 PR이 쏟아지고, 그 판단은 이미 deps-watch·SDK 업그레이드 절차가 맡는다.
  - action은 저장소에 영향이 CI뿐이고, 같은 PR에서 CI가 바로 검증한다.
- 영향: `.github/dependabot.yml`, `docs/ops.md`.

## D-135: 저장소 밖 비밀 파일은 암호화 이미지로 Mac 밖에 백업
- 날짜: 2026-11-16
- 상태: 확정 (사용자 요청)
- 맥락: Android release 서명 키(`~/.config/futureetp/android-release.jks`, D-039)는 Mac 한 곳에만 있었고 Time Machine도 없다. 잃으면 같은 앱 ID로 업데이트를 설치할 수 없어 앱을 지우고 다시 깔아야 한다. 같은 폴더의 운영 비밀(FCM 서비스 계정, API 토큰, Healthchecks 키)과 VM ssh 키는 다시 발급할 수 있지만 복구에 시간이 든다.
- 결정: `scripts/secrets-backup.sh`(`npm run secrets:backup -- <폴더>`)가 `~/.config/futureetp`와 `~/.ssh/futureetp_oci{,.pub}`를 AES-256 암호화 `.dmg` 하나로 묶는다. 서명 키가 비밀번호 파일로 열리는지와 인증서 지문을 먼저 확인하고, 만든 이미지를 읽기 전용으로 열어 모든 파일의 SHA-256과 원본을 대조한다. 보관 위치는 Mac 밖(외장 디스크·클라우드 드라이브), 암호는 비밀번호 관리자에 따로 둔다. 저장소 안이나 같은 이름 파일 덮어쓰기는 거부한다.
- 근거
  - `.properties`에 키 비밀번호가 평문으로 있으므로 파일을 그대로 복사하면 안 된다. macOS 기본 `hdiutil` 암호화 이미지는 설치할 것이 없고 Finder에서 바로 열린다.
  - 만든 뒤 열어서 대조하므로 "백업은 있는데 열리지 않는" 경우를 만들 때 바로 잡는다.
- 영향: `scripts/secrets-backup.sh`, `package.json`, `docs/ops.md`, `TODO.md`.

## D-136: TODO.md는 남은 항목만, 끝난 항목은 docs/history.md로
- 날짜: 2026-11-17
- 상태: 확정 (사용자 요청)
- 맥락: `TODO.md`가 396줄 중 완료 항목이 대부분(최상위 107개 중 101개)이었고, 커밋의 절반 이상이 이 파일을 고쳤다. 작업 때마다 끝난 기록까지 읽어 컨텍스트를 썼다.
- 결정: 최상위 항목 블록이 하위까지 모두 끝나면 블록째 `docs/history.md`의 같은 절 끝으로 옮긴다. 줄 내용은 바꾸지 않는다. `TODO.md`에는 열린 블록과 그 절 제목만 둔다(첫 정리: 91줄, history 315줄). `decisions.md`는 나누지 않고, 통째로 읽지 말고 `grep -n '^## D-'` 목록에서 필요한 항목만 읽도록 CLAUDE.md·docs-sync에 적는다.
- 근거
  - 결정 기록은 대체된 항목이 1건뿐이라 "지난 결정"으로 떼어 낼 기준이 없다. 번호 범위로 나누면 `docs/decisions.md`에서 D 번호를 찾는 기존 참조(CLAUDE.md, agent, 코드 주석)만 흩어진다. 비용은 파일 크기가 아니라 통째로 읽는 데서 나오므로 읽는 방법을 정한다.
  - 완료 기록은 날짜·검증·커밋이 담긴 이력이라 지우지 않고 옮긴다.
- 영향: `TODO.md`, `docs/history.md`(신규), `CLAUDE.md`, `.claude/agents/docs-sync.md`, `docs/product.md`·`tech-stack.md`·`architecture.md` 머리말, `scripts/secrets-backup.sh`(복원 안내에 지문을 직접 적음).

## D-137: 앱 언어도 서버 기기 설정에 맞춘다(DeviceSettingsSync)
- 날짜: 2026-11-17
- 상태: 확정
- 맥락: 에뮬레이터(기기 언어 en)에 prod release를 새로 설치하자 prod `device` 행의 locale이 기본값 `ko`로 남았다. 서버 언어는 설정 화면에서 언어를 바꿀 때만 보내므로(D-082), 기기별 설정(D-120) 뒤 새 기기는 앱 화면이 영어여도 푸시를 한국어로 받는다.
- 결정: `TimezoneSync`를 `DeviceSettingsSync`로 바꾸고, 설정을 받을 때마다 시간대와 함께 앱 표시 언어(`useDisplaySettings.language`)를 서버 `locale`과 비교해 다르면 한 번의 PATCH로 보낸다. 같은 값은 프로세스당 한 번만 보낸다(시간대와 같은 규칙).
- 근거: 서버 언어는 푸시 문구용 사본이라(D-082) 앱 언어가 원본이다. 등록 요청(`PUT /v1/devices`)에 locale을 넣으면 shared 스키마와 서버를 함께 바꿔야 하지만, 이미 있는 설정 PATCH 경로를 쓰면 앱 JS만 바뀌어 OTA로 고칠 수 있다.
- 영향: `apps/mobile/src/features/settings/DeviceSettingsSync.tsx`(이름 변경)·테스트, `src/app/_layout.tsx`.

## D-138: A 당겨서 새로고침 — 햅틱, 진행 중 터치 차단, 5초 시간 초과 안내
- 날짜: 2026-11-17
- 상태: 확정
- 맥락: A 원자재 목록의 당겨서 새로고침은 조회가 끝나면 인디케이터를 거두기만 했다. 걸렸는지 손으로 알 수 없고, 진행 중에 행을 눌러 C로 넘어갈 수 있었으며, 응답이 늦거나 실패해도 아무 안내가 없었다(조회 재시도 때문에 실패는 더 늦게 드러난다).
- 결정:
  - 새로고침이 걸리는 순간 `refreshHaptic()`(가벼운 impact, D-109의 선택 햅틱보다 또렷하게)을 울린다.
  - 인디케이터는 이번 회차의 조회가 끝날 때까지 유지하고, 그동안 화면 전체를 덮는 투명 View로 다른 터치(행, [⚙])를 막는다.
  - 5초 안에 끝나지 않거나 조회가 실패하면 인디케이터와 차단을 거두고 공통 실패 Alert(`lib/failedAlert.ts`의 `showFailedAlert`, 제목 + "잠시 뒤 다시 당겨 주세요." + [확인])를 띄운다. 처음엔 목록 위 안내 줄이었으나 사용자 요청으로 Alert로 바꿨고, 차트 추가 로딩(D-139)도 같은 모듈을 쓴다. 다시 시도 버튼은 두지 않고, 재시도는 사용자가 다시 당겨서 한다. 떠 있는 동안 또 실패해도 겹쳐 띄우지 않는다. 늦게 끝난 조회는 계속 두어 데이터를 바꾸고(Alert는 코드로 닫을 수 없어 그대로 둔다), 시간 초과로 거둔 회차의 늦은 응답은 인디케이터 상태나 Alert를 건드리지 않는다.
- 근거: 차단을 무기한 두면 느린 망에서 앱이 멈춘 것처럼 보이므로 시간 상한이 필요하다. 재시도 동작을 당겨서 새로고침 하나로 두면 햅틱·인디케이터·차단이 늘 같은 경로로 동작한다(버튼 재시도는 목록이 스크롤되지 않아 iOS에서 인디케이터가 안 보인다). 안내는 데이터가 있는 상태라 오류 화면(QueryStateView) 대신 목록을 그대로 두고 Alert로만 알린다.
- 영향: `apps/mobile/src/features/commodity-list/CommodityListScreen.tsx`·테스트, `src/lib/haptics.ts`·`failedAlert.ts`, i18n `commodityList.refreshFailedTitle`·`refreshFailedMessage`.

## D-139: 차트 이전 3년 받기 — C 화면 전체 터치 차단, 5초 시간 초과, 공통 실패 Alert
- 날짜: 2026-11-17
- 상태: 확정 (사용자 요청)
- 맥락: D-108은 받는 동안 차트 안 터치만 막아 기간 칩·탭·title-bar가 끼어들 수 있었다. 잠금이 `isFetchingNextPage`에 묶여 있어 fetch 시간 초과 15초(D-072)와 재시도까지 길게 멈출 수 있었고, 실패해도 안내가 없었다. A 당겨서 새로고침(D-138)과 규칙을 맞춘다.
- 결정:
  - `useOlderPages`가 회차를 갖는다. 받기 시작에 `impactAsync(Light)`(`OlderDataIndicator`에서 옮김)를 주고, 이번 회차가 끝나거나 5초(`OLDER_TIMEOUT_MS`)가 지날 때까지 `loading`이다. 차트 `locked`·로딩 표시는 이 값을 따른다.
  - 받는 동안 `ChartBusyProvider`(`CommodityTabsLayout`이 탭 그룹 전체를 감쌈)가 투명 덮개로 title-bar·tab-bar·기간 칩까지 막는다. 탭 화면은 `useReportChartBusy(loading)`로 알린다. 차트 안 제스처는 D-108의 `locked`가 계속 멈춘다. Android 시스템 뒤로 버튼은 OS 동작이라 막지 않는다.
  - 실패·시간 초과면 공통 실패 Alert(`showFailedAlert`, D-138과 같은 모듈)로 "잠시 뒤 차트를 다시 끌어 주세요." + [확인]. 다시 시도 버튼은 두지 않고, 다시 끌거나 축소해 첫 봉이 보이면(D-104) 다시 받는다. 가장 과거 끝에서 더 끌면 보이는 범위가 그대로라 다시 받지 않던 문제가 있어, 차트는 핀치·드래그가 끝날 때 범위가 그대로여도 새로 알리고 `useOlderPages`는 알릴 때마다(범위 배열이 바뀔 때마다) 확인한다. 이때 시간 초과로 남은 요청은 `fetchNextPage` 기본값(`cancelRefetch`)이 버리고 새로 받는다. 시간 초과 뒤 늦은 응답은 데이터만 붙이고 상태·Alert는 건드리지 않는다.
- 근거: 받는 동안 다른 동작을 허용하면 탭 이동·기간 변경과 봉 붙이기가 겹친다. 차단은 시간 상한이 있어야 느린 망에서 멈춘 것처럼 보이지 않는다. 재시도 경로를 받기 트리거 하나로 두면 햅틱·로딩·차단이 늘 같은 경로로 동작한다(D-138과 같은 이유).
- 영향: `charts/useOlderPages.ts`·테스트, `charts/OlderDataIndicator.tsx`, `features/commodity/ChartBusy.tsx`·`CommodityTabsLayout.tsx`, `DisparityChartScreen`·`ContractChartScreen`, i18n `chart.olderFailedTitle`·`olderFailedMessage`, screens.md C-a.

## D-140: CI에서 앱 Jest transform 캐시를 보존한다
- 날짜: 2026-11-17
- 상태: 확정
- 맥락: CI check가 가끔 `DisparityChartScreen`·`SettingsScreen`·`CurveScreen` 테스트 파일에서 첫 테스트 5초 시간 초과로 실패하고, 그 뒤 같은 파일의 테스트가 연쇄로 실패했다(재실행하면 통과). 로컬 측정에서 transform 캐시가 없으면 각 파일 첫 테스트가 약 2.6초, 있으면 약 0.5초였다. 첫 `renderRouter`가 route·차트 모듈을 늦게 require하면서 babel 변환이 그 테스트 시간 안에 들어간다. CI 러너는 매번 캐시 없이 시작하고 더 느려 5초를 넘긴다.
- 결정: `check` job에서 `npm ci` 뒤 `actions/cache`로 Jest 기본 캐시 위치(`/tmp/jest_*`)를 보존한다. 키는 lockfile 해시 + 커밋 SHA로 매번 저장하고, 같은 lockfile → 아무 이전 캐시 순으로 복원한다.
- 근거: 느린 원인(변환)을 없애는 쪽이 시간 제한을 늘리는 것보다 낫다(진짜로 멈춘 테스트는 그대로 5초에 잡힌다). Jest 캐시 항목은 파일 내용·설정 기준 키라 오래된 캐시를 받아도 결과가 틀리지 않는다. `apps/mobile/package.json`의 `jest` 설정을 바꾸지 않아 앱 fingerprint(OTA)에 영향이 없다. 캐시는 약 100MB로 GitHub 저장 한도(10GB, 오래된 것부터 제거) 안이다.
- 영향: `.github/workflows/check.yml`.

## D-141: 클라이언트 4종 병행 — 서버·문서 원본은 futureETP, 앱 ID 공유
- 날짜: 2026-11-18
- 상태: 확정 (사용자 요청)
- 맥락: 같은 서버로 RN 앱 말고도 Flutter(`futureETP_Flutter`)·Swift/SwiftUI(`futureETP_iOS`)·Kotlin(`futureETP_Android`) 앱을 만든다. 세 앱 모두 RN과 기능을 똑같이 맞춘다. 제품·화면·API 문서와 계약 스키마를 어디에 둘지, 앱 ID를 나눌지 정해야 했다.
- 선택지: 문서 — (a) futureETP 원본 + 상대경로 참조 (b) 저장소마다 복사 (c) 상위 공통 폴더로 이동. 앱 ID — (a) 앱마다 다른 ID(동시 설치, 서버 FCM·APNs 설정을 여러 앱으로 확장) (b) RN과 같은 ID.
- 결정:
  - 문서는 (a). 형제 저장소는 디렉터리마다 별도 git 저장소이고, `CLAUDE.md`·`TODO.md`·`docs/tech-stack.md`·`architecture.md`·`decisions.md`(접두사 `FL-`·`IOS-`·`AOS-`)만 갖는다.
  - 앱 ID는 (b). 클라이언트 구분은 `appVersion` 접두사(`fl-`·`ios-`·`aos-`)로 한다.
  - 계약은 당분간 `packages/shared/src/*.ts`를 읽고 각 언어 모델을 손으로 맞추고, JSON Schema 내보내기를 TODO로 둔다. (D-142로 대체)
- 근거: 문서를 복사하면 제품 결정이 바뀔 때 네 곳을 고쳐야 해 어긋난다. 상위 폴더 이동은 기존 경로를 모두 바꿔야 한다. 같은 ID면 서버(`push/`·`config.ts`)와 Firebase·APNs 설정을 바꾸지 않아도 된다. 대가로 한 기기에 한 앱만 설치할 수 있다.
- 영향: `CLAUDE.md` "다른 클라이언트", `docs/architecture.md` "다른 클라이언트", `TODO.md` 5-14.

## D-142: API 계약을 JSON Schema 파일로 내보내 커밋한다
- 날짜: 2026-11-19
- 상태: 확정
- 맥락: 형제 저장소의 Flutter·Swift·Kotlin 앱(D-141)은 shared zod 스키마를 import할 수 없다. TS 소스를 읽고 손으로 모델을 맞추면 스키마가 바뀔 때 놓친다.
- 선택지: (a) zod 4 `z.toJSONSchema`로 파일을 만들어 커밋 (b) 서버가 OpenAPI 문서를 런타임에 제공 (c) 손으로 맞춤 유지
- 결정: (a). `packages/shared/src/contract.ts`의 `buildContract()`가 `contract/api.json`(엔드포인트 목록·헤더·봉투·에러 코드)과 `contract/schemas/<이름>.json`을 만든다. 스키마는 `io: 'input'`(앱이 받는 응답과 보내는 본문 모두 파싱 입력 쪽), 표현할 수 없는 것은 `unrepresentable: 'any'`. 쿼리 스키마는 shared `queries.ts`, health 응답은 shared `health.ts`로 옮겨(2026-11-19) 계약의 모든 스키마가 서버가 쓰는 shared 정의에서 나온다. 파일은 `npm run contract:export`로 다시 만들고, `contract.test.ts`가 커밋된 파일과 생성 결과·남은 파일을 비교해 어긋나면 `npm run check`가 실패한다. Prettier는 이 폴더를 건너뛴다(`JSON.stringify` 결과 그대로 비교).
- 근거: 별도 drift 스크립트 없이 이미 check에 있는 shared 테스트로 막는다. 런타임 OpenAPI(b)는 서버 의존성과 라우트 변경이 필요하고 형제 저장소가 서버를 띄워야 읽을 수 있다. refine 규칙은 빠지지만 앱은 표시만 하므로(계산 없음) 필드·타입·nullable·enum이 맞으면 충분하다.
- 영향: `packages/shared/src/contract.ts`·`contract.test.ts`·`scripts/exportContract.ts`·`contract/`, 루트 `package.json` `contract:export`, `.prettierignore`, `knip.jsonc`, shared `tsconfig.json`. shared 스키마를 바꾸면 `contract:export` 결과를 함께 커밋한다. D-141의 계약 공유 방식을 대체한다.

## D-143: 휴장 달력 화면 — 서버 API와 시장별 예외 일정 테이블
- 날짜: 2026-11-21
- 상태: 확정
- 맥락: A에서 시장 휴장일을 한눈에 보고 싶다. 원자재(CME)뿐 아니라 투자 대상 ETP가 상장된 KRX·NYSE 휴일도 필요하다. CME 휴장 정보는 `trading_day`(거래일만 행)에만 있어 휴장일 이름이 남지 않고, 조기 마감 note는 직전 중간 정지 note와 합쳐진다. KRX·NYSE 휴장 데이터는 없고, KRX Open API에는 휴장일 엔드포인트가 없다.
- 선택지: 데이터 (a) 서버 API 신설 (b) 앱에 JSON 번들. 저장 (c) 시장·날짜별 예외 일정 테이블 신설 (d) `trading_day`에서 휴장일을 역산(이름 없음)
- 결정: (a)+(c). `calendar_exception(market, date, kind, at, note)`에 CME·KRX·NYSE 평일 예외 일정을 둔다. kind는 `CLOSED`·`HALT`(CME 공휴일 중간 정지, 정산 없음)·`EARLY_CLOSE`·`LATE_OPEN`(KRX 연초·수능일 개장 지연), at은 시장 현지 `HH:mm`이다. KRX·NYSE는 CME처럼 거래소 공지를 보고 `scripts/calendar/krx|nyse/<연도>.json`에 손으로 넣고 `calendar:import <연도> [cme|krx|nyse]`로 바꾼다. `GET /v1/calendar?from&to`가 범위의 예외 일정과 행이 없는 (시장, 연도)를 준다. 화면 A-a는 A title-bar [📅]로 들어가 이번 달~다다음 달 3개월을 세로로 보여 주고, 오늘은 기기 로컬 날짜, 세 시장을 한 달력에 색 점으로 구분한다. (2026-11-23 D-144: 일정 날짜·시각도 기기 로컬로 바꿈)
- 근거: 서버 DB가 원본이면 새 연도 입력에 앱 OTA가 필요 없고 형제 앱도 같은 API를 쓴다. 이름을 보여 주려면 예외 일정을 그대로 저장해야 한다. 휴일이 없는 해는 없으므로 행 유무로 미입력을 알 수 있다.
- 영향: shared `domain.ts`(`CALENDAR_MARKETS`·`CALENDAR_EXCEPTION_KINDS`)·`calendar.ts`·`queries.ts`·`contract.ts`, 서버 `calc/tradingCalendar.ts`(`buildCalendarExceptions`)·`db/importCalendar.ts`·`db/calendarStore.ts`·`api/calendar.ts`, 마이그레이션 0009, 앱 `features/calendar`·`components/CalendarHeaderButton`·`theme/tokens.ts`(`colors.market`·`today`). KRX 2027년은 공식 공지 전 잠정 데이터다.

## D-144: 휴장 달력 일정을 기기 로컬 날짜·시각으로 표시
- 날짜: 2026-11-23
- 상태: 확정
- 맥락: A-a의 칸·오늘은 기기 로컬 날짜인데, 예외 일정은 시장 현지 날짜·시각(CT/KST/ET)이라 한 화면에 기준이 섞였다. 예: NYSE 조기 마감 11/27 13:00 ET는 한국에서 11/28 03:00이다.
- 선택지: (a) 시각 있는 일정(HALT·EARLY_CLOSE·LATE_OPEN)만 로컬로 옮김 (b) 휴장(CLOSED)도 그 시장 정규 개장 시각 기준으로 로컬로 옮김 (c) 칸은 시장 날짜, 문구 시각만 로컬
- 결정: (b). 시각 있는 일정은 `at`(시장 현지)을, CLOSED는 정규 개장 시각(CME 전날 17:00 CT, KRX 09:00 KST, NYSE 09:30 ET)을 기기 로컬로 바꾼 날짜 칸에 두고, 문구 시각은 로컬 `HH:mm`으로 시간대 표기 없이 쓴다. 목록은 로컬 시각순(휴장은 정규 개장 시각, 같은 시각은 시장 순)이다. 휴일 이름은 원문 그대로다. 시장 날짜가 하루 앞뒤로 움직이므로 앱은 `GET /v1/calendar` 범위를 앞뒤 하루씩 넓혀 받고, 화면 3개월 밖 연도의 `missing`은 안내하지 않는다. API·DB는 그대로 시장 현지 값이다.
- 근거: 사용자 결정. 한 화면의 날짜 기준을 하나로 맞춘다. 개장 시각을 쓰면 "그 시장이 열렸을 순간"이 로컬로 어느 날인지가 된다(한국 기준 CME·NYSE 휴장일은 같은 날, CME 중간 정지·NYSE 조기 마감은 다음 날).
- 영향: 앱 `features/calendar/localSchedule.ts`(신규)·`CalendarScreen.tsx`, `calendar.kinds` 문구(`{{tz}}` 제거, `calendar.timeZones` 삭제), screens.md A-a. 한 로컬 날짜에 같은 시장 일정이 둘 올 수 있다(한국 기준 CME 12/24 조기 마감과 12/25 휴장이 모두 12/25).

## D-145: 4개 저장소 공통 PR·머지 규칙 — squash만, main은 CI 통과로만 반영
- 날짜: 2026-11-27
- 상태: 확정 (사용자 결정)
- 맥락: 클라이언트 3개는 PR을 merge commit으로 합쳐 main에 `Merge pull request #n` 커밋이 쌓였고, 이 저장소는 main에 직접 push했다. 머지 방식은 셋 다 허용, 머지 후 브랜치 삭제·auto-merge도 저장소마다 달랐다. 이 저장소 main만 보호가 없어 CI 실패 커밋이 그대로 들어갈 수 있었다.
- 선택지: 머지 방식 (a) squash만 (b) merge commit만 (c) rebase만. 이 저장소 보호 (d) 클라이언트와 같게 건다 (e) 직접 push 유지
- 결정: (a)+(d). 4개 저장소 GitHub 설정을 같게 맞춘다.
  - 머지: squash만 허용. 커밋 제목은 PR 제목, 본문은 브랜치 커밋 메시지 모음(`PR_TITLE`·`COMMIT_MESSAGES`, `Co-Authored-By` 줄이 남는다). 그래서 PR 제목이 Conventional Commits + 결정 번호 형식이어야 한다
  - 머지 후 브랜치 자동 삭제, auto-merge 허용, PR의 브랜치 업데이트 버튼 허용
  - main 보호(classic branch protection): 필수 status check(이 저장소 `check`·`server-image`·`audit`, 클라이언트 `check`), 관리자 포함, force push·삭제 금지. 리뷰 승인·최신 main 필수(strict)는 1인 저장소라 걸지 않는다
  - 모든 workflow `permissions: contents: read`, 클라이언트도 GitHub Actions dependabot(D-134와 같은 월간 묶음)
- 근거: 사용자 결정. PR 하나가 main 커밋 하나라 결정 번호가 붙은 제목만으로 이력을 읽을 수 있고 되돌리기도 커밋 하나다. 보호를 걸면 main은 CI가 통과한 커밋만 갖는다.
- 영향: GitHub 저장소 설정 4곳, 4개 저장소 `.github/workflows/check.yml`·`.github/dependabot.yml`·`CLAUDE.md` Conventions, `../CLAUDE.md`. 이 저장소도 앞으로 브랜치 → PR로 반영한다(`npm run ci:wait`은 PR head 커밋에도 그대로 쓴다).

## D-146: FCM 발송 대상은 등록 토큰 유지, FID 전환은 조건이 차면 다시 정한다
- 날짜: 2026-11-30
- 상태: 확정 (사용자 결정)
- 맥락: firebase-messaging 25.1+(Android)는 `getToken`·`onNewToken`을 deprecated로 두고 FID 등록(`register`·`onRegistered`)을 권한다. firebase-admin(Node 14.1+)도 HTTP v1 `token`을 deprecated로 두고 `fid`를 권한다. 형제 Android 앱이 옮길지 이 저장소에서 정해 달라고 넘겼다(AOS-023). 2026-11-30 기준 사실은 다음과 같다.
  - RN 앱은 `expo-notifications`의 `getDevicePushTokenAsync`로 토큰을 받는다(D-037). 최신 `expo-notifications` 58.1.10도 Android에서 `firebase-messaging` 25.0.1을 써서 FID API가 없다.
  - 서버 `firebase-admin` 14.5.1은 `fid`를 지원한다. `fcmSender`는 `token`으로 보낸다.
  - FCM은 등록 토큰의 종료일을 발표하지 않았다. iOS는 APNs 직접 발송이라 상관없다.
- 선택지: (a) 토큰 유지 (b) 지금 FID 전환: RN 네이티브 모듈을 직접 만들고 서버·계약·마이그레이션, 형제 3개 앱을 함께 바꾼다 (c) 서버만 토큰·FID를 함께 받게 미리 준비한다
- 결정: (a). 서버는 `token`으로 보내고, 모든 클라이언트는 FCM 등록 토큰을 `PUT /v1/devices`로 보낸다. 형제 앱은 deprecated 경고만 억제하고 토큰 API를 쓴다. 다음 중 하나가 되면 다시 정한다.
  - ① `expo-notifications`가 firebase-messaging 25.1.2 이상을 쓰거나 FID 등록 API를 낸다: `npm run deps:watch`가 감시한다
  - ② FCM이 등록 토큰의 종료일을 발표한다: 자동 감시는 없고 수동으로 확인한다
- 근거: Expo 경로에 FID API가 없어서, 지금 옮기면 RN만 네이티브 모듈을 직접 유지해야 한다. 종료일이 없고 사용자가 1명이라 지금 옮겨도 얻는 것이 작다. (c)는 쓰는 클라이언트가 없는 코드를 미리 두는 것이다.
- 후속: 옮길 때는 서버가 한동안 토큰과 FID를 함께 받아야 한다(`device.push_token`에 종류를 구분하는 값 추가, shared 계약 변경). 클라이언트는 하나씩 옮긴다.
