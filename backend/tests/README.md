# Kiểm thử Python và tải HTTP

[Trang chính](../../README.md) · [Mục lục](../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../docs/INSTALLATION.md) · [Kiểm thử](../../docs/TESTING.md)

pytest chạy test_unit_env và test_e2e_api với tài nguyên tạm. k6 là chương trình riêng, mặc định PORT=8000. Đặt PORT=3000 và dùng DB test khi kiểm thử cả gateway. Xem [phạm vi kiểm thử](../../docs/TESTING.md).

## Đọc mã

- [`backend/tests/test_e2e_api.py`](test_e2e_api.py) — [Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy](../../docs/source/backend/tests/test_e2e_api.py/README.md)
- [`backend/tests/test_unit_env.py`](test_unit_env.py) — [Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập](../../docs/source/backend/tests/test_unit_env.py/README.md)
- [`backend/tests/k6_stress_test.js`](k6_stress_test.js) — [Tạo tải k6 cho mô phỏng hoặc thực nghiệm](../../docs/source/backend/tests/k6_stress_test.js/README.md)
