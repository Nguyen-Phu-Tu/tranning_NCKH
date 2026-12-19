# auth.guard.ts — Xác minh Bearer trước khi xử lý route bảo vệ

[`gateway/src/common/guards/auth.guard.ts`](../../../../../../../gateway/src/common/guards/auth.guard.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`AuthGuard` có Scope.REQUEST và nhận Reflector, FastApiClient. `canActivate(ctx)` kiểm tra IS_PUBLIC ở handler rồi class. Route công khai trả true ngay. Thiếu header hoặc sai dạng Bearer tạo UnauthorizedException 401.

Nếu hợp lệ về hình thức, guard lưu req.bearer rồi await api.get('/auth/me') tới Python. Kết quả vào req.profile. FastAPI xác minh JWT và tìm user. Lỗi kết nối hoặc timeout lan ra filter theo 502/504, không bị đổi thành 401.


```mermaid
flowchart TD
 A{"Public?"} -->|Có| B["Qua guard"]
 A -->|Không| C{"Bearer đúng dạng?"}
 C -->|Không| D["401"]
 C -->|Có| E["GET me tại Python"] -->|200| F["Gắn profile"] --> B
 E -->|Lỗi| G["Filter"]
```

**Vị trí trong mã**

[`AuthGuard`](../../../../../../../gateway/src/common/guards/auth.guard.ts#L7) · [`canActivate`](../../../../../../../gateway/src/common/guards/auth.guard.ts#L10)

## Ví dụ và cách kiểm tra

GET hồ sơ dùng req.profile nên có đúng một lần gọi me. POST mô phỏng có thêm lần gọi nghiệp vụ và FastAPI kiểm tra Bearer lần nữa.

Xem test guard precedes pipes và các bản ghi cùng ID trong record_request của verify_ui.

## Đọc cùng

- [Đăng ký module và các thành phần toàn cục của NestJS](../../../app.module.ts/README.md) · [`gateway/src/app.module.ts`](../../../../../../../gateway/src/app.module.ts)
- [Gắn metadata công khai cho route](../../decorators/public.decorator.ts/README.md) · [`gateway/src/common/decorators/public.decorator.ts`](../../../../../../../gateway/src/common/decorators/public.decorator.ts)
- [Gọi HTTP nội bộ từ NestJS sang FastAPI](../../../infrastructure/fastapi.client.ts/README.md) · [`gateway/src/infrastructure/fastapi.client.ts`](../../../../../../../gateway/src/infrastructure/fastapi.client.ts)
- [Định tuyến tài khoản tại gateway](../../../modules/auth/auth.controller.ts/README.md) · [`gateway/src/modules/auth/auth.controller.ts`](../../../../../../../gateway/src/modules/auth/auth.controller.ts)
- [Băm mật khẩu và xác minh người dùng qua JWT](../../../../../backend/app/core/security.py/README.md) · [`backend/app/core/security.py`](../../../../../../../backend/app/core/security.py)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../../../../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../../../../gateway/test/gateway.test.cjs)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../../backend/scripts/verify_ui.py)
