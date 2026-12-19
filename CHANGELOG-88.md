# CHANGELOG 88차 — 셀카 헤어 자동 매칭 다양화(남 18→81종 · 여 69→80종) · 상투(`topknot`) 자동 매칭 풀 제외 (최종 델타, 기준 라이브 `8581ad2` / p95)

기준: 라이브 **`8581ad2`** (p95 · manifest v95 · 파츠 794장) 위 최종 작업본 `/workspace/p88_release/`.
작업 기반: `/workspace/p88_hair_variety/` (88차 시트 선공유본, `index.html` +75/−38행) — 여기에 **함선경 님 최종 승인에 따라 `topknot`(상투)만 셀카 자동 매칭 풀에서 제외**하고 메타데이터(p96 / manifest v96)를 갱신했다.
파츠 PNG **변경 0장** (794장 그대로), `parts/manifest.json` 은 **버전·노트만 v96 으로 갱신**(파츠 목록·경로 변경 0).
캐시 버스터 `SD_PNG_VER = "?v=20261219p95"` → **`"?v=20261219p96"`**.
변경 파일(4개): **`index.html` · `parts/manifest.json` · `README.md` · `CHANGELOG-88.md`(신규)** — 델타 `wedding-invitation-phase88-delta.zip`.

---

## 0. 이번 88차의 범위

1. **남자 헤어 자동 매칭 다양화** — 142종 중 18종(12.7%)만 쓰이던 남자 헤어를 정수리 볼륨·앞머리·옆 덮임·웨이브·연령감 버킷 + `sdV3Pick`(결정적 해시)으로 분산 → 한국인 500명 남 252명 **고유종 18→81종**, **톱3 집중도 42.1%→9.1%**
2. **여자 헤어 자동 매칭 다양화** — 기존 85차 v3 길이·앞머리·웨이브 버킷은 그대로 두고 미사용 데일리 스타일을 버킷에 추가 → 여 248명 **고유종 69→80종**, **톱3 집중도 16.5%→13.3%**
3. **상투(`topknot`) 자동 매칭 풀 제외** — `sdPartsFromFace` 남자 `style === "updo"` 풀 `M_UPDO` 에서만 `"topknot"` 제거. **수동 커스터마이저 파츠(`SD_PART_HAIR_M` 선택 리스트 · `parts/hair-m-topknot-front/back.png` · `parts/manifest.json` 항목)는 그대로 유지** → 한국인 500명 `topknot` 매칭 2명(K055·K287) → **0명**(둘 다 `undercutbun`)

**바뀌지 않은 것**: 파츠 PNG 794장(전체 PNG 1,048장 바이트 diff 0) · 수동 선택 리스트·파츠 목록 · 첨부 사진 결과(`long · tucklong`) · 얼굴 검출 500/500 · 성별 94.4% · 노년·은발·안경 판정 · 반려동물 파이프라인.

---

## 1. 남자 헤어 자동 매칭 다양화 (`sdPartsFromFace` 남자 블록 · salt 40~52)

정수리 볼륨(`hairTop`) · 앞머리 덮임(`bangs`·`bangRatio`) · 얼굴 옆 덮임(`chkMax`) · 웨이브 신호(`mWv`) · 연령 감각(`mAged`)으로 버킷을 나누고 각 버킷의 **데일리 스타일 풀**에서 `sdV3Pick`(FNV-1a 해시, `Math.random` 없음 — 같은 사진 = 항상 같은 헤어)으로 고른다.

- 웨이브 신호: `mWv = (waveAniso ≥ 0.30) + (waveBend ≥ 0.012) + (waveVtex ≥ 0.18)`
- 연령 감각: `mAged = grayish || (wrinkleScore ≥ 0 && ageScore ≥ 1.60)` — 함수 뒤쪽 `aged` 와 같은 관문
- 웨이브 분리: `mWv === 0` 은 비펌 풀만, `mWv === 1` 은 소량의 웨이브 슬라이스만 첨가, `mWv ≥ 2` 는 펌 풀
- 분기 순서:
  1. `style === "long"` → `M_LONG` (aged는 `longm·longstraight·longwave`)
  2. `style === "updo"` → **`M_UPDO = ["manbun","halfupm","undercutbun","fringebun","lowbunm"]`** (88차 최종: `topknot` 제외)
  3. `style === "bob"` → `M_SHORT`
  4. `style === "tied"` → `hTop ≥ 0.22` 는 `M_TIED` / 아니면 `M_TIED_SHORT`
  5. `bangs` → `mWv ≥ 2` `M_BANG_WAVE` / `mAged` `M_BANG_HEAVY_AGED`·`M_BANG_LIGHT` / `bangRatio ≥ 0.62` `M_BANG_HEAVY` / `≥ 0.48` `M_BANG_MID` / 그 외 `M_BANG_LIGHT`
  6. `mWv ≥ 2` → `M_PERM_MID`(`hTop ≥ 0.30`) / `M_PERM`
  7. `hTop ≥ 0.48` → `M_HIGH_AGED` / `M_HIGH`(+웨이브 2종)
  8. `hTop ≥ 0.30` → `chkMax ≥ 0.25 && !mAged` `M_LONGER_MID` / `mAged` `M_MID_AGED` / `M_MID`(+웨이브 3종)
  9. `hTop ≥ 0.18` → `M_SHORT_AGED` / `M_SHORT`
  10. 그 외 → `M_BUZZ_AGED` / `M_BUZZ`
  11. 민머리는 맨 끝 기존 `if (src.bald) p.hair = "bald"` 규칙이 그대로 덮음(변경 없음)

**풀에서 제외한 특수/코스프레 헤어 17종** (남자 142종 = 데일리 풀 124 + 특수 제외 17 + bald 1):
`afro, afrobun, afrotaper, cornrows, crestfade, curlypony, dreads, fauxhawk, frohawk, highpony, lowpony, manbraid, mohawk, sideponytailm, slickpony, spiraltwists, vikingbraids`

---

## 2. 여자 헤어 자동 매칭 다양화 (기존 85차 v3 풀 확장)

| 풀 | 추가한 스타일 |
|---|---|
| `LONG_S88` (기존 `LONG_S` + ) | `layer, leafcut, wispylob, wolfcut` |
| `LONG_W88` (기존 `LONG_W` + ) | `hippie, wetlook` |
| `BOB_S` (+6) | `gracewave, bobperm, crescentbob, halfbob, hush, messylob` |
| `BOB_W` (+3) | `gracewave, halfbob, bobperm` |
| `BOB_B` (+3) | `crescentbob, halfbob, gracewave` |
| `SHORT_B` (+2) | `eggperm, shortshag` |
| 짧은머리 비앞머리 분기 3곳 | `eggperm`, `shortshag` |
| `UPDO_HI` (+1) | `bun` |
| `TIED` (+1) | `messypony` |

- **첨부 사진 보존 가드**: 긴머리 `wvScore === 1`(중간 웨이브) 분기는 기존 `LONG_S.concat(LONG_W)` 를 그대로 유지 → 첨부 오류 사진(`long · tucklong`) 결과가 바뀌지 않는다.
- `SD_SHORT_HAIRS` 에 88차 새 데일리 단발·숏컷 5종 추가: `bobperm, crescentbob, hush, messylob, shortshag` (레거시 스프라이트 몸통 규칙 일관성용. PNG 컴포지트 영향 없음)

---

## 3. 상투(`topknot`) 셀카 자동 매칭 풀 제외 (88차 최종)

| 항목 | 내용 |
|---|---|
| 수정 위치 | `index.html` `sdPartsFromFace` 남자 블록 — `const M_UPDO = ["manbun","topknot","halfupm","undercutbun","fringebun","lowbunm"]` → **`["manbun","halfupm","undercutbun","fringebun","lowbunm"]`** |
| 유지 (건드리지 않음) | 수동 커스터마이저 선택 리스트 `SD_PART_HAIR_M` 의 `{ id: "topknot", label: "상투" }` · `parts/hair-m-topknot-front.png` · `parts/hair-m-topknot-back.png` · `parts/manifest.json` 의 `hair-m-topknot-front/back` 항목 (pair `m-topknot`) |
| 한국인 500명 전 | 시트 선공유본(`p88_hair_variety`)에서 `topknot` 매칭 **2명** — K055(뒤로 묶음 `style updo` · bangs T · top 0.40) · K287(`style updo` · bangs F · top 0.28). 87차 `8581ad2` 에서는 둘 다 `manbun` |
| 한국인 500명 후 | `topknot` 매칭 **2 → 0명**. K055 · K287 모두 **`undercutbun`**(현대 언더컷 번) — 실 파이프라인 재실행으로 확인 |
| 그 밖의 영향 | 500명 중 `style === "updo"` 남성은 K055·K287 둘뿐 → 다른 표본 헤어 변경 **0명**, `hair` 외 모든 파츠 diff **0건** |

---

## 4. 검증 — 한국인 500명 (`p84ko500` 동일 표본 · 동일 러너)

| 지표 | 전 (87차 `8581ad2`) | 후 (88차 최종 `p88_release`) | 판정 |
|---|---|---|---|
| **남자 헤어 고유 종수** (남 252명) | **18종** | **81종** (`topknot` 빠지고 `undercutbun` 진입 — 고유종 수 그대로) | **+63종** |
| **남자 헤어 톱3 집중도** | **42.1%** (dandy 41 · bowlcut 35 · comma 30) | **9.1%** (moptop 9 · bald 7 · comma 7) | **−33.0%p** |
| **여자 헤어 고유 종수** (여 248명) | **69종** | **80종** | **+11종** |
| **여자 헤어 톱3 집중도** | **16.5%** (bixie 17 · shagcurl 14 · see 10) | **13.3%** (pixie 14 · see 10 · fullbang 9) | **−3.2%p** |
| `topknot` 자동 매칭 | (88차 시트 2명) | **0명** | — |
| 얼굴 검출 | 500/500 | **500/500** | 회귀 0 |
| 성별 정확도 | 472/500 = 94.4% (여→남 15 · 남→여 13) | **472/500 = 94.4%** (동일) | 회귀 0 |
| 50+ 노년신호 aged | 57/150 = 38.0% | **57/150 = 38.0%** | 회귀 0 |
| `<50` aged 오탐 | 14/350 = 4.0% | **14/350 = 4.0%** | 회귀 0 |
| 은발/백발 | 21명 (50+ 17 · <50 4) | **21명 · 집합 동일** | 회귀 0 |
| 안경 | 19명 (TP 4 · FP 15) | **19명 · 집합 동일** | 회귀 0 |
| 첨부 오류 사진 | `long · tucklong` | **`long · tucklong` 유지** (실 파이프라인 재실행 `p88_release_attached.json`) | 회귀 0 |
| 반려동물 14마리 회귀 세트 | 14/14 | **14/14** (시트 검증, 반려동물 코드 변경 0) | 회귀 0 |

- `hair` 외 파츠(eye·eyeColor·mouth·nose·brow·skin·hairColor·glasses·blushStyle·accessory·faceShape·wrinkle·facial·expr·gender) diff **0건**.
- 시트(`p88_hair_variety`) ↔ 최종(`p88_release`) JS 재적용 diff: **`hair` 2명(K055·K287)뿐** — `topknot → undercutbun`, 그 외 파츠 0 (500명 × 15키).
- 실 파이프라인 재실행: K055 · K287 → 둘 다 `undercutbun` (다른 파츠 시트와 완전 동일, `pageerror` 0) · 첨부 사진 → `tucklong` (시트와 `sdParts` 완전 동일).
- 검증 기록: `/workspace/p88_work/release_js_500.json` · `/workspace/p88_release_metrics.json` · `/workspace/p88_release_ko500_check/` · `/workspace/p88_release_attached.json`

---

## 5. 메타데이터

| 항목 | 전 (`8581ad2` / p95) | 후 (88차 최종) |
|---|---|---|
| `SD_PNG_VER` (`index.html` 12799) | `"?v=20261219p95"` | **`"?v=20261219p96"`** |
| `parts/manifest.json` | `version 95` | **`version 96`** · `updated 2026-12-19` 유지 · `notes[0]` 88차 최종 델타 1줄 추가 · 파츠 목록 794장·경로 변경 0 |
| `README.md` | 87차 최종 블록이 최상단 | 상단에 88차 최종 블록 추가 |
| `CHANGELOG-88.md` | (없음) | 신규 |

---

## 6. 변경 파일 · 검증

- 변경 파일 **4개** (추가 1 · 변경 3 · 삭제 0): `CHANGELOG-88.md`(A) · `README.md`(M) · `index.html`(M) · `parts/manifest.json`(M) — 파츠 PNG 794장 포함 나머지 파일 바이트 동일.
- **역검증**: `p87_release`(`8581ad2`) 사본에 `wedding-invitation-phase88-delta.zip` 덮어쓰기 후 `diff -rq /workspace/p88_release` → **0건 일치**.
- **스모크 캡처** (390×844 DPR2 · GET/HEAD 외 전부 abort · DB 쓰기 0건 · `pageerror` 0 · 동일출처 HTTP 오류 0 · `sdPngPendingParts(cfg) === []`):
  - `/workspace/phase88-topknot-removed-smoke.png` — K055·K287 전(`8581ad2` manbun) / 시트(`p88_hair_variety` topknot) / 후(`p88_release` undercutbun) 3단 비교 + 대표 남자·여자 스모크

| 산출물 | 내용 |
|---|---|
| `/workspace/p88_release/` | 88차 최종 사이트 트리 (기준 `8581ad2` + 88차 헤어 다양화 + topknot 자동 풀 제외) |
| `/workspace/wedding-invitation-phase88-delta.zip` | `8581ad2` 기준 88차 최종 델타 (4파일) |
| `/workspace/phase88-delta-manifest.txt` | A/M/D 구분 · 파일별 SHA256 · 바이트 크기 |
| `/workspace/phase88-topknot-removed-smoke.png` | topknot 제외 3단 비교 + 대표 남/여 스모크 컷 |
