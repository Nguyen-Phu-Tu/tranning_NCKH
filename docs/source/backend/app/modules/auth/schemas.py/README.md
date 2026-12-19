# schemas.py — Kiểm tra dữ liệu tài khoản và lọc hồ sơ trả về

[`backend/app/modules/auth/schemas.py`](../../../../../../../backend/app/modules/auth/schemas.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`Username` bỏ khoảng trắng hai đầu, dài 1–255. `UserRegisterRequest` yêu cầu username, EmailStr và SecretStr. `validate_password` kiểm tra tối thiểu 6 ký tự và tối đa 72 byte UTF-8. `UserLoginRequest` chỉ cần username và password.

`UserResponse` đọc thuộc tính ORM gồm id, username, email, created_at. `as_utc` gắn UTC khi SQLite trả thời gian thiếu múi giờ. `TokenResponse` chứa access_token, token_type mặc định bearer và user.

**Vị trí trong mã**

[`UserRegisterRequest`](../../../../../../../backend/app/modules/auth/schemas.py#L10) · [`validate_password`](../../../../../../../backend/app/modules/auth/schemas.py#L17) · [`UserLoginRequest`](../../../../../../../backend/app/modules/auth/schemas.py#L26) · [`UserResponse`](../../../../../../../backend/app/modules/auth/schemas.py#L31) · [`as_utc`](../../../../../../../backend/app/modules/auth/schemas.py#L41) · [`TokenResponse`](../../../../../../../backend/app/modules/auth/schemas.py#L46)

## Ví dụ và cách kiểm tra

25 ký tự mỗi ký tự dài ba byte vượt giới hạn bcrypt dù số ký tự nhỏ hơn 72.

So với RegisterDto và thử trường email không đúng trên môi trường test, mong đợi 422.

## Đọc cùng

- [Tiếp nhận đăng ký, đăng nhập và hồ sơ](../controller.py/README.md) · [`backend/app/modules/auth/controller.py`](../../../../../../../backend/app/modules/auth/controller.py)
- [Ánh xạ tài khoản vào bảng users](../models.py/README.md) · [`backend/app/modules/auth/models.py`](../../../../../../../backend/app/modules/auth/models.py)
- [Xử lý nghiệp vụ đăng ký và đăng nhập](../service.py/README.md) · [`backend/app/modules/auth/service.py`](../../../../../../../backend/app/modules/auth/service.py)
- [Kiểm tra form đăng ký và đăng nhập tại gateway](../../../../../gateway/src/modules/auth/auth.dto.ts/README.md) · [`gateway/src/modules/auth/auth.dto.ts`](../../../../../../../gateway/src/modules/auth/auth.dto.ts)
