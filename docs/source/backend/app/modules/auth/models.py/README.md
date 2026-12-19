# models.py — Ánh xạ tài khoản vào bảng users

[`backend/app/modules/auth/models.py`](../../../../../../../backend/app/modules/auth/models.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`User(Base)` dùng khóa chính `id` tự tăng của SQLite, tránh cấp lại ID đã xóa cho chủ thể JWT khác. `username` và `email` có ràng buộc unique riêng, `hashed_password` lưu chuỗi bcrypt dài 60 ký tự. `created_at` lấy thời điểm UTC khi chèn.

**Vị trí trong mã**

[`User`](../../../../../../../backend/app/modules/auth/models.py#L9)

## Ví dụ và cách kiểm tra

Hai request đăng ký cùng email vẫn có thể đụng ràng buộc dù đã kiểm tra trước ở service.

Đọc cách service bắt IntegrityError và cách UserResponse giới hạn các trường công khai.

## Đọc cùng

- [Tạo engine và cấp Session cho mỗi request](../../../core/database.py/README.md) · [`backend/app/core/database.py`](../../../../../../../backend/app/core/database.py)
- [Truy vấn và thêm tài khoản bằng SQLAlchemy](../repository.py/README.md) · [`backend/app/modules/auth/repository.py`](../../../../../../../backend/app/modules/auth/repository.py)
- [Kiểm tra dữ liệu tài khoản và lọc hồ sơ trả về](../schemas.py/README.md) · [`backend/app/modules/auth/schemas.py`](../../../../../../../backend/app/modules/auth/schemas.py)
- [Xử lý nghiệp vụ đăng ký và đăng nhập](../service.py/README.md) · [`backend/app/modules/auth/service.py`](../../../../../../../backend/app/modules/auth/service.py)
