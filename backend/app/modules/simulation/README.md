# Lượt mô phỏng, lịch sử và đánh giá

[Trang chính](../../../../README.md) · [Mục lục](../../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../../docs/INSTALLATION.md) · [Kiểm thử](../../../../docs/TESTING.md)

Service điều phối các chính sách và giao dịch. Lượt mô phỏng ghi chỉ số, lịch sử không có frames. Benchmark đọc results/evaluation_summary.json, đối chiếu cấu hình và đủ 84 nhóm. Thực nghiệm tùy chỉnh tính tại chỗ. Xem biến MODEL_DIR trong [`backend/.env.example`](../../../.env.example).

## Các phần liên quan

- [Môi trường giao thông và chính sách](domain/README.md)

## Đọc mã

- [`backend/app/modules/simulation/__init__.py`](__init__.py) — [Nhận diện package mô phỏng và nghiên cứu](../../../../docs/source/backend/app/modules/simulation/__init__.py/README.md)
- [`backend/app/modules/simulation/controller.py`](controller.py) — [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../../../../docs/source/backend/app/modules/simulation/controller.py/README.md)
- [`backend/app/modules/simulation/schemas.py`](schemas.py) — [Định nghĩa hợp đồng Pydantic cho mô phỏng](../../../../docs/source/backend/app/modules/simulation/schemas.py/README.md)
- [`backend/app/modules/simulation/service.py`](service.py) — [Điều phối ba chính sách và giao dịch mô phỏng](../../../../docs/source/backend/app/modules/simulation/service.py/README.md)
- [`backend/app/modules/simulation/repository.py`](repository.py) — [Ghi và truy vấn lịch sử theo chủ sở hữu](../../../../docs/source/backend/app/modules/simulation/repository.py/README.md)
- [`backend/app/modules/simulation/models.py`](models.py) — [Lưu chỉ số một lượt trong simulation_runs](../../../../docs/source/backend/app/modules/simulation/models.py/README.md)
