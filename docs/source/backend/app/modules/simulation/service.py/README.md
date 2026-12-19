# service.py — Điều phối ba chính sách và giao dịch mô phỏng

[`backend/app/modules/simulation/service.py`](../../../../../../../backend/app/modules/simulation/service.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`run_simulation(db, user_id, request)` lấy rates, get_agent rồi gọi simulate cho fixed, rule, rl với cùng seed và steps. Ghép hai chuỗi frame bằng zip strict, step từ 0. Tính phần trăm giảm từ hai trung bình đã làm tròn, trả 0 nếu baseline bằng 0.

Service tạo SimulationRun, gọi repository.create để flush, dựng SimulationRunResponse, commit rồi trả kết quả. Lỗi trước commit để session đóng và hoàn tác. `get_history` chuyển ORM thành trang Pydantic. `delete_run` kiểm tra tồn tại 404, sai chủ 403, xóa có điều kiện rồi commit.

`get_training_metrics` lọc đường học bằng TypeAdapter. `experiment` đánh giá dải seed và trả summary. `official_benchmark` đọc evaluation_summary.json, đối chiếu cấu hình và đủ nhóm theo bốn chính sách. Sai báo cáo hoặc đường học có thể gây 503.


```mermaid
flowchart TD
 A["run_simulation"] --> B["simulate ba lần"] --> C["Ghép metrics và frames"] --> D["repository.create và flush"] --> E["Dựng response"] --> F["commit"]
```

**Vị trí trong mã**

[`run_simulation`](../../../../../../../backend/app/modules/simulation/service.py#L31) · [`get_history`](../../../../../../../backend/app/modules/simulation/service.py#L82) · [`delete_run`](../../../../../../../backend/app/modules/simulation/service.py#L92) · [`get_training_metrics`](../../../../../../../backend/app/modules/simulation/service.py#L103) · [`experiment`](../../../../../../../backend/app/modules/simulation/service.py#L110) · [`official_benchmark`](../../../../../../../backend/app/modules/simulation/service.py#L117)

## Ví dụ và cách kiểm tra

Ca ns đã đo với 200 bước và seed 42 tạo 200 frame, ba bộ metrics và một bản ghi. Lịch sử chứa metrics, không chứa frame.

Đọc `test_failed_simulation_write_rolls_back` và `test_benchmark_requires_full_protocol`. Đối chiếu [thứ tự giao dịch](../../../../../../WORKFLOW.md).

## Đọc cùng

- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../../../backend/app/modules/simulation/controller.py)
- [Chọn chính sách và chạy từng bước mô phỏng](../domain/controllers.py/README.md) · [`backend/app/modules/simulation/domain/controllers.py`](../../../../../../../backend/app/modules/simulation/domain/controllers.py)
- [Tổng hợp thống kê theo cặp seed](../domain/evaluation.py/README.md) · [`backend/app/modules/simulation/domain/evaluation.py`](../../../../../../../backend/app/modules/simulation/domain/evaluation.py)
- [Nạp và kiểm tra bảng Q chỉ đọc](../domain/q_agent.py/README.md) · [`backend/app/modules/simulation/domain/q_agent.py`](../../../../../../../backend/app/modules/simulation/domain/q_agent.py)
- [Ghi và truy vấn lịch sử theo chủ sở hữu](../repository.py/README.md) · [`backend/app/modules/simulation/repository.py`](../../../../../../../backend/app/modules/simulation/repository.py)
- [Định nghĩa hợp đồng Pydantic cho mô phỏng](../schemas.py/README.md) · [`backend/app/modules/simulation/schemas.py`](../../../../../../../backend/app/modules/simulation/schemas.py)
- [Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy](../../../../tests/test_e2e_api.py/README.md) · [`backend/tests/test_e2e_api.py`](../../../../../../../backend/tests/test_e2e_api.py)
