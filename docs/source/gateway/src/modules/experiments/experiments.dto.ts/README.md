# experiments.dto.ts — Giới hạn cấu hình và tổng tải thực nghiệm

[`gateway/src/modules/experiments/experiments.dto.ts`](../../../../../../../gateway/src/modules/experiments/experiments.dto.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`ExperimentDto` cần scenario trong low, normal, peak, ns, ew, asymmetric, overload. seed_count nguyên 1–30 mặc định 5. start_seed nguyên 0…Number.MAX_SAFE_INTEGER mặc định 3000. steps nguyên 50–500 mặc định 200.

Decorator ValidateBy tên workload nhân steps với seed_count và 3 chính sách, chấp nhận tối đa 18.000. Các trường số dùng Decimal. Lỗi DTO trả 422 sau khi xác thực.

**Vị trí trong mã**

[`ExperimentDto`](../../../../../../../gateway/src/modules/experiments/experiments.dto.ts#L4)

## Ví dụ và cách kiểm tra

500 × 12 × 3 hợp lệ, 500 × 13 × 3 vượt trần dù từng trường vẫn đúng khoảng.

Xem experiment defaults and workload boundary trong test gateway. So check_workload của Pydantic.

## Đọc cùng

- [Tách đọc benchmark và chạy thực nghiệm](../experiments.controller.ts/README.md) · [`gateway/src/modules/experiments/experiments.controller.ts`](../../../../../../../gateway/src/modules/experiments/experiments.controller.ts)
- [Chuyển kiểu DTO và tạo lỗi 422](../../../common/validation.ts/README.md) · [`gateway/src/common/validation.ts`](../../../../../../../gateway/src/common/validation.ts)
- [Định nghĩa hợp đồng Pydantic cho mô phỏng](../../../../../backend/app/modules/simulation/schemas.py/README.md) · [`backend/app/modules/simulation/schemas.py`](../../../../../../../backend/app/modules/simulation/schemas.py)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../../../../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../../../../gateway/test/gateway.test.cjs)
