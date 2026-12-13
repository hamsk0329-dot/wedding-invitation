# 청첩장 51차 변경 내역 — 헤어 8종·반려동물 6종·코 5종 확대·입/헤어/동물 결함 정리·모바일 UI 3건

기준: `4b98b30` (50차 배포본) · 이 문서와 델타는 **51차 변경분만** 담습니다.

| 항목 | 50차 (`4b98b30`) | 51차 | 증감 |
|---|---|---|---|
| 파츠 PNG | 654장 | **670장** | 신규 16 + 변경 64(코 10 · 입 36 · 헤어 18) |
| `parts/manifest.json` | v51 / phase 50 · 노트 138 | **v52 / phase 51 · 노트 139** | 노트 +1 (맨 앞) |
| `SD_PNG_VER` | `?v=20261213p51` | **`?v=20261213p52`** | — |
| `PET_IMG_VER` | `?v=20261213p51` | **`?v=20261213p52`** | — |
| 헤어 카탈로그 | 여 125 · 남 108 | **여 129 · 남 112 (241종)** | +4 / +4 |
| `SD_SHORT_HAIRS` | 60종 | **63종** | +3 |
| 반려동물 | 140장 / 66종 | **146장 / 72종** | +6장 / +6종 (구멍 복구 57장) |
| 코 파츠 | 5종(여·남 10장) | **5종 확대 10장** | 크기 1.45~1.6배 |
| 입 파츠 | 18종(여·남 36장) | **36장 정리** | 위치 2~4px ↑ |
| 헤어 앞면 | — | **18장 정리** | long 돌기·세로 막대 17장 |

---

## ① 신규 헤어 8종 (여 4 · 남 4 = 16장)

| 성별 | 스타일 | ID | 뒤 최하단 y |
|---|---|---|---|
| 여 | 코르로우 번 | `cornrowbun` | 221 |
| 여 | 브레이드 크라운 번 | `mohawkbraid` | 221 |
| 여 | 루프 브레이드 트윈 | `loopbraidtwin` | 262 |
| 여 | 내추럴 로우 포니 | `messypony` | 403 |
| 남 | 버즈 라인 커트 | `buzzline` | 218 |
| 남 | 크레센트 뱅 | `crescentbangs` | 224 |
| 남 | 하이탑 페이드 | `hightop` | 207 |
| 남 | 언더컷 번 | `undercutbun` | 235 |

- `images --edit`(phase18 원화 refhd_f·m) → 마스크·후처리 파이프라인 → 336×600 RGBA.
- `alpha === 0` RGB 잔여 **0px** · 피부색 오염 **0px** · 머리 위 알파 **0px**.
- 폐기·교체: 버섯 보브(`bowlbob` 중복)·컬리 셰그(`shagcurl` 중복)·테이퍼 페이드·침대머리·제리 컬(기존 `fadebuzz`·`messyshort`·`curlymop` 중복) → 실루엣이 겹치지 않는 8종으로 확정.

## ② `SD_SHORT_HAIRS` 60 → 63종

`cornrowbun`(221)·`mohawkbraid`(221)·`loopbraidtwin`(262) 추가, `messypony`(403)는 장발이라 제외.

## ③ 반려동물 6종 (강아지 3 + 고양이 3)

| 종류 | 품종 | ID | 크기 | PNG |
|---|---|---|---|---|
| 강아지 | 버니즈 마운틴독 | `bernesemountain` | large | 156×202 |
| 강아지 | 아키타 | `akita` | large | 153×202 |
| 강아지 | 도베르만 | `doberman` | large | 145×202 |
| 고양이 | 아메리칸 숏헤어 | `cat-american` | cat | 165×202 |
| 고양이 | 터키시 반 | `cat-turkishvan` | cat | 160×202 |
| 고양이 | 데본렉스 | `cat-devonrex` | cat | 143×202 |

- `PET_BREEDS` 66 → 72, `pets/*.png` 140 → 146. `PET_LEGACY_SIZE`·`petBreedSizeOf()`·`PET_LEGACY_ONLY_IDS` 무변경.
- `SD_PET_IMAGE_LABELS` 신규 6종 AI 라벨 매핑 추가.

## ④ 코 5종(여·남 10장) 확대 — `dot`·`mini`·`button`·`upturned`·`round`

- 내용 bbox 기준 **1.45~1.55배**(dot 1.55 · mini 1.60 · 나머지 1.45) 프리멀티플라이드 리샘플.
- 윤곽 명암: 어두운 픽셀 10% 진하게 · 회색 기운 → 따뜻한 그림자색(회백색 얼룩 방지) · `button`/`upturned`/`round` 코 밑 옅은 타원 그림자(α42) · `dot`/`mini` 는 그림자 없이 가장자리 조임.
- 7 피부톤 × 5 코 = **35조합** 앱 합성: 사각 테두리 0 · 회백색 얼룩 0px · `alpha===0` RGB 잔여 0px.

## ⑤ 입 36장 정리 — 턱선 분리 + 입꼬리 근백색 제거

- `mouth-smile` 233~244 → **230~240**, `mouth-soft` 227~237 → **224~234**. `puff`·`whistle`·`laugh`·`gasp`·`tongue`·`chew` 등 턱선에 닿던 입도 2~4px 상향.
- 입 바깥 테두리(투명과 2px 이내)의 흰색/근백색 잔여를 전수 제거(작은 근백색은 주변 입술색, 흐린 테는 투명). `smile`·`soft`·`tongue` 근백색 **0px**, `grin`·`cheer`·`laugh`·`gasp` 는 이빨 흰색만 유지.
- `alpha === 0` RGB 잔여 **0px**.

## ⑥ 헤어 앞면 결함 18장 — 전수 스캔 후 확정 결함만

- `hair-f-long-front`: 볼·턱을 가로지르던 짙은 갈색 **가로 돌기 2개 제거**(안쪽 경계를 완만한 사선으로).
- 눈 사이·눈 안쪽의 **폭 2~6px 세로 검은 막대 제거 17장**: `hime`·`see`·`bixie`·`pixie`·`boypixie`·`pony`·`highpony`·`layer`·`bangpony`·`leafbang`·`wave`·`spacewave`·`updo`·`sidebraid`·`chignon`·`braids`·`pincurlbob`.
- 233개 앞/뒤 파츠 자동 스캔(고립 점·얇은 돌기·세로 막대). 눈·볼을 덮는 반투명 헤어 막은 기존 설계라 제외(범위 확인).

## ⑦ 반려동물 내부 투명 구멍 복구 — 57장

- `pet-maltese`(9,636px)·`pet-bichon`(10,640px) 얼굴 흰 털 내부 alpha=0 구멍 복구.
- 전수 146장 스캔 → `papillon`·`cat-angora`·`cat-turkishvan`·`pomeranian-white`·`poodle-black`·`cat-ragdoll` 등 **57장** 복구(외부와 연결된 다리 사이 틈은 유지).
- 초록 배경 합성 배경 비침 **0px**.

## ⑧ index.html 모바일 UI 3건 + 문구 2건

- **축하 꽃잎 상승**: `vy -7.4~-9.6` · `g 0.036~0.048` · `life 300~370`, 하트도 `vy/g` 사용 → 실측 최고점 **LH×0.105**(화면 상단 15% 안).
- **`#dday-chip`**: `role="button"`·`tabindex="0"`·`cursor:pointer`·눌림 효과, 클릭/Enter/Space → `openPinned9Years()`.
- **9년 기록 타임라인**: 연도 배지(2019~2027) + 카드 9행, 문장 내용 그대로.
- **비행기 최상단**: `drawAirplane()` 을 프레임 마지막으로 이동, `planeHit()` 최우선 판정 유지.
- **문구**: `#btn-dice` `"🎲 랜덤생성"`, `#sd-stage-name` 기본값 `"이름"`(HTML 초기·렌더 갱신·입력 핸들러 3곳).

## ⑨ 검증 (390×844 · `4b98b30` 새 사본 + 델타)

- 전수 HTTP **821개 전부 200** (파츠 670 + 동물 146 + 문서 5), 4xx/5xx 0.
- `pageerror` 0 · 요청 실패 0 · 파츠 로드 실패 0 · manifest v52/139/670.
- 신규 헤어 앱 합성 **8/8** · 신규 동물 **6/6** · 표준 13장 **13/13**.
- 코 35조합 얼룩 0 · 입 근백색 0 · 1x 화면(`long`·`bixie`·`pixie` + `smile`/`soft` + 확대 코) 육안 확인.
- 꽃잎 최고점 LH×0.105 · D-day 클릭 9년 타임라인 9행 · 주사위/이름 문구 확인.

## ⑩ 배포

- push 는 하지 않았습니다. 델타 zip을 `4b98b30` 위에 풀면 됩니다(삭제 파일 없음).
