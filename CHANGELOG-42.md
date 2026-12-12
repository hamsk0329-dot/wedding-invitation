# CHANGELOG 42차 — 퍼프탑 뒷머리 재제작 · 실제 턱시도 고양이 교차 검증 · 여/남 신규 헤어 8종 · 신규 동물 6종

기준: `59511b1` (41차 배포본) · 배포 시 이 델타를 그대로 덮으면 됩니다.

## 바뀐 파일 (28개)

| 구분 | 파일 | 내용 |
|---|---|---|
| 코드 | `index.html` | `SD_PNG_VER`·`PET_IMG_VER` → `?v=20261213p43`, `SD_PART_HAIRS` 여 4·남 4 추가, `SD_SHORT_HAIRS` 4종 추가, `PET_BREEDS` 6종 추가, `SD_PET_IMAGE_LABELS` 6종 매핑, `petBreedGuess` 턱시도 분기 보완 |
| 문서 | `parts/manifest.json` | **v43 / phase 42**, 파츠 538장(신규 16장 + `hair-f-pufftop-back` 재제작), 노트 130개 |
| 문서 | `README.md` | 최신 기준 42차 + `0-23) 💌 42차` 절 |
| 문서 | `CHANGELOG-42.md` | 이 문서 |
| 헤어 | `parts/hair-f-pufftop-{front,back}.png` | **재제작** — back 결함 수정(아래 1장) · front 재저장(alpha 0 RGB 초기화, 실루엣 Δ54px) |
| 헤어 | `parts/hair-f-curlypixie-{front,back}.png` | 곱슬 픽시 |
| 헤어 | `parts/hair-f-loopedbraid-{front,back}.png` | 루프 브레이드 |
| 헤어 | `parts/hair-f-bowlbob-{front,back}.png` | 버섯 보브 |
| 헤어 | `parts/hair-f-tuckedbob-{front,back}.png` | 턱 보브 |
| 헤어 | `parts/hair-m-tightperm-{front,back}.png` | 타이트 펌 |
| 헤어 | `parts/hair-m-manbraid-{front,back}.png` | 땋은 머리 |
| 헤어 | `parts/hair-m-messyquiff-{front,back}.png` | 헝클어진 퀵 |
| 헤어 | `parts/hair-m-highpony-{front,back}.png` | 높은 포니테일 |
| 동물 | `pets/pet-prairiedog.png` | 아기 프레리도그 |
| 동물 | `pets/pet-badger.png` | 아기 오소리 |
| 동물 | `pets/pet-lemur.png` | 아기 링테일러무어 |
| 동물 | `pets/pet-flamingo.png` | 아기 홍학 |
| 동물 | `pets/pet-seahorse.png` | 아기 해마 |
| 동물 | `pets/pet-skunk.png` | 아기 스컹크 |

> 기존 파츠 521장(522장 − pufftop front/back 2장) · 기존 동물 98장은 **변경 0장**. 액세서리는 이번 차수에도 **추가하지 않았습니다**(브리프 지시: 액세서리 확장 전면 중단).

## 1) `parts/hair-f-pufftop-back.png` 재제작 — 199KB → **5.8KB**

### 결함 (41차)
- 336×600 RGBA 규격은 맞지만 **전 픽셀 alpha 0** 인데 RGB 채널 아래에 캐릭터 전체 그림(201,396px)이 남아 199KB.
- 원인 ①: 35차 마스크가 **턱·귀 아래(목덜미 옆)로 내려온 머리 덩어리**를 "정수리와 끊긴 조각"으로 보고 버렸다(`touch` 조건 미충족). 그래서 뒤 레이어에 담을 뒷머리가 아예 없었고, 남은 파일은 `save_part` 가 alpha 0 픽셀의 RGB 를 지우지 않아 생긴 더미였다.
- 원인 ②: `save_part` 는 alpha 0 픽셀 RGB 를 초기화하지 않는다(기존 522장 다수가 같은 190KB대 더미를 갖고 있음 — 이번 차수는 **신규/수정 PNG만** 정리).

### 수정
1. 마스크에 `nape` 복원 추가: 목 옆 구역(`x<120 or x>216`)의 250px 이상 덩어리는 정수리와 끊겨 있어도 살린다.
2. 퍼프탑은 목덜미 머리를 **뒤 레이어에 통째로** 담도록 분할(`y≥208 & 얼굴 바깥` 구간은 back). 몸통 경계로만 나누면 덩어리가 앞/뒤로 쪼개져 경계에 실오라기가 남는다.
3. 뒷머리 볼륨을 좌우 대칭으로(왼쪽 목덜미 덩어리를 거울 복사) 정리 → 목 뒤 양옆에 나란히 내려온 낮은 롤.
4. 저장 시 `alpha === 0` 픽셀 RGB `(0,0,0)` 완전 초기화(`make42.save()`), 80px 미만 자투리 제거.

### 결과

| 항목 | 41차 | 42차 |
|---|---|---|
| 파일 용량 | 199 KB | **5.8 KB** |
| alpha 0 픽셀의 RGB 잔여 | 201,396px | **0px** |
| 실제로 보이는 뒤머리 픽셀 | 0 | **2,328px** (목덜미 좌우) |
| front 실루엣 | — | alpha 차이 54px (사실상 동일) |

## 2) 실제 턱시도 고양이 사진 교차 검증 (`cat-siamese` vs `cat-tuxedo`)

공개 CC 실사진 4장을 `sdAnalyzePet`(72×72 픽셀 파이프라인)에 그대로 통과시켜 41차 `petBreedGuess` 로 판정했습니다.

| 사진 | 출처 · 라이선스 | 핵심 특징값 | 41차 | 42차 |
|---|---|---|---|---|
| t1 검정+흰가슴(크림 소파) | Wikimedia `Tuxedo cat, front view.png` · CC0 | lum 139.5 · white .005 · dark .911 | cat-russian | cat-russian |
| t2 검정+흰가슴(밝은 배경) | Wikimedia `Sera Tuxedo Cat.jpg` · CC BY-SA 4.0 | lum 109.7 · white .140 · dark .499 · 흰 덩어리 205@.35 | cat-mackerel | **cat-tuxedo** |
| t3 검정+흰가슴(어두운 바닥) | Wikimedia `Tuxedo-Cat-Kitty-Ryan.JPG` · PD | lum 25.7 · white .005 · dark .805 | cat-black | cat-black |
| t4 검정+흰가슴(야외) | Wikimedia `George, a perfect example of a tuxedo cat.jpg` · CC BY-SA 3.0 | lum 73.2 · white .001 · dark .758 | cat-mackerel | cat-mackerel |

- **샴 전이 0건**: 네 장 모두 `cat-siamese` 분기(밝은 크림 바탕 + 진한 포인트)에 걸리지 않았습니다. 41차가 넣은 샴 분기(coatLum ≥ 180 · sat 0.10~0.30 · white ≥ 0.15 · dark 0.12~0.35 · 밝은/어두운 덩어리 각 0.12)는 턱시도 사진의 어두운 비율(0.5~0.9)에서 열리지 않습니다.
- **보완 1건**: 검정+흰 털인데 `whiteRatio` 가 0.18 문턱에 못 미치는 사진(t2, 0.140)이 '회갈색 고등어'로 떨어졌습니다. 어두운 몸(dark ≥ 0.16)과 함께 **아주 밝고 무채색인 가슴 덩어리**(share ≥ 0.20 · lum ≥ 190 · sat ≤ 0.18)가 보이면 흰 비율 문턱을 0.12 로 낮췄습니다. 검은고양이(c5, white 0.029 · 밝은 덩어리 lum 189)와 회색 고양이(white ≈ 0)는 이 조건에 들지 않습니다.
- t1·t3·t4 는 여전히 턱시도로 잡히지 않습니다: t1·t4 는 흰 가슴이 **배경(크림 소파·야외 하늘)과 거의 같은 색**이라 `sdAnalyzePet` 이 배경으로 빼 버렸고(white ≤ 0.005), t3 은 사진이 어두워 흰 부분이 중간 밝기로 뭉개졌습니다. 색만으로 더 밀면 회색·검은 고양이 오탐이 늘어나므로 손대지 않았습니다.

### 회귀 확인 (모두 유지)

| 세트 | 41차 | 42차 |
|---|---|---|
| 상대 측 표준 실사진 12장 | 12/12 | **12/12** |
| 단위 합성 34케이스 | 26/34 | **26/34** |
| 39차 CC 실사진 15장 | 6/15 | **6/15** |
| 42차 턱시도 4장 | 0/4 | **1/4** |

## 3) 신규 헤어 8종 (여 4 · 남 4) — 336×600 RGBA

| 헤어 | 정수리 톱니 | 목(앞/뒤) | 눈 구역 | 피부색 오염 | alpha0 RGB 잔여 | 용량(앞/뒤) | 뒤 레이어 |
|---|---|---|---|---|---|---|---|
| f-curlypixie 곱슬 픽시 | 1 | 0/0 | 0 | 0 | 0/0 | 23/2 KB | 702px |
| f-loopedbraid 루프 브레이드 | 1 | 0/0 | 6 | 0 | 0/0 | 21/4 KB | 1,168px |
| f-bowlbob 버섯 보브 | 1 | 26/10¹ | 54² | 0 | 0/0 | 19/28 KB | 17,363px |
| f-tuckedbob 턱 보브 | 1 | 34/10¹ | 36² | 0 | 0/0 | 16/14 KB | 10,065px |
| m-tightperm 타이트 펌 | 1 | 0/0 | 219² | 0 | 0/0 | 27/4 KB | 721px |
| m-manbraid 땋은 머리 | 1 | 0/0 | 399² | 0 | 0/0 | 19/9 KB | 4,234px |
| m-messyquiff 헝클어진 퀵 | 1 | 0/0 | 281² | 0 | 0/0 | 22/9 KB | 5,512px |
| m-highpony 높은 포니테일 | 1 | 0/0 | 151² | 0 | 0/0 | 18/7 KB | 4,265px |

¹ 목 구역(y240~300·x140~197) 잔여는 **y240~241 경계 1~2행, alpha 42~85** 뿐입니다(턱선 끝자락, 목 자체는 0).
² 눈 구역 수치는 앞머리가 **눈 위쪽 눈꺼풀·속눈썹 영역에 겹친 픽셀**이고, 앱 렌더(9종 캡처)에서 두 눈 홍채는 모두 노출됩니다.

추가 처리:
- 1px 헤드리프트 워프의 보간에서 앞/뒤 레이어가 동시에 반투명해져 생기던 **밝은 이음선**을, 뒤 레이어를 3px 안쪽까지 겹쳐 없앴습니다.
- 원화 하이라이트 선이 '피부'로 분류돼 마스크에서 빠진 **1~2px 반투명 선**을 `seal_thin_gaps` 로 메웠습니다(실루엣 가장자리는 보존).

## 4) 신규 동물 6종 (기존 98장 → 104장 · 등록 93 → 99종)

| 동물 | id | 크기 | 등록 |
|---|---|---|---|
| 아기 프레리도그 | `prairiedog` | 156×202 | `PET_BREEDS` · `SD_PET_IMAGE_LABELS`("prairie dog"·"prairie"·"gunnison") |
| 아기 오소리 | `badger` | 147×202 | ("badger"·"american badger"·"mustelid") |
| 아기 링테일러무어 | `lemur` | 204×202 | ("lemur"·"ring-tailed lemur"·"indri"·"madagascar cat") |
| 아기 홍학 | `flamingo` | 129×202 | ("flamingo"·"greater flamingo") |
| 아기 해마 | `seahorse` | 123×202 | ("seahorse"·"sea horse"·"hippocampus") |
| 아기 스컹크 | `skunk` | 205×202 | ("skunk"·"striped skunk"·"polecat") |

생성: 기존 원화 동물(`p38/work/petstyle_ref.png`)을 화풍 레퍼런스로 `images --edit` → 흰 배경 제거 → 내용 크롭 → 높이 202px(LANCZOS). 기존 98장과 실루엣·모티프가 겹치지 않는 6종을 골랐습니다.

## 5) 검증 (390×844 실제 앱)

- 전수 HTTP: **646개**(등록 파츠 538 + 동물 104 + index.html·manifest·README·CHANGELOG-42) **전부 200** (산출물 `preview-phase42.png` 포함 647).
- 앱 로드: 파츠 실패 0 · 4xx/5xx 0 · `pageerror` 0 · `console.error` 0.
- 신규 헤어 9종(퍼프탑 포함) 앱 합성 렌더 9/9 · 신규 동물 6종 스테이지 렌더 6/6 · 칩 UI 정상.
- `SD_PNG_META.version` 43 · `SD_PART_HAIRS` 여 101 / 남 84 · `PET_BREEDS` 99종.
