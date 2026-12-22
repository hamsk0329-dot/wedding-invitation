# CHANGELOG 94차 — 얼굴형 5종 구분감 복원 · 중장년·시니어 헤어 6쌍(12 PNG) + seniorAge 게이트 · 강아지 품종 201/281(71.5%) + 신규 견종 6종 (최종 통합 A안, 기준 라이브 `4cb5925` / p101)

기준: 라이브 **`4cb5925`** (p101 · `SD_PNG_VER ?v=20261221p101` · `PET_IMG_VER ?v=20261216p78` · manifest v101 · 파츠 790장 · 동일본 `/workspace/p93_release/`) 위 최종 릴리스 `/workspace/p94_release/`.
- 소스 확정본: `/workspace/p94_v3/` (사람 트랙) + `/workspace/p94_dog95/` (반려동물 트랙) — **A안**(추가 모델 0MB · 즉시 로딩)으로 함선경 님 최종 확정. 두 소스 트리 모두 수정 0건(복사본으로 병합).
- 캐시 버스터 `SD_PNG_VER ?v=20261221p101 → ?v=20261222p102` · `PET_IMG_VER ?v=20261216p78 → ?v=20261222p102` · `SPRITE_VER ?v=20261216p81` 유지(스프라이트 무변경) · manifest **v101 → v102** (phase 94 · updated 2026-12-21 — p94_v3 확정본 그대로 · 파츠 790→**802장**).
- 변경 파일(**22개**, 추가 19 · 변경 3 · 삭제 0): `CHANGELOG-94.md`(신규) · `README.md` · `index.html` · `parts/manifest.json` · 신규 헤어 12장 `parts/hair-{f-seniorperm,f-ajummaperm,f-elegantshort,f-mrsbob,m-seniorvol,m-seniorpart}-{front,back}.png` · 신규 견종 6장 `pets/pet-{scottish,basset,newfoundland,leonberg,gsp,japanesechin}.png`.
- **최종 델타 ZIP** — `wedding-invitation-phase94-delta.zip` (추가 19 · 변경 3 · 삭제 0). 파일별 Before/After SHA256·역검증은 `/workspace/phase94-delta-manifest.txt` 참고.
- **제외**: `ConvNeXt-Tiny`·`ViT-B/16`·`DenseNet-121`·`onnxruntime-web` 등 추가 모델 파일 일체 없음(`models/` 없음 · 추가 용량 0MB 유지 · ORT/ONNX 요청 0건).

---

## 0. 한눈에 보는 결과

| 항목 | Before (p101 / `4cb5925`) | After (`p94_release`) | 판정 |
|---|---:|---:|---|
| 얼굴형 5종 구분감 (여 최대 얼굴 폭) | v2 곡선 | oval 132 · round 142 · chubby 152 · slender 124 · angular 136px | 구분감 복원 |
| 신규 중장년·시니어 헤어 | 없음 | 6쌍 12 PNG (여 4 · 남 2) · 630조합 pending [] 630/630 · rimPx 0/630 | 신규 |
| 강아지 카탈로그 품종 정확도 (281마리) | 173/281 (61.6%) (`p94_pet` 실측) | **201/281 (71.5%)** (+28: 개선 30 · 회귀 2 · 중립 2) | 개선 |
| 개 종 분류 | 324/324 (100%) | **324/324 (100.0%)** | 유지 |
| 고양이 종 분류 | 165/171 (96.5%) | **165/171 (96.5%)** | 유지 |
| 기타동물 정상 거부 | 5/5 | **5/5** | 유지 |
| `PET_BREEDS` 종수 | 98 (강아지 61 · 고양이 37) | **104 (강아지 67 · 고양이 37)** | +6 신규 견종 |
| 비카탈로그 견종 43마리 일치 | 0/43 | **22/43** | +22 |
| `parts/manifest.json` | v101 · 790장 | **v102 / phase 94 · 802장 (790+12)** | +12 |
| 스모크 (Playwright 390×844 DPR2) | — | 자기 3/3 · 얼굴형 10/10 · 반려동물 10/10 · PET_BREEDS 104/104 · pending [] · pageerror 0 · 동일출처 콘솔 0 · 4xx/5xx 0 · ORT/ONNX 0 · DB 쓰기 0 | 통과 |

---

## 1. 얼굴형 5종 구분감 복원 (`sdFaceWarpAt` · `SD_FACE_CURVE` · `index.html`)

- **설계**: 얼굴형별 키프레임 곡선 `SD_FACE_CURVE`(y/H 비율 → 가로 배율)로 실루엣을 다시 뚜렷이 가른다. 구간 사이는 smoothstep 단조 이음.
  - `SD_FACE_SX  = { round: 1.075, chubby: 1.15, slender: 0.945, angular: 1.045, oval: 1 }`
  - `SD_FACE_JAW = { round: 1.005, chubby: 1.12, slender: 0.915, angular: 1.10, oval: 1 }`
  - `slender` `[[.100,1],[.205,.945],[.250,.945],[.317,.945],[.382,.915],[.400,.915],[.430,1]]`
  - `round` `[[.100,1],[.205,1],[.250,1.075],[.317,1.075],[.382,1.005],[.400,1.005],[.430,1]]`
  - `chubby` `[[.100,1],[.205,1],[.250,1.15],[.352,1.15],[.398,1.12],[.400,1.12],[.430,1]]`
  - `angular` `[[.100,1],[.205,1],[.250,1.045],[.300,1.045],[.328,1.02],[.362,1.10],[.402,1.10],[.430,1]]`
- **실측(최종 릴리스 스모크 재현 · 실 PNG 레이어 렌더)**: 여성(f-dress·bob·#eec6ae) 최대 폭 **oval 132 · round 142 · chubby 152 · slender 124 · angular 136px** / 남성(m-navy·dandy·#eec6ae) **134 · 144 · 154 · 126 · 138px** — 한눈에 구분. (v3 리포트 여성 실측 132/142/152/124/136px과 동일)
  - y190(볼) 폭: 여 oval 122 · round 131 · chubby 140 · slender 115 · angular 126 / 남 133 · 143 · 153 · 125 · 137
  - y220 폭: 여 78 · 80 · 89 · 72 · 86 / 남 76 · 78 · 86 · 70 · 84
  - oval 항등 · slender는 v2 곡선 그대로(볼패임 0 · y150~240 1차 차분 부호 전환 0회) · round는 턱을 거의 좁히지 않음(1.005) · chubby는 하부 볼~턱 1.12~1.15 유지 · angular는 광대 1.045 → 볼 아래 1.020 → 하악각 1.100.
- **회귀**: K225 서예지(slender)·함선경 님 셀카(slender) 스프라이트 diff **0px** · 턱 rimPx 0/0/0 · 630조합 rimPx 0/630 · `acc-*` 22종×5얼굴형 115/115 표시(비균일 왜곡 0).
- **파일**: `index.html`의 `SD_FACE_SX`·`SD_FACE_JAW`·`SD_FACE_CURVE`·`sdFaceCurveKey`·`sdFaceWarpAt` 블록.

## 2. 중장년·시니어 헤어 6쌍(12 PNG) + `seniorAge` 매칭 게이트

- **신규 헤어 6쌍** (모두 480×600 RGBA · 1px 도트 · 웜브라운 8단 램프 · 외곽선 #5c402e · 알파 {0,255} · 투명 RGB=0):
  - 여성 4종: `seniorperm` 시니어 뽀글 볼륨 파마 · `ajummaperm` 어머님 볼륨 숏펌 · `elegantshort` 우아한 중년 숏컷 · `mrsbob` 사모님 볼륨 단발
  - 남성 2종: `seniorvol` 중장년 자연 볼륨컷 · `seniorpart` 중장년 품격 가르마
- **두상 실루엣 v3 재작도(세모형 해소)**: top 80~82→**67~72** · y85 정수리 27~38→**75~103** · y100 60~116→**105~130** · r110 0.59~0.74→**0.811~0.932** · max@y 153~188→**133~184**.
- **`seniorAge` 게이트** (`sdPartsFromFace` · `sdPartsFromFace` 기존 매칭 로직에 게이트만 추가):
  - 남: `_seniorAgeM = mAged && mAge2 >= 2.2` → 짧은머리·묶은머리 등에서 `seniorvol`·`seniorpart` 우선 라우팅(시드 53~56).
  - 여: `_seniorAgeF = grayish || (wrinkleScore >= 0 && ageScore >= 1.60)` → `short`·`bob` 계열에서 `seniorperm`·`ajummaperm`·`elegantshort`·`mrsbob` 라우팅(시드 61~65).
  - 실측: **K497 나문희(여 83)** → `hair seniorperm · eye crow · wrinkle full · skin #eec6ae · faceShape oval · mouth grin · glasses rimless` (ageScore 2.66 · wrinkleScore 0.60). 20명 실표본 `sdParts` diff 0/20(매칭 회귀 0) · 헤어 교체분만 스프라이트 변화.
- **630조합 전수 검수** (신규 6종 × 7피부톤 × 3머리색 × 5얼굴형): `pendingParts []` **630/630** · 완성 스프라이트 알파 닫힌 구멍 0/630 · 이목구비 가림 0/630 · 고립·가시 픽셀 0/630 · 스컬 빈틈 0/630 · 턱 rimPx **0/0/0 px (630/630)**.
- **manifest v102**: `version 102 · phase 94 · updated 2026-12-21 · parts 802`(790+12) · `notes`에 94차 1줄 추가 — p94_v3 확정본과 바이트 동일.

## 3. 강아지 품종 개선 + 신규 견종 6종 파츠 (`p94_dog95`, `PET_BREEDS 104종`)

- **강아지 카탈로그 품종 정확도 173/281 (61.6%) → 201/281 (71.5%)** — 개선 30 · 회귀 2(`#249` jindo→shiba, `#329` bulldog→boxer) · 중립 2. 98.5%(≥277/281) 목표에는 미달(잔여 80건 전수 원인 기록 — 단일 MobileNet v2 + ImageNet-1k 어휘 한계).
- **라벨 매핑 19개 항목** · `gsdBackup` 근접 후보 보정(malinois+German shepherd → germanshepherd) · `chowchow` pomBackup 완화(0.25→0.10, 비율 0.15) · `p94_pet`의 `sdPetResolve` 결정부 포함.
- **신규 견종 6종 파츠** (`pets/pet-*.png`, 높이 202px RGBA · `PET_BREEDS 98→104종`, 강아지 61→67):

| id | 라벨 | 크기 | 파일 | SHA256 |
|---|---|---|---|---|
| `scottish` | 스코티시 테리어 | small · 127×202 | `pets/pet-scottish.png` | `14058582a907b905c916ce3b3a02519f63e5e95a146d5a23512d7a99725cfa91` |
| `basset` | 바셋 하운드 | medium · 173×202 | `pets/pet-basset.png` | `799c525851ed13849c430d544d62ce62bcc6486fae6684dc3c93ed242f074003` |
| `newfoundland` | 뉴펀들랜드 | large · 169×202 | `pets/pet-newfoundland.png` | `0262ef8a0716280d68c75c48c80de6cb66b5d2f9a2e2fd61aea1f3388bbacefc` |
| `leonberg` | 레온베르거 | large · 169×202 | `pets/pet-leonberg.png` | `5cb3fc7a6c1782fb95581b47e5a5e53b512b6fa52e5a39ecd1cfaf50d14363b8` |
| `gsp` | 저먼 숏헤어드 포인터 | large · 171×202 | `pets/pet-gsp.png` | `c51014673bce6d24c58aaabe022ca00b8f6ae40f03337c57e2cffd642cd9701e` |
| `japanesechin` | 재패니즈 친 | small · 202×202 | `pets/pet-japanesechin.png` | `b65169556cc8ab8701679ac696a76d031f391e36d24225a8661d9e1ce442c571` |

- 비카탈로그 43마리 일치 0/43 → **22/43** · 고양이 로직 무수정(165/171 유지) · 기타동물 5/5 유지 · 렌더링/파츠 결함 0/500 · 실라이브 500/500 오프라인 불일치 0/500.

## 4. `gsp` 라벨 매핑 — 확인 결과 (p94_dog95 그대로 · 추가 정정 없음)

- `german short-haired pointer` 계열 4개 별칭은 **p94_dog95 확정본에 이미 `["dog","gsp"]`로 라우팅**되어 있다(`german short-haired pointer` · `german shorthaired pointer` · `german shorthaired` · `german short-haired` → `gsp`). 머지 결과에도 **p94_dog95 그대로** 유지 — 추가 정정 0건.
- `p94_v3`(p94_pet 계열)에는 같은 라벨이 `malinois`로 매핑되어 있어 3-way 병합 시 이 구간에서 충돌 3헝크가 발생했고, **전부 p94_dog95 쪽을 채택**했다(§5).
- 참고: `gsp`는 카탈로그 281마리에 GT 0건 → **281 정확도 영향 0** · 비카탈로그 `gsp` 사진 3장(`#047`·`#067`·`#451`)에 유리(실측 `gsp` 일치).
- 참고: `p94_dog_c`의 견종 전용 백본(ConvNeXt-Tiny)용 cnext 매핑 정정(`german short-haired pointer→retriever-golden` → `gsp`)은 **추가 모델을 제외한 A안**이므로 미포함.

## 5. `index.html` 3-way 병합 · 캐시 버스터 정합성

- **병합**: `p94_v3`는 `p94_pet`→`p94_v2`→`p94_v3` 계보, `p94_dog95`는 `p94_pet` 계보이므로 **공통 조상 `p94_pet/index.html`을 기준으로 `git merge-file` 3-way 병합 → 충돌 0** (`exit 0`). `p93_release`를 기준으로 돌리면 양쪽이 함께 가진 `p94_pet` 변경(반려동물 결정부) 구간 3헝크가 겹치며, 그 3헝크를 전부 `p94_dog95` 안으로 해소한 결과는 `p94_pet` 기준 병합과 **바이트 완전 동일**(98만 869자). 최종 결과 = p93 + v3(얼굴형·시니어 헤어·seniorAge) + dog95(품종·신규 견종·PET_IMG_VER).
- **캐시 버스터**: `SD_PNG_VER ?v=20261221p101 → ?v=20261222p102` · `PET_IMG_VER ?v=20261216p78 → ?v=20261222p102`(신규 견종 스프라이트 갱신 · 두 상수 동일 값으로 정합) · `SPRITE_VER ?v=20261216p81` 유지 · 이전 버전 문자열 잔존 0 · 인라인 `<script>` `new Function` 구문 파싱 **오류 0** · 실페이지 로드 pageerror 0.
- **파츠 수**: manifest `parts` **802개** = manifest 참조 PNG 802장 전부 디스크 존재(누락 0) · `parts/*.png` 실파일 **803장** = 802 파츠 + manifest 비등록 공용 헬퍼 `parts/skin-mask.png` 1장(`cd365ad`/p93과 SHA256 동일 · 델타 무변경) · 여성 눈 21종 / 남성 눈 20종.

## 6. 최종 릴리스 스모크 검증 (Playwright 390×844 DPR2 · `/workspace/p94_release/` 서빙 · 로컬 읽기 전용 서버 · DB 쓰기 0건)

- **가드**: 로드 `SD_PNG_VER ?v=20261222p102` · `PET_IMG_VER ?v=20261222p102` · manifest **v102 / phase 94 / updated 2026-12-21 / 파츠 802장** · 신규 헤어 12 id 존재 ✓ · `SD_FACE_CURVE` 존재 · `sdPartsFromFace` seniorAge/seniorperm ✓ · `sdPetResolve`·`gsdBackup`·`chowchow` ✓ · `german short-haired pointer → gsp` ✓ · `PET_BREEDS` **104종** · legacy 69.
- **사람 셀카 `#selfie-input` 실파이프라인 3/3** (모두 `✅ 얼굴 랜드마크 468개로 정밀 분석했어요!` · `sdPngPendingParts === []` · 턱 rimPx 0px):
  - **함선경 님 셀카**: **9.38s** · 태그 8개 · **sdParts 6/6 일치 = long · cat · natural · round · soft · slender** · eye 라벨 `고양이 눈매`(eye-cat) · skin #eec6ae · blushStyle soft · rimPx 0/0px.
  - **K497 나문희 (여 83)**: **2.94s** · 태그 10개 · **hair seniorperm(시니어 뽀글 볼륨 파마) · eye crow · wrinkle full · skin #eec6ae · faceShape oval · mouth grin · glasses rimless** · 6/6 일치 · rimPx 0/0px · ageScore 2.66 · wrinkleScore 0.60.
  - **K225 서예지 (여 34)**: **3.16s** · **hair leafcut · eye cat-mono · skin #fbe1cd · faceShape slender · mouth grin · blushStyle soft** · 6/6 일치 · rimPx 0/0px · ageScore −2.86 (slender 곡선 유지 · 볼패임 0).
- **얼굴형 5종 샘플 10컷(여·남 각 5)**: 전부 `pending []` · rimPx 0px · 최대 폭 여 132/142/152/124/136px · 남 134/144/154/126/138px — 구분감 확인.
- **반려동물 `#pet-input` 실파이프라인 10/10 일치**:
  - 신규 견종 6종: `#016 japanesechin` ✓ · `#022 scottish` ✓ · `#018 basset` ✓ · `#044 newfoundland` ✓ · `#045 leonberg` ✓ · `#047 gsp` ✓ (전부 dog · 해당 품종 스프라이트 렌더 성공 · render err 0).
  - 87차 대표 컷 3: `#039 boxer` ✓ · `#060 greatpyrenees` ✓ · `#042 cat-persian` ✓ (cat).
  - `#096` 햄스터: `petOther true` · label `hamster` → **기타동물 정상 거부 ✓**.
- **`PET_BREEDS` 104/104 스프라이트 로드**(신규 6종 포함 · naturalWidth>0) · legacy 69/69 로드 · 실패 0.
- **오류/요청 가드**: `pageerror` **0** · 동일출처 콘솔 오류 **0** · HTTP 4xx/5xx **0** · 비 GET/HEAD 차단 12건(전부 POST — `www.youtube.com`, `jnn-pa.googleapis.com` 외부 텔레메트리) · Supabase 요청 5건 전부 **GET** → **방명록 DB 쓰기 0건** · **ORT/ONNX 요청 0건** · 모델 파일 요청 0건(MediaPipe 얼굴 랜드마크 wasm 2건은 기존 CDN 자산).
- **스모크 캡처**: `/workspace/phase94-release-smoke-selfie.png` · `/workspace/phase94-release-smoke-pets.png` · 리포트 `/workspace/p94smoke/smoke94_release_report.json` (육안 검수 완료).

---

## 7. 최종 델타 ZIP · 역검증

- **기준(clean `4cb5925` / p101)**: `/workspace/p93_release/` (`SD_PNG_VER ?v=20261221p101` · `PET_IMG_VER ?v=20261216p78` · manifest v101 · 파츠 790장).
- **최종 릴리스 트리**: `/workspace/p94_release/` (`?v=20261222p102` · manifest v102 / phase 94 · 파츠 802장 · PET_BREEDS 104종).
- **델타 ZIP**: `/workspace/wedding-invitation-phase94-delta.zip` — **22개 파일**(추가 19: `CHANGELOG-94.md` + 헤어 12 + 견종 6 / 변경 3: `README.md`·`index.html`·`parts/manifest.json` / 삭제 0). 적용: 사이트 루트에서 `unzip -o wedding-invitation-phase94-delta.zip`.
- **역검증**: clean `4cb5925` 사본(`/workspace/p94_reverse_check/`)에 델타 ZIP 압축 해제 → `diff -rq /workspace/p94_release /workspace/p94_reverse_check` **0건** · 전 파일 SHA256 일치.
- **파츠 수**: `parts/manifest.json` `parts` **802개** = manifest 참조 PNG 802장 전부 존재(누락 0 · 중복 id 0) · `parts/*.png` 실파일 **803장** = 802 파츠 + `parts/skin-mask.png` 1장(공용 헬퍼 · 무변경).

## 8. 참고 · 한계 (투명 기록)

- 강아지 품종 201/281(71.5%)은 목표 98.5%에 미달 — 잔여 80건은 단일 MobileNet v2 + ImageNet-1k 어휘 부재(31) · 흰 곱슬 소형견 특징 겹침(15) · GT 변이 라벨 잡음(8) · 스피츠↔사모예드(5) · 기타 잉여(21) 원인이며 `phase94-dog95-report.md` 부록에 전수 기록.
- `parts/manifest.json`의 `updated` 필드는 p94_v3 확정본 값 `2026-12-21` 유지(확정본 바이트 보존). 릴리스 배포일은 2026-12-22.
- A안은 추가 모델 0MB · 즉시 로딩을 위해 `p94_dog_c`(ConvNeXt-Tiny 견종 전용 백본) 미채택.
