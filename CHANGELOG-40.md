# CHANGELOG 40차 — 강아지 12종 판정 보완 · 누운 토끼 재현율 · 여/남 신규 헤어 8종 · 신규 동물 6종

기준: `95140a3` (39차 배포본) · 배포 시 이 델타를 그대로 덮으면 됩니다.

## 바뀐 파일 (26개)

| 구분 | 파일 | 내용 |
|---|---|---|
| 코드 | `index.html` | `SD_PNG_VER`·`PET_IMG_VER` → `?v=20261213p41`, `SD_PART_HAIRS` 여 4·남 4 추가, `SD_SHORT_HAIRS` 4종 추가, `PET_BREEDS` 6종 추가, `SD_PET_IMAGE_LABELS` 6종 매핑, `petBreedGuess` 강아지 분기 보완(`tanFur`·`pureWhiteFur`·`whiteChest`·`hue`), 주황 태비 경계 완화, 누운 토끼 구제 분기 |
| 문서 | `parts/manifest.json` | **v41 / phase 40**, 파츠 506장(신규 16장 등록) |
| 문서 | `README.md` | 최신 기준 40차 + `0-21) 💌 40차` 절 |
| 문서 | `CHANGELOG-40.md` | 이 문서 |
| 헤어 | `parts/hair-f-fingerwave-{front,back}.png` | 빈티지 핑거웨이브 |
| 헤어 | `parts/hair-f-shagcurl-{front,back}.png` | 셔글 컬 숏 |
| 헤어 | `parts/hair-f-honeycombbun-{front,back}.png` | 허니컴 번 |
| 헤어 | `parts/hair-f-csidepixie-{front,back}.png` | C컬 픽시 |
| 헤어 | `parts/hair-m-crimpshort-{front,back}.png` | 크림프 숏 |
| 헤어 | `parts/hair-m-curlyfringe-{front,back}.png` | 컬리 프린지 |
| 헤어 | `parts/hair-m-curtaincurl-{front,back}.png` | 커튼 컬 |
| 헤어 | `parts/hair-m-bobcurl-{front,back}.png` | 보브 컬 |
| 동물 | `pets/pet-koala.png` | 아기 코알라 |
| 동물 | `pets/pet-panda.png` | 아기 판다 |
| 동물 | `pets/pet-tiger.png` | 아기 호랑이 |
| 동물 | `pets/pet-fawn.png` | 아기 사슴 |
| 동물 | `pets/pet-piglet.png` | 아기 돼지 |
| 동물 | `pets/pet-lamb.png` | 아기 양 |

> 기존 파츠 490장 · 기존 동물 86장은 **변경 0장**(파일 그대로). 액세서리는 이번 차수에도 **추가하지 않았습니다**(브리프 지시: 액세서리 확장 전면 중단).

## 1) 상대 측 표준 실사진 12장 (39차 기준 특징값) 판정

입력: `memory/clones/69a30d14-hamseongyeong9/pickle/2026-12-13-0148/received/1-std12-features.json`
(12장의 `sdAnalyzePet` 특징값 + 39차 판정 결과를 그대로 받아 같은 벡터로 재판정)

| 사진 | 기대 | 39차 | 40차 | 근거(40차가 새로 본 것) |
|---|---|---|---|---|
| d1 말티즈 | maltese | beagle | **maltese** | `whiteRatio 0.615`·`midRatio 0.009`·`tanFur 0` → 참흰 장모(`pureWhiteFur`) |
| d2 푸들(살구) | poodle | retriever-golden | **poodle** | `hue 27.9`(골든 23.2) + 곱슬 결 `edge 16.9` |
| d3 포메(오렌지) | pomeranian | poodle | **pomeranian** | `contrast 86.9`·`midRatio 0.789`·`sat 0.475` (푸들 대비 134) |
| d4 코기 | corgi | corgi | **corgi** | 유지 + 귀 미검출 변형에서도 코기(아래 3항) |
| d5 골든 | retriever-golden | retriever-golden | **retriever-golden** | 유지 (`hue 23.2 ≤ 24.5`) |
| d6 비숑 | bichon | corgi | **bichon** | 밝은 무채색 겉털 `brightFur 0.43` + 크림 그늘 `tanFur 0.36` |
| c1 주황 태비 | cat-tabby | cat-mackerel | **cat-tabby** | `sat 0.239`·`hue 30` — 0.26 문턱 완화 |
| c2 러시안블루 | cat-russian | cat-russian | **cat-russian** | 유지 |
| c3 페르시안(흰) | cat-white | cat-white | **cat-white** | 유지 |
| c4 샴 | cat-siamese | cat-tuxedo | cat-tuxedo | 남은 1건 — 아래 '남은 위험' 참고 |
| c5 검정 | cat-black | cat-black | **cat-black** | 유지 |
| c6 삼색 | cat-calico | cat-calico | **cat-calico** | 유지 |

**12장 정답 6 → 11장** (강아지 **2/6 → 6/6**, 고양이 4/6 → 5/6). 브리프가 지목한 4건(말티즈→비글·푸들→골든·포메→푸들·비숑→코기)이 모두 해소됐습니다.

## 2) `petBreedGuess` 강아지 분기 — 새로 넣은 잣대

| 잣대 | 정의 | 쓰는 곳 |
|---|---|---|
| `tanFur` | 채도 ≥ 0.28·중간 밝기(95~225) 덩어리 비율 | 비숑의 크림 그늘 vs 순백 말티즈 구분 |
| `pureWhiteFur` | `whiteRatio ≥ 0.30` + `midRatio < 0.20` + `tanFur < 0.10` | 비글(삼색) 분기 진입 차단, 참흰 장모 = 말티즈 |
| `whiteChest` | `brightFur ≥ 0.12` (밝은 무채색 덩어리) + 귀 안 섬 | 흰 가슴이 있는 따뜻한 털 = 코기 (귀 미검출 시 골든 오인 방지) |
| `hue` 경계 | 골든 ≤ 24.5 / 살구빛 푸들 25~42 | 골든리트리버 vs 살구빛 푸들 |
| 참흰 털의 `edge` 경계 | ≥ 14 = 곱슬(비숑), < 14 = 실키(말티즈) | 순백 동물 둘의 구분 |

- **말티즈→비글**: 어두운 쿠션 배경이 `darkRatio 0.374`·`darkFur 0.37` 로 세어져 '삼색 무늬' 분기에 들어갔습니다. `pureWhiteFur` 면 비글 분기를 건너뛰고, 흰 강아지 분기에서 곱슬(비숑)보다 먼저 '실키 참흰 = 말티즈'로 봅니다.
- **푸들→골든**: `coatLum 158.5`·`coatSat 0.357` 이 골든(`159.9`/`0.37`)과 사실상 같습니다. 남은 차이는 색상각(27.9 vs 23.2)과 곱슬 결(16.9 vs 24.5)뿐 → `hue ≤ 24.5` 는 골든, `hue 25~42 + edge 14~21 + dark < 0.35` 는 푸들. 들풀로 `edge` 가 27 이상 부푼 사진은 곱슬로 보지 않습니다.
- **포메→푸들**: `sat 0.475` 가 0.40 분기에 들어가 '대비 낮음 = 푸들'에 먹혔습니다. 포메는 세 톤 오렌지가 고르게 깔려 `contrast 86.9`·`midRatio 0.789` → `contrast < 95 + midRatio ≥ 0.65` 면 포메라니안.
- **비숑→코기**: `whiteRatio 0.022` 라 39차의 흰 강아지 분기(≥ 0.06)에 못 들어가 마지막 '따뜻한 갈색 = 코기'로 떨어졌습니다. 대표색 채도 대신 겉털 덩어리(`brightFur ≥ 0.40` + `tanFur 0.15~0.42` + 늘어진 귀)로 비숑 판정.
- **코기→골든 여지**: d4 코기는 `sharp 6.5` 로 잡혀 코기였지만, 귀 검출이 빠지면 `sat 0.331` → '금빛 = 골든'으로 넘어갈 수 있었습니다. 흰 가슴 덩어리(`brightFur 0.17`)를 보는 `whiteChest` 조건을 코기 분기 앞에 넣어, 귀 미검출·귀 절반 변형에서도 코기로 유지됩니다(변형 3케이스 확인).

## 3) 누운 토끼(`bunny`) 재현율 보완

39차에서 `earRise` 를 0.48로 올려 진돗개·보더콜리 오탐을 줄인 대신 누운 토끼가 빠졌습니다. **귀 길이 문턱을 다시 낮추면 오탐이 바로 늘어나므로**(아래 스윕), 형태 증거가 아주 뚜렷할 때만 여는 별도 분기를 넣었습니다.

```
넓은 자세(0.95 < bodyAspect ≤ 1.15) + twoEars
+ sharpEar ≥ 7.0            (귀끝이 아주 뾰족)
+ dip ≥ 0.32 × headH        (두 귀 사이 골이 깊다)
+ lum > 185 · sat < 0.16 · white ≥ 0.30 · dark < 0.15   (밝고 검은 기 없는 털)
+ earRise ≥ 0.36
→ bunny ("누운 자세 · 아주 뾰족하고 긴 두 귀")
```

- 3,000조합 스윕(39차와 같은 시드 20261212 · 같은 생성 순서):

| 가족 | 39차 | 40차 |
|---|---|---|
| 진돗개→토끼 | 2 | **2** |
| 보더콜리→토끼 | 0 | **0** |
| 진돗개 Stress(귀 0.42~0.58) | 580 | **580** |
| 보더콜리 Stress | 188 | **188** |
| 진돗개 Wide(0.30~0.52) | 165 | **165** |
| 보더콜리 Wide | 56 | **56** |
| 토끼(앉음) | 755 | **773** |
| 토끼(누움) | 350 | **393** |
| 토끼(어중간 자세) | 146 | **239** |

→ **견종 6가족 6,000표본 오탐 증가 0건**에서 누운 토끼 +43건, 앉은 토끼 +18건, 어중간 자세 +93건을 되살렸습니다.

## 4) 여자 헤어 4종 · 남자 헤어 4종 신규

| 성별 | id | 이름 | 특징 |
|---|---|---|---|
| 여 | `fingerwave` | 빈티지 핑거웨이브 | 1930년대식 광택 물결을 두상에 붙인 턱 길이 웨이브 |
| 여 | `shagcurl` | 셔글 컬 숏 | 볼·턱선에서 층이 살아 있는 짧은 곱슬 셔그 |
| 여 | `honeycombbun` | 허니컴 번 | 뒤통수에 그물처럼 짜 올린 올림머리 |
| 여 | `csidepixie` | C컬 픽시 | 아주 짧은 픽시 + 한 갈래 긴 C컬 옆머리 |
| 남 | `crimpshort` | 크림프 숏 | 잔물결 텍스처의 짧은 층 |
| 남 | `curlyfringe` | 컬리 프린지 | 이마를 덮는 부드러운 링클 앞머리 |
| 남 | `curtaincurl` | 커튼 컬 | 가운데 가르마 미디엄 커튼, 끝이 바깥으로 말림 |
| 남 | `bobcurl` | 보브 컬 | 턱 길이 보브 + 잔컬 |

- 336×600 RGBA · 기존 원화(`phase18/refhd_f/m.png`)를 `images --edit`으로 다시 그려 35차 마스크 파이프라인(`hairmask35` + 정규화)으로 앞/뒤 분리.
- QA(`p40/work/qa40.json`): 8종 모두 **336×600 RGBA**, 목 구역 알파 **앞/뒤 모두 0px**, 정수리 빗살 톱니 **1**(`curtaincurl` 은 가운데 가르마 V자 3), 피부색 오염 **0~1px**, 홍채 하단 침범 **0~2px**(`bobcurl` 은 바깥 눈꼬리만 스침) — 앱 렌더에서 두 눈 모두 보입니다.

## 5) 신규 동물 6종 (`pets/pet-*.png`, 높이 202px 정규화)

| id | 이름 | 크기(px) | 특징 |
|---|---|---|---|
| `koala` | 아기 코알라 | 227×202 | 회색 솜털 · 큰 털 귀 · 동그란 코 |
| `panda` | 아기 판다 | 164×202 | 흰 털 · 검은 눈가 · 검은 귀 |
| `tiger` | 아기 호랑이 | 173×202 | 주황 털 · 줄무늬 · 크림 배 |
| `fawn` | 아기 사슴 | 173×202 | 연갈색 털 · 흰 점 · 어린 뿔 |
| `piglet` | 아기 돼지 | 169×202 | 분홍 털 · 동그란 코 · 말린 꼬리 |
| `lamb` | 아기 양 | 197×202 | 크림 양털 · 옆으로 처진 귀 |

- 기존 원화 동물 5종을 화풍 레퍼런스로 `images --edit` 생성 → 흰 배경 제거 → 높이 **202px** 정규화(폭 164~227px). 동물 PNG 86장 → **92장**, 목록 등록 81종 → **87종**.
- `SD_PET_IMAGE_LABELS` 매핑 추가: `koala`/`phascolarctos`, `giant panda`/`panda`, `tiger`/`tiger cub`, `deer`/`fawn`/`elk`/`hartebeest`, `pig`/`piglet`/`hog`/`swine`, `sheep`/`lamb`/`ram`/`bighorn`.

## 6) 검증 요약

- **전수 HTTP 확인: 파츠 506장 + 동물 92장 = 598장 전부 200(실패 0)** · manifest 목록 ↔ 디스크 1:1.
- Playwright `390×844`: 콘솔/페이지 에러 **0건** · 4xx/5xx **0건** · `SD_PNG_FAILED` 빈 배열 · 신규 헤어 8종 앱 합성 렌더 + 신규 동물 6종 스테이지 렌더 확인 · 커스터마이저 "헤어 허니컴 번 92/93" 표기 확인.
- `petBreedGuess` 단위 34케이스: **26/34 유지 · 회귀 0건**(맞던 판정이 틀려진 케이스 없음).
- 39차 공개 CC 실사진 15장(강아지 12·고양이 3): 5 → **6장**(회귀 0).
- 변형 케이스(코기 귀 미검출·귀 절반, 골든 귀 미검출, 푸들 밝은 조명·낮은 대비, 포메 채도 상향, 말티즈 밝은 배경, 비숑 정면 앉음): **10케이스 중 10케이스 기대 유지**.

## 남은 위험

- **샴(c4)** 은 여전히 `cat-tuxedo` — 크림 몸 + 진한 포인트를 '검정 털 + 흰 가슴'으로 읽습니다. 고양이 분기를 손대지 않기로 한 이번 차수 범위 밖입니다.
- CC 코기 사진 4장은 여전히 시바·골든·진돗개로 갑니다(픽셀만으로 짧은 다리·긴 몸을 못 봄). 실사용에서는 AI 라벨이 우선입니다.
- `SD_PNG_VER` 를 p41로 올려 **기존 파츠 506장도 재다운로드**됩니다(37~39차와 같은 트레이드오프).
