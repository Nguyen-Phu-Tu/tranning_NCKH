# experiments.service.ts — Gửi yêu cầu đánh giá tới FastAPI

[`gateway/src/modules/experiments/experiments.service.ts`](../../../../../../../gateway/src/modules/experiments/experiments.service.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`ExperimentsService.benchmark()` trả promise từ GET /experiments/benchmark. `run(body: ExperimentDto)` POST /experiments cùng DTO đã kiểm tra. Client thêm prefix và Bearer của request bảo vệ.

Việc tính các nhóm theo seed và đọc file kết quả nằm trong service Python. Nest không tạo SimulationRun khi chạy thực nghiệm.

**Vị trí trong mã**

[`ExperimentsService`](../../../../../../../gateway/src/modules/experiments/experiments.service.ts#L6) · [`benchmark`](../../../../../../../gateway/src/modules/experiments/experiments.service.ts#L9) · [`run`](../../../../../../../gateway/src/modules/experiments/experiments.service.ts#L10)

## Ví dụ và cách kiểm tra

Thực nghiệm một scenario nhận config và ba nhóm. Benchmark công bố có thêm legacy và nhiều mốc.

So mảng items hai endpoint qua verify_gateway. Lưu ý lỗi 503 đọc báo cáo có thể xảy ra riêng với GET.

## Đọc cùng

- [Tách đọc benchmark và chạy thực nghiệm](../experiments.controller.ts/README.md) · [`gateway/src/modules/experiments/experiments.controller.ts`](../../../../../../../gateway/src/modules/experiments/experiments.controller.ts)
- [Gọi HTTP nội bộ từ NestJS sang FastAPI](../../../infrastructure/fastapi.client.ts/README.md) · [`gateway/src/infrastructure/fastapi.client.ts`](../../../../../../../gateway/src/infrastructure/fastapi.client.ts)
- [Điều phối ba chính sách và giao dịch mô phỏng](../../../../../backend/app/modules/simulation/service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../../../backend/app/modules/simulation/service.py)
- [Tổng hợp thống kê theo cặp seed](../../../../../backend/app/modules/simulation/domain/evaluation.py/README.md) · [`backend/app/modules/simulation/domain/evaluation.py`](../../../../../../../backend/app/modules/simulation/domain/evaluation.py)
- [So sánh trực tiếp API Python và API công khai](../../../../../backend/scripts/verify_gateway.py/README.md) · [`backend/scripts/verify_gateway.py`](../../../../../../../backend/scripts/verify_gateway.py)
