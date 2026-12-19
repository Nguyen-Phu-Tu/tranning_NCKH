# database.py — Tạo engine và cấp Session cho mỗi request

[`backend/app/core/database.py`](../../../../../../backend/app/core/database.py) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`Base` là lớp khai báo ORM dùng chung. `make_url` xác định dialect. Với SQLite, `create_engine` nhận `check_same_thread=False` và timeout khóa 30 giây. `SessionLocal` đặt `expire_on_commit=False`.

FastAPI gọi `get_db()` qua Depends, nhận một Session từ `yield` và đóng nó khi ra khỏi khối with. Service chủ động commit. Đóng session hoàn tác giao dịch còn dang dở.

**Vị trí trong mã**

[`Base`](../../../../../../backend/app/core/database.py#L10) · [`get_db`](../../../../../../backend/app/core/database.py#L22)

## Ví dụ và cách kiểm tra

Khi repository vừa flush nhưng phát sinh ngoại lệ trước commit, lượt đó không xuất hiện ở lần đọc sau.

Xem `test_failed_simulation_write_rolls_back` với session tạm và `lifespan` với engine tạo bảng.

## Đọc cùng

- [Đọc biến môi trường của tiến trình Python](../config.py/README.md) · [`backend/app/core/config.py`](../../../../../../backend/app/core/config.py)
- [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../../main.py/README.md) · [`backend/app/main.py`](../../../../../../backend/app/main.py)
- [Lưu chỉ số một lượt trong simulation_runs](../../modules/simulation/models.py/README.md) · [`backend/app/modules/simulation/models.py`](../../../../../../backend/app/modules/simulation/models.py)
- [Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy](../../../tests/test_e2e_api.py/README.md) · [`backend/tests/test_e2e_api.py`](../../../../../../backend/tests/test_e2e_api.py)
