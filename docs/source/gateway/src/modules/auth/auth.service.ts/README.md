# auth.service.ts — Chuyển nghiệp vụ tài khoản sang Python

[`gateway/src/modules/auth/auth.service.ts`](../../../../../../../gateway/src/modules/auth/auth.service.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`AuthService` nhận FastApiClient qua constructor. `register(body: RegisterDto)` gửi POST /auth/register và trả promise hồ sơ. `login(body: LoginDto)` gửi POST /auth/login, nhận JSON phiên. Service không lưu token trong biến toàn cục.

Khi FastAPI từ chối đăng ký trùng 409 hoặc đăng nhập sai 401, ngoại lệ đi qua filter chung. Lấy hồ sơ là nhiệm vụ guard ở route me.

**Vị trí trong mã**

[`AuthService`](../../../../../../../gateway/src/modules/auth/auth.service.ts#L6) · [`register`](../../../../../../../gateway/src/modules/auth/auth.service.ts#L9) · [`login`](../../../../../../../gateway/src/modules/auth/auth.service.ts#L10)

## Ví dụ và cách kiểm tra

Một lần tạo tài khoản từ giao diện có hai POST riêng vì useAuth gọi thêm login sau register.

Đối chiếu hai đường dẫn và response với service Python và verify_gateway.

## Đọc cùng

- [Định tuyến tài khoản tại gateway](../auth.controller.ts/README.md) · [`gateway/src/modules/auth/auth.controller.ts`](../../../../../../../gateway/src/modules/auth/auth.controller.ts)
- [Gọi HTTP nội bộ từ NestJS sang FastAPI](../../../infrastructure/fastapi.client.ts/README.md) · [`gateway/src/infrastructure/fastapi.client.ts`](../../../../../../../gateway/src/infrastructure/fastapi.client.ts)
- [Tiếp nhận đăng ký, đăng nhập và hồ sơ](../../../../../backend/app/modules/auth/controller.py/README.md) · [`backend/app/modules/auth/controller.py`](../../../../../../../backend/app/modules/auth/controller.py)
- [Xử lý nghiệp vụ đăng ký và đăng nhập](../../../../../backend/app/modules/auth/service.py/README.md) · [`backend/app/modules/auth/service.py`](../../../../../../../backend/app/modules/auth/service.py)
- [So sánh trực tiếp API Python và API công khai](../../../../../backend/scripts/verify_gateway.py/README.md) · [`backend/scripts/verify_gateway.py`](../../../../../../../backend/scripts/verify_gateway.py)
