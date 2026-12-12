# CHANGELOG 45차 — 여/남 신규 헤어 8종 · 신규 동물 6종

기준: `c8ca7a4` (44차 배포본) · 배포 시 이 델타를 그대로 덮으면 됩니다.

## 바뀐 파일 (26개)

| 구분 | 파일 | 내용 |
|---|---|---|
| 코드 | `index.html` | `SD_PNG_VER`·`PET_IMG_VER` → `?v=20261213p46`, `SD_PART_HAIRS` 여 4·남 4 추가, **`SD_SHORT_HAIRS` 53 → 54**(`braidedbun` 1종), `PET_BREEDS` 6종 추가, `SD_PET_IMAGE_LABELS` 6종 매핑 |
| 문서 | `parts/manifest.json` | **v46 / phase 45**, 파츠 586장(신규 16장), 노트 133개 |
| 문서 | `README.md` | 최신 기준 45차 + `0-26) 💌 45차` 절 |
| 문서 | `CHANGELOG-45.md` | 이 문서 |
| 헤어 | `parts/hair-f-ringletlong-{front,back}.png` | 코르크스크류 장발 |
| 헤어 | `parts/hair-f-puppytail-{front,back}.png` | 하이 퍼피 테일 |
| 헤어 | `parts/hair-f-oneshoulder-{front,back}.png` | 한쪽 어깨 롱 |
| 헤어 | `parts/hair-f-braidedbun-{front,back}.png` | 땋은 낮은 번 |
| 헤어 | `parts/hair-m-lowbunm-{front,back}.png` | 낮은 번 |
| 헤어 | `parts/hair-m-frohawk-{front,back}.png` | 아프로 호크 |
| 헤어 | `parts/hair-m-halfupm-{front,back}.png` | 하프 업 |
| 헤어 | `parts/hair-m-curlypony-{front,back}.png` | 곱슬 포니테일 |
| 동물 | `pets/pet-hippo.png` | 아기 하마 |
| 동물 | `pets/pet-giraffe.png` | 아기 기린 |
| 동물 | `pets/pet-lion.png` | 아기 사자 |
| 동물 | `pets/pet-elephant.png` | 아기 코끼리 |
| 동물 | `pets/pet-polarbear.png` | 아기 북극곰 |
| 동물 | `pets/pet-goldfish.png` | 아기 금붕어 |

> 기존 파츠 570장 · 기존 동물 116장은 **변경 0장**(삭제 0장 · 파일명 변경 0장). 액세서리는 이번 차수에도 **추가하지 않았습니다**(브리프 지시: 액세서리 확장 전면 중단).

## 1) 신규 헤어 8종 (여 4 · 남 4) — 336×600 RGBA

| 성별 | 신규 헤어 | 뒤 레이어 최하단 y | 비고 |
|---|---|---|---|
| 여 | 코르크스크류 장발 `ringletlong` | 347 | 가슴까지 내려오는 나선 컬 — 롱 |
| 여 | 하이 퍼피 테일 `puppytail` | 296 | 정수리 높이 반묶음 + 얼굴 옆 잔컬 — 중단발 |
| 여 | 한쪽 어깨 롱 `oneshoulder` | 312 | 깊은 옆 가르마로 한쪽 어깨만 덮음 — 롱 |
| 여 | 땋은 낮은 번 `braidedbun` | 189(앞 232) | 목덜미 땋은 번 — 숏/올림 |
| 남 | 낮은 번 `lowbunm` | 176 | 목덜미 작은 번 — 숏 |
| 남 | 아프로 호크 `frohawk` | 185 | 곱슬 띠 크레스트 — 숏 |
| 남 | 하프 업 `halfupm` | 301 | 정수리 작은 매듭 + 어깨까지 푼 머리 |
| 남 | 곱슬 포니테일 `curlypony` | 176 | 뒤로 묶은 곱슬 포니테일 |

### `SD_SHORT_HAIRS` 53 → **54종**

`SD_SHORT_HAIRS` 는 짧은 머리에 `guest-bob-*.png`(단발 몸통)를 쓰게 하는 판정입니다. **긴 머리를 넣으면 어깨머리가 잘려 보이고, 짧은 머리를 빼면 어깨로 흐르는 긴 머리칼이 남습니다.** 44차와 같은 기준(뒤 레이어 실측)으로 이번 신규 4종을 판정했습니다.

| 헤어 | 뒤 레이어 최하단 y | 판정 | 근거 |
|---|---|---|---|
| `braidedbun` 땋은 낮은 번 | 189 (앞 232) | **추가** | 턱선 위에서 끝나는 올림 번 |
| `puppytail` 하이 퍼피 테일 | 296 | **제외** | 어깨를 덮는 중단발(44차 `butterflycut` 277 과 같은 대역) |
| `oneshoulder` 한쪽 어깨 롱 | 312 | **제외** | 어깨를 덮는 롱 |
| `ringletlong` 코르크스크류 장발 | 347 | **제외** | 가슴까지 내려오는 롱 |

- 결과: **54종** — 중복 0 · 신규 1종 포함 · 잘못 들어간 항목 0. 남자 헤어 4종은 이 배열의 판정 대상이 아닙니다(코드가 `gender !== "male"` 조건).
- README·CHANGELOG-45·`index.html`·manifest 가 **100% 일치**합니다.

### 품질 점검 (신규 8종 앞/뒤 전부)

| 헤어 | 피부색 오염 | `alpha===0` RGB 잔여 | 목 구역 알파 0 | 정수리 빗살 톱니 | 두 눈 홍채 |
|---|---|---|---|---|---|
| `ringletlong` | 0px | 0px | 턱선 236~241행만(최대 54px) | 1 | 가림 0px |
| `puppytail` | 0px | 0px | 턱선 236~241행만(최대 54px) | 1 | 가림 4px |
| `oneshoulder` | 0px | 0px | 턱선 행 + 어깨 끝 6px | 1 | 가림 69px(44차 최대 444px 대비 안전) |
| `braidedbun` | 0px | 0px | 0px | 1 | 0px |
| `lowbunm` · `frohawk` · `halfupm` · `curlypony` | 0px | 0px | 0px | 각 1 | 각 0px |

- `alpha === 0` 픽셀의 RGB 는 네 종 모두 **(0,0,0) 완전 초기화**, 파일 크기 18~27KB(앞) / 1~46KB(뒤).
- 눈 홍채는 앱 합성 8/8 에서 두 눈 모두 노출(위 표의 '가림'은 눈 마스크와 겹치는 가장자리 픽셀 수).

### 제작 중 잡은 결함 (3건)

1. **남자 4종의 높은 헤어라인** — 레퍼런스가 민머리(정수리 y=74)라 AI 가 이마를 덮지 않고 그린 컷이 있었습니다. 베이스의 민머리 이마가 드러나 '가발'처럼 보여서, **정수리 꼭대기를 축으로 프론트 레이어를 세로로만 늘려** 헤어라인을 눈썹 바로 위(167~168행)까지 내렸습니다(형태·가르마는 유지). 1차 프롬프트로 만든 4종은 이 보정 후 확정.
2. **하이탑 페이드 폐기 → 낮은 번으로 교체** — 3차까지 프롬프트를 바꿔도 이마가 크게 벌어지고 옆머리 짧은 부분이 '피부'로 분류돼 깨졌습니다. 실루엣은 좋았지만 요구 품질(헤어라인·피부 오염 0px)을 못 맞춰 **`lowbunm`(낮은 번)으로 교체**하고 하이탑 파츠는 만들지 않았습니다.
3. **얇은 머리 테(고리) 조각** — 헤어라인 보정 뒤 뒤 레이어에 1~2px 짜리 머리 고리가 남아 베이스 머리 바깥에 회색 선으로 보였습니다. 연결 성분 400px 미만 조각을 제거하고, 실루엣 반투명 테는 머리카락 색으로 채워 없앴습니다.

## 2) 신규 동물 6종 (116장 → 122장 · 등록 111 → 117종)

아기 하마 `hippo` · 아기 기린 `giraffe` · 아기 사자 `lion` · 아기 코끼리 `elephant` · 아기 북극곰 `polarbear` · 아기 금붕어 `goldfish`

- 기존 원화 동물 화풍 레퍼런스로 `images --edit` 생성 → 흰 배경 제거 → 높이 **202px** 정규화(폭 121~246px).
- `PET_BREEDS`(라벨·한 줄 설명·`size: small_pet`)와 `SD_PET_IMAGE_LABELS`(AI 라벨 → 파츠 id) 모두 등록했습니다: `hippopotamus`·`giraffe`·`lion`·`elephant`·`polar bear`·`goldfish` 및 각 이형(異形) 표기.
- 기존 111종과 겹치지 않는 동물만 골랐습니다(강아지·고양이·새·바다동물 계열은 이미 등록분이 많아 사바나·북극·수족관 계열로 구성).

## 3) 버전·검증 결과

| 항목 | 결과 |
|---|---|
| `SD_PNG_VER` · `PET_IMG_VER` | `?v=20261213p46` |
| `parts/manifest.json` | **v46 / phase 45**, 파츠 586장(신규 16 · 기존 570 변경 0 · 고아 0 · front/back pair 누락 0) |
| 전수 HTTP | **713개**(파츠 586 + 동물 122 + `index.html`·`manifest.json`·`README.md`·`CHANGELOG-45.md`·`std13-features-43.json`) 전부 **200**, 4xx/5xx **0** |
| 브라우저(390×844) | `pageerror` 0 · `console.error` 0 · 파츠 로드 실패 0 |
| 카탈로그 | 여 113 + 남 96 = **ID 중복 0** · `PET_BREEDS` 117종 전부 파일 존재 · 신규 헤어 8종 앱 합성 **8/8** · 신규 동물 6종 스테이지 **6/6** |
| 반려동물 인식 회귀 | **표준 13장 13/13**(`std13-features-43.json` 13장) · 표준 12장 12/12 · 단위 34케이스 26/34 · CC 15장 6/15 · 턱시도 6장 3/6 — **44차와 완전 동일**(`petBreedGuess` 무수정) |
| 변경 | 수정 3(`index.html`·`README.md`·`parts/manifest.json`) + 추가 23(`CHANGELOG-45.md` + 헤어 16장 + 동물 6장) = **26파일**, **삭제 0** |
| 델타 적용 테스트 | 새 `c8ca7a4` 사본에 `wedding-invitation-phase45-delta.zip`(26파일·846KB) 적용 → 작업본과 **MD5 차이 0**(825/825 파일) · 적용 사본에서도 전수 713/713 200·에러 0·신규 헤어 8/8·동물 122/122 재확인 |
