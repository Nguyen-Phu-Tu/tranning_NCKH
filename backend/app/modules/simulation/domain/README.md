# Môi trường giao thông và chính sách

[Trang chính](../../../../../README.md) · [Mục lục](../../../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../../../docs/INSTALLATION.md) · [Kiểm thử](../../../../../docs/TESTING.md)

q_agent.py đọc q_table.npy (576 × 2, float64), model_metadata.json và training_curve.json. Đặt MODEL_DIR trước khi import để chọn bộ khác. Controller dùng NumPy, không cần SQLAlchemy khi chạy riêng. Chi tiết trong [AI inference](../../../../../docs/AI_INFERENCE.md).

## Đọc mã

- [`backend/app/modules/simulation/domain/__init__.py`](__init__.py) — [Đánh dấu package thuật toán giao thông](../../../../../docs/source/backend/app/modules/simulation/domain/__init__.py/README.md)
- [`backend/app/modules/simulation/domain/traffic_env.py`](traffic_env.py) — [Mô phỏng pha đèn, xe đến, hàng FIFO và reward](../../../../../docs/source/backend/app/modules/simulation/domain/traffic_env.py/README.md)
- [`backend/app/modules/simulation/domain/controllers.py`](controllers.py) — [Chọn chính sách và chạy từng bước mô phỏng](../../../../../docs/source/backend/app/modules/simulation/domain/controllers.py/README.md)
- [`backend/app/modules/simulation/domain/q_agent.py`](q_agent.py) — [Nạp và kiểm tra bảng Q chỉ đọc](../../../../../docs/source/backend/app/modules/simulation/domain/q_agent.py/README.md)
- [`backend/app/modules/simulation/domain/evaluation.py`](evaluation.py) — [Tổng hợp thống kê theo cặp seed](../../../../../docs/source/backend/app/modules/simulation/domain/evaluation.py/README.md)
