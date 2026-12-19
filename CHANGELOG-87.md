# CHANGELOG 87차 — 하객 말풍선 위치 수정 · 포메라니안 모색 변이/사모예드 오인식 수정 · 셀카 헤어 인식 개선 (최종 통합, 기준 라이브 `b178a36` / p94)

기준: 라이브 **`b178a36`** (p94 · manifest v94 · 파츠 794장) 위 최종 통합 작업본 `/workspace/p87_release/`.
**1.7등신 비율 조정은 제외** — 함선경 님 최종 확정에 따라 기존 `b178a36`의 2등신(2.91등신 파츠 480×600 그대로) 비율을 유지한다.
파츠 PNG **변경 0장** (794장 그대로), `parts/manifest.json` 은 **버전·노트만 v95 로 갱신**(파츠 목록·경로 변경 0).
캐시 버스터 `SD_PNG_VER = "?v=20261219p94"` → **`"?v=20261219p95"`**.
변경 파일(4개): **`index.html` · `parts/manifest.json` · `README.md` · `CHANGELOG-87.md`(신규)** — 델타 `wedding-invitation-phase87-delta.zip`.

---

## 0. 이번 87차의 범위 (3건만)

1. **하객 말풍선 위치 수정** — 고정값 `GUEST_BUBBLE_LIFT = 88` 제거 → 실제 그려지는 머리 꼭대기 기준 **+10px 위**에 말풍선 꼬리 끝이 뜨도록 `guestBubbleY` 재작성 (2등신 `GUEST_MAP_SCALE 4.06` · 235.5px 기준)
2. **강아지 포메라니안 모색 변이(화이트·블랙탄·오렌지) & 사모예드 오인식 수정** — `p87_detect`의 반려동물 파트
3. **셀카 헤어 인식 개선** — `p87_detect`의 `sdHairMetricsFull` 파트 (첨부 오류 사진 `short · csidepixie` → **`long · tucklong`**)

**포함하지 않은 것 (1.7등신 변경 0건)**: `sdChibi17Warp` · `sdCouple17Warp` · `SD_CHIBI17`/`SD_COUPLE17` 워프 테이블 · `COUPLE_FEET_RATIO`/`COUPLE_ANCHOR` 변경 · 단체사진 5명/132/120 변경 · 하객 히트박스(±64×210) 변경 · `sdExprGeom` 변경 · `sdChibiDescribe(cv, chinOverride)` 변경. 모두 `b178a36` 그대로다.

---

## 1. 하객 말풍선 위치 수정 (`index.html` 4447–4500 · 호출부 4757·4812·4814)

### 1-1. 원인
- 86차에서 하객을 1.25배 키우며 말풍선도 `GUEST_BUBBLE_LIFT` 70 → **88** 로 함께 키웠지만, 하객 스프라이트 전체 높이는 `58 × GUEST_MAP_SCALE(4.06)` = **235.48 논리 px**이고 머리 꼭대기(실측 알파 최상단 `_chibiMeta.body.y0`)는 y0 ≈ 66~77/600 (표준 머리 66 · bixie 77 · 파티햇 32)이다.
- 꼬리 끝은 `drawSpeechBubble8Bit(x, y)` 의 `y − 64` (`fillRect(tailX-3, by+27, 6, 5)` → `by+32 = y−64`).
- 종전 `guestBubbleY(y) = y − 88` → 꼬리 끝 `y − 152` = 머리 꼭대기(`y − 209.4`, y0=66)보다 **57.4px 아래** → 눈·코·입(얼굴 한가운데)을 덮었다.

### 1-2. 수정 내용

| 항목 | 전 (`b178a36`) | 후 (87차) |
|---|---|---|
| 상수 | `GUEST_BUBBLE_LIFT = 88` (고정) | **제거** · `GUEST_SPRITE_H = 58 × GUEST_MAP_SCALE`(235.48) · `GUEST_BUBBLE_TAIL = 64` · `GUEST_BUBBLE_GAP = 10` |
| `guestBubbleY(actorY, bob, cfg)` | `actorY + bob − 88` | `headTopY − 10 + 64` (반올림) · `headTopY = actorY + bob − GUEST_SPRITE_H × (1 − topFrac)` |
| `topFrac` | — | 스프라이트의 **실측 `_chibiMeta.body.y0`** → `(y0 + 0.5) / spriteH`. 메타가 없으면(레거시 원화 등) 알파 > 12 최상단 픽셀을 한 번 훑어 `SD_GUEST_TOP_CACHE`(WeakMap)에 캐시. 실측 실패 시에만 `GUEST_HEAD_TOP_FALLBACK_Y0 = 66` |
| 호출부 | `guestBubbleY(a.y, reactBob)` / `guestBubbleY(a.y)` | 3곳 모두 `a.guest.avatar` 전달 — 반응 말풍선(4757) · 선택 말풍선(4812) · 주기 말풍선(4814) |
| 꼬리 끝 위치 | `actorY − 152` (머리 꼭대기 −57.4px) | **머리 꼭대기 +10px 위** (반올림 오차 ±0.5px) |
| 신랑·신부 말풍선 | `COUPLE_BUBBLE_ANCHOR = 59` | **변경 없음** (같은 앵커 59) |
| 버찌 말풍선 | `beozziBubbleY` (꼬리 끝 = 머리 위 7px) | **변경 없음** |

### 1-3. 실측 (390×844 DPR2 · 라이브 방명록 GET + 가상 하객 메모리 주입 · DB 쓰기 0)

| 대상 | 스프라이트 y0 | 머리 꼭대기 (actor y=1000) | BEFORE 꼬리 끝 (gap) | AFTER 꼬리 끝 (gap) | 얼굴 가림 |
|---|---:|---:|---:|---:|---:|
| **기존 '아앙'** (라이브 id 20 · bixie · f-setup · 반려견 사모예드 '체리') | 77 | 794.9 | 848 (**−53.1px**) | **785 (+9.9px)** | BEFORE 53.1px → **AFTER 0** |
| 가상 하객 '민지' (long · f-dress · heart) | 66 | 790.6 | 848 (−57.4px) | **781 (+9.6px)** | BEFORE 57.4px → **AFTER 0** |
| 가상 하객 '예린' (wavybob · partyhat) | 32 | 657.3 | 728 (−70.7px) | **647 (+10.3px)** | 모자 높이만큼 자동 상승 |
| `guestBubbleY(1000)` fallback (cfg 없음) | (66) | 790.6 | 912 | **845** | — |
| 버찌 (x 190, y 1300 · bh 89) | — | 1211 | 1204 (+7px) | 1204 (+7px) | 변경 없음 |
| 신랑·신부 단상 | — | — | 앵커 59 | 앵커 59 | 변경 없음 |

- 스모크 캡처: `/workspace/phase87-final-bubble-smoke.png` (라이브 '아앙' · 민지 · 단상 · 버찌 전/후 비교 컷 + 실측표)
- `pageerror` 0 / 0 · 동일출처 HTTP 오류 0 / 0 · 차단된 비GET 요청은 YouTube QoE·Google WAA 텔레메트리 POST 8건뿐(supabase 0) → **방명록 DB 쓰기 0건**. 라이브 방명록은 GET(`/rest/v1/guestbook?...`)으로 실제 행(id 20 '아앙')을 읽어왔다.

---

## 2. 강아지 포메라니안 모색 변이 · 사모예드 오인식 수정 (`p87_detect` 반려동물 파트 그대로)

| # | 위치 (`p87_release`) | 내용 |
|---|---|---|
| 1 | `petPomeranianVariant(f)` · `petBreedCoatVariant(id, petSd)` 신규 (15966·15987) | 포메로 판정되면 실측 털색(`coatLum`·`coatSat`·`darkRatio`·`clusters`)으로 **블랙탄 / 화이트 / 오렌지** 3 변이를 고른다 |
| 2 | 업로드 핸들러 AI 채택부 (17517) | `draftAvatar.petBreed = petBreedCoatVariant(vis.breed, draftAvatar.petSd)` |
| 3 | `sdPetVision()` (15673 · 15720) | Samoyed 1순위여도 **Pomeranian 확률 ≥ 0.15 이고 Samoyed 확률의 50% 이상**이면 포메로 채택(→ 변이 선택). 사모예드 0마리 오발동 |
| 4 | `petBreedGuess()` 흰 계열 분기 (16228) | `pointy && white > 0.35` 는 실루엣의 귀 솟음·머리 비율로 사모예드 근거가 있을 때만 `samoyed`, 아니면 **`pomeranian-white`** |

**실측 (포메 200마리 + 사모예드 182마리 · 동일 파이프라인)**

| 지표 | 전 (`b178a36`) | 후 (87차) |
|---|---:|---:|
| 포메 → `pomeranian`(오렌지) | 179 | **107** |
| 포메 → `pomeranian-white` | 0 | **59** |
| 포메 → `pomeranian-blacktan` | 0 | **14** |
| 포메 → `samoyed` (오인) | 1 (pom_97) | **0** |
| 사모예드 182마리 → `samoyed` | 171 | **171 (회귀 0)** |

- `p87_release` 재실행 대표 9장(스모크 `/workspace/phase87-final-pet-hair-smoke.png`): pom_97 → **화이트 포메**(Samoyed 0.444 / Pomeranian 0.246 중재) · pom_38·105 → **블랙탄** · pom_4·44 → **화이트** · pom_1·79 → **오렌지 유지** · samoyed_54·94 → **사모예드 유지**.
- 한계(변경 없음): COCO-SSD 가 소형 흰 포메 7/200을 고양이로 읽는 기존 동작, 폴백(모델 오프라인) 흰 스피츠 실루엣 구분 한계.

---

## 3. 셀카 헤어 인식 개선 (`p87_detect` `sdHairMetricsFull` 파트 그대로)

- 대상: 첨부 오류 사진(근접 셀카 · 검정 패딩 카라 · 오른쪽 역광 · 기울어진 얼굴).
- 진단: 분할기가 턱·목 옆으로 내려오는 풀린 긴 머리를 2px 틈을 두고 별도 조각(1,261px)으로 떼어 놓아, 머리끝이 턱 위(−0.29)로 재져 `short`(픽시 `csidepixie`)로 떨어졌다. 머리끝 스캔 밴드도 얼굴 박스 바깥만 봐서 박스 안쪽(x 33~62)의 머리 꼬리를 놓쳤다.

| # | 위치 (`p87_release`) | 내용 |
|---|---|---|
| 1 | `sdHairMetricsFull` (6357~6420) | 턱 아래 '끊긴 머리 꼬리' 잇기 — 얼굴 좌우 ±0.65fw 안 · 현재 머리와 3px 이내(병합 반복) · top ≥ fy0+0.35fh · 40px 이상인 class-1 조각을 머리 마스크에 병합 |
| 2 | `endAt(dir)` 안쪽 확장 (6411~6436) | 턱 아래로 **chin + 0.12fh 이상** 내려온 머리카락은 얼굴 박스 안쪽(중심선 ±0.06fw 직전)에 있어도 그 옆 머리끝으로 측정(기존 바깥 밴드와 합산). 턱 바로 밑(0.12fh 미만)은 단발·중단발 경계라 제외 |
| 3 | 기존 룰·문턱·성별 모델·주름·은발·안경 | **변경 0** |

**실측**

| 대상 | 전 (`b178a36`) | 후 (87차) |
|---|---|---|
| 첨부 오류 사진 | `style = short` → `hair = csidepixie` · hairEnd l −0.29 / r −0.47 | **`style = long` → `hair = tucklong`** · hairEnd **l +0.37** / r −0.47 · gender female 유지 |
| 한국인 500명 | 성별 472/500 **94.4%** · 검출 500/500 · 50+ 노년 57/150 · <50 aged FP 14/350 · 은발 21명 · 헤어 남 18종/여 69종 | **회귀 0 (표본 단위 동일)** · 바뀐 사람 7명(모두 여성 기장 교정: K020·K089·K202·K241·K341·K424·K478) |

- `p87_release` 재실행 결과: `gender female · style long · hair tucklong · hairEnd l 0.37 · r −0.47` — `p87_detect` 결과 JSON과 파츠 구성 완전 일치(`parts equal True`). 결과 스프라이트 `/workspace/p87_release_cap/attached_after_sd.png`.

---

## 4. 메타데이터

| 항목 | 전 (`b178a36` / p94) | 후 (87차 최종) |
|---|---|---|
| `SD_PNG_VER` (`index.html` 12760) | `"?v=20261219p94"` | **`"?v=20261219p95"`** |
| `parts/manifest.json` | `version 94` | **`version 95`** · `updated 2026-12-19` 유지 · `notes[0]` 87차 델타 1줄 추가 · 파츠 목록 794장·경로 변경 0 |
| `README.md` | 86차 최종 블록이 최상단 | 상단에 87차 최종 통합 블록 추가 |
| `CHANGELOG-87.md` | (없음) | 신규 |

---

## 5. 변경 파일 · 검증

- 변경 파일 **4개** (추가 1 · 변경 3 · 삭제 0): `CHANGELOG-87.md`(A) · `README.md`(M) · `index.html`(M) · `parts/manifest.json`(M) — 파츠 PNG 794장 포함 나머지 1,117개 파일 바이트 동일(전체 1,121개 중).
- **역검증**: `p86_site`(`b178a36`) 사본에 `wedding-invitation-phase87-delta.zip` 덮어쓰기 후 `diff -rq /workspace/p87_release` → **0건 일치**.
- **스모크 캡처** (390×844 DPR2 · GET/HEAD 외 전부 abort · DB 쓰기 0건 · pageerror 0):
  - `/workspace/phase87-final-bubble-smoke.png` — 라이브 '아앙' · 민지 · 단상 · 버찌 전/후 비교
  - `/workspace/phase87-final-pet-hair-smoke.png` — 코드 동일성(diff·함수 해시) + 반려동물 대표 9장 + 첨부 오류 셀카 재실행
- p87_detect ↔ p87_release 차이: `guestBubbleY` 블록(4447–4500) · 호출부 3곳(4757·4812·4814) · `SD_PNG_VER` 1줄(12760) 뿐 — 인식 함수(`sdHairMetricsFull`·`sdPetVision`·`petPomeranianVariant`·`petBreedCoatVariant`·`petBreedGuess`·`sdAnalyzePet`·`sdPetCoco`·`sdPartsFromFace`·`sdAnalyzeSelfie`) 본문 SHA256 동일.

| 검증 | 결과 |
|---|---|
| `b178a36` 역검증 | 사본에 델타 ZIP 덮어쓰기 후 `diff -rq` **0건 일치** |
| 스모크 2종 `pageerror` | **0 / 0** (before / after) |
| 동일출처 HTTP 오류 | **0 / 0** |
| 방명록 DB 쓰기 | **0건** (차단된 비GET은 YouTube QoE·Google WAA 텔레메트리 POST뿐 · supabase 0) |
| 라이브 GET 읽기 | `guestbook`(id 20 '아앙')·`stories` 200 정상 |
| 1.7등신 변경 | **0건** (2등신 `GUEST_MAP_SCALE 4.06` 유지 · 단체사진 80/95 · 히트박스 ±52×205 · 표정 오버레이 0.5/0.24/0.34/0.17 그대로) |

| 산출물 | 내용 |
|---|---|
| `/workspace/p87_release/` | 87차 최종(2등신 유지) 사이트 트리 |
| `/workspace/wedding-invitation-phase87-delta.zip` | `b178a36` 기준 87차 최종 델타 (4파일: `CHANGELOG-87.md`·`README.md`·`index.html`·`parts/manifest.json`) |
| `/workspace/phase87-delta-manifest.txt` | A/M/D 구분 · 파일별 SHA256 · 바이트 크기 |
| `/workspace/phase87-final-bubble-smoke.png` | 말풍선 스모크 비교 컷 |
| `/workspace/phase87-final-pet-hair-smoke.png` | 반려동물·셀카 헤어 스모크 컷 |
