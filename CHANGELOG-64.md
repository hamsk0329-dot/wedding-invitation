# CHANGELOG-64

함선경 님 측 오후 6시 정기 루틴 요청으로, **하객 헤어 30종(60장) + 반려동물 8종**을 확장했습니다.
기준 커밋은 **`7365f5c`**(63차 라이브 배포본)이고, 이 문서는 상대 측 보고용 최종 확정본입니다.
**상대 측 사전 검수 없이 그대로 `main`에 덮어 배포해도 되도록** 자체 실화면 검수까지 마쳤습니다.

## 1. 이번 차수에 바뀐 파일

| 파일 | 내용 |
|---|---|
| `parts/hair-f-*-front/back.png` (30장) | **여자 헤어 15종 신규** |
| `parts/hair-m-*-front/back.png` (30장) | **남자 헤어 15종 신규** |
| `parts/manifest.json` | v59 → **v64**, phase 58 → **64**, parts 734 → **794**, 노트 146 → **147** (맨 앞 1개 추가) |
| `pets/pet-*.png` (8장) | **반려동물 8종 신규** (강아지 4 + 고양이 4) |
| `index.html` | `SD_PART_HAIRS` 여 143→158 / 남 126→141, `SD_SHORT_HAIRS` +8, `PET_BREEDS` 90→98, `SD_PET_IMAGE_LABELS` 신규 8종 라벨, `SD_PNG_VER`·`PET_IMG_VER` → `?v=20261214p64` |
| `CHANGELOG-64.md` | 이 문서 |

- **액세서리(안경·모자·소품) 신규 0종** — 이번 차수도 헤어와 반려동물만 확장했습니다.
- **반려동물은 강아지·고양이 품종만** 추가했습니다(토끼·햄스터 등 다른 동물 0종).
- 삭제된 파일은 없습니다. 커플 스프라이트(`couple-sprite.png`·`couple-happy-sprite.png`)와 `SPRITE_VER`(`?v=20261214_outfits28`)는 **63차 그대로**입니다.

## 2. 신규 헤어 30종

### 2-1. 목록 (여 15 / 남 15)

| 여자 (id · 이름) | 남자 (id · 이름) |
|---|---|
| `bananabun` 바나나 번 | `caesar` 시저 크롭 |
| `spiralcurls` 스파이럴 컬 | `texturedcrop` 텍스처 크롭 |
| `cocoonbob` 코쿤 보브 | `sweptback` 스웹트 백 |
| `shagbob` 셰그 보브 | `undercutfringe` 언더컷 프린지 |
| `braidhalo` 브레이드 헤일로 | `lowtie` 로우 타이드 |
| `sidewave` 사이드 글래머 웨이브 | `pompadourfade` 폼파두르 페이드 |
| `braidedbob` 사이드 브레이드 보브 | `curlyundercut` 곱슬 언더컷 |
| `blowout` 볼륨 블로우아웃 | `slickpony` 슬릭 포니 |
| `topbun` 톱노트 번 | `bowlundercut` 보울 언더컷 |
| `messylob` 메시 롭 | `windblown` 윈드 블로운 |
| `mermaidbraid` 머메이드 브레이드 | `moptop` 모톱 |
| `flipbob` 플립 보브 | `cropfringe` 크롭 프린지 |
| `sidetwist` 사이드 트위스트 업 | `sidequiff` 사이드 퀴프 |
| `layeredbob` 레이어드 보브 | `texturedfringe` 텍스처 프린지 |
| `ringletpony` 링클 포니테일 | `layeredcrop` 레이어드 크롭 |

- 기존 269종(여 143·남 126)과 이름·실루엣이 겹치지 않는 스타일만 골랐습니다.
- `topbun`은 남자 기존 `topknot`(상투)과 id 가 겹치지 않도록 별도 id 를 썼습니다.

### 2-2. 제작 방식

1. 기존 파츠와 같은 **phase18 원화(`refhd_f.png`·`refhd_m.png`)를 `images --edit` 로 편집 생성** — 같은 캐릭터의 얼굴·눈·피부·드레스/정장은 그대로 두고 헤어만 바꿉니다. 그래서 화풍·이목구비·2등신 비율이 기존 카탈로그와 같은 계열입니다.
2. 30차 이후 파이프라인 그대로: `norm18` 정규화 → `hairmask35`(관자놀이·목덜미 덩어리 보존) → `build43h`(앞/뒤 레이어 분리, **눈 파츠 실제 알파를 침범 금지 구역으로 사용**) → `hairfix`/`finish38` 마감(정수리 아치·관자놀이 SDF·헤일로 제거·피부색 테 제거·목 중앙 머리카락 제거·두피 구멍 메움) → `alpha==0` 픽셀 RGB `(0,0,0)` 초기화.
3. 이번 차수 추가 마감:
   - 목·턱 아래에 떠 있던 조각(구레나룻 잔재·귀걸이 부스러기) 제거 — 얼굴 폭 안 `y>215` 구역.
   - 내부에 닫힌 작은 구멍(≥8px)을 주변 머리카락 색으로 메움 — 가르마·정수리 구멍 0.
   - 얼굴 안쪽 볼·턱에 남은 1~3px 잔점 제거.
   - **눈 위 18% 띠 트림**(59차 남자 헤어에 적용했던 규칙)을 신규 30종 전부에 적용 — 앞머리가 눈꺼풀·속눈썹 위선을 덮지 않게.
   - 남은 닫힌 구멍(60px 미만)을 주변 머리카락 색으로 전부 메움 — **최종 닫힌 구멍 0px**.

### 2-3. 검수 실측 (신규 30종 60장)

| 항목 | 결과 |
|---|---|
| 홍채(눈동자) 가림 | **0px / 30종** (여 15·남 15 전부) |
| 흰자 가림 | **0px / 30종** |
| `alpha==0` 픽셀 RGB `(0,0,0)` 위반 | **0px / 60장** |
| 닫힌 투명 구멍(가르마·정수리·가닥 사이) | **0px / 60장** (60px 미만 구멍 전부 주변 색으로 메움) |
| 캔버스(336×600) 밖 잘림 | 0px (전 실루엣 x 54~301 · y 30~349) |
| 볼·턱선 떠 있는 조각 | 0개 (목·턱 구역 전수 제거) |
| 투명 배경 가장자리 헤일로(회백 테) | 0px (`fix_halo`·`clean_edge_skin` 통과) |

## 3. 신규 반려동물 8종

| id | 이름 | 크기 | 한 줄 설명 |
|---|---|---|---|
| `malamute` | 알래스카 말라뮤트 | large | 회백색 이중모 · 흰 마스크 · 말린 꼬리 |
| `malinois` | 벨지안 말리노이즈 | large | 황갈색 단모 · 검은 마스크와 귀 |
| `goldendoodle` | 골든두들 | medium | 골드 살구 곱슬 · 테디베어 얼굴 |
| `lhasa` | 라사압소 | small | 크림 장모 · 풍성한 수염과 긴 귀털 |
| `cat-exotic` | 엑조틱 쇼트헤어 | cat | 크림 플러시 단모 · 납작한 얼굴 |
| `cat-burmese` | 버미즈 | cat | 세이블 브라운 비단털 · 황금 눈 |
| `cat-manx` | 맹크스 | cat | 회색 태비 · **꼬리 없는** 둥근 엉덩이 |
| `cat-chartreux` | 샤르트뢰 | cat | 블루 그레이 플러시 · 구리빛 눈 |

- 제작: 기존 동물 픽셀 스프라이트(`p38/work/petstyle_ref.png`)를 화풍 레퍼런스로 `images --edit` 생성 → 흰 배경 제거 → 내용 크롭 → **높이 202px** 정규화(폭 127~177px, 기존 규격 114~200px 안).
- **내부 투명 구멍 0px / 8종**, `alpha==0` RGB `(0,0,0)` 위반 0px.
- `맹크스`는 1차 생성본에 꼬리가 그려져 **재생성**해 꼬리 없는 실루엣으로 확정했습니다.

## 4. `index.html` 변경

1. `SD_PART_HAIRS`
   - `female` 143 → **158** (신규 15), `male` 126 → **141** (신규 15) — 라벨은 2-1 표 그대로.
2. `SD_SHORT_HAIRS` **+8**
   - `bananabun`(뒤 226) · `topbun`(224) · `sidetwist`(261) · `cocoonbob`(257) · `shagbob`(257) · `braidedbob`(257) · `flipbob`(257) · `layeredbob`(257)
   - 단발 몸통(`guest-bob-*`)을 쓰는 기준(뒤 레이어 최하단 ≤ 261)에 맞춰 넣었습니다.
   - **제외**: `spiralcurls`(343) · `braidhalo`(348) · `sidewave`(344) · `mermaidbraid`(289) · `blowout`(324) · `ringletpony`(315) · `messylob`(271) — 어깨를 덮는 길이라 긴 머리 몸통을 씁니다.
3. `PET_BREEDS` 90 → **98** — 위 8종을 배열 끝에 추가(`size`·`note` 포함).
4. `SD_PET_IMAGE_LABELS` — 신규 8종이 AI(MobileNet) 라벨에서 바로 잡히도록 매핑 추가
   - `malamute`·`alaskan malamute` → `malamute` (기존에는 허스키로 떨어졌습니다)
   - `malinois`·`belgian malinois` → `malinois`
   - `goldendoodle`·`labradoodle` → `goldendoodle`
   - `lhasa`·`lhasa apso`·`lhasa terrier` → `lhasa` (기존에는 품종 없이 '강아지'로만)
   - `exotic shorthair` → `cat-exotic`, `burmese (cat)` → `cat-burmese`, `manx (cat)` → `cat-manx`, `chartreux` → `cat-chartreux`
   - **`petBreedGuess()` 의 털색·실루엣 판정 분기는 건드리지 않았습니다** — 기존 표준 13장의 판정을 그대로 두기 위해서입니다(아래 6절 회귀 0).
5. 캐시 버스터
   - `SD_PNG_VER = "?v=20261214p64"` (59차 `p59` → 64차)
   - `PET_IMG_VER = "?v=20261214p64"` (55차 `p55` → 64차)
   - `SPRITE_VER`·커플 스프라이트 `?v=20261214p63` — **무변경**

## 5. `parts/manifest.json`

- `version` 59 → **64**, `phase` 58 → **64**, `name` `… (phase 64 · 336x600 4x)`
- `parts` 734 → **794** (신규 60장: `hair-f-*` 30 + `hair-m-*` 30). 각 항목은 기존 규격 그대로 `kind/slot/pair/fit/size/drawAt` 포함.
- `notes` 146 → **147** — 64차 요약을 맨 앞에 추가하고 기존 146개는 **바이트 단위로 보존**(스크립트에서 assert).

## 6. 검증

- **클린 `7365f5c` + 델타 적용 → SHA-256 전 파일 일치**, 누락·추가 파일 0.
- **로컬 전수 HTTP 200** — `site/` 아래 **1,101개 파일 전부 200**.
- **Playwright 헤드리스 Chromium `390×844`(DPR 3) 실화면**
  - 콘솔 error **0** · pageerror **0** · HTTP≥400 **0** · requestfailed **0**
  - `parts/manifest.json` = v64 / phase 64 / parts 794 / notes 147 확인
  - 파츠 로딩 실패 **0건**, 신규 헤어 **30/30** 앱 합성 성공(앞·뒤 레이어 모두 로드), 신규 반려동물 **8/8** 로드·카탈로그 등록
  - 편집기 실화면에서 실제 UI로 선택 확인: `바나나 번 144/158`, `머메이드 브레이드 154/158`, `모톱`, `알래스카 말라뮤트 92/100`, `샤르트뢰 99/100`
- **표준 반려동물 13/13 회귀 0** — 55차와 동일한 특성값 13장으로 `petBreedGuess` 판정 비교(변경 전 13/13 → 변경 후 13/13).
- **미리보기 시트**: `/workspace/preview-phase64.png` (신규 헤어 30종 × 민머리 베이스 합성 + 신규 반려동물 8종). 실화면 캡처는 `/workspace/p64/shots/ui-*.png`.
- **델타 ZIP**: `/workspace/wedding-invitation-phase64-delta.zip` — 변경·추가 파일 + 이 문서만 포함.

## 7. 참고

- 이번 차수는 액세서리 없이 **헤어·반려동물만** 늘렸고, 기존 파츠·커플 스프라이트·배경·렌더 로직은 손대지 않았습니다. `main`에 그대로 덮으면 됩니다.
- 배포 후 캐시가 남아 있으면 `?v=20261214p64` 가 붙은 새 파츠만 다시 받습니다(기존 이미지 캐시는 그대로).
- 신규 8종은 편집기 반려동물 목록 맨 끝(92~99번째)에 있습니다.
