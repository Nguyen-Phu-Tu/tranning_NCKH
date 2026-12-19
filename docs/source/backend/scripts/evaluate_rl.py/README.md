# evaluate_rl.py — Đánh giá offline mô hình đã đóng băng

[`backend/scripts/evaluate_rl.py`](../../../../../backend/scripts/evaluate_rl.py) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Scripts

`main()` nhận --steps, --seeds, --start-seed, --scenario, --model, --output. Mặc định dùng 7 kịch bản, mốc 200/500/1000 và 30 seed từ 1000. Dữ liệu đầu vào phải có bước và số seed dương, seed đầu không âm, không lặp kịch bản hay mốc.

Hàm nạp QTrafficAgent và results/legacy_q_table.npy, gọi evaluate_scenario cho từng cặp. `write_csv(path, rows)` lấy cột từ dòng đầu. Kết quả có evaluation_raw.csv, evaluation_summary.csv, experiment_config.json và evaluation_summary.json. Giao thức tùy chỉnh mặc định ghi results/custom và bị chặn nếu trỏ thẳng results.

**Vị trí trong mã**

[`write_csv`](../../../../../backend/scripts/evaluate_rl.py#L16) · [`main`](../../../../../backend/scripts/evaluate_rl.py#L23)

## Ví dụ và cách kiểm tra

Theo giao thức công bố, 7 × 3 × 30 × 4 tạo 2.520 lượt và 84 nhóm. Endpoint benchmark chỉ đọc bản tổng hợp.

Xem `test_custom_evaluation_preserves_official_results` dùng thư mục tạm. Tránh chạy main mặc định trên bộ kết quả gốc.

## Đọc cùng

- [Tổng hợp thống kê theo cặp seed](../../app/modules/simulation/domain/evaluation.py/README.md) · [`backend/app/modules/simulation/domain/evaluation.py`](../../../../../backend/app/modules/simulation/domain/evaluation.py)
- [Nạp và kiểm tra bảng Q chỉ đọc](../../app/modules/simulation/domain/q_agent.py/README.md) · [`backend/app/modules/simulation/domain/q_agent.py`](../../../../../backend/app/modules/simulation/domain/q_agent.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../../app/modules/simulation/service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../backend/app/modules/simulation/service.py)
- [Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập](../../tests/test_unit_env.py/README.md) · [`backend/tests/test_unit_env.py`](../../../../../backend/tests/test_unit_env.py)
