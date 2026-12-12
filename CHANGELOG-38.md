# CHANGELOG 38차 — 토끼 '누운 자세' 인식 보완 · 여/남 신규 헤어 8종 · 신규 동물 6종

기준: `b4767bb` (37차 배포본) · 배포 시 이 델타를 그대로 덮으면 됩니다.

## 바뀐 파일 (26개)

| 구분 | 파일 | 내용 |
|---|---|---|
| 코드 | `index.html` | `SD_PNG_VER`·`PET_IMG_VER` → `?v=20261212p39`, `SD_PART_HAIRS` 여 4·남 4 추가, `PET_BREEDS` 6종 추가, `SD_PET_IMAGE_LABELS` 6종 매핑, `petBreedGuess` 토끼 분기(누운 자세) 보완 |
| 문서 | `parts/manifest.json` | **v39 / phase 38**, 파츠 474장(신규 16장 등록) |
| 문서 | `README.md` | 최신 기준 38차 + `0-19) 💌 38차` 절 |
| 헤어 | `parts/hair-f-afro-{front,back}.png` | 아프로 볼륨 |
| 헤어 | `parts/hair-f-crimp-{front,back}.png` | 크림프 웨이브 |
| 헤어 | `parts/hair-f-victoryroll-{front,back}.png` | 빅토리롤 업스타일 |
| 헤어 | `parts/hair-f-spikepunk-{front,back}.png` | 펑크 스파이크 |
| 헤어 | `parts/hair-m-flattop-{front,back}.png` | 플랫탑 |
| 헤어 | `parts/hair-m-cornrows-{front,back}.png` | 코른로우 |
| 헤어 | `parts/hair-m-longstraight-{front,back}.png` | 센터 장발 |
| 헤어 | `parts/hair-m-dreads-{front,back}.png` | 숏 드레드 |
| 동물 | `pets/pet-chinchilla.png` | 친칠라 |
| 동물 | `pets/pet-squirrel.png` | 다람쥐 |
| 동물 | `pets/pet-capybara.png` | 카피바라 |
| 동물 | `pets/pet-duckling.png` | 오리 새끼 |
| 동물 | `pets/pet-turtle.png` | 아기 거북 |
| 동물 | `pets/pet-penguin.png` | 아기 펭귄 |

> 기존 파츠 458장 · 기존 동물 74장은 **변경 0장**(파일 그대로). 액세서리는 이번 차수에 **추가하지 않았습니다**(브리프 지시).

## 토끼(bunny) '누운 자세' 인식 보완 요약

- 문제: 37차의 `bodyAspect ≤ 0.95` 조건 때문에 옆으로 길게 엎드린 토끼가 형태 경로에서 빠졌습니다.
- 조치: 몸통을 `bodyAspect ≤ 1.15` 로 넓히고, 넓은 자세(`0.95 < bodyAspect ≤ 1.15`)는 `earRise ≥ 0.45` · `dip ≥ 0.32·headH` · `sharp ≥ 5.0` 로 더 조였습니다. 앉은 자세는 37차 그대로(`0.42` / `0.30` / `4.5`). 아주 하얀 털 완화 분기는 넓은 자세에서 `earRise ≥ 0.38`.
- AI 라벨(`wood rabbit`/`hare`/`angora` → bunny) 경로는 그대로.

## 검증

- Playwright 390×844(`b4767bb` 사본 및 델타 적용본 양쪽): 앱이 요청한 파츠 343건 로딩 실패 0 · 4xx/5xx 0건 · 콘솔/페이지 에러 0건. 전수 HTTP 확인 **파츠 474장 + 동물 80장 = 554장 전부 200**(실패 0).
- `petBreedGuess` 34케이스: **판정 변화 0건**(회귀 0).
- 무작위 스윕 3,000조합(진돗개·보더콜리·토끼 각 1,000, 시드 20261212): `진돗개→토끼` 2 → 2건 · `보더콜리→토끼` 0 → 0건(오탐 증가 0) · 토끼 판정 672 → 775건, 누운 자세 12 → 424건.
- 신규 헤어 8종: 336×600 RGBA · `-back` 목 구역 알파 0px(아프로·크림프는 턱 바로 아래 2행에 12px) · 정수리 빗살 띠 0 · 얼굴 위 떠 있는 머리카락 조각 0 · 앱 합성 렌더 확인.
