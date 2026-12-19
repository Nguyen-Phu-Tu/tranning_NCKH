# test_e2e_api.py — Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy

[`backend/tests/test_e2e_api.py`](../../../../../backend/tests/test_e2e_api.py) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Tests

Fixture `client(tmp_path, monkeypatch)` tạo engine tạm, thay main.engine và dependency get_db, dùng TestClient để chạy lifespan, sau đó dispose. `test_authenticated_simulation_lifecycle` kiểm tra từ đăng ký đến xóa, ba metrics, step tăng từ 0, quyền và các giới hạn.

`test_old_database_upgrade` dựng schema thiếu hai cột để kiểm tra nâng cấp. `test_failed_simulation_write_rolls_back` gây lỗi sau flush, đòi total=0 rồi ghi lại thành công. `test_model_unavailable` mô phỏng lỗi 503.

`test_bearer_contract_and_expired_token` kiểm tra OpenAPI và challenge. `test_benchmark_requires_full_protocol` thay file tạm với cấu hình sai, thiếu nhóm hoặc sai số seed, đều mong 503.

**Vị trí trong mã**

[`client`](../../../../../backend/tests/test_e2e_api.py#L18) · [`get_test_db`](../../../../../backend/tests/test_e2e_api.py#L23) · [`test_authenticated_simulation_lifecycle`](../../../../../backend/tests/test_e2e_api.py#L38) · [`test_old_database_upgrade`](../../../../../backend/tests/test_e2e_api.py#L118) · [`historic_db`](../../../../../backend/tests/test_e2e_api.py#L134) · [`test_model_unavailable`](../../../../../backend/tests/test_e2e_api.py#L152) · [`missing`](../../../../../backend/tests/test_e2e_api.py#L155) · [`test_failed_simulation_write_rolls_back`](../../../../../backend/tests/test_e2e_api.py#L162) · [`fail_after_flush`](../../../../../backend/tests/test_e2e_api.py#L174) · [`test_bearer_contract_and_expired_token`](../../../../../backend/tests/test_e2e_api.py#L187) · [`test_benchmark_requires_full_protocol`](../../../../../backend/tests/test_e2e_api.py#L201)

## Ví dụ và cách kiểm tra

Sai chủ sở hữu trả 403 và không xóa hàng. Chủ sở hữu sau đó vẫn xóa được với body rỗng.

Từ backend dùng `.\.venv\Scripts\python.exe -m pytest -q tests/test_e2e_api.py`. Bài này gọi FastAPI trong tiến trình, chưa qua NestJS.

## Đọc cùng

- [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../../app/main.py/README.md) · [`backend/app/main.py`](../../../../../backend/app/main.py)
- [Tiếp nhận đăng ký, đăng nhập và hồ sơ](../../app/modules/auth/controller.py/README.md) · [`backend/app/modules/auth/controller.py`](../../../../../backend/app/modules/auth/controller.py)
- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../../app/modules/simulation/controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../backend/app/modules/simulation/controller.py)
- [Ghi và truy vấn lịch sử theo chủ sở hữu](../../app/modules/simulation/repository.py/README.md) · [`backend/app/modules/simulation/repository.py`](../../../../../backend/app/modules/simulation/repository.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../../app/modules/simulation/service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../backend/app/modules/simulation/service.py)
