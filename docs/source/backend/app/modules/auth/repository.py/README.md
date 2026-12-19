# repository.py — Truy vấn và thêm tài khoản bằng SQLAlchemy

[`backend/app/modules/auth/repository.py`](../../../../../../../backend/app/modules/auth/repository.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`get_by_id(db, user_id)` dùng db.get. `get_by_username` và `get_by_email` dùng select, trả User hoặc None. `create(db, username, email, hashed_password)` tạo User, add và flush để có id. Caller chịu trách nhiệm commit hoặc rollback.

**Vị trí trong mã**

[`get_by_id`](../../../../../../../backend/app/modules/auth/repository.py#L7) · [`get_by_username`](../../../../../../../backend/app/modules/auth/repository.py#L11) · [`get_by_email`](../../../../../../../backend/app/modules/auth/repository.py#L15) · [`create`](../../../../../../../backend/app/modules/auth/repository.py#L19)

## Ví dụ và cách kiểm tra

Khi username chưa có trong bảng, login nhận None và trả cùng thông báo như sai mật khẩu.

Theo dấu `register` từ service tới flush rồi commit. Thử đăng ký trùng trên DB test.

## Đọc cùng

- [Ánh xạ tài khoản vào bảng users](../models.py/README.md) · [`backend/app/modules/auth/models.py`](../../../../../../../backend/app/modules/auth/models.py)
- [Xử lý nghiệp vụ đăng ký và đăng nhập](../service.py/README.md) · [`backend/app/modules/auth/service.py`](../../../../../../../backend/app/modules/auth/service.py)
- [Băm mật khẩu và xác minh người dùng qua JWT](../../../core/security.py/README.md) · [`backend/app/core/security.py`](../../../../../../../backend/app/core/security.py)
- [Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy](../../../../tests/test_e2e_api.py/README.md) · [`backend/tests/test_e2e_api.py`](../../../../../../../backend/tests/test_e2e_api.py)
