# CHANGELOG 91차 — 얼굴형 빈틈·턱 단차 수정 + 소품 형태 보존 배치 + 귀마개·헤드폰 v3 보완 + 머리띠류 5종 제거 (최종 통합 델타, 기준 라이브 `5246ef6` / p98)

기준: 라이브 **`5246ef6`** (p98 · manifest v98 · 파츠 794장 · 동일본 `/workspace/p90_release/`) 위 최종 통합 작업본 `/workspace/p91_release/`.
구성: `/workspace/p91_shape/`(91차 v2+v3 반영) 복사본 + **머리띠류 5종 완전 제거**(PNG 5장 삭제 · manifest 항목 제거 · index.html 목록/폴백) + 메타데이터(p99 / manifest v99).
캐시 버스터 `SD_PNG_VER = "?v=20261220p98"` → **`"?v=20261220p99"`**.
변경 파일(**11개**): **추가 1** `CHANGELOG-91.md` · **변경 5** `index.html` · `parts/manifest.json` · `README.md` · `parts/acc-earmuffs.png` · `parts/acc-headphone.png` · **삭제 5** `parts/acc-headband.png` · `parts/acc-band.png` · `parts/acc-ribbonband.png` · `parts/acc-catears.png` · `parts/acc-bunnyears.png` — 델타 `wedding-invitation-phase91-delta.zip`.
파츠 **794 → 789장**(삭제 5 · PNG 2장 교체 · 추가 0) · 액세서리(`acc-*`) **28 → 23종**.

---

## 0. 이번 91차의 범위

1. **머리띠류 5종 완전 제거** — `acc-headband`(진주 머리띠) · `acc-band`(심플 머리띠) · `acc-ribbonband`(리본 머리띠) · `acc-catears`(고양이 귀 머리띠) · `acc-bunnyears`(토끼 귀 머리띠). 91차 v3 시트를 본 함선경(@hamseongyeong9) 님이 5종을 아예 전부 빼기로 결정.
   - **유지**: `acc-flowerwreath`(들꽃 화관) · `acc-earmuffs`(귀마개) · `acc-headphone`(슬림 헤드폰).
2. **얼굴형 5종 빈틈·단차 수정 (91차 v1)** — `sdWarpFaceRows()` 로 베이스·뒤머리·앞머리 공통 행별 워프 + 턱 끝 `smoothstep` 감쇠.
3. **소품 형태 보존 배치 (91차 v2)** — `sdDrawAccShaped()`; 남은 **23종** acc 에 행별 비균일 워프 대신 강체 이동·균일 스케일만 적용.
4. **귀마개·헤드폰 v3 PNG 2장 + 남자 레거시 보정 해제 (91차 v3)** — `acc-earmuffs` · `acc-headphone` 재구성, 남자 `headphone`/`earmuffs` 의 `sdAccMaleShiftY`·1.10배 보정 면제.
5. **제외(미변경)**: 그 외 파츠 PNG 전종 · 베이스 28장 · 반려동물 파이프라인 · 셀카 인식/매칭 로직(90차 p98 그대로) · 89차 이목구비 · 안경·볼터치·표정.

---

## 1. 머리띠류 5종 완전 제거

| id | 라벨 | 파일 | 처리 |
|---|---|---|---|
| `acc-headband` | 진주 머리띠 | `parts/acc-headband.png` | **D** (삭제) |
| `acc-band` | 심플 머리띠 | `parts/acc-band.png` | **D** (삭제) |
| `acc-ribbonband` | 리본 머리띠 | `parts/acc-ribbonband.png` | **D** (삭제) |
| `acc-catears` | 고양이 귀 머리띠 | `parts/acc-catears.png` | **D** (삭제) |
| `acc-bunnyears` | 토끼 귀 머리띠 | `parts/acc-bunnyears.png` | **D** (삭제) |

- **파일**: `/workspace/p91_release/parts/` 에서 PNG 5장 삭제. `parts/` 실물 PNG 795 → 790장(등록 파츠 794 → **789장** + 등록 외 `skin-mask.png` 1장은 종전과 동일).
- **`parts/manifest.json`**: `parts[]` 에서 5종 항목 제거(794 → **789개**, acc 28 → **23종**), `version` **98 → 99**, `updated` `2026-12-20`, `notes[0]` 에 91차 최종 통합 1줄 추가.
- **`index.html`**:
  - `SD_PART_ACCESSORIES` 에서 5종 칩 제거 → 커스터마이저 액세서리 슬롯 **29 → 24개**(`없음` + 23종, 실화면 표시 `1/24`). 랜덤 코디(`sdPickOne(SD_PART_ACCESSORIES)`)·`SD_PART_LIVE` 도 같은 배열을 쓰므로 자동 제외.
  - `SD_ACCESSORY_ALIAS` 에 **옛 저장값 폴백** 추가: `headband/band/ribbonband/catears/bunnyears → "none"`. 기존 방명록 DB·저장값에 5종 id 가 남아 있어도 `sdPartId("accessory", id)` 가 `none` 으로 정규화되고, `sdPngEntryOf` 는 manifest 에 없는 파츠를 요청하지 않으므로 **404·빈 파츠·깨진 이미지 0**. (manifest 에 없는 acc 는 `accP=null` → 액세서리 레이어를 그리지 않음)
  - 35차 주석의 `parts/acc-*.png 28종` → `23종` 갱신.
  - `SD_PNG_VER` `?v=20261220p98` → **`?v=20261220p99`**.
- **유지 3종**: `acc-flowerwreath`(들꽃 화관) · `acc-earmuffs`(귀마개) · `acc-headphone`(슬림 헤드폰) — 파일·manifest·목록·렌더 그대로.
- **검증(Playwright 실화면)**: 슬롯 `1/24` · 24개 라벨에 머리띠 5종 라벨 0건 · 화관 `17/24` · 헤드폰 `13/24` · 귀마개 `21/24` 정상 노출 및 스테이지 적용 확인. 옛 id 5종 투입 시 `sdPartId`=`none` · `none` 렌더와 픽셀 동일 5/5 · 삭제 PNG 요청 **0건** · 4xx/5xx **0건**.

---

## 2. 얼굴형 5종 빈틈·단차 수정 (91차 v1 → `sdWarpFaceRows`)

- **원인**: 90차는 베이스만 워프하고 뒤머리·앞머리는 원본 폭 그대로 둬 `slender`(갸름한형) 볼·귀 옆에 내부 투명 빈틈이 생기고 `sdFillHoles` 가 주변 피부·머리 평균색으로 메워 갈색/흰 얼룩을 만들었다. 또 `wJaw` 가 y222→238.8 에서 1.0 으로 돌아가 **턱 끝(y≈240)만 원폭**으로 튀어나와 V자 단차가 생겼다.
- **수정**:
  - `sdWarpFaceRows(g, img, sx, jaw, W, H)` 하나로 **뒤머리·베이스·앞머리**를 같은 행별 배율·3px 블록 NEAREST 로 워프(`sdDrawBaseShaped` 는 얇은 래퍼). 헤어라인·옆머리·귀·턱·목의 상대 기하가 oval 과 동일해져 빈틈/얼룩이 원리적으로 0.
  - `wJaw` 하강을 **0.393H(235.8) → 0.43H(258)** smoothstep 으로 연장(턱 끝까지 좁게 유지 후 목 구간에서 복귀, 어깨 y258 부터 배율 1). 블록 루프 `yTop 93 → yEnd 258`.
  - 90차 전용 보정(윗머리 클립·림픽셀 재칠·`sdHairCoverMask`/`sdBaseAlphaMask` 캐시) 제거.
  - 무워프 유지: 눈·입·코·눈썹·볼터치·주름·수염·안경.
- **실측**:
  - 전수 300헤어 × 얼굴형 5종(1,500 실렌더) 내부빈틈 합계: `slender` **38,110 → 21,311px**, oval 대비 +30px 초과 헤어 **161 → 0종**, 최대 덩어리 418 → **329px**(oval 기준 329). `f-long|slender` 640→**231**, `f-bob|slender` 508→**173**, `m-comma|slender` 31→**0**, `m-dandy|slender` 44→**0**.
  - 턱 끝(y240) 폭: 전 5종 전부 25(여)/37(남) → 후 여 **25·27·27·22·27** · 남 **37·39·39·33·39** (oval·round·chubby·slender·angular). `slender/oval` 폭 비율 y234 1.000→0.861 · y240 1.000→0.880 · y258 1.000.
  - **oval(계란형)은 90차와 픽셀 완전 동일**(대표 22/22 diff 0).

---

## 3. 소품 형태 보존 배치 (91차 v2 → `sdDrawAccShaped`)

- **원인**: 91차 v1 은 액세서리에도 `sdWarpFaceRows`(행별 비균일 배율)를 적용해 머리띠 진주·헤드폰 이어컵·귀걸이가 찌그러지고 기울었다(이어컵 가로÷세로비 slender 0.844 · chubby 1.129, 귀걸이 기울기 20.4°).
- **수정**: `sdDrawAccShaped(g, ac, accId, sx, jaw, W, H)` 신설 — 소품에 행별 워프를 쓰지 않고 **강체 이동·균일 스케일**만 적용(기준 배율은 `sdFaceWarpAt(y)` 재사용). 남은 **23종** 분류:

| 전략 | 대상(23종) | 변환 |
|---|---|---|
| 분리 강체 이동 | `earring` | 좌/우 반쪽 각각 훅 상단 4행 중심의 가로 변위만 평행이동(회전 0°) |
| 밴드 균일 + 이어컵 강체 | `headphone` · `earmuffs` | 밴드 = 부착 분할행 기준 균일 스케일 · 좌우 이어컵/털귀마개 = 각 중심 가로 변위만 강체 이동 |
| 강체 이동 | 머리핀 10종(`ribbon`·`flower`·`pearlpin`·`hairclaw`·`ribbonpin`·`daisypin`·`roundclip`·`starclip`·`leafpin`·`butterflypin`) + `scarf` | 파츠 전체 무게중심 가로 변위만 평행이동 |
| 균일 스케일 | `beret`·`beanie`·`cap`·`bucket`·`newsboy`·`checkberet`·`headsunglass`·`flowerwreath`·`partyhat` (9종) | 부착부(아래쪽 20% 질량) y 배율로 중심 x=240·피벗 contactY 균일 스케일 |

- **실측**: 이어컵 가로÷세로비 **0.844~1.129 → 1.000**(행 편차 0.131 → 0.000) · 귀걸이 추가 기울기 **20.4° → 0.0°** · 머리띠/모자 종횡비 0.927~1.105 → **0.996~1.012** · 5조합 소품 기인 빈틈 0.
- 미세 기록: `chubby` 머리띠 아치 좌상단 1px(총 7px) 걸침(해당 머리띠 5종은 최종 제거됨) · 남자 짧은머리 귀마개/이어컵의 설계상 돌출은 v3 에서 감소.

---

## 4. 귀마개·헤드폰 v3 PNG 2장 + 남자 레거시 보정 해제 (91차 v3)

| 파일 | 내용 | 크기 전→후 | 불투명 px 전→후 | bbox 전→후 | AFTER sha256 |
|---|---|---:|---:|---|---|
| `parts/acc-earmuffs.png` | 밴드를 정수리 아치로 이어 연결, 털 귀마개를 실제 귀 위치(180.5, 190.9)/(299.5, 190.9)로 정렬 | 11,272 → 8,658 | 3,442 → 4,510 | (175,97,312,217) → (165,86,315,213) | `550b8e700edc208eeec129232f22edc9adc2df286f1e000ee94f216ec853f3a2` |
| `parts/acc-headphone.png` | 밴드를 정수리 아치(상단 y86)로 밀착, 이어컵(원형 유지)을 귀 위치(180.5, 191.5)/(299.5, 191.5)로 이동 | 10,661 → 6,462 | 2,516 → 2,905 | (187,121,299,216) → (169,86,311,207) | `9a0ca085db01c1756286542fd4413c33563cdffc100c19ca602ddb4cb2b76817` |

- **`index.html` 5줄 패치**: `headphone`·`earmuffs` 는 78차 통일 480×600 두상에 맞춰 PNG 를 재배치했으므로 35차 남자 소품 이동(`sdAccMaleShiftY`)과 59차 남자 헤드폰 1.10배 보정을 적용하지 않는다(`accNoMaleTune`). 나머지 21종 acc 의 남자 보정은 v2 그대로.
- **실측**: 밴드 끊김 행 40→**0** · 얼굴 중앙면 덮음 252/409→**0** · 남자 대표 헤어 overhang m-dandy 헤드폰 800/868→**148/179px**, m-comma 귀마개 628/825→**378/433px**. 전 얼굴형(5형) 관자·귀 위치에서 일관, 좌우 대칭.
- 참고: v3 에서 머리띠 5종 PNG 도 끝단 단축 수정됐으나, 최종 승인에서 5종 자체가 제거되어 델타 ZIP 에는 **삭제(D)** 로만 반영된다.

---

## 5. 검증 — 실화면 스모크 (Playwright 390×844 DPR2 · 모바일 UA · DB 쓰기 0건) · 역검증

- **판정 트리**: `/workspace/p91_release/` · `SD_PNG_VER "?v=20261220p99"` · `parts/manifest.json` **v99 / phase 82** · manifest parts **789개**(acc 23종).
- **네트워크 가드**: `GET/HEAD` 외 전부 abort → 차단 10건(POST), 모두 외부 YouTube/Google 텔레메트리(`jnn-pa.googleapis.com`, `www.youtube.com`). **supabase 차단 0** · supabase 요청 7건 전부 `GET` → **방명록 DB 쓰기 0건**.
- **오류 0**: `pageerror` 0 · 동일출처 콘솔 오류 0(전체 콘솔 오류 11건은 전부 외부 텔레메트리 `net::ERR_FAILED`) · 4xx/5xx 응답 0(동일출처 0) · 삭제 머리띠 PNG 요청 0건.
- **커스터마이저 액세서리 목록**: 슬롯 `1/24` · 머리띠 5종 미노출 · 들꽃 화관 `17/24` · 슬림 헤드폰 `13/24` · 귀마개 `21/24` 정상 노출·적용.
- **옛 방명록 폴백**: 제거 5종 id → `sdPartId('accessory', id)` = `none` 5/5 · `none` 렌더와 dataURL 픽셀 동일 5/5 · pending `[]`.
- **파츠 실렌더 33/33** `sdPngPendingParts(cfg) === []`: `acc-earmuffs`·`acc-headphone` × 여 `f-long` · 남 `m-comma` · 남 `m-dandy` × 얼굴형 5종(30) + 유지 3종(`flowerwreath`·`earmuffs`·`headphone`).
- **실제 `#selfie-input` 파이프라인**(함선경 님 셀카 원본 투입): 상태 `✅ 얼굴 랜드마크 468개로 정밀 분석했어요!` (3.49s · engine landmark) · UI 태그 `내추럴 베이지 피부 · 긴 생머리 · 다크브라운 · 고양이 눈매 · 자연 눈썹 · 둥근 코 · 살짝 미소 · 수줍은 볼` · **sdParts = `long · cat · natural · round · soft · slender` ✓** · `sdPngPendingParts(cfg) === []` · `accessory = none`. (90차 p98 결과와 동일 — 회귀 0)
- **산출물**: `/workspace/phase91-release-smoke-acc.png`(액세서리 목록·귀마개/헤드폰 실렌더) · `/workspace/phase91-release-smoke-selfie.png`(셀카 실파이프라인) · 캡처 메타 `/workspace/p91smoke/smoke91_report.json` · 스크립트 `/workspace/p91smoke/capture_smoke91.py` · `/workspace/p91smoke/build_smoke91.py`.
- 참고 리포트: 91차 v1 `/workspace/phase91-faceshape-report.md` · v2 `/workspace/phase91-accfix-report.md` · v3 `/workspace/phase91-v3-accparts-report.md`.
- **역검증**: clean `5246ef6` 사본(`/workspace/p91_reverse_check/`)에 D 5파일 삭제 + 델타 ZIP 압축 해제를 적용한 뒤 `diff -rq /workspace/p91_release` → **0건**.

---

## 6. 배포 메모

- 사이트 루트에서 `unzip -o wedding-invitation-phase91-delta.zip` (덮어쓰기) 후 **삭제 5파일 제거**: `parts/acc-headband.png` · `parts/acc-band.png` · `parts/acc-ribbonband.png` · `parts/acc-catears.png` · `parts/acc-bunnyears.png`. 변경 **11개 파일**(추가 1 · 변경 5 · 삭제 5) — 상세 목록·SHA256·바이트는 `/workspace/phase91-delta-manifest.txt`.
- `index.html`: `SD_PNG_VER = "?v=20261220p99"` 로 파츠 URL 캐시 갱신(파츠 789장).
- `parts/manifest.json`: `version 98→99`, `updated 2026-12-20`, `notes[0]` 91차 통합 1줄 추가, `parts` 배열 794→789개(머리띠 5종 제거).
- `README.md`: 상단에 91차 최종 통합 블록 추가. `CHANGELOG-91.md` 신규.
- 되돌리기: 이전 `5246ef6` (`p98`) 상태로 복원.
