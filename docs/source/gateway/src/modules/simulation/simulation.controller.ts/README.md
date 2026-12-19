# simulation.controller.ts — Tiếp nhận mô phỏng, lịch sử và thông tin mô hình

[`gateway/src/modules/simulation/simulation.controller.ts`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`SimulationController` có prefix api/v1. `create(body: SimulationDto)` POST simulations trả 201. `history(query: PaginationDto)` GET cùng đường dẫn trả trang 200. `remove(params: RunIdDto)` DELETE simulations/:run_id trả 204. Ba route này cần Bearer.

`training()` GET simulations/training-metrics và `model()` GET model/info công khai. Từng method chuyển tham số đã qua pipe cho SimulationService. Không nhận user_id từ React.

**Vị trí trong mã**

[`SimulationController`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts#L7) · [`create`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts#L11) · [`history`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts#L14) · [`remove`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts#L17) · [`training`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts#L20) · [`model`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts#L23)

## Ví dụ và cách kiểm tra

Khi xóa lượt người khác, DTO run_id có thể hợp lệ nhưng FastAPI sẽ trả 403 sau kiểm tra chủ sở hữu.

Lần theo [trình tự POST](../../../../../../WORKFLOW.md) và kiểm tra DELETE bằng bài test gateway.

## Đọc cùng

- [Đăng ký nhóm API điều khiển giao thông](../simulation.module.ts/README.md) · [`gateway/src/modules/simulation/simulation.module.ts`](../../../../../../../gateway/src/modules/simulation/simulation.module.ts)
- [Ràng buộc bốn hướng, thời lượng, phân trang và ID](../simulation.dto.ts/README.md) · [`gateway/src/modules/simulation/simulation.dto.ts`](../../../../../../../gateway/src/modules/simulation/simulation.dto.ts)
- [Điều phối năm lời gọi của nhóm mô phỏng](../simulation.service.ts/README.md) · [`gateway/src/modules/simulation/simulation.service.ts`](../../../../../../../gateway/src/modules/simulation/simulation.service.ts)
- [Xác minh Bearer trước khi xử lý route bảo vệ](../../../common/guards/auth.guard.ts/README.md) · [`gateway/src/common/guards/auth.guard.ts`](../../../../../../../gateway/src/common/guards/auth.guard.ts)
- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../../../../../backend/app/modules/simulation/controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../../../backend/app/modules/simulation/controller.py)
