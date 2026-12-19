# __init__.py — Đánh dấu package thuật toán giao thông

[`backend/app/modules/simulation/domain/__init__.py`](../../../../../../../../backend/app/modules/simulation/domain/__init__.py) · [Mục lục mã nguồn](../../../../../../../SOURCE_CODE_INDEX.md) · Domain và AI

File rỗng phân nhóm môi trường, chính sách, bộ đọc checkpoint và đánh giá. Import `domain` chưa đọc tệp NumPy, việc này xảy ra khi khởi tạo QTrafficAgent.

## Ví dụ và cách kiểm tra

Script training import các hằng số từ traffic_env mà không chạy một lượt inference web.

Kiểm tra `get_agent` được gọi trong service thay vì trong file khởi tạo này.

## Đọc cùng

- [Chọn chính sách và chạy từng bước mô phỏng](../controllers.py/README.md) · [`backend/app/modules/simulation/domain/controllers.py`](../../../../../../../../backend/app/modules/simulation/domain/controllers.py)
- [Tổng hợp thống kê theo cặp seed](../evaluation.py/README.md) · [`backend/app/modules/simulation/domain/evaluation.py`](../../../../../../../../backend/app/modules/simulation/domain/evaluation.py)
- [Nạp và kiểm tra bảng Q chỉ đọc](../q_agent.py/README.md) · [`backend/app/modules/simulation/domain/q_agent.py`](../../../../../../../../backend/app/modules/simulation/domain/q_agent.py)
- [Mô phỏng pha đèn, xe đến, hàng FIFO và reward](../traffic_env.py/README.md) · [`backend/app/modules/simulation/domain/traffic_env.py`](../../../../../../../../backend/app/modules/simulation/domain/traffic_env.py)
