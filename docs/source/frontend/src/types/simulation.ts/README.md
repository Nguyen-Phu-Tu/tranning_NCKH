# simulation.ts — Mô tả các kiểu TypeScript trao đổi với API

[`frontend/src/types/simulation.ts`](../../../../../../frontend/src/types/simulation.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`Direction` và `TrafficPhase` giới hạn bốn hướng và bốn pha. `ArrivalRates` gồm bốn số. `SimulationCreateRequest` yêu cầu tên, rates, steps và seed ở FE. `AgentStepState` và `SimulationFrame` chứa pha, hàng của hai chính sách và step. `AgentSummaryMetrics` nằm trong `SimulationRunResponse` có ba bộ metrics, frames và hai trường tùy chọn do API frontend bổ sung.

`SimulationHistoryItem` chấp nhận model_version, metrics và tỷ lệ có thể null. `PaginatedHistoryResponse` chứa tổng và trang. `TrainingMetricPoint` có episode, avg_reward, avg_wait_time. `UserProfile` và `AuthResponse` định kiểu phiên.

`GroupSummary` cho phép fixed, rule, rl, legacy và biên tin cậy null. `ExperimentResult` mô tả config một kịch bản. `Benchmark` mô tả nhiều kịch bản và mốc. `ModelInfo` là phần metadata giao diện sử dụng. Import type bị xóa khi build.

**Vị trí trong mã**

[`Direction`](../../../../../../frontend/src/types/simulation.ts#L1) · [`TrafficPhase`](../../../../../../frontend/src/types/simulation.ts#L2) · [`ArrivalRates`](../../../../../../frontend/src/types/simulation.ts#L4) · [`SimulationCreateRequest`](../../../../../../frontend/src/types/simulation.ts#L5) · [`AgentStepState`](../../../../../../frontend/src/types/simulation.ts#L11) · [`SimulationFrame`](../../../../../../frontend/src/types/simulation.ts#L12) · [`AgentSummaryMetrics`](../../../../../../frontend/src/types/simulation.ts#L13) · [`SimulationRunResponse`](../../../../../../frontend/src/types/simulation.ts#L19) · [`SimulationHistoryItem`](../../../../../../frontend/src/types/simulation.ts#L27) · [`PaginatedHistoryResponse`](../../../../../../frontend/src/types/simulation.ts#L40) · [`TrainingMetricPoint`](../../../../../../frontend/src/types/simulation.ts#L46) · [`UserProfile`](../../../../../../frontend/src/types/simulation.ts#L47) · [`AuthResponse`](../../../../../../frontend/src/types/simulation.ts#L48) · [`GroupSummary`](../../../../../../frontend/src/types/simulation.ts#L50) · [`ExperimentResult`](../../../../../../frontend/src/types/simulation.ts#L57) · [`Benchmark`](../../../../../../frontend/src/types/simulation.ts#L58) · [`ModelInfo`](../../../../../../frontend/src/types/simulation.ts#L59)

## Ví dụ và cách kiểm tra

Một hàng cũ có metrics=null hợp lệ với kiểu lịch sử. ControllerTable cần kiểm tra trước khi render.

Chạy typecheck frontend. So trường tùy chọn với [JSON trước và sau ánh xạ](../../../../../../API_CONTRACT.md). TypeScript không thay ValidationPipe.

## Đọc cùng

- [Gọi ba API xác thực từ trình duyệt](../../api/authApi.ts/README.md) · [`frontend/src/api/authApi.ts`](../../../../../../frontend/src/api/authApi.ts)
- [Chuyển yêu cầu benchmark và thử nghiệm sang HTTP](../../api/experimentApi.ts/README.md) · [`frontend/src/api/experimentApi.ts`](../../../../../../frontend/src/api/experimentApi.ts)
- [Đọc trang lịch sử và xóa lượt theo ID](../../api/historyApi.ts/README.md) · [`frontend/src/api/historyApi.ts`](../../../../../../frontend/src/api/historyApi.ts)
- [Ánh xạ kết quả mô phỏng và đọc thông tin AI](../../api/simulationApi.ts/README.md) · [`frontend/src/api/simulationApi.ts`](../../../../../../frontend/src/api/simulationApi.ts)
- [Định nghĩa hợp đồng Pydantic cho mô phỏng](../../../../backend/app/modules/simulation/schemas.py/README.md) · [`backend/app/modules/simulation/schemas.py`](../../../../../../backend/app/modules/simulation/schemas.py)
