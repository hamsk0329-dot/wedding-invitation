# CHANGELOG 43차 — 남자 헤어 ID 분리 · 턱시도 표준 13번째 검증 · 여/남 신규 헤어 8종 · 신규 동물 6종

기준: `13a6ebb` (42차 배포본) · 배포 시 이 델타를 그대로 덮으면 됩니다.

## 바뀐 파일 (27개)

| 구분 | 파일 | 내용 |
|---|---|---|
| 코드 | `index.html` | `SD_PNG_VER`·`PET_IMG_VER` → `?v=20261213p44`, 남자 헤어 ID 3건 분리(`mhighpony`·`mafro`·`mlowpony`) + `SD_PNG_HAIR_ALIAS`·`sdHairIdFor()` 추가, `SD_PART_HAIRS` 여 4·남 4 추가, `SD_SHORT_HAIRS` 4종 추가(→ **44차 정정: 실제 코드는 47종 그대로였습니다. `mixie`·`italianbob`·`updowave` 3종만 44차에서 반영, `braidedhalfup` 은 긴 머리라 제외**) — CHANGELOG-44.md 참고, `PET_BREEDS` 6종 추가, `SD_PET_IMAGE_LABELS` 6종 매핑, `petBreedGuess` 턱시도/샴/흰고양이 경계 보완 |
| 문서 | `parts/manifest.json` | **v44 / phase 43**, 파츠 554장(신규 16장), 노트 131개 |
| 문서 | `README.md` | 최신 기준 43차 + `0-24) 💌 43차` 절 |
| 문서 | `CHANGELOG-43.md` | 이 문서 |
| 검증 | `std13-features-43.json` | 표준 12장 + 13번째 턱시도(c7) 특징값 · 추가 턱시도 2장(s1·s3) — 함선경 님 측 세트에 그대로 합칠 수 있는 형식 |
| 헤어 | `parts/hair-f-mixie-{front,back}.png` | 믹시컷 |
| 헤어 | `parts/hair-f-italianbob-{front,back}.png` | 이탈리안 보브 |
| 헤어 | `parts/hair-f-braidedhalfup-{front,back}.png` | 땋은 반묶음 |
| 헤어 | `parts/hair-f-updowave-{front,back}.png` | 웨이브 올림 |
| 헤어 | `parts/hair-m-frenchcrop-{front,back}.png` | 프렌치 크롭 |
| 헤어 | `parts/hair-m-slickmiddle-{front,back}.png` | 미들 슬릭 |
| 헤어 | `parts/hair-m-pompadour-{front,back}.png` | 폼파두르 |
| 헤어 | `parts/hair-m-messypart-{front,back}.png` | 헝클 가르마 |
| 동물 | `pets/pet-owl.png` | 아기 부엉이 |
| 동물 | `pets/pet-beaver.png` | 아기 비버 |
| 동물 | `pets/pet-mole.png` | 아기 두더지 |
| 동물 | `pets/pet-puffin.png` | 아기 퍼핀 |
| 동물 | `pets/pet-platypus.png` | 아기 오리너구리 |
| 동물 | `pets/pet-monkey.png` | 아기 원숭이 |

> 기존 파츠 538장 · 기존 동물 104장은 **변경 0장**. 액세서리는 이번 차수에도 **추가하지 않았습니다**(브리프 지시: 액세서리 확장 전면 중단).

## 1) 남자 헤어 ID 분리 — `highpony` → `mhighpony` (교차 중복 3건)

- 여자 레거시 '하이 포니테일'(`highpony`)과 남자 '높은 포니테일'(`highpony`)의 ID 가 겹쳐 ID 기반 조회 시 충돌할 수 있었습니다. 전수 확인 결과 **같은 성질의 교차 중복이 3건**이었습니다: `highpony` · `afro` · `lowpony`.
- 남자 쪽만 `mhighpony` · `mafro` · `mlowpony` 로 분리했습니다. 여자 ID 는 그대로입니다.
- **파일명은 바꾸지 않았습니다**(`parts/hair-m-highpony-*.png` 등 그대로) → 고아 파일 0. `SD_PNG_HAIR_ALIAS.male` 에 별칭을 넣어 ID → 기존 PNG 를 1:1로 잇습니다.
- 저장값 호환: `sdHairIdFor(id, gender)` 가 성별에 맞춰 옛 값(`highpony`)을 새 ID(`mhighpony`)로 이어 줍니다. 이 정규화가 없으면 칩 목록에 ID 가 없어 첫 헤어(댄디)로 되돌아갑니다.
- 결과: 카탈로그 **여 105 + 남 88 = ID 중복 0건**, 앱에서 `mhighpony`·`mafro`·`mlowpony` 모두 기존 PNG 경로로 렌더 확인.

## 2) 턱시도 고양이 — 표준 세트 13번째 · 샴 오인 0건 (표준 12장 12/12 유지)

- 표준 12장(`1-std12-features-40.json`)은 **12/12 그대로** 두고, 실제 턱시도 실사진을 13번째(`c7-tuxedo`, Wikimedia `Tuxedo-Cat-Kitty-Ryan.JPG` · Public Domain)로 추가했습니다.
- **42차 결함**: 41차 샴 분기가 '밝은 바탕 + 진한 포인트'만 봐서, **푸른 담요 위에서 잔 턱시도**(s1: coatLum 219.8 · white 0.433 · dark 0.165)가 샴 조건을 통과 → `cat-siamese`. **흰 배경 턱시도**(s3: coatLum 227.2 · dark 0.671)는 배경이 밝아 `cat-white`.
- **수정 ①(샴)**: 밝은 바탕 덩어리(share ≥ 0.15 · lum ≥ 185)가 **무채색 크림**(sat ≤ 0.13)일 때만 샴으로 인정. 표준 c4 샴은 밝은 덩어리 sat 0.07 로 통과, s1 은 sat 0.19 로 걸러져 턱시도 분기로 내려갑니다.
- **수정 ②(흰고양이)**: 어두운 털 덩어리가 크면(dark ≥ 0.45) `cat-white` 분기를 열지 않습니다. 표준 c3 흰고양이(dark 0.154)는 그대로 흰고양이.
- **수정 ③(턱시도)**: dark ≥ 0.45 + 밝은 덩어리(share ≥ 0.20 · lum ≥ 165 · sat ≤ 0.16)면 턱시도. 검은고양이 c5(dark 0.371) · 러시안블루 c2(밝은 덩어리 0.18 · lum 158)는 해당 없음.
- 결과: 표준 **13/13** · 추가 턱시도 2장(s1·s3) **2/2**. 남은 한계는 아주 어두운 사진(t2: white 0.005)과 회색 턱시도(t1)로, 흰 무늬가 배경과 같은 색으로 지워져 색만으로는 갈리지 않습니다(검은·회색 고양이 오탐을 늘리지 않기 위해 그대로 둠).
- 회귀: 단위 34케이스 **26/34** · 39차 CC 15장 **6/15** — 42차와 동일(변경은 s1·s3 두 건뿐).

## 3) 신규 헤어 8종 (여 4 · 남 4) — 336×600 RGBA

| 성별 | 신규 헤어 |
|---|---|
| 여 | 곱슬 믹시컷 `mixie` · 이탈리안 보브 `italianbob` · 땋은 반묶음 `braidedhalfup` · 웨이브 올림 `updowave` |
| 남 | 프렌치 크롭 `frenchcrop` · 미들 슬릭 `slickmiddle` · 폼파두르 `pompadour` · 헝클 가르마 `messypart` |

- 기존 원화(`phase18/refhd_f·m`) 화풍으로 `images --edit` 생성 → `build43h`(마스크) → `make43`(정수리·관자놀이·색 테·목 정리·`seal_thin_gaps`) → 저장 시 `alpha === 0` 픽셀 RGB `(0,0,0)` 초기화.
- 품질 수치: 정수리 빗살 톱니 1(믹시컷 3) · 피부색 오염 **0px** · `alpha === 0` RGB 잔여 **0px(앞/뒤)** · 목 구역 알파 0(턱선 끝 240~241행 예외, 최대 61px — 42차 퍼프탑 52px 와 같은 수준) · 두 눈 홍채 노출.
- 제작 중 잡은 결함: 땋은 반묶음에서 **가방끈**이 머리카락 마스크에 섞여 들어옴(몸통 안쪽 따뜻한 살색 731px) → 해당 픽셀 제거. 반투명 경계의 **주황 테**(세로 워프 보간) → 안쪽 머리색으로 재착색.
- `SD_SHORT_HAIRS` 에 `mixie`·`italianbob`·`braidedhalfup`·`updowave` 추가.
  > **44차 정정(2026-12-13)**: 이 문장은 사실과 달랐습니다. `index.html` 의 `SD_SHORT_HAIRS` 는 47종 그대로였고, 44차에서 실측 판정으로 `mixie`(243px)·`italianbob`(267px)·`updowave`(263px) 3종만 넣었습니다. `braidedhalfup`(414px·24,923px)은 어깨 아래로 흐르는 긴 머리라 제외했습니다. 44차 결과 53종 — `CHANGELOG-44.md` 참고.

## 4) 신규 동물 6종 (104장 → 110장 · 등록 99 → 105종)

아기 부엉이 `owl` · 아기 비버 `beaver` · 아기 두더지 `mole` · 아기 퍼핀 `puffin` · 아기 오리너구리 `platypus` · 아기 원숭이 `monkey`

- 기존 원화 동물 화풍 레퍼런스(`p38/work/petstyle_ref.png`)로 `images --edit` 생성 → 흰 배경 제거 → 내용 크롭 → 높이 **202px** 정규화.
- `PET_BREEDS`(src·size·note)와 `SD_PET_IMAGE_LABELS`(ImageNet 라벨 → 종) 모두 등록.

## 5) 검증 (390×844 실제 앱)

- 전수 HTTP **669개**(등록 파츠 554 + 동물 110 + `index.html`·`manifest.json`·`README.md`·`CHANGELOG-43.md`·`std13-features-43.json`) **전부 200** · 파츠 실패 0 · 4xx/5xx 0 · `pageerror` 0 · `console.error` 0.
- `SD_PART_HAIRS` **ID 중복 0건** · 남자 `mhighpony`/`mafro`/`mlowpony` → `parts/hair-m-*.png` 경로 정상 · 레거시 저장값(`highpony`·`afro`·`lowpony`) 남자 정규화 정상.
- 신규 헤어 8종 + 여자 highpony + 남자 mhighpony 앱 합성 렌더 **10/10** · 신규 동물 6종 스테이지 렌더 6/6 · 칩 UI(여 이탈리안 보브 · 남 mhighpony) 정상 · `parts/manifest.json` v44 · `SD_PNG_VER`/`PET_IMG_VER` `?v=20261213p44`.
- `preview-phase43.png` — 전후/신규 비교 시트(남자 ID 분리 전후, 턱시도 3장 판정, 신규 헤어 8종 앱 렌더, 신규 동물 6종).

## 6) 델타 적용

1. `13a6ebb` 사본에 이 zip 을 그대로 풉니다(기존 파일 덮어쓰기, 삭제 없음).
2. `parts/manifest.json` 이 v44 / phase 43 인지, `index.html` 의 `SD_PNG_VER`·`PET_IMG_VER` 가 `?v=20261213p44` 인지 확인합니다.
3. 삭제된 파일은 없습니다(`hair-m-highpony-*` 등 기존 파일명 유지).
