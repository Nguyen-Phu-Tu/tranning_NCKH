# simulationApi.ts — Ánh xạ kết quả mô phỏng và đọc thông tin AI

[`frontend/src/api/simulationApi.ts`](../../../../../../frontend/src/api/simulationApi.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`runSimulation(body, signal)` gửi SimulationCreateRequest qua POST /simulations có xác thực. Khi nhận SimulationRunResponse, hàm ghép scenario_name và arrival_rates từ input rồi tạo mảng frames mới bằng cách cộng 1 vào step đúng một lần. Metrics giữ nguyên.

`getTrainingMetrics(signal)` đọc TrainingMetricPoint[] từ /simulations/training-metrics. `getModelInfo(signal)` đọc ModelInfo từ /model/info. Hai GET công khai có thể trả 503 nếu thiếu artifact.

**Vị trí trong mã**

[`runSimulation`](../../../../../../frontend/src/api/simulationApi.ts#L4) · [`getTrainingMetrics`](../../../../../../frontend/src/api/simulationApi.ts#L12) · [`getModelInfo`](../../../../../../frontend/src/api/simulationApi.ts#L16)

## Ví dụ và cách kiểm tra

Ca ns đã kiểm tra có frames[20].step=20 trên HTTP. Cùng phần tử sau chuyển đổi mang step=21, chỉ số mảng vẫn bằng 20.

So response Network với nhãn Bước ở thanh tua. Tìm phép cộng trong file này trước khi chỉnh hook playback.

## Đọc cùng

- [Kiểm soát cấu hình và vòng đời một lần chạy](../../hooks/useSimulation.ts/README.md) · [`frontend/src/hooks/useSimulation.ts`](../../../../../../frontend/src/hooks/useSimulation.ts)
- [Tách lựa chọn benchmark khỏi thực nghiệm riêng](../../hooks/useExperiments.ts/README.md) · [`frontend/src/hooks/useExperiments.ts`](../../../../../../frontend/src/hooks/useExperiments.ts)
- [Điều khiển thời gian phát trên mảng frame](../../hooks/usePlayback.ts/README.md) · [`frontend/src/hooks/usePlayback.ts`](../../../../../../frontend/src/hooks/usePlayback.ts)
- [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../../services/httpClient.ts/README.md) · [`frontend/src/services/httpClient.ts`](../../../../../../frontend/src/services/httpClient.ts)
- [Mô tả các kiểu TypeScript trao đổi với API](../../types/simulation.ts/README.md) · [`frontend/src/types/simulation.ts`](../../../../../../frontend/src/types/simulation.ts)
