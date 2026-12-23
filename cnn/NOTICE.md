# cnn/ 자산 라이선스 고지 (98차 Phase 2-C)

이 폴더의 파일은 청첩장 셀카 분석용 소형 CNN 헤드 프로토타입 자산이다. 첫 화면에서는 로드되지 않고
셀카 업로드 시에만 온디맨드로 내려받는다.

| 파일 | 출처 | 라이선스 |
|---|---|---|
| `w600k_mbf_int8.onnx` | InsightFace `buffalo_s` — ArcFace MobileFaceNet `w600k_mbf.onnx` (WebFace600K 학습) → ONNX Runtime `quantize_dynamic` QUInt8 (3.51MB) | **InsightFace 모델: 비상업 연구용 전용** ("ALL models are available for non-commercial research purposes only." — deepinsight/insightface model_zoo). InsightFace 코드는 MIT. 개인·비상업 용도(이 청첩장) 한정 사용. 상업 배포·재배포 전 재학습 또는 대체 모델 필요. |
| `ort.wasm.min.js` · `ort-wasm-simd-threaded.mjs` · `ort-wasm-simd-threaded.wasm` | ONNX Runtime Web v1.22.0 (dist/ort.wasm.min.js, ort-wasm-simd-threaded.{mjs,wasm}) | MIT License — Copyright (c) Microsoft Corporation |
| `head_98c.json` | 이 프로젝트에서 학습한 로지스틱 헤드 가중치 (human1000 999명, 5-fold OOF로 검증) | 프로젝트 내부 |
