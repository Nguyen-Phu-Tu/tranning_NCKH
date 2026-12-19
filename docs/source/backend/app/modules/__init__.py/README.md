# __init__.py — Tổ chức package các miền nghiệp vụ

[`backend/app/modules/__init__.py`](../../../../../../backend/app/modules/__init__.py) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · FastAPI

File rỗng giúp Python nhận diện `app.modules`. Việc đăng ký router nằm trong main.py. Import tên package này chưa tạo route.

## Ví dụ và cách kiểm tra

Hai đường dẫn `app.modules.auth` và `app.modules.simulation` dùng chung tiền tố.

Mở main.py, tìm ba lệnh `include_router` để xác định điểm ghép thật.

## Đọc cùng

- [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../../main.py/README.md) · [`backend/app/main.py`](../../../../../../backend/app/main.py)
- [Đánh dấu package tài khoản](../auth/__init__.py/README.md) · [`backend/app/modules/auth/__init__.py`](../../../../../../backend/app/modules/auth/__init__.py)
- [Nhận diện package mô phỏng và nghiên cứu](../simulation/__init__.py/README.md) · [`backend/app/modules/simulation/__init__.py`](../../../../../../backend/app/modules/simulation/__init__.py)
