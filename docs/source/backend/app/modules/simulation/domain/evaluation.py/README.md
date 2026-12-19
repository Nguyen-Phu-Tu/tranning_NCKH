# evaluation.py — Tổng hợp thống kê theo cặp seed

[`backend/app/modules/simulation/domain/evaluation.py`](../../../../../../../../backend/app/modules/simulation/domain/evaluation.py) · [Mục lục mã nguồn](../../../../../../../SOURCE_CODE_INDEX.md) · Domain và AI

`benchmark_config(agent, steps, seeds, scenarios)` ghi phiên bản, checksum, môi trường, thời gian xanh, danh sách mốc, số seed và lưu lượng. OFFICIAL_STEPS là 200/500/1000, OFFICIAL_SEEDS là range(1000,1030).

`evaluate_scenario(name, rates, seeds, steps, agent, legacy=None)` chạy fixed, rule, rl cho từng seed, thêm legacy khi có bảng cũ. Trả hai danh sách raw và summary. Mỗi nhóm có mean, độ lệch chuẩn mẫu, median, biên, throughput, drop và demand_cost.

`paired_gain` là trung bình chờ đối chứng trừ RL trên cùng seed. Khoảng xấp xỉ 95% dùng 1,96 × stdev(gains)/√n. Một seed cho hai biên null. Tỷ lệ thắng đếm chênh lệch dương. Mẫu số chờ bằng 0 cho cải thiện null.

**Vị trí trong mã**

[`benchmark_config`](../../../../../../../../backend/app/modules/simulation/domain/evaluation.py#L15) · [`evaluate_scenario`](../../../../../../../../backend/app/modules/simulation/domain/evaluation.py#L24)

## Ví dụ và cách kiểm tra

Với 5 seed và không có legacy, nhận 15 dòng thô và 3 dòng tổng hợp. Chỉ ba dòng tổng hợp đi ra endpoint tùy chỉnh.

Dùng `test_published_benchmark_reproduces_paired_seeds` để đối chiếu một phần CSV đã công bố.

## Đọc cùng

- [Chọn chính sách và chạy từng bước mô phỏng](../controllers.py/README.md) · [`backend/app/modules/simulation/domain/controllers.py`](../../../../../../../../backend/app/modules/simulation/domain/controllers.py)
- [Nạp và kiểm tra bảng Q chỉ đọc](../q_agent.py/README.md) · [`backend/app/modules/simulation/domain/q_agent.py`](../../../../../../../../backend/app/modules/simulation/domain/q_agent.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../../service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../../../../backend/app/modules/simulation/service.py)
- [Đánh giá offline mô hình đã đóng băng](../../../../../scripts/evaluate_rl.py/README.md) · [`backend/scripts/evaluate_rl.py`](../../../../../../../../backend/scripts/evaluate_rl.py)
- [Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập](../../../../../tests/test_unit_env.py/README.md) · [`backend/tests/test_unit_env.py`](../../../../../../../../backend/tests/test_unit_env.py)
