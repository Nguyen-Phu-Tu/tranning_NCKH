# models.py — Lưu chỉ số một lượt trong simulation_runs

[`backend/app/modules/simulation/models.py`](../../../../../../../backend/app/modules/simulation/models.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`SimulationRun(Base)` có id tự tăng, user_id tham chiếu users.id có index. scenario_name, arrival_rates_json, steps, seed mô tả đầu vào. Các cột baseline/rl giữ chờ, số qua, hàng cực đại và phần trăm giảm. `created_at` lấy UTC.

`model_version` và `metrics_json` cho phép null để đọc bản ghi cũ. JSON lưu đủ ba chính sách. Không có cột lưu danh sách frames.

**Vị trí trong mã**

[`SimulationRun`](../../../../../../../backend/app/modules/simulation/models.py#L9)

## Ví dụ và cách kiểm tra

Sau tải lại trang, có thể mở Chi tiết của lượt mới nhưng không thể tua lại từ riêng bản ghi lịch sử.

So mô hình ORM với SimulationHistoryItem và kiểm thử nâng cấp database cũ.

## Đọc cùng

- [Ánh xạ tài khoản vào bảng users](../../auth/models.py/README.md) · [`backend/app/modules/auth/models.py`](../../../../../../../backend/app/modules/auth/models.py)
- [Ghi và truy vấn lịch sử theo chủ sở hữu](../repository.py/README.md) · [`backend/app/modules/simulation/repository.py`](../../../../../../../backend/app/modules/simulation/repository.py)
- [Định nghĩa hợp đồng Pydantic cho mô phỏng](../schemas.py/README.md) · [`backend/app/modules/simulation/schemas.py`](../../../../../../../backend/app/modules/simulation/schemas.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../../../backend/app/modules/simulation/service.py)
- [Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy](../../../../tests/test_e2e_api.py/README.md) · [`backend/tests/test_e2e_api.py`](../../../../../../../backend/tests/test_e2e_api.py)
