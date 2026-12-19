# controller.py — Tiếp nhận đăng ký, đăng nhập và hồ sơ

[`backend/app/modules/auth/controller.py`](../../../../../../../backend/app/modules/auth/controller.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`router` dùng prefix `/api/v1/auth`. `Database` là Session do `get_db` cung cấp. `register(request, db)` nhận UserRegisterRequest và trả User qua UserResponse, HTTP 201. `login(request, db)` nhận UserLoginRequest và trả TokenResponse, HTTP 200.

`me(user)` dùng Depends(get_current_user), trả UserResponse sau khi xác thực. Lỗi 401/409 đi qua bộ xử lý chung.

**Vị trí trong mã**

[`register`](../../../../../../../backend/app/modules/auth/controller.py#L19) · [`login`](../../../../../../../backend/app/modules/auth/controller.py#L24) · [`me`](../../../../../../../backend/app/modules/auth/controller.py#L29)

## Ví dụ và cách kiểm tra

Sau đăng ký chỉ có hồ sơ. Frontend gửi tiếp login để nhận JWT.

Theo dõi hai POST trong Network và kiểm tra hồ sơ không có hashed_password.

## Đọc cùng

- [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../../../main.py/README.md) · [`backend/app/main.py`](../../../../../../../backend/app/main.py)
- [Băm mật khẩu và xác minh người dùng qua JWT](../../../core/security.py/README.md) · [`backend/app/core/security.py`](../../../../../../../backend/app/core/security.py)
- [Kiểm tra dữ liệu tài khoản và lọc hồ sơ trả về](../schemas.py/README.md) · [`backend/app/modules/auth/schemas.py`](../../../../../../../backend/app/modules/auth/schemas.py)
- [Xử lý nghiệp vụ đăng ký và đăng nhập](../service.py/README.md) · [`backend/app/modules/auth/service.py`](../../../../../../../backend/app/modules/auth/service.py)
- [Gọi ba API xác thực từ trình duyệt](../../../../../frontend/src/api/authApi.ts/README.md) · [`frontend/src/api/authApi.ts`](../../../../../../../frontend/src/api/authApi.ts)
