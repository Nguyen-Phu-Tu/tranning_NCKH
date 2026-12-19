# repository.py — Ghi và truy vấn lịch sử theo chủ sở hữu

[`backend/app/modules/simulation/repository.py`](../../../../../../../backend/app/modules/simulation/repository.py) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · FastAPI

`create(db, run)` add và flush, trả đối tượng đã có ID. `get_by_id(db, run_id)` tra khóa chính, có thể trả None. Service kiểm tra chủ sở hữu sau bước tra này.

`list_by_user(db, user_id, limit, offset)` dùng cùng điều kiện user cho count và truy vấn trang. Sắp theo created_at rồi id giảm dần. `delete(db, run_id, user_id)` ràng buộc cả hai ID và trả True nếu đúng một hàng bị ảnh hưởng. Service quyết định commit.

**Vị trí trong mã**

[`create`](../../../../../../../backend/app/modules/simulation/repository.py#L10) · [`get_by_id`](../../../../../../../backend/app/modules/simulation/repository.py#L16) · [`list_by_user`](../../../../../../../backend/app/modules/simulation/repository.py#L20) · [`delete`](../../../../../../../backend/app/modules/simulation/repository.py#L35)

## Ví dụ và cách kiểm tra

Nếu hai lượt trùng thời điểm, lượt có id lớn hơn lên trước. Trang vượt tổng vẫn có total và danh sách rỗng.

Kiểm tra phân quyền 403, xóa lần hai 404 và chỉ tăng một dòng mỗi POST trong verify_gateway.

## Đọc cùng

- [Lưu chỉ số một lượt trong simulation_runs](../models.py/README.md) · [`backend/app/modules/simulation/models.py`](../../../../../../../backend/app/modules/simulation/models.py)
- [Điều phối ba chính sách và giao dịch mô phỏng](../service.py/README.md) · [`backend/app/modules/simulation/service.py`](../../../../../../../backend/app/modules/simulation/service.py)
- [So sánh trực tiếp API Python và API công khai](../../../../scripts/verify_gateway.py/README.md) · [`backend/scripts/verify_gateway.py`](../../../../../../../backend/scripts/verify_gateway.py)
- [Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy](../../../../tests/test_e2e_api.py/README.md) · [`backend/tests/test_e2e_api.py`](../../../../../../../backend/tests/test_e2e_api.py)
