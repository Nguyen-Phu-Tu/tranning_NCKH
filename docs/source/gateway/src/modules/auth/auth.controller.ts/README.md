# auth.controller.ts — Định tuyến tài khoản tại gateway

[`gateway/src/modules/auth/auth.controller.ts`](../../../../../../../gateway/src/modules/auth/auth.controller.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`AuthController` có prefix api/v1/auth. `register(body: RegisterDto)` và `login(body: LoginDto)` công khai, chuyển cho AuthService. Register dùng 201 mặc định, login đặt 200.

`me(req: GatewayRequest)` được bảo vệ, trả thẳng req.profile do guard nạp. Thiếu Bearer, JWT sai hoặc hết hạn bị chặn trước method.

**Vị trí trong mã**

[`AuthController`](../../../../../../../gateway/src/modules/auth/auth.controller.ts#L8) · [`register`](../../../../../../../gateway/src/modules/auth/auth.controller.ts#L12) · [`login`](../../../../../../../gateway/src/modules/auth/auth.controller.ts#L15) · [`me`](../../../../../../../gateway/src/modules/auth/auth.controller.ts#L18)

## Ví dụ và cách kiểm tra

Khi người dùng tải lại trang, frontend GET me. Handler này tái sử dụng hồ sơ nên không gọi FastAPI lần hai.

Đếm số lần GET me trong test guard. So sánh status đăng ký và đăng nhập trong Network.

## Đọc cùng

- [Kết nối controller và service xác thực](../auth.module.ts/README.md) · [`gateway/src/modules/auth/auth.module.ts`](../../../../../../../gateway/src/modules/auth/auth.module.ts)
- [Kiểm tra form đăng ký và đăng nhập tại gateway](../auth.dto.ts/README.md) · [`gateway/src/modules/auth/auth.dto.ts`](../../../../../../../gateway/src/modules/auth/auth.dto.ts)
- [Chuyển nghiệp vụ tài khoản sang Python](../auth.service.ts/README.md) · [`gateway/src/modules/auth/auth.service.ts`](../../../../../../../gateway/src/modules/auth/auth.service.ts)
- [Xác minh Bearer trước khi xử lý route bảo vệ](../../../common/guards/auth.guard.ts/README.md) · [`gateway/src/common/guards/auth.guard.ts`](../../../../../../../gateway/src/common/guards/auth.guard.ts)
- [Gọi ba API xác thực từ trình duyệt](../../../../../frontend/src/api/authApi.ts/README.md) · [`frontend/src/api/authApi.ts`](../../../../../../../frontend/src/api/authApi.ts)
