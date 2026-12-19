# schemas.py — Định nghĩa hợp đồng Pydantic cho mô phỏng

[`backend/app/modules/simulation/schemas.py`](../../../../../../../backend/app/modules/simulation/schemas.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`ArrivalRates` yêu cầu north, south, east, west trong [0,1], cấm trường thừa. `SimulationCreateRequest` yêu cầu scenario_name sau strip còn ký tự và arrival_rates, steps 50–500 mặc định 200, seed 0…2⁶³−1 mặc định 42.

`QueueLengths` chứa bốn số nguyên. `TrafficFrame` gồm phase và queues. `ComparisonFrame` có step, baseline, rl. `TrafficMetrics` mô tả một bộ điều khiển. `ComparisonMetrics` ghép baseline, rule, rl và wait_time_reduction_pct. `SimulationRunResponse` trả run_id, model_version, metrics, frames.

`SimulationHistoryItem` ánh xạ metrics_json và arrival_rates_json, `as_utc` xử lý múi giờ. `PaginatedHistoryResponse` có total, limit, offset, items. `TrainingPoint` giữ episode, avg_reward, avg_wait_time.

`ExperimentRequest` cần scenario thuộc SCENARIOS. seed_count 1–30 mặc định 5, start_seed 0…2⁶³−31 mặc định 3000, steps như mô phỏng. `check_workload` chặn tải trên 18.000 bước điều khiển.

**Vị trí trong mã**

[`ArrivalRates`](../../../../../../../backend/app/modules/simulation/schemas.py#L12) · [`SimulationCreateRequest`](../../../../../../../backend/app/modules/simulation/schemas.py#L21) · [`QueueLengths`](../../../../../../../backend/app/modules/simulation/schemas.py#L28) · [`TrafficFrame`](../../../../../../../backend/app/modules/simulation/schemas.py#L35) · [`ComparisonFrame`](../../../../../../../backend/app/modules/simulation/schemas.py#L40) · [`TrafficMetrics`](../../../../../../../backend/app/modules/simulation/schemas.py#L46) · [`ComparisonMetrics`](../../../../../../../backend/app/modules/simulation/schemas.py#L63) · [`SimulationRunResponse`](../../../../../../../backend/app/modules/simulation/schemas.py#L70) · [`SimulationHistoryItem`](../../../../../../../backend/app/modules/simulation/schemas.py#L77) · [`as_utc`](../../../../../../../backend/app/modules/simulation/schemas.py#L94) · [`PaginatedHistoryResponse`](../../../../../../../backend/app/modules/simulation/schemas.py#L99) · [`TrainingPoint`](../../../../../../../backend/app/modules/simulation/schemas.py#L106) · [`ExperimentRequest`](../../../../../../../backend/app/modules/simulation/schemas.py#L112) · [`check_workload`](../../../../../../../backend/app/modules/simulation/schemas.py#L119)

## Ví dụ và cách kiểm tra

500 bước × 12 seed × 3 vừa đủ. Thêm seed thứ 13 gây 422 trước khi chạy thuật toán.

So giới hạn kiểu int với Number.MAX_SAFE_INTEGER trong hai DTO NestJS và xem [hợp đồng](../../../../../../../API_CONTRACT.md).

## Đọc cùng

- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../../../backend/app/modules/simulation/controller.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../../../backend/app/modules/simulation/service.py)
- [Ràng buộc bốn hướng, thời lượng, phân trang và ID](../../../../../gateway/src/modules/simulation/simulation.dto.ts/README.md) · [`gateway/src/modules/simulation/simulation.dto.ts`](../../../../../../../gateway/src/modules/simulation/simulation.dto.ts)
- [Giới hạn cấu hình và tổng tải thực nghiệm](../../../../../gateway/src/modules/experiments/experiments.dto.ts/README.md) · [`gateway/src/modules/experiments/experiments.dto.ts`](../../../../../../../gateway/src/modules/experiments/experiments.dto.ts)
