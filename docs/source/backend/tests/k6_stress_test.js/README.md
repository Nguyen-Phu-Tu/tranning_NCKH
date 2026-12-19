# k6_stress_test.js — Tạo tải k6 cho mô phỏng hoặc thực nghiệm

[`backend/tests/k6_stress_test.js`](../../../../../backend/tests/k6_stress_test.js) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Tests

`setup()` đăng ký (chấp nhận 201 hoặc 409), đăng nhập rồi trả token cho các virtual user. `options` bỏ body mặc định, tăng tới 10 rồi 20 VU, giữ 20 giây và giảm về 0 trong 5 giây. Ngưỡng tỷ lệ lỗi dưới 1% và p95 dưới 1.000 ms.

Hàm export default nhận token. PROFILE=experiment gửi normal, 3 seed × 100 bước và đợi 200. Nhánh còn lại POST mô phỏng 100 bước, seed 42, đợi 201 rồi GET lịch sử limit 10 đợi 200. Nhánh này ghi nhiều dòng.

**Vị trí trong mã**

[`api`](../../../../../backend/tests/k6_stress_test.js#L5) · [`username`](../../../../../backend/tests/k6_stress_test.js#L6) · [`password`](../../../../../backend/tests/k6_stress_test.js#L7) · [`jsonHeaders`](../../../../../backend/tests/k6_stress_test.js#L8) · [`scenario`](../../../../../backend/tests/k6_stress_test.js#L9) · [`options`](../../../../../backend/tests/k6_stress_test.js#L16) · [`setup`](../../../../../backend/tests/k6_stress_test.js#L36)

## Ví dụ và cách kiểm tra

PORT mặc định 8000 kiểm tra trực tiếp Python. Đặt PORT=3000 khi cần đo cả NestJS.

Chỉ với stack và DB test biệt lập, dùng `k6 run -e PORT=3000 tests/k6_stress_test.js` từ backend. Đọc thresholds của lần chạy đó, không suy ra từ file kết quả cũ.

## Đọc cùng

- [Phân tuyến mô phỏng, lịch sử và nghiên cứu](../../app/modules/simulation/controller.py/README.md) · [`backend/app/modules/simulation/controller.py`](../../../../../backend/app/modules/simulation/controller.py)
- [Tiếp nhận mô phỏng, lịch sử và thông tin mô hình](../../../gateway/src/modules/simulation/simulation.controller.ts/README.md) · [`gateway/src/modules/simulation/simulation.controller.ts`](../../../../../gateway/src/modules/simulation/simulation.controller.ts)
- [Tách đọc benchmark và chạy thực nghiệm](../../../gateway/src/modules/experiments/experiments.controller.ts/README.md) · [`gateway/src/modules/experiments/experiments.controller.ts`](../../../../../gateway/src/modules/experiments/experiments.controller.ts)
