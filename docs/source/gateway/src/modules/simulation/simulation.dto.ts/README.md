# simulation.dto.ts — Ràng buộc bốn hướng, thời lượng, phân trang và ID

[`gateway/src/modules/simulation/simulation.dto.ts`](../../../../../../../gateway/src/modules/simulation/simulation.dto.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`ArrivalRatesDto` bắt buộc north, south, east, west là số 0–1. `SimulationDto` trim scenario_name, yêu cầu chuỗi dài ít nhất 1. arrival_rates phải là object. Type và ValidateNested kiểm tra từng hướng. Transform kiểm tra khóa lạ trên object ban đầu trước whitelist.

steps nguyên 50–500 mặc định 200, seed nguyên an toàn không âm mặc định 42. `PaginationDto` có limit nguyên ≥1 mặc định 10, offset ≥0 mặc định 0. `RunIdDto.run_id` chấp nhận số nguyên an toàn có dấu. ID âm có thể qua pipe nhưng không tìm thấy trong DB.

Các số đi qua Decimal. Giới hạn nguyên an toàn là ±9.007.199.254.740.991, hẹp hơn số nguyên 64 bit ở Python.

**Vị trí trong mã**

[`ArrivalRatesDto`](../../../../../../../gateway/src/modules/simulation/simulation.dto.ts#L5) · [`SimulationDto`](../../../../../../../gateway/src/modules/simulation/simulation.dto.ts#L12) · [`PaginationDto`](../../../../../../../gateway/src/modules/simulation/simulation.dto.ts#L26) · [`RunIdDto`](../../../../../../../gateway/src/modules/simulation/simulation.dto.ts#L31)

## Ví dụ và cách kiểm tra

Thiếu west hoặc thêm hướng thứ năm tạo 422. scenario_name tùy chỉnh vẫn hợp lệ nếu có nội dung.

Xem invalid bodies và query/path trong gateway.test.cjs. Đối chiếu với schema Python.

## Đọc cùng

- [Tiếp nhận mô phỏng, lịch sử và thông tin mô hình](../simulation.controller.ts/README.md) · [`gateway/src/modules/simulation/simulation.controller.ts`](../../../../../../../gateway/src/modules/simulation/simulation.controller.ts)
- [Chuyển kiểu DTO và tạo lỗi 422](../../../common/validation.ts/README.md) · [`gateway/src/common/validation.ts`](../../../../../../../gateway/src/common/validation.ts)
- [Định nghĩa hợp đồng Pydantic cho mô phỏng](../../../../../backend/app/modules/simulation/schemas.py/README.md) · [`backend/app/modules/simulation/schemas.py`](../../../../../../../backend/app/modules/simulation/schemas.py)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../../../../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../../../../gateway/test/gateway.test.cjs)
