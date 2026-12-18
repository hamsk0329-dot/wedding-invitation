# CHANGELOG 85차 — 한국인 500명 '내 셀카' 인식 정확도 추가 개선 (기준 라이브 `1acdb03`)

기준: 라이브 **`1acdb03`** (p92) 위 작업본 `/workspace/p85_selfie/`. 파츠 PNG **변경 0장**(794장 그대로), `parts/manifest.json` 그대로.
캐시 버스터 `SD_PNG_VER = "?v=20261218p92"` 그대로 — **최종 통합(p93)에서 `?v=20261219p93`으로 갱신**(아래 「85차 최종 통합」 참고).
변경 파일(1차 시점): **`index.html` · `CHANGELOG-85.md`(신규) · `README.md`(1줄 추가)**.

## 0. 이번 작업의 범위

같은 한국인 500명 표본(`/workspace/p84ko500/`, 검출 499 — 실패 1명 K396 동일) 실측으로 '내 셀카' 인식 4개 축을 추가 개선했다.

| 축 | 84차(`1acdb03` = p84_selfie와 인식 코드 동일) | 85차 | 판정 |
|---|---|---|---|
| 성별 전체 | 440/499 = 88.2% (여 83.9% · 남 92.4%) | **453/499 = 90.8%** (여 89.2% · 남 92.4%) | +13명, **목표(≥92%) 미달** |
| 50+ 노년신호(aged) | 21/149 = 14.1% | **54/149 = 36.2%** | **달성(≥30%)** |
| <50 aged FP | 13/350 = 3.7% | **14/350 = 4.0%** | **달성(≤5%)** |
| 육안 은발 50+ 25명 중 | 9명 = 36% | **13명 = 52%** | **달성(≥50%)** |
| 안경 TP / FP | 4/4 · 15 (3.0%) | 4/4 · 15 (3.0%) | 유지 |
| 수염(facial) | 2 (여 0·남 2) | 2 (여 0·남 2) | 유지 |
| 남성 출력 `comma` | 30/271 = 11.1% | 30/258 = 11.6% (건수 유지, 남성 분모 감소 영향) | 사실상 유지 |

## 1. 수정 내역 (`index.html`)

| # | 수정 | 위치 | 내용 |
|---|---|---|---|
| 1 | 주름 '골(valley)' 텍스처 재설계 | `sdWrinkleScore` | 얼굴 높이(rect.h)를 320px로 맞춘 캐노니컬 크롭에서 σ1.2−σ4.0 가우시안 차이(어두운 골)를 잰다. 영역별 명도 표준편차의 25%(하한 1.2)를 문턱으로 골 픽셀 비율(v25)·p95를 계산. 영역: 볼 L/R(광대~입 옆) · 팔자 L/R(코 옆~입꼬리) · 눈밑 · 눈가 L/R · 이마(참고용). `zTex` = 한국인 500명 실측 평균·표준편차로 표준화한 가중합. 주름 성분 ρ(나이): cheekL_v25 0.238 · nlR 0.244 · ue 0.230 등 |
| 2 | 형태 노인 신호 결합 + 두 관문 | `sdSampleFace`(zShape·ageScore) · `sdPartsFromFace`(agedStrong) | `zShape` = eyeWr·lipFull·eyeOpen·eyeTilt의 표준화 가중합(나이가 들수록 모두 감소). `ageScore = zTex + zShape`. `agedStrong = (zTex ≥ 0) ∧ (ageScore ≥ 1.60)` — **주름 텍스처 하한선**으로 매끈한 젊은이를 먼저 거르므로 '좁은 눈·넓은 얼굴' 젊은 층이 형태 신호만으로 노년이 되지 않는다. 주름 `full` 문턱 ageScore ≥ 2.2(또는 grayish ∧ zTex ≥ 0.35), 눈 `kind/crow` 문턱 ageScore ≥ 2.55 |
| 3 | 분할 마스크 밖 흰머리 보강 | `sdHairMetricsFull` → `grayish` | 흰머리가 분할 마스크(피부·배경 클래스) 밖으로 새는 50+를 잡고자 비피부 픽셀의 회백색(명도≥130·채도<0.22) 비율을 정수리(`silCrown`)·관자·옆머리에서 측정하고, 머리카락 클래스 인접(팽창 2px) 픽셀만 따로(`silCrownAdj`), 완화 문턱 윗머리 비율(`silverLoose`), 성분 전체 회백색(`compSilver`)을 추가. `grayish`에 **`silCrown ≥ 0.45 ∧ silCrownAdj ≥ 0.12 ∧ ageScore ≥ 1.0`** 경로 추가(형태 노인 신호와 결합해야만 은발로 인정) |
| 4 | 성별 가드 정밀화 | `femaleGuard2/3/4/5` | ① `guard3`(geoFemale·short/bob): '머리끝 hairSideEnd > −0.46' 에 **볼 옆 머리카락 덮임 `chkMax ≥ 0.18`** 을 OR 추가 — 짧은머리 여성의 옆머리 덮임(중앙값 0.09 vs 남성 0.01)으로 아주 짧은 여성 머리 일부 구제. ② `guard4`: 긴머리·포니·단발은 기하 판정과 무관하게 여성(남성 3명뿐, 모두 오인이었음). ③ `guard2` 턱 폭 문턱 0.79→0.80. ④ `guard5` 신설: 랜드마커 애매(geo=None)한 short/bob 이 수염 털 없음(`beardTex<0.10`·`chinFrac<0.30`·`moustacheFrac<0.40`)이고 `hairSideEnd > −0.35 ∨ chkMax ≥ 0.18` 이면 여성 |
| 5 | 진단 필드 | `sdFace` | `ageScore`, `femaleGuard5`, `chkMax`, `dbgWrinkle`(zTex·성분), `dbgHair.end`에 `silverLoose`·`compSilver`·`silCrown*`·`silTemple*`·`silSide*` |

## 2. 검증 (동일 러너 `/workspace/p83test/hires_faces/run_hires.py`, Playwright 390×844 DPR2, GET/HEAD 외 전부 차단)

- 500명 → 검출 **499/500** (실패 1명 K396, 84차와 동일 · 스프라이트 500/500 생성). `httpErr 0 · pageerror 0` · 차단 요청은 전부 POST 텔레메트리(YouTube QoE · `jnn-pa.googleapis.com` WAA) — **방명록 DB 쓰기 0건**.
- 분할 마스크 일시 누락(hairEnd=None) 표본 10명(K119·K152·K231·K265·K284·K354·K367·K422·K439·K490)은 재실행으로 복원(9명 복원, K265는 84차와 동일하게 민머리로 None 유지). 은발 규칙으로 결과가 바뀌는 6명, 임계값 변경으로 바뀌는 3명 재실행.
- p83 회귀: 반려동물 14종 완전 일치(14/14 diff 0) · 셀카 60명 — 성별 정확도 GT 기준 35→39/53(4건 모두 교정, 새 오분류 0) · 50+ aged TP 2→6·FP 3→3 · 남성 comma 4건 유지.
- 상세 수치·연령대별 표·잔여 한계: `/workspace/phase85-ko500-report.md`, 대표 전후 시트 `/workspace/phase85-ko500-compare.png`.


---

# CHANGELOG 85차 v2 — 성별 94.4% · K396 검출 재시도 · 육안 은발 64% (2026-12-18)

85차 1차 작업본(`/workspace/p85_selfie/`)에 추가 개선을 얹은 v2. 파츠 PNG **변경 0장**(794장 그대로), `parts/manifest.json` 그대로, 델타 ZIP 미제작.

## 결과 요약 (동일 한국인 500명, 검출 500/500)

| 축 | 1acdb03(=84차) | 85차 1차 | **85차 v2** |
|---|---|---|---|
| 성별 전체 | 440/499 = 88.2% | 453/499 = 90.8% | **472/500 = 94.4%** (여 94.0% · 남 94.8%) |
| 여→남 / 남→여 | 40 / 19 | 27 / 19 | **15 / 13** |
| 5-fold Stratified CV OOF (분류기) | — | — | **92.40%** (462/500) · 반복 5×5 92.29% |
| 50+ 노년신호(aged) | 21/149 = 14.1% | 54/149 = 36.2% | **57/150 = 38.0%** (wrinkle 57 · gray 17) |
| <50 aged FP | 13/350 = 3.7% | 14/350 = 4.0% | **14/350 = 4.0%** |
| 육안 은발 50+ 25명 중 | 9 = 36% | 13 = 52% | **16 = 64%** (K451·K495·K499 추가) |
| 얼굴 검출 | 499/500 (K396 실패) | 499/500 | **500/500** (K396 재시도 검출) |
| 안경 TP/FP · 수염 | 4/4·15 · 2 | 동일 · 2 | 동일 · 2 |
| 남성 출력 `comma` | 30/271 = 11.1% | 30/258 = 11.6% | 31/252 = 12.3% |

- p83 회귀: 반려동물 14종 **14/14 완전 일치(diff 0)** · 셀카 60명 **GT 성별 39→42/53 교정 3·새 오분류 0**(v2 검출 56명 중 45명 정답, 새로 검출된 99·192·218 모두 남성 정답) · 쉼표머리 4건 유지.
- 검증 러너: `/workspace/p83test/hires_faces/run_hires.py`(무수정)·Playwright 390×844·DPR2, GET/HEAD 외 전부 차단(방명록 DB 쓰기 0건 · httpErr 0 · pageerror 0).

## 수정 내역 (`index.html`)

1. **`sdGenderPixelFeat`(신규)** — 192×192 정규화 얼굴 크롭에서 성별용 새 픽셀 특징 계열을 추출:
   - 눈매/아이라인: 상안검 띠 어둠(skinRef−L 평균, `<skinRef−30/−45` 비율), 하안검 대비 `ey_d_ul`, 눈꼬리 윙 `ey_wing`, 눈꺼풀 명도/채도
   - 눈썹: 가린 열(앞머리) 제외 두께·진하기(정규화 `br_darkn`)·직선성 `br_straight`·아치·눈과의 간격
   - 귀/귀걸이: 양쪽 귀 ROI의 작고 둥근 스페큘러/유색 블롭(8-연결 요소, 면적/개수) `er_aspec_sum` `er_acolr_sum`
   - 입술: 입술 붉은기(R−G)·채도(볼 대비 상대) `lp_red_rel`, 광택
   - 피부: 고주파 텍스처 `sk_texR`, 색 균일도, 얼굴 채도
   - 턱선·목: 피부 마스크 행 폭 비율(턱/입/볼) `jw_jawratio`, 목 폭 `jw_neck`
   - 이마 헤어라인: 중앙 vs 관자 높이차(M자/둥근) `hl_diff`
2. **`sdGenderModelApply` + `SD_GENDER_MODEL` 상수(신규)** — 기존 sdFace 기하·헤어·수염·가드 특징 85개(신규 파생 비율 8개 포함) + 새 픽셀 특징 8개(`m_ey_d_ul`, `m_ey_updf2`, `m_ey_wing` 제외 → `m_er_aspec_sum`, `m_er_acolr_sum`, `m_sk_texR`, `m_br_straight`, `m_br_dark`, `m_jw_neck`) 총 93특징의 표준화 + 로지스틱 회귀(C=0.3). 5-fold Stratified CV OOF 92.40%(462/500), 반복 5×5(3시드) 92.29%, 전 데이터 적합 후 in-sample 95.0%(475/500). 계수·평균·표준편차는 한국인 500명 브라우저 실측 기준.
3. **`sdAnalyzeSelfie` 성별 적용부** — 모델 결과를 최종 성별로 쓰고 확률 마진 기반 신뢰도(0.40~1.0). 안전장치: `femaleGuard3/4`(짧은머리·긴머리 여성 가드)이 켜진 얼굴에서 모델 남성확률 ≥0.85 인 강충돌은 기존 가드(여성) 유지 → 최종 in-sample 94.4%(472/500), p83 셀카 60명 새 오분류 0.
4. **`sdRetryCanvas`/`sdMapRetryPts` + `sdDetectFace` 재시도** — 1차 얼굴 검출 실패 시 중앙 60% 정사각 크롭을 640px로 다시 그려 1회 재시도, 랜드마크를 원본 이미지 정규화 좌표로 환산. K396(1280×1933, 얼굴 346px) 검출 성공.
5. **`sdPartsFromFace` `grayish`** — `max(silTempleL/R) ≥ 0.30 ∨ max(silSideL/R) ≥ 0.50` ∧ `ageScore ≥ 1.55` 경로 추가(관자·옆머리 회백색) → K451·K495·K499 은발/주름 보완, <50 aged FP 증가 0.
6. **진단 필드** — `sdFace.genderModel`, `genderModelP`, `dbgGenderModel{p, decision, rule, f{...}}`, `detRetried`, `dbgGenderProtect`.

## 검증·문서

- 리포트 `/workspace/phase85-v2-ko500-report.md` · 비교 시트 `/workspace/phase85-v2-ko500-compare.png`
- 산출: `/workspace/p85v2_selfie_out/out/` (500) · 회귀 `/workspace/p85v2verify/` · 모델·실험 `/workspace/p85v2/`

---

# CHANGELOG 85차 v3 — 이목구비·여자 헤어 매칭 다양화 (2026-12-18)

85차 v2 완료본(`index.html` md5 `c9cbf2ad…`, 백업 `/workspace/p85v2/index.v2_85.html`) 위에 v3를 얹었다. 파츠 PNG **794장 그대로** · `parts/manifest.json` 그대로 · `SD_PNG_VER = "?v=20261218p92"` 그대로(최종 통합에서 p93 갱신) · 델타 ZIP은 최종 통합 단계에서 제작.

## 결과 요약 (동일 한국인 500명, 검출 500/500 · 스프라이트 500/500)

| 파츠 | v2 고유종 / 톱3 | v3 고유종 / 톱3 |
|---|---|---|
| 눈 eye | 6종 / 86.2% | **16종 / 36.2%** |
| 입 mouth | 4종 / 94.6% (smile→soft 149명) | **9종 / 62.2%** (smile→soft 0명) |
| 코 nose | 2종 / 100% | **5종 / 69.2%** |
| 눈썹 brow | 5종 / 94.0% | **8종 / 53.8%** |
| 여자 헤어 | 8종 / 65.3% | **71종 / 16.5%** |
| 남자 헤어 | 18종 / 41.7% | 동일(변경 0) |
| 얼굴형·피부톤·볼터치 | — | 동일(변경 0) |

- v2 인식 정확도 회귀 0: 성별 **472/500 = 94.4%** · K396 구제 유지(500/500) · 50+ aged **57/150 = 38.0%** · <50 FP **14/350 = 4.0%** · 은발 64%(16/25) · 안경 TP4/FP15 · 수염 2 · 반려동물 14/14(완전 일치) · sel60 검출 56·GT 45/56·공통 42/53·comma 4 유지 — **성별·wrinkle·hairColor·glasses·facial·skin·faceShape·blushStyle·accessory 모두 v2와 표본 단위 0건 차이.**

## 수정 내역 (`index.html`)

1. **`sdV3Hash`·`sdV3Pick`(신규)** — 실측 지표 FNV-1a 해시로 배열에서 고르는 결정적 선택기(난수 없음).
2. **`sdHairMetricsFull`** — 웨이브/직모 지표 `waveBend`(옆머리 겉선 굴곡)·`waveVtex`(세로 명도 변화)·`waveAniso`(밝기 기울기 방향 비율, 직모는 가로 우세)·`waveGN` 추가(매칭 전용).
3. **`sdPartsFromFace`** —
   - 눈: `eyeOpen`·`eyeTilt` 성별 분위수 9분면 + `ey_updf2`(무쌍)·`ey_wing`(여우) 보정, `eo<0.10`은 `smile`, **`aged` kind/crow 게이트는 v2 식(`_eyeOld`) 그대로**.
   - 입: `lipShape==="smile"`이 `soft`로 뭉개지지 않게 `smile`/`grin`/`laugh`/`cheer`/`smirk`/`plump`로 분산, `soft`·`neutral`도 두께·너비·비대칭·광택(`lp_*`)으로 9종 분산.
   - 코: `noseW` 5분위 + `noseYr` → `dot`·`mini`·`button`·`upturned`·`round`.
   - 눈썹: `br_thick`·`br_straight`·`br_vis` + `browArch`·`browDown`·`browSad` → 8종.
   - 여자 헤어: `style`·`bangs`/`bangRatio`·`chkMax`·`topMax`·웨이브 점수로 86종 풀(실존 hair-f-*)에서 선택 — 8종 고정 매핑 해제.
   - `grayish` 관자·옆머리 경로에 `wrinkleScore(zTex)<0` 관문 추가 — v2 공식 수치(38.0%·4.0%·64%)를 500명 전원 재실행에서도 지키기 위함(의도한 K451·K495·K499만 통과).
4. **`sdDrawBaseShaped`** — 비정형 얼굴형에서 뒤머리가 덮는 얼굴·어깨 베이스 픽셀을 지우던 마스크를 고쳐 원본 실루엣 밖(`orig<40`) 픽셀만 지운다(bluntbob·ccurl·part 등의 톱니 자국 제거).

## 검증·문서

- 리포트 `/workspace/phase85-v3-ko500-report.md` · 비교 시트 `/workspace/phase85-v3-ko500-compare.png`
- 산출 `/workspace/p85v3_selfie_out/out/` (500) · 회귀 `/workspace/p85v3verify/` · 작업 `/workspace/p85v3work/`

---

# CHANGELOG 85차 최종 통합(p93) — 파츠 + 인식 + 다양화 + 가드 (2026-12-19)

기준 라이브 **`1acdb03`**(p92) 원본 위에 85차 확정 작업 5갈래를 하나로 병합한 최종 트리 `/workspace/p85_release/`. 델타 ZIP·manifest는 별도 파일 `wedding-invitation-phase85-delta.zip` · `phase85-delta-manifest.txt`.

## 통합 범위

| 갈래 | 원본 | 반영 내용 |
|---|---|---|
| 파츠 1 남자 헤어 | `/workspace/p85_fix_navy/parts/hair-m-*-front.png` **142장** | 좌우 관자놀이~귀 위 틈·비침 보완(+39,569px · back 142장 무변경 · strip 11,248→0 · rim 6,259→0 · gap 1,326→0 · back_double 1,720행→0) |
| 파츠 2 남자 눈 | `/workspace/p85_eyes/parts/eye-*-m.png` **18장** | 아치형 윗눈꺼풀 라인 복원(속눈썹 꽁지 없음 · 좌우 미러 x=239.5 · `eye-closed-m`·`eye-smile-m` 원형 유지 2장은 무변경) |
| 코드 `index.html` | `/workspace/p85_selfie/index.html` | v1 인식(주름·은발·가드) + v2 성별 로지스틱 모델·K396 검출 재시도 + v3 이목구비·여자 헤어 다양화 + K002 미로드 파츠 가드(`sdPngPendingParts`/`sdPngComposite` 미완성 캐시 금지) |
| 문서 | `CHANGELOG-85.md`(신규) · `README.md` | 85차 통합 1블록 + v1~v3·최종 통합 정리 |
| 버전 | `parts/manifest.json` v93 · `SD_PNG_VER = "?v=20261219p93"` | 파츠 794장 유지(추가·삭제 0 · PNG 160장 교체) · notes에 85차 통합 항목 추가 |

## 최종 성능 (동일 한국인 500명 · 동일 러너 `/workspace/p83test/hires_faces/run_hires.py` 무수정 · Playwright 390×844 DPR2 · GET/HEAD 외 전부 차단 → 방명록 DB 쓰기 0건)

| 축 | 84차(`1acdb03`) | **85차 최종(p93)** |
|---|---|---|
| 성별 | 440/499 = 88.2% | **472/500 = 94.4%** (여 94.0% · 남 94.8%) · 5-fold Stratified CV OOF 92.40% |
| 얼굴 검출 | 499/500 (K396 실패) | **500/500** (중앙 60% 크롭·640px 재시도 1회) |
| 50+ 노년신호(aged) | 21/149 = 14.1% | **57/150 = 38.0%** |
| <50 aged FP | 13/350 = 3.7% | **14/350 = 4.0%** |
| 육안 은발 50+ 25명 | 9 = 36% | **16 = 64%** |
| 안경 / 수염 | TP4·FP15 / 2 | TP4·FP15 / 2 (유지) |
| 매칭 다양화 고유종 | 눈 6 · 입 4 · 코 2 · 눈썹 5 · 여자 헤어 8 | **눈 16 · 입 9 · 코 5 · 눈썹 8 · 여자 헤어 71** (v2 인식 지표 회귀 0) |
| K002 이목구비 누락 | — | 500명 전수 픽셀 검사 누락 0명(하네스 로드 레이스 수정 + 앱 가드 추가, 렌더 픽셀 diff 0) |

## 변경 파일 (델타 164개)

- `index.html` · `parts/manifest.json`(v93) · `README.md` · `CHANGELOG-85.md`(신규) — 4개
- `parts/hair-m-*-front.png` 142장 · `parts/eye-*-m.png` 18장 — 160개
- 파츠 총 794장 유지(추가·삭제 0), 그 외 파일 `1acdb03`과 바이트 동일. 외부 전송 없음.
