# traffic_env.py — Mô phỏng pha đèn, xe đến, hàng FIFO và reward

[`backend/app/modules/simulation/domain/traffic_env.py`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py) · [Mục lục mã nguồn](../../../../../../../SOURCE_CODE_INDEX.md) · Domain và AI

`TrafficIntersectionEnv(arrival_rates, …)` yêu cầu đúng bốn xác suất [0,1], seed tùy chọn. Bắt đầu NS_GREEN, hàng rỗng, mỗi bước 1 giây. `axis_queues` cộng hai trục. `get_state` ghép hai bin 6 mức, bốn pha và bốn mức thời gian. `legacy_state` dùng bốn hàng lượng tử hóa và một bit trục.

`valid_actions()` chỉ cho giữ khi vàng hoặc xanh chưa đủ 5 giây, buộc đổi khi xanh đạt 30, còn lại cho 0 và 1. `step(action)` từ chối mã khác. Hàm áp quy tắc chuyển, rút bốn số ngẫu nhiên, nhận xe nếu hàng dưới 50, phục vụ mỗi hướng xanh tối đa một xe rồi ghi hàng và phase của giây này. Sau hai giây vàng trạng thái tiếp theo chuyển sang xanh.

`RewardWeights` mặc định phạt 2 khi bắt đầu đổi, hai hệ số drop và starvation bằng 0. `get_metrics()` tính chờ trên xe được nhận, gồm cả thời gian đã chờ của xe chưa qua. `run(steps, choose_action)` trả metrics và frames. `run_fixed_time` tạo môi trường với chu kỳ xanh cho trước.


```mermaid
flowchart TD
 A["Chọn action từ trạng thái đầu bước"] --> B["Áp giới hạn pha"] --> C["Sinh và nhận xe"] --> D["Phục vụ FIFO"] --> E["Frame và reward"] --> F["Tăng đồng hồ và trả state"]
```

**Vị trí trong mã**

[`RewardWeights`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L27) · [`Phase`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L33) · [`Frame`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L49) · [`Metrics`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L54) · [`TrafficIntersectionEnv`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L71) · [`__init__`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L72) · [`legacy_state`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L111) · [`axis_queues`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L119) · [`get_state`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L123) · [`valid_actions`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L131) · [`step`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L138) · [`get_metrics`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L187) · [`run`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L205) · [`run_fixed_time`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py#L216)

## Ví dụ và cách kiểm tra

Một xe đến hướng xanh có thể qua ngay với chờ 0. Nếu hàng đã đủ 50 lúc xe đến, xe bị loại trước khi phục vụ trong giây đó.

Xem `test_same_lane_arrivals_and_fifo_for_different_policies` và `test_switch_stops_all_traffic_for_full_yellow`. Công thức state và ví dụ có trong [hướng dẫn AI](../../../../../../../AI_INFERENCE.md).

## Đọc cùng

- [Chọn chính sách và chạy từng bước mô phỏng](../controllers.py/README.md) · [`backend/app/modules/simulation/domain/controllers.py`](../../../../../../../../backend/app/modules/simulation/domain/controllers.py)
- [Nạp và kiểm tra bảng Q chỉ đọc](../q_agent.py/README.md) · [`backend/app/modules/simulation/domain/q_agent.py`](../../../../../../../../backend/app/modules/simulation/domain/q_agent.py)
- [Huấn luyện, chọn checkpoint và xuất bảng Q](../../../../../scripts/train_rl.py/README.md) · [`backend/scripts/train_rl.py`](../../../../../../../../backend/scripts/train_rl.py)
- [Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập](../../../../../tests/test_unit_env.py/README.md) · [`backend/tests/test_unit_env.py`](../../../../../../../../backend/tests/test_unit_env.py)
