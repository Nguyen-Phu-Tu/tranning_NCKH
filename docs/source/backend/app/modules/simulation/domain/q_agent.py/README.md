# q_agent.py — Nạp và kiểm tra bảng Q chỉ đọc

[`backend/app/modules/simulation/domain/q_agent.py`](../../../../../../../../backend/app/modules/simulation/domain/q_agent.py) · [Mục lục mã nguồn](../../../../../../../SOURCE_CODE_INDEX.md) · Domain và AI

`MODEL_DIR` lấy từ môi trường hoặc thư mục domain. `QTrafficAgent(directory)` đọc model_metadata.json, q_table.npy với allow_pickle=False và training_curve.json. Kiểm tra phiên bản state, thông số môi trường, fixed_green, SHA-256, shape 576×2, float64, giá trị hữu hạn và checksum đường học.

Bảng được đặt `writeable=False`. `get_agent()` dùng lru_cache(maxsize=1) theo tiến trình. `run_rl_simulation(arrival_rates, steps, seed)` là hàm tiện ích trả metrics và frame. Luồng web chính lấy agent rồi gọi simulate trực tiếp. Lỗi đọc hoặc sai dữ liệu được bọc thành ModelUnavailable và xử lý thành 503.

**Vị trí trong mã**

[`ModelUnavailable`](../../../../../../../../backend/app/modules/simulation/domain/q_agent.py#L20) · [`QTrafficAgent`](../../../../../../../../backend/app/modules/simulation/domain/q_agent.py#L24) · [`__init__`](../../../../../../../../backend/app/modules/simulation/domain/q_agent.py#L25) · [`get_agent`](../../../../../../../../backend/app/modules/simulation/domain/q_agent.py#L49) · [`run_rl_simulation`](../../../../../../../../backend/app/modules/simulation/domain/q_agent.py#L53)

## Ví dụ và cách kiểm tra

Thay đổi artifact trên đĩa khi process đã cache sẽ chưa đổi đối tượng đang dùng. Khởi động lại sau khi triển khai bộ tệp đồng bộ.

Xem `test_rejects_incompatible_artifact` dùng bản sao tạm. Không sửa model đang phục vụ.

## Đọc cùng

- [Chọn chính sách và chạy từng bước mô phỏng](../controllers.py/README.md) · [`backend/app/modules/simulation/domain/controllers.py`](../../../../../../../../backend/app/modules/simulation/domain/controllers.py)
- [Mô phỏng pha đèn, xe đến, hàng FIFO và reward](../traffic_env.py/README.md) · [`backend/app/modules/simulation/domain/traffic_env.py`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../../service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../../../../backend/app/modules/simulation/service.py)
- [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../../../../main.py/README.md) · [`backend/app/main.py`](../../../../../../../../backend/app/main.py)
- [Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập](../../../../../tests/test_unit_env.py/README.md) · [`backend/tests/test_unit_env.py`](../../../../../../../../backend/tests/test_unit_env.py)
