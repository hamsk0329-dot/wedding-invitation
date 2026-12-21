# CHANGELOG 93차 — 트랙 A 턱 잔점 사각지대 해소 · 트랙 B 반려동물 인식 보완 · 입 2종 재작도 · 남녀 공막형 눈 8종 v3 축소 (최종 통합, 기준 라이브 `cd365ad` / p100)

기준: 라이브 **`cd365ad`** (p100 · manifest v100 · 파츠 790장 · 동일본 `/workspace/p92_release/`) 위 최종 릴리스 `/workspace/p93_release/`.
캐시 버스터 `SD_PNG_VER = "?v=20261220p100"` → **`"?v=20261221p101"`** · manifest **v100 → v101**.
변경 파일(**14개**, 추가 1 · 변경 13 · 삭제 0): `CHANGELOG-93.md`(신규) · `README.md` · `index.html` · `parts/manifest.json` · `parts/mouth-grin.png` · `parts/mouth-grin-m.png` · `parts/eye-almond-m.png` · `parts/eye-cat-m.png` · `parts/eye-sharp-m.png` · `parts/eye-fox-m.png` · `parts/eye-cat.png` · `parts/eye-cat-mono.png` · `parts/eye-fox.png` · `parts/eye-almond.png`.
파츠 **790장 유지**(추가·삭제 0 · PNG 10장 교체) · 여성 눈 21종 / 남성 눈 20종.
**최종 델타 ZIP 제작** — `wedding-invitation-phase93-delta.zip`(추가 1 · 변경 13 · 삭제 0). 파일별 Before/After SHA256·역검증은 `/workspace/phase93-delta-manifest.txt` 참고.

---

## 1. 트랙 A — 한국인 턱 끝 순주황 잔점 사각지대 해소 (`index.html` 4헝크 · +10/−2줄)

- **원인**: `sdSkinTintCanvas` 첫 줄 조기반환(`if (!o.force && |sp−t| ≤ 10) return img;`) 때문에 베이스 원색과 선택 피부톤이 가까운 5개 조합(`#fbe1cd` + `f-cardigan`·`f-dress`·`f-longdress`·`f-trench`, `#f6d3b9` + `m-double`)에서 착색·82차 `hotPx` 정리·92차 `rimPx` 정리 루프가 통째로 건너뛰어졌다. 또 tan·deep 톤(목표 채도 > 0.45)은 정상 피부 이웃까지 `hotPx` 로 빠져 턱 주름선에 1~2px 주황이 남았다.
- **수정**:
  - 조기반환 조건에 `!o.zones` 추가 — `zones: true`(베이스 바디 착색)만 조기반환하지 않고 정리 루프까지 실행한다. `partInk`·볼터치 등 나머지 경로는 기존 그대로.
  - `tSat = sdSkinSat(target)` + 턱 박스 안(띠 밖)에서 목표 피부 채도 이하(`≤ tSat + 0.08`) 이웃은 정상 피부로 인정하는 `chinSkinNbr` 보완. 실루엣 띠(band) 82차 정리는 기존 그대로.
- **결과**:
  - **7피부톤 × 28베이스 = 196조합 전수**: 조기반환 5→**0** · 턱 내부/턱 박스/얼굴 영역 `rimPx` **196/196 = 0px** (Before 8조합 턱 내부 130px · 턱 박스 167px · 얼굴 328px).
  - **동일 한국인 500명 재검증**: 턱 `rimPx` Before 444/500 0px(잔존 56명 전원 여성 `#fbe1cd`) → **500/500 0px**. 성별 정확도 94.4%(472/500) · 50+ aged 38.0% · `<50` aged 4.0% · 은발 21·안경 19·수염 2 · `cat`/`cat-mono` 분기 · `hair-f-long`/`slender` 모두 **회귀 0** · 이목구비 누락 0/500.
  - **함선경 님 셀카 실파이프라인**: `long · cat · natural · round · soft · slender` 유지 · 턱 rimPx 0px · 스프라이트 픽셀 diff **0/288,000px**.
  - 최종 릴리스 스모크에서 196조합 재확인: 조기반환 0 · `rimPx` 0 조합 196/196 (턱 박스/턱 내부/얼굴 합 0px). 대표 5조합(`f-cardigan`·`f-dress`·`f-longdress`·`f-trench` + `#fbe1cd`, `m-double` + `#f6d3b9`) 모두 착색·정리 실행 확인.

## 2. 트랙 B — 반려동물 P0/P1 인식 보완 (`index.html` · 한국인 매칭·렌더 코드 무수정)

| 지표 (동일 500마리: 개 324 · 고양이 171 · 기타 5) | 92차 (`cd365ad`) | 93차 (`p93_release`) |
| --- | ---: | ---: |
| AI 동물 검출 | 477/495 (96.4%) | **481/495 (97.2%)** |
| 최종 품종 인식 | 479/495 (96.8%) | **495/495 (100.0%)** |
| 기타동물 정상 거부 | 5/5 | **5/5 유지** |
| `other` 가드 오발동 | 16건 | **0건** |
| COCO 종 덮어쓰기 오분류 | 6건 | **0건** |
| 종 분류 정확도 | 458/495 (92.5%) | **476/495 (96.2%)** |
| 개 / 고양이 정확도 | 97.2% / 83.6% | **99.4% / 90.1%** |
| cat→dog / cat→other / dog→cat / dog→other | 14 / 14 / 7 / 2 | **17 / 0 / 2 / 0** |
| 카탈로그 품종 정확 | 170/446 (38.1%) | **224/446 (50.2%)** |
| 포메라니안 3색 변이 | 16/39 (41.0%) | **25/39 (64.1%)** |
| 푸들 변이 | 5/19 (26.3%) | **12/19 (63.2%)** |
| 렌더링·파츠 결함 | 0/500 | **0/500 유지** |

- **P0 `other` 가드**: `SD_PET_OTHER_HINTS` 에서 오라벨이 잦은 `"angora"`·`"weasel"` 제외(`"angora rabbit"` 유지) + 신뢰 가능한 기타동물 라벨 정규식 `SD_PET_OTHER_RELIABLE` 신설(토끼·햄스터·고슴도치·새·파충류 등). COCO 가 cat/dog 를 0.60 이상으로 잡으면 낮은 확률의 여우·스컹크·원숭이 오라벨로 가드를 유지하지 않고, Top-5 누적 강아지·고양이 확률(`catSupport`/`dogSupport`)로 종을 잡는다. 실제 기타동물 5/5 정상 거부 유지.
- **P0 COCO 종 덮어쓰기**: `petRefineKindWithCoco(vis, coco, petSd)` 신설 — MobileNet 이 `cat` 이라고 한 결과는 COCO `dog` 로 되돌리지 않고(근거가 거의 없고 COCO ≥0.97 인 예외만), COCO `cat` 플립은 MobileNet 개 누적 확률·고양이 라벨·형태·COCO 확신도 조건을 모두 만족할 때만 수행. 6건(`#4`·`#285`·`#299`·`#305`·`#369`·`#379`) 전부 구제.
- **P1 모색·품종 규칙**:
  - 주황 클러스터 판정에 따뜻한 색상각(`hue 10~62`) 추가 → 파란 담요·보라 조명 아래 턱시도가 삼색으로 오인되던 문제(`#360` 등) 수정, `keeshond → spitz`, `toy poodle → poodle` 매핑 통일 + `petPoodleVariant`(블랙/크림/살구) 신설.
  - `petPomeranianVariant` 를 덩어리 분포(`darkFur`/`whiteFur`/coolBg) 기반으로 보완 + 사모예드·나비견·차우 1순위일 때 Pomeranian 2순위 조건 확장 → 16/39→25/39, 87차 대표 포메 14컷 회귀 14/14 유지.
  - 고양이 무늬 규칙: 턱시도(밝은 가슴·어두운 몸, 흰 털 많은 턱시도 포함) · 브리티시 숏헤어(둥근 얼굴 실루엣) · 검정고양이 조건 보완, `petCoatDecisive` 로 고신뢰 묘종(`Persian 0.54` 등 ≥0.45)은 덮지 않음(`#406` 보존). 턱시도 3→13/21 · 브리티시 0→6/13 · 검정 3→12/19.
  - `holdBichon` 에서 `maltese` 제외 + 다른 구체 품종 `prob ≥ 0.20` 보호 → 말티즈 정답 2건(`#259`·`#260`) 구제.
- 남은 한계(리포트 기록): 흰 고양이·실내 저신호 5건은 여전히 개로 오분류, `cat→dog` 잔여 17건은 대부분 흰 고양이·클로즈업·COCO 오판, 비숑 1건 손실(`#111`)·푸들 크림 0/3 등 트레이드오프.

## 3. 입 2종 재작도 — `mouth-grin.png` · `mouth-grin-m.png`

- **문제**: 흰 치아 반달(105px) + 갈색 윗선뿐이고 아래 테두리·입안 톤이 `partInk` 에서 피부색으로 녹아 밝은 피부 위에서 하얀 반달이 떠 보였다(25×9 · 미러 diff α 11).
- **재작도**: 여 y222~231 / 남 y217~226, 동일 형상 **26×10** · 면적 174px [치아 64 + 치아 그늘 18 + 입안 28 + 입술선 48 + 외곽 16] · 미러 diff 0 · deg1(4)/(8) 0 · 고립 0 · 컴포넌트 1.
  - 팔레트 5색: 치아 `(255,250,242)` · 윗/아래 입술선 `(156,92,56)` · 입안 `(134,62,54)` · 치아 그늘 `(226,219,210)` · 어두운 외곽 `(110,58,38)` — 전부 `partInk` 에서 보존됨(실렌더 `#fbe1cd` 색 유지).
- **전수 점검**: `mouth-*.png` 중 흰색 픽셀(`mn>200`) 함유 입 파츠 10종(+참고 2종)을 `#fbe1cd` 합성으로 확인 → 떠 보이는 결함은 `mouth-grin`·`mouth-grin-m` **2종뿐** → 둘 다 재작도. `fang`(작은 송곳니) · `kiss`(립 광택, 별건으로 분홍 입술이 회갈색 되는 기존 현상 기록만) · `plump`·`pout`(립 광택) · `bite`(미세 치아 1px) · `laugh`/`cheer`(흰색 0)는 근거와 함께 유지.

## 4. 남녀 공막형 눈 8종 v3 축소 + 41종 전수 점검

- **대상 8장 교체**(p92 라이브의 90차 공막형 눈매를 표준 체급으로 한 단계 축소 · 남자 4종은 v2(공막 포함 재작도)를 거쳐 최종 v3로 정착 · 픽셀 아트 재다듬기, 무작정 리샘플 아님):

| 파일 | 크기 p92 라이브(90차) → **v3** | 공막/눈 (v3) | 하이라이트 | deg1(4)/(8) | 미러 diff | 홍채 틴트 `#2f6f9f` 변색 | 비고 |
|---|---|---|---|---|---:|---:|---:|---|
| `eye-almond-m.png` | 29×17 → **26×15** | 72px | 10px | 0/0 | 0 | 0px | 남 아몬드 · 속눈썹 0px |
| `eye-cat-m.png` | 30×18 → **27×15** | 81px | 10px | 0/0 | 0 | 0px | 남 고양이 눈매 · 속눈썹 0px |
| `eye-sharp-m.png` | 31×15 → **27×15** | 93px | 10px | 0/0 | 0 | 0px | 남 시크 눈매 · 속눈썹 0px |
| `eye-fox-m.png` | 31×17 → **29×15** | 104px | 10px | 0/0 | 0 | 0px | 남 여우 눈매 · 속눈썹 0px |
| `eye-cat.png` | 33×20 → **27×18** | 70px | 10px | 0/0 | 0 | 0px | 여 쌍꺼풀 A안 · 아크 26px(y179~181) 유지 |
| `eye-cat-mono.png` | 35×17 → **28×15** | 65px | 10px | 0/0 | 0 | 0px | 여 무쌍 B안 유지 |
| `eye-fox.png` | 35×16 → **28×15** | 97px | 10px | 0/0 | 0 | 0px | 여 여우 눈매 재작도(공막형) |
| `eye-almond.png` | 30×17 → **25×15** | 65px | 10px | 0/0 | 0 | 0px | 여 아몬드 눈 재작도(공막형, 구슬+사선 막대 해소) |

  - 전 8종: 미러 diff 0 · deg1(4)/(8) 0 · 1px 고립 0 · 컴포넌트 1/눈 · 알파 `{0,255}` · 하이라이트 `HL_W 4px + 회색 6px = 10px` · 홍채 틴트에서 공막·하이라이트 변색 **0px** · 좌우 파랑 중심 합 479.0(사시 0).
  - 여 `eye-cat` 쌍꺼풀 아크 29→**26px**(3행 y179~181, 색 3종 유지) · `eye-cat-mono` 무쌍 유지 · 미간 24→28px(여 cat·mono) / 30px(여 fox·almond), 홍채 중심은 표준 범위(±24.3~25.8) 유지.
- **41종 전수 점검**(여 21 + 남 20, 실얼굴 합성): **수정 8 · 정상 15 · 의도 유지 15 · 참고 3**. 의도 유지 15종은 감은 눈(`smile`/`closed`)·나른한 반눈/실눈(`sleepy`/`slit`)·별 동공(`star`)·윙크(`wink`)·눈물(`teary`)·눈가 주름(`crow`) 등 설계 연출. 남성 20종 속눈썹 0px 유지 · 틴트 41종 공막·하이라이트 변색 0px.
- **참고 3종 현행 유지**(별도 변경 없음): `eye-big`·`eye-puppy`(여, 구형 음영형 표준 파츠, 회색 1px 하이라이트 + 소프트 음영) · `eye-wink-m`(남, `eye-big-m` 과 2px 차이의 양눈 뜬 원본).

## 5. `index.html` 3-way merge · JS 구문 검증

- 기준 `p92_release/index.html` 에 트랙 A(`p93_ko`, 4헝크)와 트랙 B(`p93_pet`, 18헝크)를 `git merge-file` 로 3-way 병합 → **충돌 0** · 두 diff 를 기준 파일에 순차 `git apply` 한 결과와 **바이트 완전 동일**.
- 트랙 A 추가 10줄·삭제 2줄, 트랙 B 추가 237줄·삭제 51줄 전부 최종본에 반영 확인. 두 diff 의 헝크 위치가 겹치지 않음(트랙 A `sdSkinTintCanvas` y13660~14040 / 트랙 B y8583·y15859~17940).
- `SD_PNG_VER` 한 곳만 `?v=20261220p100` → `?v=20261221p101` 로 갱신(이전 버전 문자열 잔존 0) · 인라인 `<script>` 전체(881KB) `new Function` 구문 파싱 **오류 0** · 실페이지 로드 `pageerror 0`.

## 6. 최종 릴리스 스모크 검증 (Playwright 390×844 DPR2 · `/workspace/p93_release/` 서빙 · 로컬 읽기 전용 서버 · DB 쓰기 0건)

- **가드**: 로드 `?v=20261221p101` · manifest **v101 / phase 82 / updated 2026-12-21 / 파츠 790장** · 여성 눈 21종 / 남성 눈 20종 · 트랙 A `!o.zones`·`chinSkinNbr` 존재 ✓ · 트랙 B `sdPetVisionFromPreds`·`petRefineKindWithCoco`·`petPoodleVariant`·`petCoatDecisive` 존재 ✓ · `SD_PET_OTHER_HINTS` 에 angora/weasel 없음 ✓.
- **렌더 10/10 성공 · 전부 `sdPngPendingParts(cfg) === []`** — 입 2종(`mouth-grin` #fbe1cd+f-trench, `mouth-grin-m` #f6d3b9+m-double) 턱 `rimPx` **0px**(Before 14px·6px) + 남녀 눈 8종 v3 실얼굴 합성.
- **함선경 님 셀카 `#selfie-input` 실파이프라인**: **6.92s** · `✅ 얼굴 랜드마크 468개로 정밀 분석했어요!` · 태그 8개 · **sdParts = `long · cat · natural · round · soft · slender` (목표 6/6 일치)** · eye 라벨 `고양이 눈매` · v3 `eye-cat` 합성 · `pending []` · 턱 rimPx 0px.
- **한국인 턱 잔점 회귀**: 196조합 조기반환 **0** · `rimPx` 0px **196/196** (턱 박스·턱 내부·얼굴 영역 합 0px).
- **반려동물 실 `#pet-input` 대표 6케이스**: `#178` 턱시도 고양이 old `other`(skunk) 가드 → **cat-tuxedo** · `#277` 포메라니안 old `other`(Angora) 가드 해제 → dog samoyed · `#369` 포메라니안 old cat-mackerel(COCO 덮어쓰기) → **dog pomeranian** · `#268` 푸들 변이 → **poodle-black** · `#406` 페르시안 고신뢰 묘종 보존 → **cat-persian** · `#99` 토끼 → `petOther true`(label hare) **정상 거부 유지**.
- **오류/요청 가드**: `pageerror` **0** · 동일출처 콘솔 오류 **0** · HTTP 4xx/5xx **0** · 비 GET/HEAD 차단 11건(전부 POST — `www.youtube.com`, `jnn-pa.googleapis.com` 외부 텔레메트리) · Supabase 요청 6건 전부 **GET** → **방명록 DB 쓰기 0건**.
- **스모크 캡처**: `/workspace/phase93-release-smoke-parts.png` · `/workspace/phase93-release-smoke-selfie.png` · 리포트 `/workspace/p93smoke/smoke93_release_report.json` (육안 검수 완료).

---

## 7. 최종 델타 ZIP · 역검증

- **기준(clean `cd365ad` / p100)**: `/workspace/p92_release/` (`?v=20261220p100` · manifest v100 · 파츠 790장).
- **최종 릴리스 트리**: `/workspace/p93_release/` (`?v=20261221p101` · manifest v101 · 파츠 790장).
- **델타 ZIP**: `/workspace/wedding-invitation-phase93-delta.zip` — **14개 파일**(추가 1: `CHANGELOG-93.md` / 변경 13: `README.md`·`index.html`·`parts/manifest.json`·PNG 10장 / 삭제 0). 적용: 사이트 루트에서 `unzip -o wedding-invitation-phase93-delta.zip`.
- **역검증**: clean `cd365ad` 사본(`/workspace/p93_reverse_check/`)에 델타 ZIP 압축 해제 → `diff -rq /workspace/p93_release /workspace/p93_reverse_check` **0건** · 전 파일 SHA256 일치.
- **파츠 수**: `parts/manifest.json` `parts` **790개** = manifest 참조 PNG 790장 전부 존재(추가·삭제 0). `parts/*.png` 실파일 **791장** = 790 파츠 + manifest 비등록 공용 헬퍼 `parts/skin-mask.png`(피부 마스크 타일 · `cd365ad` 와 SHA256 동일 · 델타 무변경) 1장.
