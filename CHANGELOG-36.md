# 36차 델타 (phase 36 · 기준 커밋 `7333d4f`, 35차)

이 zip은 저장소 루트에 그대로 풀면 됩니다(상대경로 유지). 변경 파일 27개입니다.

## 1. 동물 스프라이트 24장 재제작 (`pets/`)

31차·33차에 추가된 신규 동물 24종을 **기존 원화 동물과 같은 화풍**으로 다시 그렸습니다.

- 31차 12종: `maltipoo` `spitz` `cavalier` `papillon` `dalmatian` `jackrussell` `cat-ragdoll` `cat-scottish` `cat-cheese` `cat-bengal` `bunny` `hamster`
- 33차 12종: `sheltie` `minipin` `italiangrey` `bedlington` `boston` `cat-norwegian` `cat-angora` `cat-abyssinian` `fox` `otter` `hedgehog` `parrot`
- 문제: 신규 동물은 **검은 테두리·에어브러시 그라데이션·큰 반짝이 눈**의 다른 화풍이었고, 같은 202px 프레임에서 머리 폭이 190~205px(카발리에·빠삐용·말티푸)까지 커지거나 90px(왕관앵무)까지 작아지는 **크기 비율** 차이가 있었습니다.
- 방법: 기존 원화 동물(비숑·시바·푸들·말티즈·고양이·포메라니안 등)을 화풍 베이스로 `images --edit` 재생성 → 배경 플러드필 제거 → 내용 높이 **202px 정규화**(아래 정렬). 결과 이미지 폭 **92~188px**(기존 원화 동물 116~217px 범위)로 정리됐습니다.
- 기존 원화 동물 44장과 `pet-default-sprite.png` 는 **변경 0장**입니다.

## 2. 코드 (`index.html`) — 3곳

- **동물 캐시 버스팅**: `PET_IMG_VER = "?v=20261212p37"` 신규. 동물 이미지를 받는 3곳(변형 스프라이트 `PET_IMGS`, 견종 스프라이트 `ensureBreedImages`, 미리보기 `paintPetPreviewExpression`)에만 붙였습니다. 파츠 PNG 는 그대로라 `SD_PNG_VER`(`?v=20261212p36`)은 올리지 않았습니다(442장 재다운로드 방지).
- **남자 `headsunglass` 좌표**: `SD_ACC_SHIFT_TUNE = { headsunglass: { k: 0.40, max: 2.5 } }` 추가 → 이 소품만 이동량 **0.72배·최대 4.2px → 0.40배·최대 2.5px**. 35차의 다른 소품 27종·모자류·여자 좌표는 그대로입니다.
- **`petBreedGuess` 분기**:
  - 달마시안(흰 0.38↑ + 검 0.10~0.33 + 대비 130↑), 토끼(머리보다 길게 솟은 두 귀), 햄스터(귀가 거의 안 보이는 동글동글한 몸 + 진한 골든 털), 래그돌(크림 장모 + 진한 포인트, 흰고양이 분기보다 먼저), 스코티시폴드(접힌 귀 + 둥근 태비 얼굴), 뱅갈(골든 + 로제트 점), 진한 치즈태비, 베들링턴(푸른빛 회색 곱슬), 이탈리안그레이하운드(가느다란 회색 몸).
  - **비숑(d6) 우선 조건 보완**: 흰/크림 블록에서 `sat >= 0.13` 이면 무조건 진돗개로 가던 순서를 고쳐, 곱슬한 결(`edge >= 9`)이면 크림빛이어도 비숑을 먼저 고릅니다.
  - **AI 라벨 표 확장**: `dalmatian`→`dalmatian`(예전 `bordercollie`), `boston bull`→`boston`, `miniature pinscher`→`minipin`, `papillon`→`papillon`, `shetland sheepdog`→`sheltie`, `italian greyhound`→`italiangrey`, `bedlington terrier`·`blenheim spaniel`·`jack russell`·`maltipoo`·`japanese spitz`·`wood rabbit`/`hare`/`angora`→`bunny`·`hamster`/`guinea pig`·`hedgehog`/`echidna`·`red fox`/`kit fox`/`arctic fox`·`cockatoo`/`lorikeet`/`macaw`·`ragdoll`·`scottish fold`·`bengal cat`·`norwegian forest`·`abyssinian`·`angora cat` 추가.

## 3. 문서

- `parts/manifest.json` — **v37 / phase 36**, 36차 노트 추가(파츠 442장·경로 변화 없음)
- `README.md` — 상단 최신 기준을 36차로 올리고 `0-17) 청첩장 36차` 절 추가

## 검증 (Playwright 390×844 · 로컬 `7333d4f`+36차)

- 동물 68장 `pets/pet-*.png?v=20261212p37` **HTTP 200**, 파츠 310장 로딩 실패 0, 4xx/5xx 0, 콘솔·페이지 에러 0
- `petBreedGuess` 단위 테스트 28케이스 — 신규 9분기 통과, 기존 19케이스 판정 변화 0
- 실제 앱 스테이지에서 신규 동물 렌더 확인, 남자 `curltop`/`highfade`/`dandy`/`comet` × `headsunglass` 전후 컷 비교
- 미리보기: `preview-phase36.png` (기존 원화 / 36차 이전·이후 24종 / 대표 6종 확대 / 선글라스 전후 / 앱 렌더 / 검증 요약)
