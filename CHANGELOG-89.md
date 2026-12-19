# CHANGELOG 89차 — 셀카 닮음 매칭 정확도 보정(트랙 A) + 이목구비 파츠 개성 강화 v2(트랙 B v2) + 자세(roll/yaw/pitch) 보정 통합 (최종 델타, 기준 라이브 `9384d62` / p96)

기준: 라이브 **`9384d62`** (p96 · manifest v96 · 파츠 794장 · 동일본 `/workspace/p88_release/`) 위 최종 통합 작업본 `/workspace/p89_release/`.
구성: `/workspace/p88_release/` 복사본 + **트랙 A** (`/workspace/p89_match/index.html`) + **트랙 B v2** (`/workspace/p89_parts_v2/parts/` 변경 PNG 30장) + **자세 보정 보강**(`sdGeometry` pose 실측 · `sdPoseNorm` 보정) + 메타데이터(p97 / manifest v97).
**제외: `sdDrawBaseShaped` 얼굴형 워프 개선은 포함하지 않았다(추후 별도 차수).**
캐시 버스터 `SD_PNG_VER = "?v=20261219p96"` → **`"?v=20261219p97"`**.
변경 파일(**34개**): **`index.html` · `parts/manifest.json` · `README.md` · `CHANGELOG-89.md`(신규) · `parts/*.png` 30장(교체)** — 델타 `wedding-invitation-phase89-delta.zip`.
파츠 **794장 유지**(추가·삭제 0 · PNG 30장 교체, 보이는 변경 픽셀 **2,933px**).

---

## 0. 이번 89차의 범위

1. **트랙 A — 셀카 닮음 매칭 정확도 보정** (`p89_match/index.html`): 실측 특징 1순위 선택(`sdTraitPick`) · 눈·눈썹·입 원형(prototype) 매칭 · 생머리 전용 헤어 풀 · 해시(`sdV3Pick`)는 근접 동점 타이브레이크로만
2. **자세(roll/yaw/pitch) 보정 보강** (통합 시 추가): 측정부 `sdGeometry` 가 자세(roll·yaw·pitch)를 실측하고 `sdPoseNorm` 이 `eyeTilt`·`eyeWr`·`smileAsym`·`browSad` 의 고개 기울기·원근 왜곡을 정면 기준으로 되돌린다
3. **트랙 B v2 — 이목구비 파츠 30장** (`p89_parts_v2/parts/`): 눈 10 · 입 8 · 눈썹 12장 교체(1px 안테나·분리선 0, 480×600 RGBA·알파 0/255·좌우 미러 대칭 diff 0)
4. **제외**: `sdDrawBaseShaped` 얼굴형 윤곽 워프 개선(미적용 · 트랙 B 리포트 §5 제안만 기록)

**바뀌지 않은 것**: 파츠 목록·개수 794장 · 수동 커스터마이저 선택 리스트 · `manifest` parts 배열 · 반려동물 파이프라인 · 성별/검출/노년/은발/안경 판정 · 얼굴형(`faceShape`)·코(`nose`)·피부·머리색·안경·볼터치·표정.

---

## 1. 트랙 A — 셀카 닮음 매칭 정확도 보정 (`index.html`)

함선경 님 첨부 셀카가 라이브(`9384d62`)에서 `물결 웨이브 롱 · 별빛 눈 · 순한 처진 눈썹 · 둥근 코 · 삐죽 입`으로 튀던 문제를 구조적으로 없앴다. 원인은 ① `sdV3Pick` 이 후보 풀 안에서 실측 특징과 무관하게 `sdV3Hash % arr.length` 로 균등 추첨한 점, ② 고개 롤(기울기)이 `browSad` 에 섞여 `droopy` 로 읽힌 점, ③ `waveAniso`(가닥 기울기 비등방)가 생머리에서도 0.33~0.46 으로 높아 단독 웨이브 신호로 쓰인 점, ④ `pout`·`sparkle` 이 해시 풀에 복제되어 있던 점이다.

- **`sdTraitPick(f, cands, salt, margin)`** — 후보마다 실측 특징 점수(`-d²`)를 매겨 **최고점 후보군(마진 이내)** 만 남기고, 그 안에서만 `sdV3Hash` 로 동점 타이브레이크. 특징이 뚜렷하면 특징이 단독으로 이긴다.
- **`sdPoseNorm(f)`** — 고개 롤 보정 잔차(`sadResid`/`droop`) · 연속 웨이브 점수(`wvS`) · (통합 보강) 자세 보정값 `tilt`·`ew`·`asym`·`arch` 반환.
- **헤어(여성 장발)** — `wvScore = wvS ≥ 1.0 ? 2 : (wvS ≥ 0.5 ? 1 : 0)` (굽힘 `waveBend`·내부결 `waveVtex` 위주, `waveAniso` 문턱 0.42). 생머리(`wvScore 0`)는 **직모 16종 전용 풀**(`LONG_S88 + LONG_S88[:11]`, 27개 · 기본 11종 2배 가중) — 웨이브 스타일 혼입 제거. 남자 `mWv` 의 `waveAniso` 문턱 0.30→0.42.
- **눈 13종 원형 매칭(`E_PROTO`)** — 축: 눈꼬리 기울기 `tPos` · 뜬 정도 `oPos` · 눈 가로폭 `ewZ`(`eyeWr`) · 윗눈꺼풀 `hood` · 눈꼬리 윙 `wing`. 가중 `[1.4, 1.0, 0.36, 0.5, 0.7]`, 마진 1.1. `sparkle` 원형을 중립/아래 기울기로 옮겨 고양이상 실측에 끼지 못하게 함.
- **눈썹 7종 원형 매칭(`B_PROTO`)** — 아치·굽음·굵기·내림, 마진 1.3. `droopy` 는 `droop ≥ 0.35`(롤 보정 잔차 + 눈뜬정도·아치·기울기 게이트)일 때만. 해시 풀에서 `droopy` 제거.
- **입 9종 원형 매칭(`M_PROTO`)** — 두께 `lfN` · 너비 `wN` · 입꼬리 비대칭 `aN` · 광택, 마진 0.45. `pout` 은 유난히 좁은 입(남 0.308 · 여 0.322 이하) + 도톰한 입술(0.098 이상) 게이트 통과 시에만 후보.
- 코·얼굴형·피부·머리색(은발/새치)·안경·수염·주름·성별·aged·반려동물은 무변경.

### 1-1. 첨부 셀카(`0-40528-4b864f976af34f5aa3d81ec5b3aacf15.jpg`) 전 → 후

| 부위 | 전 (`9384d62` 실파이프라인) | 후 (89차 통합) |
|---|---|---|
| 헤어 | `tucklong` · 귀 뒤 롱 | **`tucklong` · 귀 뒤 롱**(직모 전용 풀에서 동일) |
| 눈 | `cat` · 고양이 눈매 | **`cat` · 고양이 눈매** |
| 눈썹 | `droopy` · 순한 처진 눈썹 | **`natural` · 자연 눈썹** |
| 코 | `round` · 둥근 코 | `round` · 둥근 코 (로직 무변경) |
| 입 | `chic` · 시크한 입 | **`soft` · 살짝 미소** |
| 얼굴형 | `slender` · 갸름한형 | `slender` · 갸름한형 |

(라이브 체감 `물결 웨이브 롱 · 별빛 눈 · 처진 눈썹 · 삐죽 입`은 `sdV3Pick` 해시가 풀 안에서 균등 추첨해 업로드 재압축 등 미세한 수치 변화에 따라 튄 결과였다 — 89차는 실측 원형 거리로 풀을 좁힌다. 하드코딩 없음.)

---

## 2. 자세(roll/yaw/pitch) 보정 보강 (통합 시 추가)

정면이 아닌 셀카(고개를 살짝 돌린 yaw, 숙이거나 든 pitch, 기울인 roll)에서 지표가 흔들리지 않도록 측정부와 매칭부를 보강했다.

### 2-1. 측정부 `sdGeometry` — 자세 실측 필드 추가 (기존 지표 값은 그대로)

기존 `eyeTilt`·`eyeWr`·`smileAsym`·`browSad`·`browArch` 원본 값은 **바꾸지 않는다**(이전 차수·저장 sdFace 와 비교 가능). 대신 랜드마크 y 를 `ar`(세로/가로)로 등방 스케일한 좌표에서 **roll(양안 외곽 33↔263 연결선 기울기)** 만큼 랜드마크를 역회전한 좌표(`Xd`,`Yd`)로 자세 값과 역회전 지표를 잰다.

| 필드 | 정의 |
|---|---|
| `poseRollDeg` | `atan2(Y263−Y33, X263−X33)` (도) — 양안 연결선 롤 |
| `poseYawN` / `poseYawDeg` | 역회전 좌표에서 코끝(P1)의 얼굴 중심(234↔454 중점) 대비 가로 치우침 / 얼굴 반폭 → `rad ≈ 0.6·yawN`, ±43° 클램프 (3D 랜드마크 z 기반 yaw 와 24명 대조) |
| `posePitchDeg` | 3D 랜드마크 z: `atan2(z152−z10, Y152−Y10)` (이마→턱 z 기울기) |
| `poseEyeAsym` | `(eyeWL−eyeWR)/(eyeWL+eyeWR)` |
| `poseEyeTiltD` · `poseBrowSadD` · `poseBrowArchD` · `poseSmileAsymD` · `poseSmileDiffD` | roll 역회전 좌표 기준 눈꼬리 기울기·눈썹 처짐·눈썹 아치·입꼬리 비대칭(절대·부호) |

### 2-2. 매칭부 `sdPoseNorm` — 정면 기준 보정

`poseRollDeg` 가 없는 sdFace(구 저장 500명 고정 세트·픽셀 폴백)는 **보정 0** → 트랙 A 결과와 완전히 같다(바이트 동일 검증).

| 지표 | 보정 |
|---|---|
| `eyeTilt` | roll 역회전 값 `poseEyeTiltD` × `(1 − 0.25·(1 − cos yaw))` — yaw 원근 단축 몫은 실측(합성 yaw ±15~22°에서 역회전 eyeTilt 0.132~0.148 로 이미 안정)을 근거로 25%만 반영(과보정 방지) |
| `eyeWr` | `eyeWr × 2·cosY/(1+cosY)` — yaw 로 한쪽 눈이 좁아 보이는 단축 효과 보정, `cosY = clamp(cos yaw, 0.80, 1)` (최대 −11%) |
| `smileAsym` | `max(0, poseSmileAsymD − 0.12·mouthW·|sin yaw|)` — roll 역회전 + yaw 좌우 원근분 제거 |
| `browSad` | roll 역회전 `poseBrowSadD` + 기존 롤 회귀 잔차(`sadResid = sad − (0.266·tilt − 0.0665)`) · `droop` 게이트 유지 |
| `browArch` | roll 역회전 `poseBrowArchD` |
| `pitch` | `posePitchDeg` 를 경계 안정성 확인용으로 반환(보정은 제한 — 합성 pitch ±15°에서 지표 변동 ≤0.015) |

### 2-3. 첨부 셀카 변형 테스트 (원본 + 합성 19종 = 20컷, 실파이프라인 확인)

원본 실측 자세: roll **+5.05°** · yaw **16.6°** · pitch **1.20°**.

| 변형 | 전(`9384d62`) 눈/눈썹/입 | 후(`p89_release`) 눈/눈썹/입 |
|---|---|---|
| 원본 | cat / droopy / chic | **cat / natural / soft** |
| roll +7° · −7° | fox / arch / chic · big / arch / chic | **cat / natural / soft** · **cat / thin / soft** |
| roll +12° · −12° | fox / angled / smirk · cat / natural / soft | sparkle / angled / soft · **cat / arch / soft** |
| yaw +8° · +15° · +22° | fox / arch / chic · fawn / thin / plump · fox / natural / pout | sparkle / short / soft · sparkle / thin / plump · **cat / angled / soft** |
| yaw −8° · −15° · −22° | fox / angled / chic · cat / arch / chic · fox / thick / chic | **cat / angled / plump** · sparkle / arch / soft · big / arch / smirk |
| pitch +15° · +8° | fox / arch / soft · fox / arch / pout | **cat / arch / soft** · **cat / arch / soft** |
| pitch −8° · −15° | sparkle / natural / chic · fox / droopy / plump | big / thin / plump · sparkle / arch / plump |
| yaw+15°+roll+8° · yaw−15°+roll−8° · yaw+12°+pitch+10° | fawn / thick / smirk · fawn / angled / soft · fawn / straight / smirk | sparkle / angled / soft · sparkle / angled / smirk · **cat / natural / soft** |
| 좌우 반전 · 80% 리사이즈 | fox / thick / soft · sparkle / arch / chic | **cat / short / plump** · **cat / natural / soft** |

- 20컷 집계: 눈 `fox 10 → cat 11` · 눈썹 `droopy 2 → 0` · 입 `chic 9 → 0` · `soft 4 → 13` · `plump 2 → 5` · `smirk 3 → 2`(yaw −22° 계열 극단 2컷)
- 지표 폭(최대−최소): `eyeTilt` 0.0845 → **0.0273** · `browSad` 0.0317 → **0.0158** · `smileAsym` 0.0806 → **0.0528**(표준편차 0.0231 → 0.0145) · `eyeWr` 0.0163 → 0.0141
- 헤어·성별은 상류 분류(`style`/`bangs`/성별 모델)가 변형 이미지에서 달라지는 것이라 자세 보정 범위 밖 — 극단 변형(yaw −22°·roll −12° 등)에서 `big`/`sparkle` 또는 헤어·성별 변화가 남는다.
- 검증 시트: `/workspace/phase89-pose-verify-sheet.png` (변형 20컷 전/후 + 실측·보정 수치 + 비정면 대표 + 500명 비정면 구간 통계).

---

## 3. 트랙 B v2 — 이목구비 파츠 30장 (보이는 변경 2,933px)

반려(v1) 후 원본(`9384d62`)에서 다시 직접 픽셀 편집한 v2 재작업 7종 + v1 유지 23종. 480×600 RGBA · 알파 0/255 하드 에지 · 좌우 미러 대칭 diff 0 · 남자 눈 속눈썹 추가 0 · 하트 눈 0 · `eye-almond-m` 은 원본 복원.

| 구분 | 파일 | 변경 px | 내용 |
|---|---|---:|---|
| 눈 (10) | `eye-cat`(·m) | 86 / 24 | 1px 안테나 제거, 바깥 눈꺼풀 윗선 2~3px 매끈한 곡선 윙(+1px) |
| | `eye-fox`(·m) | 104 / 30 | 흰 세모 깃발·화살표 제거, 쐐기형 흰자 연장(여) · 수평 2px 직선 아이라인(남) |
| | `eye-puppy-m` | 14 | 떨어진 괄호선 제거, 이어진 윗눈꺼풀 곡선(컴포 6→2) |
| | `eye-puppy` | 138 | 바깥 윗눈꺼풀·속눈썹 처지는 곡선 재작도 |
| | `eye-monolid`(·m) | 58 / 50 | 돔 제거한 낮고 평평한 일자 윗선(무쌍) |
| | `eye-sharp-m` | 42 | 반눈 윗선 정리 + 가로 직선 윙(시크) |
| | `eye-almond` | 46 | 양 끝 뾰족한 아몬드(monolid 복제 분리) · `eye-almond-m` 은 원본 유지 |
| 입 (8) | `mouth-plump`(·m) | 146 / 146 | 19×11 · 163px **부드러운 로즈핑크**(원본 대비 가로·세로 +2px만 도톰) |
| | `mouth-smile`(·m) | 21 / 14 | 22/30px×5행 활짝 미소 |
| | `mouth-chic`(·m) | 21 / 20 | 16px 얇은 수평선 + 입꼬리 1px |
| | `mouth-pout`(·m) | 71 / 71 | 12×7 또렷한 삐죽 입 |
| 눈썹 (12) | `brow-thin`(·m) | 69 / 140 | natural과 동일 마스크 → 2px 얇은 눈썹으로 분리 |
| | `brow-arch`(·m) | 270 / 335 | 아치 상승 |
| | `brow-straight`(·m) | 44 / 98 | 윗선 평평 |
| | `brow-droopy`(·m) | 187 / 231 | 기울기 강화 |
| | `brow-angled`(·m) | 177 / 219 | 기울기 강화 |
| | `brow-short`(·m) | 30 / 31 | 길이 −4~6px |

파일별 sha256·픽셀 통계: `/workspace/phase89-parts-changed-v2.txt`, `/workspace/p89v2_patch_stats.json`.
대비 개선: 주요 눈매 쌍별 마스크 차이 평균 여 213.7→258.4px · 남 171.0→221.1px, 복제 쌍 해소(여 almond=monolid 0→40px 등), 입술 plump 121→182px·좌우 비대칭 18→0px.
전수 감사 eye 40 · mouth 36 · brow 16 = 92장: 신규 1px 안테나·분리선·깨진 테두리 **0건**(`/workspace/phase89-parts-audit-v2.png`).
**얼굴형 윤곽(`sdDrawBaseShaped`)**: 트랙 B 리포트 §5 분석·제안만 기록하고 **미적용**(현행 `SD_FACE_SX` 는 `orig[i]<40` 실루엣 클립 때문에 sx>1 이 지워져 사실상 무효 — 추후 별도 차수).

---

## 4. 검증 — 한국인 500명 실파이프라인 재측정 · 전/후 재평가

89차 측정부가 들어간 `p89_release` 로 500명을 **실업로드 경로(`#selfie-input` → `sdAnalyzeSelfie` → `sdPartsFromFace`)로 전원 재측정**한 뒤, 같은 sdFace 에 전(`9384d62`, pose 필드 무시) / 후(`p89_release`) 매칭을 나란히 적용했다.
재측정 원본 지표는 88차 저장 `sdFace` 와 **500명 전원 값 동일**(얼굴 검출 500/500). 전 트리 재평가는 88차 저장 결과와 K055·K287(topknot, 88차 알려진 제외분) 외 일치.

| 항목 | 전 (`9384d62`) | 후 (`p89_release`) |
|---|---|---|
| 얼굴 검출 | 500/500 | **500/500** |
| 성별 | 472/500 = **94.4%** (여→남 15 · 남→여 13) | **동일 94.4%** |
| 50+ 노년신호 | 57/150 = 38.0% | **동일 38.0%** |
| `<50` aged 오탐 | 14/350 = 4.0% | **동일 4.0%** |
| 은발 / 안경 / 얼굴 표정효과 | 21 / 19 / 2 (집합 동일) | **21 / 19 / 2 (집합 동일)** |
| 눈 고유종 / 톱3 | 16종 / 35.8% | 16종 / 41.4% (cat 61→97) |
| 눈썹 고유종 / 톱3 | 8종 / 53.8% | 7종 / 52.6% |
| 입 고유종 / 톱3 | 9종 / 62.4% | 8종 / 68.4% |
| 남자 헤어 (252명) | 81종 / 9.1% | **81종 / 9.1%** |
| 여자 헤어 (248명) | 80종 / 13.3% | 79종 / 12.1% |
| `smirk` | 29 | **0** |
| `droopy` | 19 | **0** |
| `pout` | 16 | **4** |
| `sparkle`(별빛 눈) | 30 | **11** |
| `chic` | 40 | 27 |
| `soft` | 38 | 61 |
| `plump` | 40 | 134 |

파츠 diff: `hair 74`(남 3 · 여 71) · `eye 353` · `mouth 347` · `brow 367` · `nose 0` · `hairColor/skin/glasses/blushStyle/accessory/faceShape/wrinkle/facial/expr 0`.

### 4-1. 비정면 구간 통계 (자세 실측: |roll| 중앙 3.5° · |yaw| 중앙 6.3° · |pitch| 중앙 6.2°)

| 구간 (n) | smirk 전→후 | pout 전→후 | droopy 전→후 | chic 전→후 |
|---|---|---|---|---|
| roll ≥ 7° (90) | 15 → **0** | 2 → 2 | 2 → **0** | 6 → 3 |
| roll 4~7° (132) | 7 → **0** | 6 → 2 | 8 → **0** | 12 → 9 |
| roll < 4° (278) | 7 → **0** | 8 → 0 | 9 → **0** | 22 → 15 |
| \|yaw\| ≥ 15° (85) | 4 → **0** | 3 → 1 | 2 → **0** | 5 → 5 |
| \|yaw\| 10~15° (75) | 5 → **0** | 1 → 0 | 5 → **0** | 4 → 4 |
| \|yaw\| < 10° (340) | 20 → **0** | 12 → 3 | 12 → **0** | 31 → 18 |
| pitch > 10° (114) | 9 → **0** | 4 → 1 | 4 → **0** | 15 → 3 |
| pitch −5~10° (346) | 18 → **0** | 12 → 3 | 14 → **0** | 25 → 23 |
| pitch < −5° (40) | 2 → **0** | 0 → 0 | 1 → **0** | 0 → 1 |

→ 전(`9384d62`)의 `smirk` 29명은 대부분 고개 기울기(roll)·yaw 원근이 만든 가짜 입꼬리 비대칭에서 왔고(roll≥4° 구간에 22/29), 89차 자세 보정 후 **smirk 0** 이 됐다. 실제로 뚜렷한 비대칭 입매(K110 보정 asym 0.059)는 유지되며(→ `pout`), `droopy` 는 전 구간 0, `pout` 은 16→4 로 줄었다.

### 4-2. 로딩 가드 · DB 무쓰기

- Playwright 390×844 · DPR2 · 모바일 UA, **GET/HEAD 외 전부 abort** → supabase 요청 전부 GET · **방명록 DB 쓰기 0건**(차단은 YouTube·Google 텔레메트리 POST 뿐)
- 모든 스프라이트 캡처는 `sdPngPendingParts(cfg) === []` 확인 후 캡처(이목구비 누락 0) · `pageerror` 0
- 참고 리포트: `/workspace/phase89-match-report.md`(트랙 A) · `/workspace/phase89-parts-contrast-report-v2.md`(트랙 B v2) · `/workspace/phase89-pose-verify-sheet.png`(자세 검증 시트) · `/workspace/phase89-release-smoke.png`(통합 스모크)

---

## 5. 배포 메모

- 사이트 루트에서 `unzip -o wedding-invitation-phase89-delta.zip` (덮어쓰기). 변경 34개 파일(추가 1 · 변경 33 · 삭제 0).
- `index.html` 안 `SD_PNG_VER = "?v=20261219p97"` 로 파츠 URL 캐시를 갱신한다(739장 유지분도 함께 재다운로드됨).
- `parts/manifest.json`: `version 96→97`, `updated 2026-12-19`, `notes[0]` 89차 통합 1줄 추가 — `parts` 배열(794개) 변경 0.
- `README.md`: 상단에 89차 최종 통합 블록 추가.
- 되돌리기: 이전 `9384d62` (`p96`) 상태로 복원.
