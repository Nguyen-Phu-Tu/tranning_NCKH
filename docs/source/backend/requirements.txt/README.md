# requirements.txt — Khóa phiên bản thư viện Python cho ứng dụng và pytest

[`backend/requirements.txt`](../../../../backend/requirements.txt) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

pip đọc requirements.txt khi cài môi trường. FastAPI, Starlette, Uvicorn phục vụ ASGI. Pydantic và email-validator kiểm tra dữ liệu. SQLAlchemy làm ORM, SQLite đi kèm Python. bcrypt và PyJWT xử lý tài khoản. NumPy chạy môi trường, pytest và httpx phục vụ test.

Playwright cho kiểm thử Chrome và Matplotlib cho hình báo cáo là phụ thuộc tùy chọn bên ngoài danh sách.

## Ví dụ và cách kiểm tra

pytest có thể chạy được dù chưa cài Playwright. Khi đó verify_ui dừng ở import Playwright.

Từ backend chạy `.\.venv\Scripts\python.exe -m pip check` và đối chiếu [phụ thuộc kiểm thử](../../../TESTING.md).

## Đọc cùng

- [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../app/main.py/README.md) · [`backend/app/main.py`](../../../../backend/app/main.py)
- [Nạp và kiểm tra bảng Q chỉ đọc](../app/modules/simulation/domain/q_agent.py/README.md) · [`backend/app/modules/simulation/domain/q_agent.py`](../../../../backend/app/modules/simulation/domain/q_agent.py)
- [Vẽ hình báo cáo từ kết quả đã lưu](../scripts/plot_results.py/README.md) · [`backend/scripts/plot_results.py`](../../../../backend/scripts/plot_results.py)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../backend/scripts/verify_ui.py)
- [Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy](../tests/test_e2e_api.py/README.md) · [`backend/tests/test_e2e_api.py`](../../../../backend/tests/test_e2e_api.py)
