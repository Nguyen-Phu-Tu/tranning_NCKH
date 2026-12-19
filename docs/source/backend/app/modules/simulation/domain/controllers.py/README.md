# controllers.py — Chọn chính sách và chạy từng bước mô phỏng

[`backend/app/modules/simulation/domain/controllers.py`](../../../../../../../../backend/app/modules/simulation/domain/controllers.py) · [Mục lục mã nguồn](../../../../../../../SOURCE_CODE_INDEX.md) · Domain và AI

`SCENARIOS` ánh xạ bảy mã sang xác suất theo DIRECTIONS. `VALIDATION` dùng round(0.94 × p + 0.009, 4). `simulate(rates, steps, seed, policy, …)` tạo môi trường mới cho mỗi chính sách, trả Metrics và danh sách Frame nếu yêu cầu.

`fixed` đổi khi time_in_phase đạt fixed_green (15 mặc định), kiểm tra giới hạn xanh. `rule(env)` đề nghị đổi nếu hàng trục đỏ lớn hơn trục xanh cộng một. `rl` và `legacy` cần table, dùng get_state hoặc legacy_state. `greedy(table, state, legal)` trả ngay lựa chọn duy nhất hoặc argmax. Chính sách không hợp lệ gây ValueError.

Mỗi vòng chọn action trước khi gọi env.step. Rule và Fixed-Time vẫn chịu ràng buộc pha trong môi trường.

**Vị trí trong mã**

[`greedy`](../../../../../../../../backend/app/modules/simulation/domain/controllers.py#L18) · [`rule`](../../../../../../../../backend/app/modules/simulation/domain/controllers.py#L24) · [`simulate`](../../../../../../../../backend/app/modules/simulation/domain/controllers.py#L30) · [`select`](../../../../../../../../backend/app/modules/simulation/domain/controllers.py#L42)

## Ví dụ và cách kiểm tra

Nếu xanh có 2 xe, đỏ có 3 thì rule giữ. Đỏ có 4 mới đề nghị đổi, nhưng đèn vẫn phải đủ thời gian xanh tối thiểu.

Xem `test_greedy_masks_illegal_action` và đối chiếu bốn hướng trong ca ns với `SCENARIOS`.

## Đọc cùng

- [Mô phỏng pha đèn, xe đến, hàng FIFO và reward](../traffic_env.py/README.md) · [`backend/app/modules/simulation/domain/traffic_env.py`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../../service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../../../../backend/app/modules/simulation/service.py)
- [Tổng hợp thống kê theo cặp seed](../evaluation.py/README.md) · [`backend/app/modules/simulation/domain/evaluation.py`](../../../../../../../../backend/app/modules/simulation/domain/evaluation.py)
- [Huấn luyện, chọn checkpoint và xuất bảng Q](../../../../../scripts/train_rl.py/README.md) · [`backend/scripts/train_rl.py`](../../../../../../../../backend/scripts/train_rl.py)
- [Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập](../../../../../tests/test_unit_env.py/README.md) · [`backend/tests/test_unit_env.py`](../../../../../../../../backend/tests/test_unit_env.py)
