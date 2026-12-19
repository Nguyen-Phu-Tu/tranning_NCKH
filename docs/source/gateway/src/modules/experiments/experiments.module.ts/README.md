# experiments.module.ts — Đăng ký nhóm endpoint nghiên cứu tại NestJS

[`gateway/src/modules/experiments/experiments.module.ts`](../../../../../../../gateway/src/modules/experiments/experiments.module.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`ExperimentsModule` nối ExperimentsController với ExperimentsService qua DI. AppModule import khi nạp ứng dụng. Controller quyết định phương thức, quyền và status. Provider sử dụng client từ module toàn cục.

**Vị trí trong mã**

[`ExperimentsModule`](../../../../../../../gateway/src/modules/experiments/experiments.module.ts#L6)

## Ví dụ và cách kiểm tra

Benchmark và thực nghiệm cùng module nhưng chỉ benchmark có metadata công khai.

Tìm ExperimentsModule trong imports rồi kiểm tra hai decorator route trên controller.

## Đọc cùng

- [Đăng ký module và các thành phần toàn cục của NestJS](../../../app.module.ts/README.md) · [`gateway/src/app.module.ts`](../../../../../../../gateway/src/app.module.ts)
- [Tách đọc benchmark và chạy thực nghiệm](../experiments.controller.ts/README.md) · [`gateway/src/modules/experiments/experiments.controller.ts`](../../../../../../../gateway/src/modules/experiments/experiments.controller.ts)
- [Gửi yêu cầu đánh giá tới FastAPI](../experiments.service.ts/README.md) · [`gateway/src/modules/experiments/experiments.service.ts`](../../../../../../../gateway/src/modules/experiments/experiments.service.ts)
- [Cung cấp FastApiClient cho toàn ứng dụng](../../../infrastructure/fastapi.module.ts/README.md) · [`gateway/src/infrastructure/fastapi.module.ts`](../../../../../../../gateway/src/infrastructure/fastapi.module.ts)
