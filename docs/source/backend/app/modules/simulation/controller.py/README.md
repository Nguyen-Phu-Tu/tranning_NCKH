# controller.py — Phân tuyến mô phỏng, lịch sử và nghiên cứu

[`backend/app/modules/simulation/controller.py`](../../../../../../../backend/app/modules/simulation/controller.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`router` phục vụ simulations. `create_simulation(request, db, user)` lấy user.id từ CurrentUser và trả SimulationRunResponse 201. `list_simulations` nhận limit 10, offset 0, tối thiểu tương ứng 1 và 0, tối đa 2⁶³−1. `delete_simulation` nhận run_id nguyên có dấu 64 bit, trả Response 204 rỗng. `training_metrics()` công khai trả danh sách TrainingPoint.

`research` dưới /api/v1 cung cấp `model_info()` và `official_benchmark()` công khai. `experiment(request, user)` bắt buộc đăng nhập dù kết quả không được lưu. FastAPI vẫn kiểm tra Bearer ở các route được bảo vệ.

**Vị trí trong mã**

[`model_info`](../../../../../../../backend/app/modules/simulation/controller.py#L27) · [`official_benchmark`](../../../../../../../backend/app/modules/simulation/controller.py#L32) · [`experiment`](../../../../../../../backend/app/modules/simulation/controller.py#L37) · [`create_simulation`](../../../../../../../backend/app/modules/simulation/controller.py#L42) · [`list_simulations`](../../../../../../../backend/app/modules/simulation/controller.py#L49) · [`training_metrics`](../../../../../../../backend/app/modules/simulation/controller.py#L59) · [`delete_simulation`](../../../../../../../backend/app/modules/simulation/controller.py#L64)

## Ví dụ và cách kiểm tra

Một người dùng gửi ID lượt của tài khoản khác tới DELETE nhận 403 từ service.

So OpenAPI nội bộ với hai controller NestJS. Xác nhận phân trang dùng query, không đọc user_id từ body.

## Đọc cùng

- [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../../../main.py/README.md) · [`backend/app/main.py`](../../../../../../../backend/app/main.py)
- [Băm mật khẩu và xác minh người dùng qua JWT](../../../core/security.py/README.md) · [`backend/app/core/security.py`](../../../../../../../backend/app/core/security.py)
- [Định nghĩa hợp đồng Pydantic cho mô phỏng](../schemas.py/README.md) · [`backend/app/modules/simulation/schemas.py`](../../../../../../../backend/app/modules/simulation/schemas.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../../../backend/app/modules/simulation/service.py)
- [Tiếp nhận mô phỏng, lịch sử và thông tin mô hình](../../../../../gateway/src/modules/simulation/simulation.controller.ts/README.md) · [`gateway/src/modules/simulation/simulation.controller.ts`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts)
- [Tách đọc benchmark và chạy thực nghiệm](../../../../../gateway/src/modules/experiments/experiments.controller.ts/README.md) · [`gateway/src/modules/experiments/experiments.controller.ts`](../../../../../../../gateway/src/modules/experiments/experiments.controller.ts)
