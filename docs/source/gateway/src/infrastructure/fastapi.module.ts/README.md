# fastapi.module.ts — Cung cấp FastApiClient cho toàn ứng dụng

[`gateway/src/infrastructure/fastapi.module.ts`](../../../../../../gateway/src/infrastructure/fastapi.module.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · NestJS

`FastApiModule` dùng @Global, đăng ký FastApiClient vào providers và exports. AppModule import một lần. Nest có thể inject cùng kiểu client vào guard, service và health controller. Scope thực tế của client lấy từ khai báo provider.

**Vị trí trong mã**

[`FastApiModule`](../../../../../../gateway/src/infrastructure/fastapi.module.ts#L6)

## Ví dụ và cách kiểm tra

Hai HTTP request từ hai tài khoản có ngữ cảnh riêng, vì client lấy REQUEST ứng với mỗi lượt.

Đọc @Injectable ở client và guard, kiểm tra auth/me không gọi vòng sang gateway.

## Đọc cùng

- [Đăng ký module và các thành phần toàn cục của NestJS](../../app.module.ts/README.md) · [`gateway/src/app.module.ts`](../../../../../../gateway/src/app.module.ts)
- [Gọi HTTP nội bộ từ NestJS sang FastAPI](../fastapi.client.ts/README.md) · [`gateway/src/infrastructure/fastapi.client.ts`](../../../../../../gateway/src/infrastructure/fastapi.client.ts)
- [Xác minh Bearer trước khi xử lý route bảo vệ](../../common/guards/auth.guard.ts/README.md) · [`gateway/src/common/guards/auth.guard.ts`](../../../../../../gateway/src/common/guards/auth.guard.ts)
- [Kiểm tra đường truyền gateway tới FastAPI](../../modules/health/health.module.ts/README.md) · [`gateway/src/modules/health/health.module.ts`](../../../../../../gateway/src/modules/health/health.module.ts)
