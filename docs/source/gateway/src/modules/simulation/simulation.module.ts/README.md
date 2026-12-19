# simulation.module.ts — Đăng ký nhóm API điều khiển giao thông

[`gateway/src/modules/simulation/simulation.module.ts`](../../../../../../../gateway/src/modules/simulation/simulation.module.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`SimulationModule` gắn SimulationController với SimulationService. AppModule import module này và FastApiModule cung cấp client qua DI. Controller bao gồm cả đường học và thông tin model.

Đây là cấu trúc tổ chức code khi bootstrap, không có method xử lý mỗi HTTP request tại module.

**Vị trí trong mã**

[`SimulationModule`](../../../../../../../gateway/src/modules/simulation/simulation.module.ts#L6)

## Ví dụ và cách kiểm tra

GET /api/v1/model/info được đăng ký qua module này dù URL không có chữ simulations.

Kiểm tra hai handler model và training, sau đó xem prefix trên SimulationController.

## Đọc cùng

- [Đăng ký module và các thành phần toàn cục của NestJS](../../../app.module.ts/README.md) · [`gateway/src/app.module.ts`](../../../../../../../gateway/src/app.module.ts)
- [Tiếp nhận mô phỏng, lịch sử và thông tin mô hình](../simulation.controller.ts/README.md) · [`gateway/src/modules/simulation/simulation.controller.ts`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts)
- [Điều phối năm lời gọi của nhóm mô phỏng](../simulation.service.ts/README.md) · [`gateway/src/modules/simulation/simulation.service.ts`](../../../../../../../gateway/src/modules/simulation/simulation.service.ts)
- [Cung cấp FastApiClient cho toàn ứng dụng](../../../infrastructure/fastapi.module.ts/README.md) · [`gateway/src/infrastructure/fastapi.module.ts`](../../../../../../../gateway/src/infrastructure/fastapi.module.ts)
