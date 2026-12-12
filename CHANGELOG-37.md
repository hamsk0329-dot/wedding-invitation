# CHANGELOG 37차 — 토끼 인식 보완 · 여/남 신규 헤어 8종 · 신규 동물 6종

기준: `dbb4466` (36차 배포본) · 배포 시 이 델타를 그대로 덮으면 됩니다.

## 바뀐 파일 (26개)

| 구분 | 파일 | 내용 |
|---|---|---|
| 코드 | `index.html` | `SD_PNG_VER`·`PET_IMG_VER` → `?v=20261212p38`, `SD_PART_HAIRS` 여 4·남 4 추가, `PET_BREEDS` 6종 추가, `SD_PET_IMAGE_LABELS` 6종 매핑, `petBreedGuess` 토끼 분기 보완 |
| 문서 | `parts/manifest.json` | **v38 / phase 37**, 파츠 458장(신규 16장 등록) |
| 문서 | `README.md` | 최신 기준 37차 + `0-18) 💌 37차` 절 |
| 헤어 | `parts/hair-f-hollywood-{front,back}.png` | 할리우드 웨이브 |
| 헤어 | `parts/hair-f-waterfall-{front,back}.png` | 폭포 땋은머리 |
| 헤어 | `parts/hair-f-shortshag-{front,back}.png` | 숏 샤기컷 |
| 헤어 | `parts/hair-f-crescentbob-{front,back}.png` | 초승달 앞머리 단발 |
| 헤어 | `parts/hair-m-broccoli-{front,back}.png` | 브로콜리 펌 |
| 헤어 | `parts/hair-m-hardpart-{front,back}.png` | 하드 가르마 |
| 헤어 | `parts/hair-m-fauxhawk-{front,back}.png` | 소프트 폭스호크 |
| 헤어 | `parts/hair-m-beachwave-{front,back}.png` | 비치 웨이브 |
| 동물 | `pets/pet-shitzu.png` | 시츄 |
| 동물 | `pets/pet-aussie.png` | 오스트레일리안 셰퍼드 |
| 동물 | `pets/pet-mainecoon.png` | 메인쿤 |
| 동물 | `pets/pet-guineapig.png` | 기니피그 |
| 동물 | `pets/pet-meerkat.png` | 미어캣 |
| 동물 | `pets/pet-ferret.png` | 페럿 |

> 기존 파츠 442장 · 기존 동물 68장은 **변경 0장**(파일 그대로).

## 토끼(bunny) 인식 보완 요약

- 문제: 귀가 솟은 견종이 `earRise ≥ 0.30` 만 넘으면 토끼로 판정(상대 스윕에서 진돗개 17건·보더콜리 15건).
- 조치: `earRise ≥ 0.42` + `dip ≥ 0.30·headH` + `sharp ≥ 4.5` + `bodyAspect ≤ 0.95` + `dark < 0.28` + 밝은 털 조건. 아주 하얀 털은 `earRise ≥ 0.33` 완화 조건을 따로 둠.
- AI 라벨(`wood rabbit`/`hare`/`angora` → bunny) 경로는 그대로.

## 검증

- 파츠 326장 로딩 실패 0 · 동물 PNG 74장 HTTP 200 · 4xx/5xx 0건 · 콘솔/페이지 에러 0건 (Playwright 390×844).
- `petBreedGuess` 34케이스: 36차 대표 28케이스 + 신규 동물 6케이스 **판정 변화 0건**.
- 무작위 스윕(진돗개/보더콜리/토끼 각 1,000조합): 수정 전 bunny 오탐 313/163 → 수정 후 **0/0**.
- 신규 헤어 8종: 336×600 RGBA · `-back` 목 구역 알파 0 · 정수리 빗살 띠 0 · 앱 합성 렌더 확인.
