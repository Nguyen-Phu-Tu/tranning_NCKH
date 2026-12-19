# public.decorator.ts — Gắn metadata công khai cho route

[`gateway/src/common/decorators/public.decorator.ts`](../../../../../../../gateway/src/common/decorators/public.decorator.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`IS_PUBLIC` là khóa isPublic. `Public()` trả decorator SetMetadata với giá trị true. Metadata được gắn khi Nest đọc class hoặc method. AuthGuard dùng Reflector để quyết định bỏ qua bước xác minh.

Decorator tự nó không gửi HTTP hay sửa quyền của FastAPI.

**Vị trí trong mã**

[`IS_PUBLIC`](../../../../../../../gateway/src/common/decorators/public.decorator.ts#L3) · [`Public`](../../../../../../../gateway/src/common/decorators/public.decorator.ts#L4)

## Ví dụ và cách kiểm tra

GET model/info có @Public nên gọi được khi chưa đăng nhập. POST experiments không có decorator này nên đòi Bearer.

So sánh hai handler benchmark và experiment, sau đó xem canActivate đọc metadata trên handler và class.

## Đọc cùng

- [Xác minh Bearer trước khi xử lý route bảo vệ](../../guards/auth.guard.ts/README.md) · [`gateway/src/common/guards/auth.guard.ts`](../../../../../../../gateway/src/common/guards/auth.guard.ts)
- [Định tuyến tài khoản tại gateway](../../../modules/auth/auth.controller.ts/README.md) · [`gateway/src/modules/auth/auth.controller.ts`](../../../../../../../gateway/src/modules/auth/auth.controller.ts)
- [Tách đọc benchmark và chạy thực nghiệm](../../../modules/experiments/experiments.controller.ts/README.md) · [`gateway/src/modules/experiments/experiments.controller.ts`](../../../../../../../gateway/src/modules/experiments/experiments.controller.ts)
- [Kiểm tra đường truyền gateway tới FastAPI](../../../modules/health/health.module.ts/README.md) · [`gateway/src/modules/health/health.module.ts`](../../../../../../../gateway/src/modules/health/health.module.ts)
- [Tiếp nhận mô phỏng, lịch sử và thông tin mô hình](../../../modules/simulation/simulation.controller.ts/README.md) · [`gateway/src/modules/simulation/simulation.controller.ts`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts)
