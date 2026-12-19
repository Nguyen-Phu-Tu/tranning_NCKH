# __init__.py — Nhận diện package mô phỏng và nghiên cứu

[`backend/app/modules/simulation/__init__.py`](../../../../../../../backend/app/modules/simulation/__init__.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

File rỗng là điểm đánh dấu `app.modules.simulation`. Router và research cùng được khai báo ở controller, còn các chính sách điều khiển nằm trong domain.

## Ví dụ và cách kiểm tra

`from app.modules.simulation import service` nạp module nghiệp vụ cụ thể.

Đọc hai lệnh include_router cho phần mô phỏng và nghiên cứu trong main.py.

## Đọc cùng

- [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../../../main.py/README.md) · [`backend/app/main.py`](../../../../../../../backend/app/main.py)
- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../../../backend/app/modules/simulation/controller.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../../../backend/app/modules/simulation/service.py)
