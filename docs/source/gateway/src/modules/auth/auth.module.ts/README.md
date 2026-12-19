# auth.module.ts — Kết nối controller và service xác thực

[`gateway/src/modules/auth/auth.module.ts`](../../../../../../../gateway/src/modules/auth/auth.module.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`AuthModule` khai báo AuthController ở controllers và AuthService ở providers. AppModule import module khi khởi động. FastApiClient đến từ FastApiModule toàn cục. Module không tự phát JWT hoặc mở kết nối DB.

**Vị trí trong mã**

[`AuthModule`](../../../../../../../gateway/src/modules/auth/auth.module.ts#L6)

## Ví dụ và cách kiểm tra

POST login được tìm theo decorator trong AuthController sau khi module đã đăng ký.

Kiểm tra imports của AppModule và lệnh POST login trong verify_gateway.

## Đọc cùng

- [Đăng ký module và các thành phần toàn cục của NestJS](../../../app.module.ts/README.md) · [`gateway/src/app.module.ts`](../../../../../../../gateway/src/app.module.ts)
- [Định tuyến tài khoản tại gateway](../auth.controller.ts/README.md) · [`gateway/src/modules/auth/auth.controller.ts`](../../../../../../../gateway/src/modules/auth/auth.controller.ts)
- [Chuyển nghiệp vụ tài khoản sang Python](../auth.service.ts/README.md) · [`gateway/src/modules/auth/auth.service.ts`](../../../../../../../gateway/src/modules/auth/auth.service.ts)
- [Cung cấp FastApiClient cho toàn ứng dụng](../../../infrastructure/fastapi.module.ts/README.md) · [`gateway/src/infrastructure/fastapi.module.ts`](../../../../../../../gateway/src/infrastructure/fastapi.module.ts)
