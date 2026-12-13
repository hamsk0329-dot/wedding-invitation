# CHANGELOG 56차 — 중장년 얼굴 · 새치/은발/백발 · 셀카 인식 연동

작업 기준: `018a9d9` (55차 라이브)
작업일: 2026-12-13

## 1. 중장년 얼굴 특징 (기본값 `none`, 선택·인식 시에만 적용)

| 슬롯 | 파츠 | 파일 | 설명 |
|---|---|---|---|
| 눈 | 인자한 눈매 | `parts/eye-kind.png` · `eye-kind-m.png` | 눈꼬리를 3px 안쪽으로 내린 워프 + 눈밑 잔선. 기존 17% 축소 눈 비율·홍채 착색·2등신 워프 위에서 자연스럽게 동작 |
| 눈 | 눈가 주름 눈매 | `parts/eye-crow.png` · `eye-crow-m.png` | 위 + 바깥 눈꼬리 실금 2가닥·눈밑 주름. 선은 저채도라 피부톤 착색이 건드리지 않음 |
| 주름 | 은은한 미소 주름 | `parts/wrinkle-smile.png` | 팔자 주름 + 입가 미소선. 반투명 레이어 |
| 주름 | 잔주름(이마·눈가) | `parts/wrinkle-full.png` | 이마 가로선 + 눈밑 + 눈꼬리 + 팔자 |
| 수염 | 깔끔한 콧수염 | `parts/facial-mustache.png` | 남성 전용, 헤어 컬러로 착색 (`noStrand`, `center:92`) |
| 수염 | 짧은 턱수염 | `parts/facial-beard.png` | 남성 전용, 턱·구레나룻 + 콧수염 연결 |

- 레이어 순서: … mouth → nose → brow → blush → **facial → wrinkle** → glasses → hair-front → acc.
- `sdDefaultParts()`에 `wrinkle:"none"`, `facial:"none"` 추가. 필드가 없는 기존 `avatar_data`는 자동으로 `none` 처리 → 기존 하객·방명록 변화 0.
- 커스터마이저에 `주름`(여·남) / `수염`(남성만 표시) 칩 추가.

## 2. 새치·은발·백발

- `SD_PART_HAIR_COLORS` 16→18색: `새치 회색 #4b4744`, `백발 #f4f3f0` 추가, `은발 #dcdcdf` 유지.
- 밝은 회색·흰 머리 전용 7단 램프(`SD_LIGHT_TINT_RAMPS`) — 원본 픽셀 명도 순위(2~94%)를 램프에 고르게 펼쳐 **외곽선·중간 회색·하이라이트 결**을 보존. 반투 가장자리는 외곽선 쪽으로 어둡게 물들여 실루엣 유지.
- 새치는 같은 램프 위에 세로 실금 노이즈(`sdStrandNoise`)로 은발 가닥을 섞고, 수염 레이어는 `noStrand`로 가닥 없이 착색.
- 새치·백발은 일반 흑발·갈색 머리 인식에서 제외(`SD_HAIR_PLAIN_COLORS`) → 젊은 사진이 새치로 튀지 않음.

## 3. 중장년 헤어 4종

| 성별 | id | 라벨 |
|---|---|---|
| 여 | `gracewave` | 우아한 웨이브 펌 (어깨 위 S컬) |
| 여 | `elegantbob` | 단정한 숏 보브 (턱 길이) |
| 남 | `side28` | 단정 2:8 가르마 (낮은 앞머리) |
| 남 | `classicpomade` | 클래식 포마드 |

- `SD_PART_HAIRS` 여 141→143 · 남 124→126, `SD_SHORT_HAIRS`에 `gracewave`·`elegantbob` 추가 (단발 몸통 사용).
- 기존 `pomade`(포마드) 파츠는 그대로 보존 — 신규는 `classicpomade`로 분리.

## 4. 셀카 인식 연동

- `sdHairMetricsFull()`가 머리카락 픽셀의 `silverFrac`(밝은 무채색 비율) · `darkFrac` · `hairLum`(중앙 명도)를 반환.
- `sdAnalyzeSelfie()`가 팔자·눈밑·이마의 얇은 어두운 선 밀도로 `wrinkleScore`, 인중·턱 그늘로 `beardFrac`/`moustacheFrac`/`chinFrac`을 반환.
- `sdPartsFromFace()` 규칙:
  - 은발: `silverFrac ≥ 0.28 && hairLum ≥ 122` → 은발(`#dcdcdf`) / `hairLum ≥ 175`면 백발(`#f4f3f0`)
  - 새치: `silverFrac ≥ 0.10 && darkFrac ≥ 0.10 && hairLum < 130` → `#4b4744`
  - 주름: `wrinkleScore ≥ 0.34` 또는 은발/새치/수염이면 `smile`, `≥0.58`이면 `full`
  - 눈: 은발이거나 `wrinkleScore ≥ 0.50`이면 `kind`, `≥0.58`이면 `crow`
  - 수염: 남성 + `beardFrac ≥ 0.24 && chinFrac ≥ 0.10` → `beard`, `moustacheFrac ≥ 0.24 && beardFrac ≥ 0.15` → `mustache`
  - 은발 머리 + 수염 그늘 없음이면 '짧은 머리'를 남성 단서에서 제외 → 어머니 사진의 성별 오판 방지

## 5. 검증

- `018a9d9` 새 사본 + 델타 적용 후 해시 diff 0.
- Playwright 390×844: 전수 HTTP 200 · 콘솔 에러 0 · 페이지 예외 0 · 표준 반려동물 13/13.
- 7가지 피부톤 × 중장년 파츠 × 새치/은발/백발 × 카메라 줌 육안 검증.
- 신규/수정 PNG 전수 `alpha==0` 픽셀 RGB `(0,0,0)` 0px.

## 6. 산출물

- `/workspace/wedding-invitation-phase56-delta.zip` (추가·변경 파일만, 삭제 0)
- `/workspace/preview-phase56.png`
