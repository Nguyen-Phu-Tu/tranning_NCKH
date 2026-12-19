# main.py — Khởi động FastAPI và chuẩn hóa phản hồi lỗi

[`backend/app/main.py`](../../../../../backend/app/main.py) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · FastAPI

Uvicorn nạp `app` và chạy `lifespan(app)`. Trong giao dịch khởi động, SQLite dùng BEGIN IMMEDIATE, tạo bảng nếu thiếu, bổ sung `model_version` và `metrics_json` ở bảng cũ. CORS lấy từ config. Ba router là auth, simulation và research.

`health()` trả trạng thái ok. `error_response` tạo `error.code/message/details`. `http_error` giữ header, `validation_error` lọc còn loc/type/msg, `unavailable` trả 503 khi model lỗi, `internal_error` ghi log và trả 500 chung.

**Vị trí trong mã**

[`lifespan`](../../../../../backend/app/main.py#L23) · [`error_response`](../../../../../backend/app/main.py#L48) · [`http_error`](../../../../../backend/app/main.py#L59) · [`validation_error`](../../../../../backend/app/main.py#L64) · [`internal_error`](../../../../../backend/app/main.py#L74) · [`unavailable`](../../../../../backend/app/main.py#L80) · [`health`](../../../../../backend/app/main.py#L85)

## Ví dụ và cách kiểm tra

Một lịch sử cũ có thể có hai cột mới đều null. Health thành công chưa đảm bảo đọc được bảng Q.

Đọc `test_old_database_upgrade` rồi gọi health và model/info riêng trên bản chạy thử.

## Đọc cùng

- [Tạo engine và cấp Session cho mỗi request](../core/database.py/README.md) · [`backend/app/core/database.py`](../../../../../backend/app/core/database.py)
- [Tiếp nhận đăng ký, đăng nhập và hồ sơ](../modules/auth/controller.py/README.md) · [`backend/app/modules/auth/controller.py`](../../../../../backend/app/modules/auth/controller.py)
- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../modules/simulation/controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../backend/app/modules/simulation/controller.py)
- [Nạp và kiểm tra bảng Q chỉ đọc](../modules/simulation/domain/q_agent.py/README.md) · [`backend/app/modules/simulation/domain/q_agent.py`](../../../../../backend/app/modules/simulation/domain/q_agent.py)
- [Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy](../../tests/test_e2e_api.py/README.md) · [`backend/tests/test_e2e_api.py`](../../../../../backend/tests/test_e2e_api.py)
