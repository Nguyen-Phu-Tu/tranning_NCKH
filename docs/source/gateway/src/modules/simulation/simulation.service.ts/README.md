# simulation.service.ts — Điều phối năm lời gọi của nhóm mô phỏng

[`gateway/src/modules/simulation/simulation.service.ts`](../../../../../../../gateway/src/modules/simulation/simulation.service.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`SimulationService.create(body)` chuyển DTO tới POST /simulations. `history({limit,offset})` đổi hai số sang chuỗi và dùng URLSearchParams cho GET /simulations. `remove(id)` gọi client.deleteRun. `training()` và `model()` lấy dữ liệu công khai ở hai đường dẫn riêng.

Các hàm trả promise từ client. FastAPI thực hiện tính toán, lưu hoặc phân quyền. Lỗi HTTP không bị đóng gói lại ở service. Không có retry POST hay ORM trong lớp này.

**Vị trí trong mã**

[`SimulationService`](../../../../../../../gateway/src/modules/simulation/simulation.service.ts#L6) · [`create`](../../../../../../../gateway/src/modules/simulation/simulation.service.ts#L9) · [`history`](../../../../../../../gateway/src/modules/simulation/simulation.service.ts#L11) · [`remove`](../../../../../../../gateway/src/modules/simulation/simulation.service.ts#L15) · [`training`](../../../../../../../gateway/src/modules/simulation/simulation.service.ts#L16) · [`model`](../../../../../../../gateway/src/modules/simulation/simulation.service.ts#L17)

## Ví dụ và cách kiểm tra

Trang thứ hai chuyển thành limit=10&offset=10. Query lạ không được service đưa vào URL nội bộ.

Xem test kiểm tra query đã chuyển tiếp và request ID, rồi đối chiếu phương thức run_simulation bên Python.

## Đọc cùng

- [Tiếp nhận mô phỏng, lịch sử và thông tin mô hình](../simulation.controller.ts/README.md) · [`gateway/src/modules/simulation/simulation.controller.ts`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts)
- [Gọi HTTP nội bộ từ NestJS sang FastAPI](../../../infrastructure/fastapi.client.ts/README.md) · [`gateway/src/infrastructure/fastapi.client.ts`](../../../../../../../gateway/src/infrastructure/fastapi.client.ts)
- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../../../../../backend/app/modules/simulation/controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../../../backend/app/modules/simulation/controller.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../../../../../backend/app/modules/simulation/service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../../../backend/app/modules/simulation/service.py)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../../../../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../../../../gateway/test/gateway.test.cjs)
