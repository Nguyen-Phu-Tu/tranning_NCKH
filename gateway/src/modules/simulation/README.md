# Mô phỏng trên gateway

[Trang chính](../../../../README.md) · [Mục lục](../../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../../docs/INSTALLATION.md) · [Kiểm thử](../../../../docs/TESTING.md)

Controller dùng prefix api/v1 cho cả simulations và model/info. DTO và pipe kiểm tra đầu vào. Service tạo query và giao HTTP cho client theo [`gateway/.env.example`](../../../.env.example).

## Đọc mã

- [`gateway/src/modules/simulation/simulation.module.ts`](simulation.module.ts) — [Đăng ký nhóm API điều khiển giao thông](../../../../docs/source/gateway/src/modules/simulation/simulation.module.ts/README.md)
- [`gateway/src/modules/simulation/simulation.controller.ts`](simulation.controller.ts) — [Tiếp nhận mô phỏng, lịch sử và thông tin mô hình](../../../../docs/source/gateway/src/modules/simulation/simulation.controller.ts/README.md)
- [`gateway/src/modules/simulation/simulation.dto.ts`](simulation.dto.ts) — [Ràng buộc bốn hướng, thời lượng, phân trang và ID](../../../../docs/source/gateway/src/modules/simulation/simulation.dto.ts/README.md)
- [`gateway/src/modules/simulation/simulation.service.ts`](simulation.service.ts) — [Điều phối năm lời gọi của nhóm mô phỏng](../../../../docs/source/gateway/src/modules/simulation/simulation.service.ts/README.md)
