# CHANGELOG 90차 — 결정적 매칭·얼굴형 윤곽 5종 강화(트랙 A) + 가로로 긴 눈매 파츠 7장(트랙 B) 통합 (최종 델타, 기준 라이브 `8ca007f` / p97)

기준: 라이브 **`8ca007f`** (p97 · manifest v97 · 파츠 794장 · 동일본 `/workspace/p89_release/`) 위 최종 통합 작업본 `/workspace/p90_release/`.
구성: `/workspace/p89_release/` 복사본 + **트랙 A** (`/workspace/p90_match/index.html`) + **트랙 B** (`/workspace/p90_parts/parts/` 변경 PNG 7장) + 메타데이터(p98 / manifest v98).
캐시 버스터 `SD_PNG_VER = "?v=20261219p97"` → **`"?v=20261220p98"`**.
변경 파일(**11개**): **`index.html` · `parts/manifest.json` · `README.md` · `CHANGELOG-90.md`(신규) · `parts/*.png` 7장(교체)** — 델타 `wedding-invitation-phase90-delta.zip`.
파츠 **794장 유지**(추가·삭제 0 · PNG 7장 교체, 변경 픽셀 합계 **4,728px / 7장**).

---

## 0. 이번 90차의 범위

1. **트랙 A — 결정적 매칭** (`p90_match/index.html`): `sdTraitPick` 의 `sdV3Hash` 타이브레이크 제거 → 실측 점수 최고 후보 1순위 직접 선택, 근접 동점만 **2차 실측 특징**(눈 가로비·눈썹 곡률·입술 두께비·코끝 폭)으로 결정적 분기 · 눈·눈썹·입·코 원형 거리 매칭 · 헤어 가르마·앞머리 흐름 반영
2. **트랙 A — 얼굴형 윤곽 5종** (`sdDrawBaseShaped`): `SD_FACE_SX` 확대 + **`SD_FACE_JAW` 신설** + `orig[i]<40` 실루엣 클립 제거 → `oval · round · chubby · slender · angular` 가 실제 얼굴 폭·턱선으로 구분
3. **트랙 B — 눈매 파츠 7장** (`p90_parts/parts/`): `eye-cat` · `eye-almond` · `eye-fox` · `eye-cat-m` · `eye-almond-m` · `eye-fox-m` · `eye-sharp-m` 의 홍채 orb 타원 리샘플 + 2~3px 매끈한 눈꺼풀·윙 밴드 → 가로로 길고 또렷한 눈매 비율 (480×600 RGBA · 알파 0/255 · 좌우 미러 대칭 diff 0)
4. **제외(미변경)**: 파츠 목록·개수 794장 · `manifest` parts 배열 · 입(`mouth-*`)·눈썹(`brow-*`)·코(`nose-*`)·피부·머리색·안경·볼터치·표정 파츠 · 반려동물 파이프라인 · 성별/검출/노년/은발/안경 판정

---

## 1. 트랙 A — 결정적 매칭 (`index.html`, +192/−72행)

`8ca007f` 의 `sdTraitPick(f, cands, salt, margin)` 은 최고점에서 `margin` 이내 후보를 모두 남기고 `sdV3Hash(f, salt) % near.length` 로 골랐다. 셀카에서 입 `soft(-0.342)` vs `plump(-0.780)`(격차 0.438)이 마진 0.45 안이라 해시가 바꾸면 뒤바뀌었고, 코 `round/button` 은 노이즈에 반반(400회 중 200/200), 눈썹은 `arch·angled·natural·short` 를 해시가 골랐다. 90차는 해시 추첨을 없앤다.

- **`sdTraitPick`**: 점수 `-d²` 최고점 후보를 직접 선택. 근접 동점(EPS: 눈 0.15 · 눈썹 0.10 · 입 0.10 · 코 0.08)만 **2차 실측 특징**(`tieKey`) → `id` 순 결정적 분기. `sdV3Hash` 는 이목구비 점수·타이브레이크에서 **0회 사용**.
- **눈 `E_PROTO`**: `cat [0.75,0.7,0.8,0.7,0]` · `fox [0.85,0.1,-0.4,0.9,0.1]` · `sparkle [-1.15,1.2,0.55,0.1,0]`, 가중 `[1.4,1.0,0.5,0.8,0.7]`, 티키 `|ewZ − q_ewZ|`. 얼굴 가로/세로·눈꼬리 윙 비중 ↑, `sparkle` 은 아래 기울기 전용으로 내림.
- **눈썹 `B_PROTO`**: `natural/thick/thin [0.40,0.40]` · `short [0.45,0.40]`. 픽셀 눈썹이 안 보이면(`br_vis<0.30`) `archRaw×0.65` 수축 + `arch·angled` 후보 제외, 티키 `|curvN − q_curv|`.
- **입 `M_PROTO`**: `plump [1.80,0,0,0]`, `lfN` 클램프 ±2.0 → soft/plump 경계 `lipFull 0.105 → 0.109`. 티키 `|lfN − q_lf|`. 셀카 0.1022 는 경계에서 0.0068 떨어져 절대 ±0.005 에도 안정.
- **코**: `noseW` 5분위 버킷 + `sdV3Pick` 해시 제거 → 표준화 `(noseW−0.261)/0.0159`, `(noseYr−0.412)/0.084` 좌표 5종 원형 거리(`dot·mini·button·upturned·round`, 가중 `[1.0,0.45]`), 티키 `|nzW − q_zW|`.
- **헤어 가르마·앞머리 흐름**: `tAsym=|templeL−templeR|` · `thAsym=|tL−tR|` · `openM=1−bangs×1.5` · `frameM` → 옆가르마 신호가 있으면 **올백/슬릭(`tucklong`·`wetlook`) 제외**, 열린 옆가르마 7종(`long·oneshoulder·sidesweep·asymlong·volumemagic·blowout·wispylob`)을 카탈로그 실측 속성(`OPEN_ATTR`) 거리로 선택.
- **`sdV3Hash` 양자화**: 헤어 카탈로그의 "같은 유형 안 다양성" 선택(`sdV3Pick`)에만 남기고, 신호가 ±0.005 에 흔들리지 않도록 **0.05 격자 양자화**한 실측값을 섞는다.

### 1-1. 첨부 셀카(함선경 님) 전 → 후

사진 `0-40528-4b864f976af34f5aa3d81ec5b3aacf15.jpg` (1153×2048, md5 `81d8a66273855e8255449aedfa94012e`). 같은 업로드 경로(`#selfie-input → sdAnalyzeSelfie → sdPartsFromFace`)로 실행.

| 부위 | 전 (`8ca007f`) | 후 (90차 통합) |
|---|---|---|
| 헤어 | `tucklong` · 귀 뒤 롱 | **`long` · 긴 생머리** (옆가르마) |
| 눈 | `cat` · 고양이 눈매 | **`cat` · 고양이 눈매** |
| 눈썹 | `natural` · 자연 눈썹 | **`natural` · 자연 눈썹** |
| 코 | `round` · 둥근 코 | **`round` · 둥근 코** |
| 입 | `soft` · 살짝 미소 | **`soft` · 살짝 미소** |
| 얼굴형 | `slender` · 갸름한형 | **`slender` · 갸름한형** |

- 실측: `style long / bangs False (0.15) · templeL/R 1.00/0.28 · tL/R 0.22/0.00 · waveBend 0.0038 · waveVtex 0.0741 · waveAniso 0.461 → wvS 0.205(직모) · pose roll +5.05° yaw +16.56° pitch +1.20° · 보정 eyeTilt 0.1395 · eyeWr 0.2045 · browArch 0.0384 · lipFull 0.1021 · mouthW 0.3636 · smileAsym 0.0110 · noseW 0.2861 · noseYr 0.3057`.
- 셀카 실측 점수 1순위(90차 JS 동일 계산): 눈 `cat d² 1.077`(2위 big 3.064) · 눈썹 `natural 0.040`(2위 short 0.170) · 입 `soft 0.342`(2위 plump 1.840) · 코 `round 0.786`(2위 button 2.231) — 모두 단독 1순위.

### 1-2. 강건성 검증

- **미세 노이즈 ±0.005 400회 Monte Carlo**(실제 `sdPartsFromFace` JS): 모델 A(값×±0.5% 상대)·모델 B(절대 ±0.005 가산) 모두 후 **6항목 400/400 단일값(100%)** — `long · cat · natural · round · soft · slender`. 전(`8ca007f`)은 헤어 16종·눈썹 4종·코 button/round 반반·입 soft/plump 로 흔들림.
- **실사진 변형 12컷**(재압축 q85/q70 · 리사이즈 80/60% · rot ±3/±5° · 노이즈 · 미러 · 밝기+5): 상류 `style long` 인 **9/9 컷 완전 일치**(`long·cat·natural·round·soft·slender`). 상류 머리 길이 분류가 short/bob 로 바뀐 3컷도 눈·눈썹·코·입·얼굴형은 목표값 일치.
- **한국인 500명 회귀 0** — 검출 **500/500** · 성별 **472/500 = 94.4%**(집합 동일) · 50+ 노년신호 **57/150 = 38.0%** · `<50` aged 오탐 **14/350 = 4.0%** · 은발 **21** · 안경 **19** · 수염 **2**(집합 동일) · 반려동물 **14/14**(파이프라인 diff 0) · 얼굴형·색·피부·안경·볼터치·주름·표정 **diff 0**.
- **파츠 diff(500명)**: hair 448 · eye 237 · brow 315 · mouth 152 · nose 298 (그 외 0). 고유종 유지: 눈 16 · 눈썹 7 · 입 8 · 코 5 · 얼굴형 5. 남자 헤어 **81→92종**(톱3 9.1→9.9%) · 여자 헤어 **79→78종**(톱3 12.1→16.1%) · 여 long no-bangs 올백/슬릭 4→2/66 · 여 long 웨이브 15→13/113.
- 참고 분포 변화: `cat` 97→126 · `natural` 82→179 · `smile` 147→183 · `plump` 134→110 · `arch` 45→29 · `pout` 4→4 · `droopy` 0→0.

---

## 2. 트랙 A — 얼굴형 윤곽 5종 (`sdDrawBaseShaped`)

기존 결함: `SD_FACE_SX = { round 1.035, chubby 1.055, slender 0.955, angular 1.02, oval 1 }` + 확대 후 `orig[i] < 40` 픽셀 삭제 때문에 `sx>1` 확대분이 전부 지워져 round/chubby/angular 가 oval 과 같은 폭(여 124px)이었다.

- **`SD_FACE_SX = { oval 1, round 1.055, chubby 1.10, slender 0.93, angular 1.03 }`** (이마·관자·볼 폭)
- **`SD_FACE_JAW = { oval 1, round 0.985, chubby 1.05, slender 0.86, angular 1.07 }`** (아래턱·턱선 신설)
- 행별 가로 배율 `s(y) = 1 + (sx−1)·wCheek(y) + (jaw−1)·wJaw(y)` — `wCheek`: y93→150 상승, y205→238 하강 · `wJaw`: y190→216 상승, y222→239 하강 · 3px 행 블록 NEAREST · 목·어깨(y≥240) 배율 1.
- `orig[i]<40` 클립 제거 · 윗머리(y<175) 확대분은 뒤머리 위 살색 줄 방지를 위해 클립 · 원본 실루엣 경계 픽셀 외곽선 복원 · 머리카락 위 어두운 빨강·주황 림픽셀 정리.

### 2-1. 실제 얼굴 폭/턱 폭 (잘린 베이스 실루엣 실측 · px · 480×600)

| 성별 | 얼굴형 | 전 @y200 / @y212 / 턱@y224 | 후 @y200 / @y212 / 턱@y224 |
|---|---|---|---|
| 여 | oval 계란형 | 124 / 91 / 72 | **124 / 91 / 72** |
| 여 | round 둥근형 | 124 / 91 / 72 | **130 / 95 / 72** |
| 여 | chubby 통통형 | 124 / 91 / 72 | **138 / 103 / 78** |
| 여 | slender 갸름한형 | 118 / 87 / 70 | **110 / 73 / 60** |
| 여 | angular 각진형 | 124 / 91 / 72 | **130 / 99 / 78** |
| 남 | oval 계란형 | 128 / 90 / 72 | **128 / 90 / 72** |
| 남 | round 둥근형 | 128 / 90 / 72 | **134 / 94 / 72** |
| 남 | chubby 통통형 | 128 / 90 / 72 | **142 / 102 / 78** |
| 남 | slender 갸름한형 | 122 / 86 / 70 | **114 / 72 / 60** |
| 남 | angular 각진형 | 128 / 90 / 72 | **134 / 98 / 78** |

- QC: 전/후 40칸(여 hair 5종·남 hair 5종 × 4형태) + 52칸 내부 투명 구멍 **0** · 머리·귀·목·어깨 접합부 톱니/구멍/끊김 **신규 0** · pageerror 0 · pending 76/76 `[]`.

---

## 3. 트랙 B — 눈매 파츠 7장 (변경 픽셀 4,728px)

| 파일 | 수정 내용 | BEFORE bbox / ar | AFTER bbox / ar | ar 변화 | 변경 px (+/−) | AFTER sha256 |
|---|---|---|---|---|---|---:|---|
| `parts/eye-cat.png` | orb 22×14 · 아치 3px · 위로 말린 윙 (193,179) | 27×22 · 1.23 | **32×19 · 1.68** | ×1.37 | 702 (+114/−158) | `25cc2973601a30aa201b4bfbd07a45b0acb285af9c5e4a6f211f450cc233e2c6` |
| `parts/eye-almond.png` | orb 22×14 · 완만한 아치 · 가는 아몬드 끝 (195,183) | 27×22 · 1.23 | **30×17 · 1.76** | ×1.44 | 696 (+100/−140) | `10697edc1a9334857e7acd60b40c84d95dc6f15e157b23f5fe1012852150e650` |
| `parts/eye-fox.png` | orb 18×12 + 크림/하이라이트/그늘 흰자 쐐기 · 윙 팁 (191,185) | 30×20 · 1.50 | **35×16 · 2.19** | ×1.46 | 776 (+106/−142) | `3c1db08b6e14f9c462450dbb5157ce98227086208c993c7ded716755a266175f` |
| `parts/eye-cat-m.png` | orb 20×14 · 아치 정점 y172 · 각지게 솟는 윙 (197,171) | 25×21 · 1.19 | **30×18 · 1.67** | ×1.40 | 630 (+136/−126) | `6157d2d406db5d89a60b8b748f4cc3bef40f0f97a1c3e66cf5aedf6f529c5b47` |
| `parts/eye-almond-m.png` | orb 20×14 · 완만한 아치 · 올라간 쐐기 끝 (198,177) | 24×21 · 1.14 | **29×17 · 1.71** | ×1.49 | 622 (+136/−118) | `c505d8225e307446374709dbcbe15be2eaef9529397204b80e3656fc994d742b` |
| `parts/eye-fox-m.png` | orb 19×14 · 수평 직선 윙 (196,174) | 29×21 · 1.38 | **31×17 · 1.82** | ×1.32 | 712 (+156/−136) | `a00a3bf4bff5c036e8527ac164841538060a84008e9b91b1df9213b6bcb8dcc4` |
| `parts/eye-sharp-m.png` | orb 20×14 반눈 · 기울어진 직선 눈꺼풀 2px · 수평 윙 (195,175) | 30×20 · 1.50 | **31×15 · 2.07** | ×1.38 | 590 (+168/−162) | `43a4f9fd8dc236738680ce17f9d43646417b393b3bd7a5ce625fbdf2e72f9216` |

- 원리: 홍채 orb 텍스처를 정규화 타원 리샘플(nearest 1px 도트 + 1px 외곽선)로 가로 확장·세로 압축, 윗눈꺼풀/아이라인·윙을 2~3px 매끈한 세그먼트 밴드로 재작도. 왼쪽 눈을 그린 뒤 `x = 479 − x` 미러 복사로 좌우 대칭 diff 0.
- 불변 조건: 1px 삐죽 안테나(deg1) **0** · 컴포넌트 1개(분리선 0) · 남자 눈 속눈썹 추가 **0px** · 하트 눈 **0** · 480×600 RGBA · 알파 `{0,255}` · 미러 대칭 diff **0**.
- 나머지 eye-* 33종(참고: `eye-big` 1.04 · `eye-big-m` 1.14)은 byte-identical(diff 0). `mouth-*` 36종·`brow-*` 16종·기타 파츠 변경 0.

---

## 4. 검증 — 실화면 스모크 (Playwright 390×844 DPR2 · 모바일 UA · DB 쓰기 0건)

- **판정 트리**: `/workspace/p90_release/` · `SD_PNG_VER "?v=20261220p98"` · `parts/manifest.json` **v98 / phase 82** · manifest parts **794개**(추가·삭제 0).
- **네트워크 가드**: `GET/HEAD` 외 전부 abort → 차단 **9건(POST)**, 모두 외부 YouTube/Google 텔레메트리(`jnn-pa.googleapis.com`, `www.youtube.com`). **supabase 차단 0** · supabase 요청 5건 전부 `GET` → **방명록 DB 쓰기 0건**.
- **오류 0**: `pageerror` 0 · 동일출처 콘솔 오류 0(전체 콘솔 오류 10건은 전부 외부 텔레메트리 `net::ERR_FAILED`) · 4xx/5xx 응답 0(동일출처 0).
- **실제 `#selfie-input` 파이프라인**(함선경 님 셀카 원본 투입): 상태 `✅ 얼굴 랜드마크 468개로 정밀 분석했어요!` (8.91s · engine landmark) · UI 태그 `내추럴 베이지 피부 · 긴 생머리 · 다크브라운 · 고양이 눈매 · 자연 눈썹 · 둥근 코 · 살짝 미소 · 수줍은 볼` · **sdParts = `long · cat · natural · round · soft · slender`** (목표 6/6 일치) · `sdPngPendingParts(cfg) === []` 대기 후 스프라이트 캡처.
- **파츠 실렌더 17/17**: 얼굴형 5종(여·남 각 5) + 눈매 7종(`eye-cat/almond/fox` · `eye-cat-m/almond-m/fox-m/sharp-m`) 모두 `sdPngPendingParts(cfg) === []`.
- **산출물**: `/workspace/phase90-release-smoke.png`(셀카 실파이프라인 결과 + 추출 라벨) · `/workspace/phase90-release-smoke-parts.png`(얼굴형 5종·눈매 7종 실렌더) · 캡처 메타 `/workspace/p90smoke/smoke90_report.json` · 스크립트 `/workspace/p90smoke/capture_smoke90.py` · `/workspace/p90smoke/build_smoke90.py`.
- 참고 리포트: `/workspace/phase90-match-report.md`(트랙 A) · `/workspace/phase90-parts-report.md`(트랙 B).

---

## 5. 배포 메모

- 사이트 루트에서 `unzip -o wedding-invitation-phase90-delta.zip` (덮어쓰기). 변경 **11개 파일**(추가 1 · 변경 10 · 삭제 0) — 상세 목록·SHA256·바이트는 `/workspace/phase90-delta-manifest.txt`.
- `index.html`: `SD_PNG_VER = "?v=20261220p98"` 로 파츠 URL 캐시 갱신(파츠 794장 유지, PNG 7장 교체).
- `parts/manifest.json`: `version 97→98`, `updated 2026-12-20`, `notes[0]` 90차 통합 1줄 추가 — `parts` 배열(794개) 변경 0.
- `README.md`: 상단에 90차 최종 통합 블록 추가. `CHANGELOG-90.md` 신규.
- 역검증: clean `8ca007f` 사본(`/workspace/p90_reverse_check/`)에 델타 ZIP을 덮어쓴 뒤 `diff -rq /workspace/p90_release` → **0건**.
- 되돌리기: 이전 `8ca007f` (`p97`) 상태로 복원.
