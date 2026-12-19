# verify_gateway.py — So sánh trực tiếp API Python và API công khai

[`backend/scripts/verify_gateway.py`](../../../../../backend/scripts/verify_gateway.py) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Scripts

`verify_gateway(api, gateway, baseline)` được verify_ui gọi khi hai server test đã sẵn sàng. `account(name)` tạo hai tài khoản, kiểm tra trùng và login. `history(**query)` dùng header chủ sở hữu. Kiểm tra JWT thiếu, sai, hết hạn và ba GET công khai.

Lặp SCENARIOS với steps 200, seed 42. Mỗi kịch bản gửi hai POST độc lập, bỏ run_id rồi so toàn bộ JSON và số hàng sau từng lần. Nếu có đường dẫn baseline, đọc thêm cặp request/kết quả cũ. Kiểm tra trang sau, 403, 204, 404 và experiment không sinh lịch sử. Assertion thất bại dừng script.

**Vị trí trong mã**

[`verify_gateway`](../../../../../backend/scripts/verify_gateway.py#L9) · [`account`](../../../../../backend/scripts/verify_gateway.py#L16) · [`history`](../../../../../backend/scripts/verify_gateway.py#L34)

## Ví dụ và cách kiểm tra

Hai POST cho mỗi kịch bản tạo 14 lượt có chủ đích, sau một lần xóa còn 13. Đó là lý do UI test kiểm tra trang 11–13.

Chạy qua `python -m scripts.verify_ui` trên DB tạm. Không truyền địa chỉ hệ thống thật vì hàm có ghi và xóa.

## Đọc cùng

- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../backend/scripts/verify_ui.py)
- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../../app/modules/simulation/controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../backend/app/modules/simulation/controller.py)
- [Chọn chính sách và chạy từng bước mô phỏng](../../app/modules/simulation/domain/controllers.py/README.md) · [`backend/app/modules/simulation/domain/controllers.py`](../../../../../backend/app/modules/simulation/domain/controllers.py)
- [Xác minh Bearer trước khi xử lý route bảo vệ](../../../gateway/src/common/guards/auth.guard.ts/README.md) · [`gateway/src/common/guards/auth.guard.ts`](../../../../../gateway/src/common/guards/auth.guard.ts)
- [Tiếp nhận mô phỏng, lịch sử và thông tin mô hình](../../../gateway/src/modules/simulation/simulation.controller.ts/README.md) · [`gateway/src/modules/simulation/simulation.controller.ts`](../../../../../gateway/src/modules/simulation/simulation.controller.ts)
