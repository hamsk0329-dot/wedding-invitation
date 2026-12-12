# CHANGELOG 41차 — 샴 판정 분기 · 고등어/치즈태비 경계 · 누락 입력 가드 · 여/남 신규 헤어 8종 · 신규 동물 6종

기준: `98ef108` (40차 배포본) · 배포 시 이 델타를 그대로 덮으면 됩니다.

## 바뀐 파일 (26개)

| 구분 | 파일 | 내용 |
|---|---|---|
| 코드 | `index.html` | `SD_PNG_VER`·`PET_IMG_VER` → `?v=20261213p42`, `SD_PART_HAIRS` 여 4·남 4 추가, `SD_SHORT_HAIRS` 3종 추가, `PET_BREEDS` 6종 추가, `SD_PET_IMAGE_LABELS` 6종 매핑, `petBreedGuess` 샴 전용 분기·태비 경계·누락 입력 가드 |
| 문서 | `parts/manifest.json` | **v42 / phase 41**, 파츠 522장(신규 16장 등록), 노트 129개 |
| 문서 | `README.md` | 최신 기준 41차 + `0-22) 💌 41차` 절 |
| 문서 | `CHANGELOG-41.md` | 이 문서 |
| 헤어 | `parts/hair-f-pageboy-{front,back}.png` | 페이지보이 |
| 헤어 | `parts/hair-f-bubblebraid-{front,back}.png` | 버블 브레이드 |
| 헤어 | `parts/hair-f-pufftop-{front,back}.png` | 퍼프 탑 |
| 헤어 | `parts/hair-f-featherbob-{front,back}.png` | 페더 보브 |
| 헤어 | `parts/hair-m-ducktail-{front,back}.png` | 덕테일 |
| 헤어 | `parts/hair-m-brushup-{front,back}.png` | 브러시 업 |
| 헤어 | `parts/hair-m-wavycrop-{front,back}.png` | 웨이비 크롭 |
| 헤어 | `parts/hair-m-asymcurtain-{front,back}.png` | 비대칭 커튼 |
| 동물 | `pets/pet-fennec.png` | 아기 페넥여우 |
| 동물 | `pets/pet-chipmunk.png` | 아기 다람쥐 |
| 동물 | `pets/pet-sloth.png` | 아기 나무늘보 |
| 동물 | `pets/pet-chick.png` | 아기 병아리 |
| 동물 | `pets/pet-frog.png` | 아기 청개구리 |
| 동물 | `pets/pet-sugarglider.png` | 아기 슈가글라이더 |

> 기존 파츠 506장 · 기존 동물 92장은 **변경 0장**(파일 그대로). 액세서리는 이번 차수에도 **추가하지 않았습니다**(브리프 지시: 액세서리 확장 전면 중단).

## 1) `petBreedGuess` — 샴 판정 (표준 실사진 12장 11/12 → **12/12**)

판정 입력: `memory/clones/69a30d14-hamseongyeong9/pickle/2026-12-13-0227/received/1-std12-features-40.json` 의 `sdAnalyzePet_39` 특징값 12장.

| 사진 | 기대 | 40차 | 41차 | 근거 |
|---|---|---|---|---|
| d1 말티즈 | maltese | maltese | **maltese** | 유지 |
| d2 푸들(살구) | poodle | poodle | **poodle** | 유지 |
| d3 포메(오렌지) | pomeranian | pomeranian | **pomeranian** | 유지 |
| d4 코기 | corgi | corgi | **corgi** | 유지 |
| d5 골든 | retriever-golden | retriever-golden | **retriever-golden** | 유지 |
| d6 비숑 | bichon | bichon | **bichon** | 유지 |
| c1 주황 태비 | cat-tabby | cat-tabby | **cat-tabby** | 유지(경계 재조정 후에도) |
| c2 러시안블루 | cat-russian | cat-russian | **cat-russian** | 유지 |
| c3 페르시안(흰) | cat-white | cat-white | **cat-white** | 유지 |
| c4 샴 | cat-siamese | cat-tuxedo | **cat-siamese** | 크림 바탕 + 진한 포인트 |
| c5 검정 | cat-black | cat-black | **cat-black** | 유지 |
| c6 삼색 | cat-calico | cat-calico | **cat-calico** | 유지 |

샴 전용 분기(흰고양이 분기와 턱시도 분기 사이):

```
coatLum ≥ 180 · sat 0.10~0.30 · hue 15~55 · pattern ≠ calico
whiteRatio ≥ 0.15 · darkRatio 0.12~0.35
+ 덩어리로도 밝은 바탕(≥185)과 어두운 포인트(<95)가 각각 0.12 이상
→ cat-siamese
```

- 흰고양이 문턱(`sat < 0.13`)은 **건드리지 않았습니다**. c4 는 `sat 0.135` 로 0.005 차이 탈락이었지만, 문턱을 올리면 살짝 노란 흰고양이가 샴이 됩니다. 대신 '바탕이 밝고 어두운 포인트가 일부 섞인 투톤'을 봅니다.
- 회귀 확인: `cat-white`(c3·unit) · `cat-tuxedo`(unit) · `cat-calico`(c6·unit) · `cat-russian`(c2·unit) **전부 그대로**.

## 2) 고등어 ↔ 치즈태비 경계 — 색상각 + 몸통 주황 덩어리

40차는 채도 하나로 `sat ≥ 0.22` 를 열어 c1(주황 태비)을 살렸지만, 그 여파로 **회갈색·저채도 고등어**(sat 0.22~0.26 · hue 22~40)가 치즈태비로 넘어갔습니다(상대 측 일반 스윕 6/3,000).

41차 규칙:

```
warm && sat 0.22~0.45 && hue 12~34 && lum ≥ 140
  && ( hue < 22                                   // 확실한 주황(붉은 쪽)은 채도만으로
     || sat ≥ 0.26                                // 채도가 충분하면 그대로
     || !clusters.length                          // 덩어리 증거가 없으면 40차와 동일하게
     || orangeFur ≥ 0.30 )                        // 몸통에 깔린 주황 덩어리(share ≥ 0.25 · lum 110~205 · sat ≥ 0.28)
→ cat-tabby
```

- c1(주황 태비, `sat 0.239 · hue 30`)은 몸통 덩어리 `#9f856b`(share 0.59 · sat 0.33) 덕분에 **그대로 태비**.
- CC `cat1_c.jpg`(hue 19.1)는 `hue < 22` 로 **그대로 태비**.
- 1,000표본 × 8가족 스윕(시드 20261213, 40차·41차 같은 표본):

| 가족 | 40차 `cat-tabby` | 41차 `cat-tabby` | 되돌림(고등어로) |
|---|---|---|---|
| 회갈색 고등어 | 460 | **334** | 126 |
| 회갈색 고등어(저채도) | 231 | **96** | 135 |
| 황갈 고등어(모래빛) | 311 | **104** | 207 |
| 고등어(채도 상단) | 474 | **339** | 135 |
| **고등어 4가족 합계** | **1,476** | **873** | **603** |
| 주황 태비 | 998 | **993** | 5 |
| 주황 태비(저채도) | 844 | **815** | 29 |
| 주황 태비(붉은 색상각) | 999 | **999** | 0 |
| 주황 태비(노란 색상각) | 997 | **991** | 6 |
| **주황 태비 4가족 합계** | **3,838** | **3,798** | **40** |

→ 고등어 쪽은 603건이 제자리로 돌아왔고, 주황 태비는 40건(1.0%)만 경계 밖으로 나갔습니다(채도 0.22~0.26 이면서 몸통 주황 덩어리가 없는, 사람 눈에도 회갈색인 표본).

## 3) `clusters`/`midRatio` 누락 입력 가드

상대 측 단위 세트에는 `clusters`·`midRatio` 없이 들어오는 합성 입력(토끼·코기 등)이 있습니다. 40차의 새 잣대는 없는 값을 `0.30` 기본값으로 읽어 판정을 흔들었습니다.

- `clusters`: `Array.isArray` + `share` 가 숫자인 항목만 사용. 없으면 `cl = []`.
- `midRatio`: 없으면 덩어리로 추정 — `중간 밝기(95~205) 덩어리 비율 + (1 − 덩어리 합)`(덩어리로 설명되지 않는 픽셀은 중간 밝기일 수 있음). 덩어리도 없으면 `midKnown=false` 로 두고 **게이트를 열지 않습니다**.
  - `pureWhiteFur`: mid 증거가 없으면 아주 흰 털(`whiteRatio ≥ 0.45`)만 인정
  - 포메 `midRatio ≥ 0.65` 게이트: 증거가 있을 때만 적용
- `brightFur`: 덩어리 증거가 없으면 `whiteRatio` 로 대신(기존 0 은 흰 강아지를 코기로 떨어뜨렸습니다).
- 비숑: 덩어리가 없는 입력에 한해 대표색(밝은 회백 `sat ≤ 0.22` + 어두운 그늘 0.10~0.32)으로 판정하는 대체 경로 추가.

검증(61건: 단위 34 · 표준 12 · CC 15):

| 입력 | 40차 판정 불일치 | 41차 판정 불일치 |
|---|---|---|
| `midRatio`만 제거 | 2건 (d1 말티즈→비글, d3 포메→푸들) | **0건** |
| `clusters`만 제거 | 0건 | **0건** |
| 둘 다 제거 | 7건 | 7건 (구성 개선: d1·d6 해결, 비숑 단위·미어캣·포메는 새로 갈라짐) |

- `midRatio`만 빠진 입력(상대 측 단위 세트가 이 경우입니다)은 **완전히 동일한 판정**이 나옵니다.
- `clusters`까지 둘 다 없는 입력은 대표색·보조색만 남아, 흰 강아지 2건(말티즈→코기·비글)과 금빛 개 2건(골든→보더콜리·닥스훈트)이 원래 판정과 달라집니다(40차와 같은 4건). 실제 `sdAnalyzePet`은 항상 `clusters`·`midRatio`를 내므로 실사용 경로에는 없습니다.

3,000표본 스윕(가족별 500, '특징값 전체'와 'clusters+midRatio 제거' 판정이 갈라지는 수):

| 가족 | 40차 | 41차 |
|---|---|---|
| 코기 | 412 | **47** (남은 47건은 전체 특징값으로도 포메/푸들인 저대비 표본) |
| 말티즈 | 6 | **0** |
| 토끼(앉음) | 0 | **0** |
| 토끼(누움) | 0 | **0** |
| 태비 고양이 | 0 | **0** |
| 턱시도 고양이 | 0 | **0** |

## 4) 여자 헤어 4종 · 남자 헤어 4종 신규 (`parts/hair-*-{front,back}.png` 16장)

| 성별 | id | 이름 | 특징 |
|---|---|---|---|
| 여 | `pageboy` | 페이지보이 | 1950년대 안쪽으로 말린 턱 길이 단발 + 일자 앞머리 |
| 여 | `bubblebraid` | 버블 브레이드 | 목덜미로 늘어뜨린 마디진 땋은 머리 |
| 여 | `pufftop` | 퍼프 탑 | 정수리를 부풀린 퍼프 업스타일 + 낮게 감은 롤 |
| 여 | `featherbob` | 페더 보브 | 층진 깃털 끝이 바깥으로 뻗은 보브 + 깃 앞머리 |
| 남 | `ducktail` | 덕테일 | 1950년대 포마드, 뒤통수 오리꼬리 |
| 남 | `brushup` | 브러시 업 | 앞머리를 위로 쓸어 올린 짧은 컷 |
| 남 | `wavycrop` | 웨이비 크롭 | 잔물결이 흐르는 짧은 크롭 |
| 남 | `asymcurtain` | 비대칭 커튼 | 깊은 옆 가르마, 한쪽만 길게 흐르는 커튼 |

- 336×600 RGBA · 기존 원화(`phase18/refhd_f/m.png`)를 `images --edit`으로 생성 → 35차 마스크 파이프라인(`hairmask35` + 정규화)으로 앞/뒤 분리 → 앱 레이어 순서(`hair-back` → base → `hair-front`).
- QA(`p41/work/qa41.py`): 8종 모두 **336×600 RGBA**, 목 구역 알파 **앞/뒤 0px**, 피부색 오염 **0px**, 정수리 빗살 톱니 **1**, **홍채 하단 침범 0px**(두 눈 모두 노출).
- 마스크가 남긴 1~200px 먼지 덩어리(턱 아래·어깨 위에 떠 있는 조각)를 제거했습니다(부위당 0~167개).

## 5) 신규 동물 6종 (`pets/pet-*.png`, 높이 202px 정규화)

| id | 이름 | 크기(px) | 특징 |
|---|---|---|---|
| `fennec` | 아기 페넥여우 | 179×202 | 모래빛 털 · 아주 큰 귀 · 가는 주둥이 |
| `chipmunk` | 아기 다람쥐 | 197×202 | 갈색 털 · 등 세 줄무늬 · 복슬 꼬리 |
| `sloth` | 아기 나무늘보 | 153×202 | 회갈색 털 · 크림 얼굴 · 긴 팔 |
| `chick` | 아기 병아리 | 163×202 | 노란 솜털 · 주황 부리 · 머리 술 |
| `frog` | 아기 청개구리 | 203×202 | 초록 피부 · 큰 눈 · 크림 배 |
| `sugarglider` | 아기 슈가글라이더 | 195×202 | 회색 털 · 눈 위 검은 줄 · 크림 배 |

- 기존 원화 동물을 화풍 레퍼런스로 `images --edit` 생성 → 흰 배경 제거 → 높이 **202px** 정규화. 동물 PNG 92장 → **98장**, 목록 등록 87종 → **93종**.
- `SD_PET_IMAGE_LABELS` 매핑 추가: `fennec`/`fennec fox`, `chipmunk`/`ground squirrel`, `sloth`/`three-toed sloth`, `chick`/`baby chick`, `frog`/`tree frog`/`bullfrog`, `sugar glider`/`sugarglider`/`petaurus`.

## 6) 검증 요약

- **전수 HTTP 확인: 파츠 522장 + 동물 98장 = 620장 전부 200(실패 0)** · manifest 목록 ↔ 디스크 **1:1**(522/522, 미등록 0).
- Playwright `390×844`: 콘솔/페이지 에러 **0건** · 4xx/5xx **0건** · `SD_PNG_FAILED` 빈 배열 · 신규 헤어 8종 앱 합성 렌더 + 신규 동물 6종 스테이지 렌더 확인 · 커스터마이저 "헤어 퍼프 탑 96/97" 표기 확인.
- `petBreedGuess`: 표준 실사진 12장 **11/12 → 12/12** · 단위 34케이스 **26/34 유지** · CC 15장 **6/15 유지** · **회귀 0건**(맞던 판정이 틀려진 케이스 없음).

## 남은 위험

- 단위 34케이스 중 8건은 39차부터 이어져 온 기존 오판입니다(`poodle-apricot`·`corgi-orange-white` 2건은 40차에 더 정확해진 판정이라 기대값이 낡았고, `shitzu`·`aussie`·`mainecoon`·`guineapig`·`meerkat`·`ferret` 6건은 아직 오판). 이번 차수 범위 밖이라 손대지 않았습니다.
- CC 실사진 9장(코기 4장 등)은 픽셀만으로는 짧은 다리·긴 몸을 볼 수 없어 여전히 오판입니다. 실사용에서는 AI 라벨이 우선입니다.
- `clusters`·`midRatio`가 **둘 다** 없는 입력에서는 대표색만 남아 흰 강아지·금빛 개 일부가 원래 판정과 달라질 수 있습니다(4건). 실제 `sdAnalyzePet`은 항상 덩어리를 내므로 실사용 경로에는 없습니다.
- `SD_PNG_VER` 를 p42로 올려 **기존 파츠 522장도 재다운로드**됩니다(37~40차와 같은 트레이드오프).
