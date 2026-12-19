# service.py — Xử lý nghiệp vụ đăng ký và đăng nhập

[`backend/app/modules/auth/service.py`](../../../../../../../backend/app/modules/auth/service.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`_check_available(db, username, email)` truy vấn hai khóa duy nhất và báo 409. `register(db, request)` kiểm tra, băm mật khẩu, tạo User rồi commit. Nếu có IntegrityError, hàm rollback và kiểm tra trùng lần nữa trước khi ném tiếp lỗi khác.

`login(db, request)` tra username, gọi verify_password và trả TokenResponse chứa JWT cùng UserResponse. Thiếu người dùng hoặc sai mật khẩu cùng cho 401.

**Vị trí trong mã**

[`_check_available`](../../../../../../../backend/app/modules/auth/service.py#L12) · [`register`](../../../../../../../backend/app/modules/auth/service.py#L19) · [`login`](../../../../../../../backend/app/modules/auth/service.py#L33)

## Ví dụ và cách kiểm tra

Hai đăng ký đồng thời có thể qua bước kiểm tra đầu. Ràng buộc của bảng users quyết định lần ghi nào thành công.

Mở `test_authenticated_simulation_lifecycle` để xem 201, 409, 200 và lần gọi me.

## Đọc cùng

- [Tiếp nhận đăng ký, đăng nhập và hồ sơ](../controller.py/README.md) · [`backend/app/modules/auth/controller.py`](../../../../../../../backend/app/modules/auth/controller.py)
- [Truy vấn và thêm tài khoản bằng SQLAlchemy](../repository.py/README.md) · [`backend/app/modules/auth/repository.py`](../../../../../../../backend/app/modules/auth/repository.py)
- [Kiểm tra dữ liệu tài khoản và lọc hồ sơ trả về](../schemas.py/README.md) · [`backend/app/modules/auth/schemas.py`](../../../../../../../backend/app/modules/auth/schemas.py)
- [Băm mật khẩu và xác minh người dùng qua JWT](../../../core/security.py/README.md) · [`backend/app/core/security.py`](../../../../../../../backend/app/core/security.py)
- [Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy](../../../../tests/test_e2e_api.py/README.md) · [`backend/tests/test_e2e_api.py`](../../../../../../../backend/tests/test_e2e_api.py)
