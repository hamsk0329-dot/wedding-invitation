# CHANGELOG 92차 — slender 역삼각형 완화 · hair-f-long 헤어라인 보완 · 턱 끝 주황 잔점 제거 · eye-cat(쌍꺼풀 A안)·eye-cat-mono(무쌍) 병행 (수정안, 기준 라이브 `f8b1379` / p99)

기준: 라이브 **`f8b1379`** (p99 · manifest v99 · 파츠 789장 · 동일본 `/workspace/p91_release/`) 위 작업본 `/workspace/p92_fix/`.
캐시 버스터 `SD_PNG_VER = "?v=20261220p99"` → **`"?v=20261220p100"`** · manifest **v99 → v100**.
변경 파일(**7개**, 추가 1): `index.html` · `parts/manifest.json` · `README.md` · `parts/hair-f-long-front.png` · `parts/eye-cat.png`(교체) · `parts/eye-cat-mono.png`(신규) · `CHANGELOG-92.md`. 파츠 **789→790장**(`eye-cat.png` 교체 1 + `eye-cat-mono.png` 추가 1).
**승인 후 최종 델타 ZIP 제작** — 비교 시트 `/workspace/phase92-seongyeong-compare.png` · `/workspace/phase92-faceshape-and-hair-compare.png` 승인 → `wedding-invitation-phase92-delta.zip`(추가 2 · 변경 5 · 삭제 0). 파일별 SHA256·역검증은 `/workspace/phase92-delta-manifest.txt` 참고.

---

## 1. slender(갸름한형) 역삼각형 비율 완화 — 얼굴형 5종 균형 재조정

- **원인**: `sdFaceWarpAt()` 의 wCheek 이 `0.155H(93)` 위(정수리·이마)를 배율 1.0 으로 두고, `SD_FACE_SX.slender=0.93`·`SD_FACE_JAW.slender=0.86` 으로 아래쪽(볼·턱)만 깎았다. 그 결과 slender 의 이마/볼 폭 비율이 **0.868**(oval 0.835)로 이마·관자놀이가 상대적으로 넓고, 턱/볼 비율 **0.531**(oval 0.591)로 턱이 뾰족한 역삼각형이 됐다.
- **수정**(`sdFaceWarpAt`):
  - `wTop` 항 추가: `sm((y-0.10H)/(0.105H)) · (1-sm((y-0.342H)/(0.055H)))` — 좁히는 형(`top = min(1, sx)`)만 이마·관자놀이를 같은 배율로 좁힌다. 넓히는 형(round·chubby·angular, sx≥1)은 `top=1` → **91차와 픽셀 동일(회귀 0)**.
  - `SD_FACE_WARP_TOP 0.155 → 0.10` (yTop 93→60, 3px 블록 격자 정렬 유지: 60→258 = 66블록).
  - `SD_FACE_SX.slender 0.93 → 0.945`, `SD_FACE_JAW.slender 0.86 → 0.915`.
  - 91차의 `sdWarpFaceRows` 베이스·뒤머리·앞머리 공통 행별 워프(빈틈 방지)·턱 끝 smoothstep 감쇠(0.393H→0.43H)는 그대로 유지.
- **결과**: slender 이마/볼 **0.835**(oval 0.835과 동일) · 턱/볼 **0.560**(oval 0.591, 91차 0.533) · 턱 y225 폭 여 **57→61px**·남 **55→59px** · 볼 y160 폭 여 107→109px(oval 115보다 5% 좁음). oval·round·chubby·angular 얼굴 폭/턱 이론값 변동 0.

## 2. `hair-f-long` 헤어라인 보완 + 무앞머리 여성 헤어 전수 점검

- **원인**: `hair-f-long-front.png` 이마 개방 아치 중앙 y=**119**(158종 중 2번째로 높음·이마 개방 면적 **2,446px** 로 158종 중 1위). 눈썹 상단 y=160 기준 이마가 41px.
- **수정**(`parts/hair-f-long-front.png`, 528px 변경): 이마 개방부 열별 경계 y0(x) 를 코사인 창 `d(x)=12·0.5(1+cos πt)` (|x−240|≤10 최대 12 · ≥34 이면 0) 만큼 내리고, 새 밴드(y0..y0+d−1)는 바로 위 d행 띠를 그대로 내려 그려(외곽선 92,64,46 유지) 밴드 안쪽에 복사된 외곽선색 조각은 위아래 행 값으로 보간했다. 원본은 `/workspace/p92_work/hair_orig_backup/` 에 백업.
- **결과**: 개방부 중앙 y119→**131**(min 129·max 133) · 이마 개방 면적 2,446→**1,936px(−21%)** · y130 개방폭 53→0 · y140 60→59 · y150/160 동일(67/77) · 눈썹·눈·볼·턱 겹침 0 · 머리색 틴트(검정·갈색·금발) 이상 없음.
- **전수 점검**(여성 헤어 158종 중 무앞머리 80종: hairline≤150·개방≥500px): 무앞머리 중앙값 hairline 135·개방 1,7xx~1,9xx 대역. `long`(119·2446)만 뚜렷하게 넓어 수정. `sidewave`(117·2,131)는 사이드 파팅으로 옆머리 피복이 있어 유지, `tucklong`(128·1,885)·`wetlook`(129·1,990)·`halfbun`(128·1,954)·`glamwave`(126·1,930) 등 2,000px 내외는 시각 검수 결과 자연스러워 유지 — 상세 표는 `/workspace/phase92-report.md`.

## 3. 턱 끝 정중앙 미세 잔점 제거

- **원인 규명**: 워프·`sdFillHoles` 가 아니라 **베이스 PNG 자체의 턱 밑 주름선(베이스 원화의 주황 외곽선)** 이 원인.
  - 베이스 PNG 턱 밑 주름선에 순주황 림(예: f-dress `(235,239)=(255,114,18)`, `(243,239)=(242,114,20)`, `(248,237)=(216,99,11)`)이 있고,
  - `sdSkinTintCanvas` 의 `maskSkin()` 이 `sat > 0.90` 인 픽셀을 착색에서 제외했으며,
  - 기존 '주황 림라이트' 정리(`hotPx`)는 실루엣 투명 가장자리 3px 띠 안만 대상이라, 목이 뒤에 있는 **턱 주름선(내부)** 에는 닿지 않았다.
  - 이 1px 주황 점들이 `sdWarpFaceRows` 3px 블록 NEAREST 워프에서 행별 배율차로 이동·합쳐지며 '주황 점 + 경계 번짐'으로 보였다(`sdFillHoles` 는 턱 중심과 무관 — 턱·헤어 사이 이음새 x≈250~252 에서만 12~14px 채움).
- **수정**(`sdSkinTintCanvas` zones 끝 주황 림 정리): 피부 마스크 안쪽의 순주황 림 `rimPx (r>190·g<140·b<45·sat>0.82)` 도 정리 대상에 추가, 턱 주름선 같은 **어두운 이웃(휘도 ≤150) 우선 평균**으로 메워 선을 잇게 했다(마스크에 구멍이 난 베이스(예: m-moden)는 턱 주름 박스 y 0.38~0.415H·x 0.44~0.56W 로 보완).
- **결과**: 28개 베이스 전수 턱·얼굴 영역 순주황 잔점 **137px(27/28 베이스) → 0px**. 함선경 님 셀카(selfie slender) 턱 ×8 확대 컷에서 주황 점 2px → 0px, 주름선이 고르게 이어짐.

---

## 4. 검증 요약 (Playwright 390×844 DPR2 · `p92smoke/capture_smoke92.py`)

- `SD_PNG_VER "?v=20261220p100"` · manifest **v100 / phase 82 / 파츠 790장 / acc 23종**.
- `pageerror` **0** · 동일출처 콘솔 오류 **0**(전체 콘솔 오류 10건 모두 외부 YouTube/Google 텔레메트리) · 4xx/5xx **0** · 비GET 차단 9건 모두 외부 POST · supabase 요청 5건 전부 **GET** → **DB 쓰기 0건**.
- 실제 `#selfie-input` 셀카: `✅ 얼굴 랜드마크 468개로 정밀 분석했어요!` (2.41s) · 태그 8개 p91과 동일 · **sdParts = `long · cat · natural · round · soft · slender` (p91과 완전 동일)** · `sdPngPendingParts(cfg) === []`.
- 대표 렌더 **70/70** pending `[]`(얼굴형 5종 × 여 `long`·`tucklong`·`bob` / 남 `comma`·`dandy` + 유지 액세서리 3종 `flowerwreath`·`earmuffs`·`headphone` × 3헤어 × 5종).
- 머리띠류 5종 미노출 유지(액세서리 24칸 = none+23) · 옛 id 5종 → `none` 폴백 5/5(렌더 동일) · 삭제 머리띠 PNG 요청 0건.

---

## 5. eye-cat(고양이 눈매) A안 + 쌍꺼풀 반영 · eye-cat-mono(무쌍 고양이 눈매) 신규

- **결정**: 함선경 님 확인 후 A안(쌍꺼풀 디벨롭)은 `eye-cat`으로, B안은 무쌍 고양이 눈매 신규 파츠 `eye-cat-mono`로 병행 반영.
- **`parts/eye-cat.png`**(A안 + 쌍꺼풀 라인, 2,250B, SHA256 `6a6c36d2…3967f3`): A안(자연 아몬드-고양이형, 눈 몸통 33×17px) 위에 **1px 다크브라운 아크** 한 줄을 추가 — x200–224 · y178–180 · 눈꺼풀 라인과 **1px 간격 11px / 2px 간격 18px**(최소 1px, 겹침 0) · 3단 은은한 톤 (102,63,35)×14 · (124,80,45)×7 · (146,97,58)×8 · 바깥 눈꼬리 쪽으로 완만히 이어지는 인아웃/아웃라인 형태. 한쪽 29px(양눈 58px) · 좌우 미러 RGBA diff 0 · 1px 고립점 0 · 안테나 0 · 컴포넌트 [413 실루엣 + 29 쌍꺼풀 라인] · deg1 2(라인 양 끝점). 사시 0(미러 대칭). `eyeColor` 파랑 `#2f6f9f` 틴트에서 쌍꺼풀 라인 58px 전 픽셀 동일(변색 0px — 라인이 홍채 틴트 클립 y≥181 밖).
- **`parts/eye-cat-mono.png`**(무쌍 고양이 눈매, 신규 2,029B, SHA256 `bc72a8e4…632486` = `eye-cat-B.png` 바이트 동일): B안(또렷한 아이라인 밀착형, 35×17px) 복사 — 윗눈꺼풀 아이라인 3px 밀착 · 눈꼬리 상승 + 윙 5px · 좌우 대칭 diff 0 · 고립점 0 · deg1 0 · 컴포넌트 [401].
- **등록**: `parts/manifest.json`에 `eye-cat-mono`(kind eye · slot eye · label `무쌍 고양이 눈매` · fit f) 추가 → 파츠 **789 → 790장**(여성 눈 21종). `index.html` `SD_PART_EYES`에 `{ id: "cat-mono", label: "무쌍 고양이 눈매", only: "female" }` 추가(남성 목록 20종 불변) + 레거시 캔버스 폴백(`cat-mono` 크기·`EYE_CFG`) 등록.
- **셀카 분기**(`sdPartsFromFace`, 기존 `cat` 매칭 얼굴·여성만): 쌍꺼풀 신호 점수 = 0.45·min(1, oPos/1.5) + 0.30·ey_updf2 + 0.25·min(1, lidShade/0.5) (oPos=눈 높이 원형 위치, ey_updf2=윗눈꺼풀 라인 짙기, lidShade=1−ey_lid_mean/skinRef=눈 위 음영). **0.55 이상 → `cat`(쌍꺼풀 A안), 미만 → `cat-mono`(무쌍 B안)**.
- **함선경 님 셀카 실측**(#selfie-input 실파이프라인): eyeOpen 0.492 · oPos 1.50 · ey_updf2 0.767 · ey_lid_mean 139.7 / skinRef 169.4 → lidShade 0.176 → **점수 0.768 ≥ 0.55 → `eye-cat`(쌍꺼풀 A안)** · `sdParts = long · cat · natural · round · soft · slender` · 태그 `고양이 눈매` · `sdPngPendingParts(cfg) === []`.
- **분기 분포·회귀**: 대표 셀카 5장 — cat 2(함선경·pixie) / cat-mono 1(long_black) / 비-cat 2(fox·sparkle, 불변). 한국인 500 표본 32명(기존 cat 18 → 여 16): cat 9 · cat-mono 7(56%/44%) · 비-cat 14명 전원 불변(회귀 0).
- **Playwright 검증**(390×844 DPR2 · `p92smoke_eyecat_mono/smoke_eyecat_mono.py`): 렌더 26/26 `sdPngPendingParts(cfg) === []` · `pageerror` 0 · 동일출처 콘솔 0 · 4xx/5xx 0 · Supabase GET 5건만(DB 쓰기 0) · 91차 머리띠 5종 폴백 5/5·삭제 PNG 요청 0 · 유지 3종(flowerwreath·earmuffs·headphone) 정상 · 92차 3건 유지(남자 m-comma 렌더 p92smoke와 바이트 동일).
- **시트**: `/workspace/phase92-eyecat-monolid-compare.png` · 리포트 `/workspace/phase92-eyecat-monolid-report.md`. 승인 후 델타 `wedding-invitation-phase92-delta.zip` 에 수록.


---

## 6. 최종 델타 ZIP · 역검증 (승인 후)

- **기준(clean `f8b1379` / p99)**: `/workspace/p91_release/` (= 91차 델타 적용본 · `SD_PNG_VER "?v=20261220p99"` · manifest v99 · 파츠 789장) → 델타 적용 기준 트리.
- **최종 릴리스 트리**: `/workspace/p92_release/` (= `/workspace/p92_fix/` · `SD_PNG_VER "?v=20261220p100"` · `parts/manifest.json` **v100 / phase 82 / 파츠 790장**).
- **델타 ZIP**: `wedding-invitation-phase92-delta.zip` — **7개 파일**(추가 2: `CHANGELOG-92.md`·`parts/eye-cat-mono.png` / 변경 5: `README.md`·`index.html`·`parts/manifest.json`·`parts/hair-f-long-front.png`·`parts/eye-cat.png` / 삭제 0). 적용: 사이트 루트에서 `unzip -o wedding-invitation-phase92-delta.zip`.
- **역검증**: clean `f8b1379` 사본(`/workspace/p92_reverse_check/`)에 델타 ZIP 압축 해제 → `diff -rq /workspace/p92_release` **0건** · 전 파일 SHA256 일치.
- **파츠 수**: `parts/manifest.json` `parts` **790개**(여성 눈 21종) = manifest 참조 PNG 790장 전부 존재. `parts/*.png` 실파일 **791장** = 790 파츠 + manifest 비등록 공용 헬퍼 `parts/skin-mask.png`(피부 마스크 타일 · 91차 `f8b1379`와 동일 · 델타 무변경) 1장.
- **최종 스모크**(390×844 DPR2 · `/workspace/p92_release/` 서빙): `/workspace/phase92-release-smoke-selfie.png` · `/workspace/phase92-release-smoke-customizer.png` · 리포트 `/workspace/p92smoke/smoke92_release_report.json`.
