# CHANGELOG 47차 — 여/남 신규 헤어 8종 · 신규 동물 6종

기준: `667d796` (46차 배포본) · 배포 시 이 델타를 그대로 덮으면 됩니다.

## 바뀐 파일 (26개)

| 구분 | 파일 | 내용 |
|---|---|---|
| 코드 | `index.html` | `SD_PNG_VER`·`PET_IMG_VER` → `?v=20261213p48`, `SD_PART_HAIRS` 여 4·남 4 추가(여 117 → 121 · 남 100 → 104), **`SD_SHORT_HAIRS` 57 → 58**(`beehive` 1종), `PET_BREEDS` 6종 추가(123 → 129종), `SD_PET_IMAGE_LABELS` 6종 매핑 |
| 문서 | `parts/manifest.json` | **v48 / phase 47**, 파츠 618장(신규 16장), 노트 **135개**(46차 134개 전부 보존 + 47차 노트 1개를 index 0에 추가) |
| 문서 | `README.md` | 최신 기준 47차 + `0-28) 💌 47차` 절 |
| 문서 | `CHANGELOG-47.md` | 이 문서 |
| 헤어 | `parts/hair-f-boxbraids-{front,back}.png` | 박스 브레이드 |
| 헤어 | `parts/hair-f-volumemagic-{front,back}.png` | 볼륨 매직 |
| 헤어 | `parts/hair-f-beehive-{front,back}.png` | 벌집 업스타일 |
| 헤어 | `parts/hair-f-twistout-{front,back}.png` | 트위스트 아웃 |
| 헤어 | `parts/hair-m-crewcut-{front,back}.png` | 크루컷 |
| 헤어 | `parts/hair-m-mjellyperm-{front,back}.png` | 젤리펌 |
| 헤어 | `parts/hair-m-tuckback-{front,back}.png` | 귀 뒤 슬릭 |
| 헤어 | `parts/hair-m-midcurtain-{front,back}.png` | 미들 커튼 |
| 동물 | `pets/pet-dolphin.png` | 아기 돌고래 |
| 동물 | `pets/pet-jellyfish.png` | 아기 해파리 |
| 동물 | `pets/pet-bee.png` | 아기 꿀벌 |
| 동물 | `pets/pet-snail.png` | 아기 달팽이 |
| 동물 | `pets/pet-calf.png` | 아기 송아지 |
| 동물 | `pets/pet-swan.png` | 아기 백조 |

> 기존 파츠 602장 · 기존 동물 128장은 **변경 0장**(삭제 0장 · 파일명 변경 0장). 액세서리는 이번 차수에도 **추가하지 않았습니다**(브리프 지시: 액세서리 확장 전면 중단).

## 1) 신규 헤어 8종 (여 4 · 남 4) — 336×600 RGBA

| 성별 | 신규 헤어 | 뒤 레이어 최하단 y | 앞머리 끝 y | 성격 |
|---|---|---|---|---|
| 여 | 박스 브레이드 `boxbraids` | 360 | 174 | 정수리 가르마에서 수십 가닥의 가는 땋은머리가 어깨 아래로 흐르는 장발 |
| 여 | 볼륨 매직 `volumemagic` | 339 | 128 | 뿌리 볼륨 + 옆 가르마 + 한쪽 귀 뒤로 넘긴 매직 스트레이트 장발 |
| 여 | 벌집 업스타일 `beehive` | 228 | 177 | 앞머리에서 뒤로 넘겨 정수리에 세운 벌집형 업스타일 |
| 여 | 트위스트 아웃 `twistout` | 271 | 174 | 두 갈래 꼬임을 푼 탄력 있는 곱슬 덩어리, 턱·어깨 길이 |
| 남 | 크루컷 `crewcut` | 181 | 141 | 짧게 세운 윗머리 + 옆·뒤 테이퍼 |
| 남 | 젤리펌 `mjellyperm` | 199 | 183 | 6:4 가르마에서 옆으로 흐르는 윤기 있는 S컬, 눈썹 위 컬 앞머리 |
| 남 | 귀 뒤 슬릭 `tuckback` | 182 | 134 | 낮은 옆 가르마에서 뒤로 붙여 넘긴 슬릭, 양쪽 귀를 드러냄 |
| 남 | 미들 커튼 `midcurtain` | 206 | 140 | 정확한 5:5 센터 가르마에서 양쪽으로 갈라진 커튼 앞머리 |

### 스타일 선정 — 기존 217종과 겹치지 않는 축

기존 여 117종·남 100종을 라벨 단위로 훑어, 가장 가까운 기존 파츠와 구분되는 축을 골랐습니다.

| 신규 | 가장 가까운 기존 파츠 | 구분점 |
|---|---|---|
| `boxbraids` | `braids`(양갈래 땋은머리) · `dutchbraid` | 굵은 두 갈래가 아니라 **수십 가닥의 가는 땋기**가 얼굴을 감싸며 어깨 아래까지 흐름 |
| `volumemagic` | `silkstraight`(실크 생머리) · `part` | 붙은 생머리가 아니라 **뿌리 볼륨 + 한쪽 귀 뒤로 넘김** |
| `beehive` | `bouffant`(부퐁 업스타일) · `honeycombbun` | 둥근 부퐁이 아니라 **정수리에 세워 올린 벌집 실루엣** |
| `twistout` | `ringletbob`(링글 단발) · `coilylong` | 링글·코일이 아니라 **꼬임을 푼 뭉근한 덩어리 곱슬** |
| `crewcut` | `crop`(크롭컷) · `ivyleague` · `buzz` | 앞머리를 내린 크롭이 아니라 **위로 세운 짧은 털 + 테이퍼** |
| `mjellyperm` | `downperm` · `asperm` · `waveperm` | 기존 펌의 갈래 어깨선이 아니라 **눈썹 위에서 말리는 젤리 S컬** |
| `tuckback` | `slickback`(슬릭백) · `slickside`(사이드 포마드) | 부피를 세운 슬릭이 아니라 **옆 가르마에서 귀 뒤로 붙여 넘긴 납작한 슬릭** |
| `midcurtain` | `asymcurtain`·`curtainm`·`slickmiddle` | 비대칭/붙인 미들이 아니라 **5:5 정중앙에서 내려와 광대를 감싸는 커튼** |

## 2) `SD_SHORT_HAIRS` 57 → **58종**

`SD_SHORT_HAIRS` 는 짧은 머리에 `guest-bob-*.png`(단발 몸통)를 쓰게 하는 판정입니다. 44~46차와 같은 기준(뒤 레이어 실측 + 숏/올림/단발 성격)으로 이번 신규 4종을 판정했습니다.

| 헤어 | 뒤 레이어 최하단 y | 판정 | 근거 |
|---|---|---|---|
| `beehive` 벌집 업스타일 | 228 | **추가** | 목덜미 위에서 끝나는 올림 (기존 `bantu` 225·`spacebun` 225와 같은 대역) |
| `boxbraids` 박스 브레이드 | 360 | **제외** | 어깨 아래로 흐르는 장발 |
| `volumemagic` 볼륨 매직 | 339 | **제외** | 어깨를 덮는 장발 |
| `twistout` 트위스트 아웃 | 271 | **제외** | 목·어깨를 덮는 길이 (45차 `puppytail` 296·46차 `crimppony` 292 제외와 같은 판단) |

- 결과: **58종** — 중복 0 · 신규 1종 포함 · 잘못 들어간 항목 0. 남자 헤어 4종은 이 배열의 판정 대상이 아닙니다.
- README·CHANGELOG-47·`index.html`·manifest 가 **100% 일치**합니다.

### 품질 점검 (신규 8종 앞/뒤 전부)

| 헤어 | 피부색 오염 | `alpha===0` RGB 잔여 | 목 구역 알파 0 | 정수리 빗살 톱니 | 두 눈 홍채 노출 |
|---|---|---|---|---|---|
| `boxbraids` | 0px | 0px | 0px | 1 | 100% |
| `volumemagic` | 0px | 0px | 0px | 1 | 100% |
| `beehive` | 0px | 0px | 0px | 1 | 100% |
| `twistout` | 0px | 0px | 0px | 1 | 100% |
| `crewcut` | 0px | 0px | 0px | 1 | 100% |
| `mjellyperm` | 0px | 0px | 0px | 1 | 99.6% (겹침 10px, 눈꺼풀 위) |
| `tuckback` | 0px | 0px | 0px | 1 | 100% |
| `midcurtain` | 0px | 0px | 0px | 1 | 99.6% (겹침 10px) |

- 전부 **336×600 RGBA**, 파일 크기 5~50KB. `alpha === 0` 픽셀 RGB 는 **(0,0,0) 완전 초기화**(더티 0px).
- 목 구역(240~300행 × 140~197열) 알파 **0px** — `clear_neck` 페더 뒤에 남던 턱선 2행(240~241행)도 함께 0으로 지워 6종 전부 목 구역 완전 투명입니다.
- 홍채 노출은 합성 후 눈 파츠의 어두운 픽셀 가림률로 측정 — 99.6~100%(앱 합성 8/8 에서 두 눈 모두 보임).

### 제작 중 잡은 결함 (6건)

1. **드레스 민트색 887px 혼입** — `volumemagic` 1차 컷에서 드레스·가방끈의 초록 기운이 머리카락 마스크에 섞여 목·어깨에 초록 선으로 남았습니다. 초록 성분 픽셀을 제거하는 후처리를 파이프라인에 넣어 **887px 제거**(`twistout` 48px도 함께 제거).
2. **피부색 오염 220px** — `boxbraids` 56px(이마 헤어라인) · `twistout` 157px(턱 옆 가닥) · `volumemagic` 7px 이 살색으로 남아, 가장 가까운 머리카락 색으로 되칠해 **0px** 로 맞췄습니다.
3. **`mjellyperm` 1차 마스크 붕괴(전신 삼킴)** — 옷 정렬이 정상화되지 않아 마스크가 정장·얼굴을 통째로 머리카락으로 잡았습니다. 머리카락을 **밝은 갈색으로 다시 그린 v2 컷**으로 재생성해 해결했습니다(정수리·이마·눈 모두 정상).
4. **남자 '슬릭 롱백' 폐기 → `tuckback`** — 목덜미 아래로 흐르는 긴 뒷머리를 요청한 2개 컷 모두 (a) 마스크가 목 아래 머리 덩어리를 이어붙이지 못해 뒷머리가 사라지거나 (b) 캐릭터 비율이 원화와 달라져 폐기하고, **귀 뒤로 붙여 넘긴 슬릭**으로 정리했습니다.
5. **하이탑 페이드 폐기** — 정수리에 세운 사각 블록이 베이스 민머리 위에 떠 보이고, 옆 삭발 자리의 잔털이 갈색 얼룩으로 남아 폐기했습니다.
6. **크루컷 v2 폐기** — 헤어라인을 낮추려 재생성한 컷이 원화 화풍이 아닌 다른 캐릭터(큰 얼굴·다른 눈)로 나와 폐기, v1(짧게 세운 크루컷)을 사용했습니다.

## 3) 신규 동물 6종 (128장 → 134장 · 등록 123 → 129종)

아기 돌고래 `dolphin` · 아기 해파리 `jellyfish` · 아기 꿀벌 `bee` · 아기 달팽이 `snail` · 아기 송아지 `calf` · 아기 백조 `swan`

- 기존 원화 동물 화풍 레퍼런스(`p38/work/petstyle_ref.png`)로 `images --edit` 생성 → 흰 배경 제거 → 높이 **202px** 정규화(폭 133~200px).
- `PET_BREEDS`(라벨·한 줄 설명·`size: small_pet`)와 `SD_PET_IMAGE_LABELS`(AI 라벨 → 파츠 id) 모두 등록했습니다: `dolphin`·`jellyfish`·`bee`·`snail`·`calf`·`swan` 및 각 이형 표기(bottlenose dolphin, honeybee, bumblebee, garden snail, cygnet …).
- 기존 123종(강아지·고양이·새·바다동물·사바나·농장 계열)과 겹치지 않는 동물만 골랐습니다 — 바다(돌고래·해파리)·곤충(꿀벌·달팽이)·농장(송아지)·물새(백조).

## 4) 버전·검증 결과

| 항목 | 결과 |
|---|---|
| `SD_PNG_VER` · `PET_IMG_VER` | `?v=20261213p48` |
| `parts/manifest.json` | **v48 / phase 47**, 파츠 618장(신규 16 · 기존 602 변경 0 · 고아 0 · front/back pair 누락 0), 노트 **135개** |
| 전수 HTTP | **757개**(파츠 618 + 동물 134 + `index.html`·`manifest.json`·`README.md`·`CHANGELOG-47.md`·`std13-features-43.json`) 전부 **200**, 4xx/5xx **0** |
| 브라우저(390×844) | `pageerror` 0 · `console.error` 0 · 파츠 로드 실패 0 · 요청 실패 0 |
| 카탈로그 | 여 121 + 남 104 = **ID 중복 0**(여·남 교차 중복 0) · `PET_BREEDS` 129종 전부 파일 존재 · 신규 헤어 8종 앱 합성 **8/8** · 신규 동물 6종 스테이지 **6/6** · `SD_SHORT_HAIRS` 58종 |
| 반려동물 인식 회귀 | **표준 13장 13/13**(`std13-features-43.json`) — 46차와 동일(`petBreedGuess` 무수정) |
| 변경 | 수정 3(`index.html`·`README.md`·`parts/manifest.json`) + 추가 23(`CHANGELOG-47.md` + 헤어 16장 + 동물 6장) = **26파일**, **삭제 0** |
| 델타 적용 테스트 | 새 `667d796` 사본에 `wedding-invitation-phase47-delta.zip`(26파일) 적용 → 작업본과 **MD5 차이 0** · 적용 사본에서도 전수 **757/757 200**·`pageerror` 0·신규 헤어 8/8·신규 동물 6/6·`SD_SHORT_HAIRS` 58 재확인 |

## 5) 검토 보정 (47차 통합 검수에서 잡은 1건)

수신본 `index.html`의 `SD_PART_HAIRS` 에서 **여자 `jellyperm` 과 남자 신규 `mjellyperm` 의 ID 가 서로 뒤바뀌어** 있었습니다.

| 위치 | 수신본 | 보정 후 | 근거 |
|---|---|---|---|
| `SD_PART_HAIRS.female` (32차 젤리펌 자리) | `mjellyperm` | **`jellyperm`** | 32차 기존 파츠 `parts/hair-f-jellyperm-*.png` 를 가리켜야 함 |
| `SD_PART_HAIRS.male` (47차 신규 젤리펌 자리) | `jellyperm` | **`mjellyperm`** | manifest pair `m-mjellyperm` · 이 문서 1) 표의 남 `mjellyperm` 과 일치해야 함 |

- 증상(실측): 수신본 그대로면 여자 `mjellyperm` → `f-mjellyperm` 이 없어 **기본 헤어 `long`** 으로, 남자 `jellyperm` → `m-jellyperm` 이 없어 **기본 헤어 `dandy`** 로 대체 렌더(각각 기본 헤어 합성과 픽셀 md5 동일). 즉 ① 32차 여자 젤리펌이 목록에서 사라지고 ② 47차 신규 남자 젤리펌이 화면에 나오지 않습니다.
- 조치: `index.html` 두 줄만 교체(파츠 PNG·manifest·README 는 수신본 그대로). 보정 후 실측 — 여자 `jellyperm` → `parts/hair-f-jellyperm-*.png`, 남자 `mjellyperm` → `parts/hair-m-mjellyperm-*.png`, 카탈로그 여 121 + 남 104 · 성별 내 중복 0 · 교차 중복 0, 기본 헤어 대체 0건.
