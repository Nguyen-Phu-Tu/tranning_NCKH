# experiments.controller.ts — Tách đọc benchmark và chạy thực nghiệm

[`gateway/src/modules/experiments/experiments.controller.ts`](../../../../../../../gateway/src/modules/experiments/experiments.controller.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`ExperimentsController` đặt prefix api/v1/experiments. `benchmark()` đánh dấu @Public và GET benchmark, trả báo cáo đã lưu. `experiment(body: ExperimentDto)` nhận POST có guard, trả 200 nhờ HttpCode(200) và gọi service.run.

Có thể gặp 503 khi thiếu model hoặc benchmark, 401 nếu chưa đăng nhập và 422 khi cấu hình không hợp lệ.

**Vị trí trong mã**

[`ExperimentsController`](../../../../../../../gateway/src/modules/experiments/experiments.controller.ts#L7) · [`benchmark`](../../../../../../../gateway/src/modules/experiments/experiments.controller.ts#L11) · [`experiment`](../../../../../../../gateway/src/modules/experiments/experiments.controller.ts#L14)

## Ví dụ và cách kiểm tra

Khách mở bảng benchmark bình thường nhưng gọi POST cùng prefix không có Bearer sẽ nhận 401.

Xem verify_gateway so sánh cả GET và POST với FastAPI. Xác nhận POST thành công giữ nguyên tổng lịch sử.

## Đọc cùng

- [Đăng ký nhóm endpoint nghiên cứu tại NestJS](../experiments.module.ts/README.md) · [`gateway/src/modules/experiments/experiments.module.ts`](../../../../../../../gateway/src/modules/experiments/experiments.module.ts)
- [Giới hạn cấu hình và tổng tải thực nghiệm](../experiments.dto.ts/README.md) · [`gateway/src/modules/experiments/experiments.dto.ts`](../../../../../../../gateway/src/modules/experiments/experiments.dto.ts)
- [Gửi yêu cầu đánh giá tới FastAPI](../experiments.service.ts/README.md) · [`gateway/src/modules/experiments/experiments.service.ts`](../../../../../../../gateway/src/modules/experiments/experiments.service.ts)
- [Chuyển yêu cầu benchmark và thử nghiệm sang HTTP](../../../../../frontend/src/api/experimentApi.ts/README.md) · [`frontend/src/api/experimentApi.ts`](../../../../../../../frontend/src/api/experimentApi.ts)
- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../../../../../backend/app/modules/simulation/controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../../../backend/app/modules/simulation/controller.py)
