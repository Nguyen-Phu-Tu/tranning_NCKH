# validation.ts — Chuyển kiểu DTO và tạo lỗi 422

[`gateway/src/common/validation.ts`](../../../../../../gateway/src/common/validation.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · NestJS

`Trim()` bỏ khoảng trắng hai đầu khi input là chuỗi. `Decimal()` chỉ chuyển chuỗi thập phân khớp biểu thức sang Number. Số JSON giữ nguyên. Chuỗi rỗng, hex, null và boolean không được ép thành 0 hay 1.

`validationPipe` bật transform và whitelist. `details(errors,parent)` đệ quy qua children, gắn loc bắt đầu với path cho run_id, query cho limit/offset và body cho trường khác. Mỗi ràng buộc có type và msg, không kèm target hoặc value. exceptionFactory tạo UnprocessableEntityException.

Mã type của class-validator có thể khác Pydantic. Trường thừa cấp gốc bị lọc, riêng hướng thừa được SimulationDto kiểm tra trước.

**Vị trí trong mã**

[`Trim`](../../../../../../gateway/src/common/validation.ts#L5) · [`Decimal`](../../../../../../gateway/src/common/validation.ts#L8) · [`details`](../../../../../../gateway/src/common/validation.ts#L11) · [`validationPipe`](../../../../../../gateway/src/common/validation.ts#L22)

## Ví dụ và cách kiểm tra

Query limit=2 chuyển sang số 2. limit rỗng cho 422 với loc gồm query và limit.

Mở useGlobalPipes trong main.ts và xem các test đường dẫn, query, object lồng nhau.

## Đọc cùng

- [Khởi động NestJS và bật middleware, CORS, pipe](../../main.ts/README.md) · [`gateway/src/main.ts`](../../../../../../gateway/src/main.ts)
- [Kiểm tra form đăng ký và đăng nhập tại gateway](../../modules/auth/auth.dto.ts/README.md) · [`gateway/src/modules/auth/auth.dto.ts`](../../../../../../gateway/src/modules/auth/auth.dto.ts)
- [Giới hạn cấu hình và tổng tải thực nghiệm](../../modules/experiments/experiments.dto.ts/README.md) · [`gateway/src/modules/experiments/experiments.dto.ts`](../../../../../../gateway/src/modules/experiments/experiments.dto.ts)
- [Ràng buộc bốn hướng, thời lượng, phân trang và ID](../../modules/simulation/simulation.dto.ts/README.md) · [`gateway/src/modules/simulation/simulation.dto.ts`](../../../../../../gateway/src/modules/simulation/simulation.dto.ts)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../../../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../../../gateway/test/gateway.test.cjs)
