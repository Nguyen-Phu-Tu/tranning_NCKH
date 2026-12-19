# __init__.py — Khai báo package Python app

[`backend/app/__init__.py`](../../../../../backend/app/__init__.py) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · FastAPI

Python nạp file rỗng này khi phân giải `app.main`. Các router, engine và đối tượng ASGI đều khởi tạo trong các module con. File không có hàm hay tác động ghi.

## Ví dụ và cách kiểm tra

`from app.main import app` phân giải package trước khi lấy ứng dụng.

Từ backend, thử `.\.venv\Scripts\python.exe -c "import app"`. Chỉ import package chưa mở cổng HTTP.

## Đọc cùng

- [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../main.py/README.md) · [`backend/app/main.py`](../../../../../backend/app/main.py)
- [Tạo engine và cấp Session cho mỗi request](../core/database.py/README.md) · [`backend/app/core/database.py`](../../../../../backend/app/core/database.py)
