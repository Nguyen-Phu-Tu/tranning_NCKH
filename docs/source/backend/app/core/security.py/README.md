# security.py — Băm mật khẩu và xác minh người dùng qua JWT

[`backend/app/core/security.py`](../../../../../../backend/app/core/security.py) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`hash_password(password)` mã hóa UTF-8, tạo salt bcrypt rồi trả chuỗi ASCII. `verify_password(password, hashed_password)` trả bool và xử lý ValueError bằng False.

`create_access_token(user_id)` ký `sub` dạng chuỗi và `exp` UTC. `get_current_user(credentials, db)` nhận HTTPBearer tùy chọn, kiểm tra chữ ký, hai claim bắt buộc, giới hạn ID thập phân ASCII từ 1 tới 2⁶³−1 rồi đọc user. `unauthorized(detail)` tạo 401 kèm WWW-Authenticate Bearer cho trường hợp thiếu, hết hạn hoặc mất tài khoản.

**Vị trí trong mã**

[`hash_password`](../../../../../../backend/app/core/security.py#L20) · [`verify_password`](../../../../../../backend/app/core/security.py#L24) · [`create_access_token`](../../../../../../backend/app/core/security.py#L32) · [`unauthorized`](../../../../../../backend/app/core/security.py#L37) · [`get_current_user`](../../../../../../backend/app/core/security.py#L41)

## Ví dụ và cách kiểm tra

JWT hợp lệ về chữ ký vẫn bị từ chối nếu user tương ứng không còn tồn tại.

Chạy nhóm `test_bearer_contract_and_expired_token` và `test_password_verification`. So sánh nhiệm vụ này với Guard chỉ chuyển Bearer.

## Đọc cùng

- [Đọc biến môi trường của tiến trình Python](../config.py/README.md) · [`backend/app/core/config.py`](../../../../../../backend/app/core/config.py)
- [Truy vấn và thêm tài khoản bằng SQLAlchemy](../../modules/auth/repository.py/README.md) · [`backend/app/modules/auth/repository.py`](../../../../../../backend/app/modules/auth/repository.py)
- [Xử lý nghiệp vụ đăng ký và đăng nhập](../../modules/auth/service.py/README.md) · [`backend/app/modules/auth/service.py`](../../../../../../backend/app/modules/auth/service.py)
- [Xác minh Bearer trước khi xử lý route bảo vệ](../../../../gateway/src/common/guards/auth.guard.ts/README.md) · [`gateway/src/common/guards/auth.guard.ts`](../../../../../../gateway/src/common/guards/auth.guard.ts)
- [Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy](../../../tests/test_e2e_api.py/README.md) · [`backend/tests/test_e2e_api.py`](../../../../../../backend/tests/test_e2e_api.py)
- [Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập](../../../tests/test_unit_env.py/README.md) · [`backend/tests/test_unit_env.py`](../../../../../../backend/tests/test_unit_env.py)
