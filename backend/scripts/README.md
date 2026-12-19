# Công cụ nghiên cứu và xác minh

[Trang chính](../../README.md) · [Mục lục](../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../docs/INSTALLATION.md) · [Kiểm thử](../../docs/TESTING.md)

train_rl, evaluate_rl và plot_results có thể ghi artifact. Chúng không thuộc quy trình khởi động web. verify_ui gọi verify_gateway với SQLite tạm. Playwright và Matplotlib là hai phụ thuộc tùy chọn ngoài [`backend/requirements.txt`](../requirements.txt).

## Đọc mã

- [`backend/scripts/train_rl.py`](train_rl.py) — [Huấn luyện, chọn checkpoint và xuất bảng Q](../../docs/source/backend/scripts/train_rl.py/README.md)
- [`backend/scripts/evaluate_rl.py`](evaluate_rl.py) — [Đánh giá offline mô hình đã đóng băng](../../docs/source/backend/scripts/evaluate_rl.py/README.md)
- [`backend/scripts/plot_results.py`](plot_results.py) — [Vẽ hình báo cáo từ kết quả đã lưu](../../docs/source/backend/scripts/plot_results.py/README.md)
- [`backend/scripts/verify_ui.py`](verify_ui.py) — [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../docs/source/backend/scripts/verify_ui.py/README.md)
- [`backend/scripts/verify_gateway.py`](verify_gateway.py) — [So sánh trực tiếp API Python và API công khai](../../docs/source/backend/scripts/verify_gateway.py/README.md)
