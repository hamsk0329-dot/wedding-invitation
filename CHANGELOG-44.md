# CHANGELOG 44차 — `SD_SHORT_HAIRS` 문서-코드 일치 · 여/남 신규 헤어 8종 · 신규 동물 6종

기준: `46a92cc` (43차 배포본) · 배포 시 이 델타를 그대로 덮으면 됩니다.

## 바뀐 파일 (27개)

| 구분 | 파일 | 내용 |
|---|---|---|
| 코드 | `index.html` | `SD_PNG_VER`·`PET_IMG_VER` → `?v=20261213p45`, `SD_PART_HAIRS` 여 4·남 4 추가, **`SD_SHORT_HAIRS` 47 → 53**(43차 누락분 3 + 44차 신규 3), `PET_BREEDS` 6종 추가, `SD_PET_IMAGE_LABELS` 6종 매핑 |
| 문서 | `parts/manifest.json` | **v45 / phase 44**, 파츠 570장(신규 16장), 노트 132개 |
| 문서 | `README.md` | 최신 기준 44차 + `0-25) 💌 44차` 절 |
| 문서 | `CHANGELOG-43.md` | 43차의 `SD_SHORT_HAIRS` 4종 추가 서술을 **44차 정정** 주석으로 바로잡음(코드와 100% 일치) |
| 문서 | `CHANGELOG-44.md` | 이 문서 |
| 헤어 | `parts/hair-f-butterflycut-{front,back}.png` | 버터플라이컷 |
| 헤어 | `parts/hair-f-bouffant-{front,back}.png` | 부퐁 업스타일 |
| 헤어 | `parts/hair-f-sidebun-{front,back}.png` | 옆 낮은 번 |
| 헤어 | `parts/hair-f-spacebun-{front,back}.png` | 우주인 번 |
| 헤어 | `parts/hair-m-afrotaper-{front,back}.png` | 아프로 테이퍼 |
| 헤어 | `parts/hair-m-cowlick-{front,back}.png` | 고집머리 |
| 헤어 | `parts/hair-m-sideundercut-{front,back}.png` | 사이드 언더컷 |
| 헤어 | `parts/hair-m-zigzagpart-{front,back}.png` | 지그재그 가르마 |
| 동물 | `pets/pet-wombat.png` | 아기 웜뱃 |
| 동물 | `pets/pet-narwhal.png` | 아기 일각고래 |
| 동물 | `pets/pet-toucan.png` | 아기 토코투칸 |
| 동물 | `pets/pet-armadillo.png` | 아기 아르마딜로 |
| 동물 | `pets/pet-bushbaby.png` | 아기 갈라고 |
| 동물 | `pets/pet-octopus.png` | 아기 문어 |

> 기존 파츠 554장 · 기존 동물 110장은 **변경 0장**(삭제 0장 · 파일명 변경 0장). 액세서리는 이번 차수에도 **추가하지 않았습니다**(브리프 지시: 액세서리 확장 전면 중단).

## 1) `SD_SHORT_HAIRS` 문서-코드 불일치 수정 — 47 → **53종**

43차 README·CHANGELOG 는 `mixie`·`italianbob`·`braidedhalfup`·`updowave` 4종을 `SD_SHORT_HAIRS` 에 넣었다고 적었지만, 실제 `index.html` 배열은 **47종 그대로**였습니다(문서만 앞서 나간 상태). 43차 헤어 4종의 `-back.png` 실측으로 판정했습니다.

| 헤어 | 뒤 레이어 최하단 y | 뒤 레이어 픽셀 | 판정 | 근거 |
|---|---|---|---|---|
| `mixie` 믹시컷 | 243 | 4,427 | **추가** | 턱선 위에서 끝나는 숏컷 |
| `italianbob` 이탈리안 보브 | 267 | 7,124 | **추가** | 턱 길이 보브(기존 `tuckedbob` 262·`bowlbob` 263와 같은 대역) |
| `updowave` 웨이브 올림 | 263 | 4,040 | **추가** | 목덜미에서 올린 업스타일 |
| `braidedhalfup` 땋은 반묶음 | **414** | **24,923** | **제외** | 어깨 아래로 흐르는 긴 웨이브 — 이름은 반묶음이지만 실제로는 롱 |

44차 신규 4종도 같은 기준으로 판정했습니다.

| 헤어 | 뒤 레이어 최하단 y | 판정 |
|---|---|---|
| `bouffant` 부퐁 업스타일 | 224 | **추가**(올림머리) |
| `spacebun` 우주인 번 | 225 | **추가**(정수리 번) |
| `sidebun` 옆 낮은 번 | 261 | **추가**(귀 뒤 낮은 번) |
| `butterflycut` 버터플라이컷 | 277 | **제외**(어깨까지 흐르는 층진 중단발) |

- 결과: `SD_SHORT_HAIRS` **53종** — 중복 0 · 배열에 넣은 6종 모두 존재 · 잘못 들어간 항목 0.
- 이 배열은 짧은 머리에 `guest-bob-*.png`(단발 몸통)를 쓰게 하는 판정이라, **긴 머리를 넣으면 어깨머리가 잘려 보이고 짧은 머리를 빼면 긴 머리칼이 남습니다.** 그래서 `braidedhalfup` 은 문서와 달리 제외하고, 문서(README·CHANGELOG-44)를 코드에 맞췄습니다.

## 2) 신규 헤어 8종 (여 4 · 남 4) — 336×600 RGBA

| 성별 | 신규 헤어 |
|---|---|
| 여 | 버터플라이컷 `butterflycut` · 부퐁 업스타일 `bouffant` · 옆 낮은 번 `sidebun` · 우주인 번 `spacebun` |
| 남 | 아프로 테이퍼 `afrotaper` · 고집머리 `cowlick` · 사이드 언더컷 `sideundercut` · 지그재그 가르마 `zigzagpart` |

- 기존 원화(`phase18/refhd_f·m`) 화풍으로 `images --edit` 생성 → 43차와 같은 마스크·후처리 파이프라인(`build43h` + `make43` + `seal_thin_gaps`) → 저장 시 `alpha === 0` 픽셀 RGB `(0,0,0)` 완전 초기화.
- 품질 수치: 피부색 오염 **0px**(앞/뒤 8종 전부) · `alpha === 0` RGB 잔여 **0px** · 정수리 빗살 톱니 1(고집머리 3 · 우주인 번 5는 번 실루엣) · 두 눈 홍채 노출(앱 합성 8/8 캡처) · 목 구역 알파 0.
  - 턱선 끝 240~241행에만 남는 예외: 버터플라이컷 56px · 옆 낮은 번 25px(43차 이탈리안 보브 61px와 같은 수준, 목 자체는 0px).
- 제작 중 잡은 결함: ① 버터플라이컷 1차 컷은 **가운데 가르마가 정수리까지 벌어져** 정수리 위로 피부가 한 줄 보임 → 정수리를 덮는 컷으로 재생성. ② 우주인 번 1차 컷은 정수리 경계가 **빗살 톱니**로 남음 → 매끈한 밴드로 재생성. ③ 숏 멀릿 안은 43차 `mixie` 와 실루엣이 거의 같아(비교 시트 확인) **부퐁 업스타일로 교체**.
- `SD_SHORT_HAIRS` 에 `bouffant`·`sidebun`·`spacebun` 추가(위 1절).

## 3) 신규 동물 6종 (110장 → 116장 · 등록 105 → 111종)

아기 웜뱃 `wombat` · 아기 일각고래 `narwhal` · 아기 토코투칸 `toucan` · 아기 아르마딜로 `armadillo` · 아기 갈라고 `bushbaby` · 아기 문어 `octopus`

- 기존 원화 동물 화풍 레퍼런스(`p38/work/petstyle_ref.png`)로 `images --edit` 생성 → 흰 배경 제거 → 내용 크롭 → 높이 **202px** 정규화(폭 147~208px).
- 1차 생성분이 3D 렌더 느낌(부드러운 그라데이션)으로 기존 화풍과 어긋나 **픽셀 하드엣지·12색 팔레트·1px 외곽선**을 명시해 재생성했습니다. 웜뱃·갈라고·문어는 한 번 더 뽑아 픽셀 결이 가장 가까운 컷으로 확정.
- `PET_BREEDS`(src·size·note)와 `SD_PET_IMAGE_LABELS`(ImageNet 라벨 → 종) 모두 등록.

## 4) 검증 (390×844 실제 앱)

- 전수 HTTP **690개**(등록 파츠 570 + 동물 116 + `index.html`·`parts/manifest.json`·`README.md`·`CHANGELOG-44.md`) **전부 200** · 4xx/5xx **0**.
- 앱 실행: `pageerror` **0** · `console.error` **0** · 파츠 로드 실패 **0** · 요청 실패 **0**.
- 카탈로그: 여 109 + 남 92 = **ID 중복 0건** · `petBreeds` **111종** · manifest 파일 570 = 디스크 570 · 고아 파일 0 · pair(front/back) 누락 0.
- 신규 헤어 8종 앱 합성 렌더 **8/8** · 신규 동물 6종 스테이지 렌더 **6/6** · 칩 UI 정상.
- `SD_SHORT_HAIRS` **53종**(중복 0 · 6종 포함 확인 · `braidedhalfup`·`butterflycut` 제외 확인).
- 반려동물 인식 회귀: 표준 12장 **12/12** + 표준 13번째 턱시도(c7) **13/13** 유지 · 단위 34케이스 26/34 · 39차 CC 15장 6/15 — **43차와 동일**(이번 차수는 인식 코드를 건드리지 않음).
- `preview-phase44.png` — 전후/신규 비교 시트(`SD_SHORT_HAIRS` 판정표, 신규 헤어 8종 앱 렌더, 신규 동물 6종).

## 5) 델타 적용

1. `46a92cc` 사본에 이 zip 을 그대로 풉니다(기존 파일 덮어쓰기, 삭제 없음).
2. `parts/manifest.json` 이 v45 / phase 44 인지, `index.html` 의 `SD_PNG_VER`·`PET_IMG_VER` 가 `?v=20261213p45` 인지 확인합니다.
3. 삭제된 파일은 없습니다. 43차 파일명(`hair-*`, `pet-*`)은 그대로이고 새 파일만 더했습니다.
