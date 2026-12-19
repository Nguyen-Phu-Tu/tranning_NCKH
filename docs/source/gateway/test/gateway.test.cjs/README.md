# gateway.test.cjs — Kiểm tra lifecycle NestJS với HTTP upstream tạm

[`gateway/test/gateway.test.cjs`](../../../../../gateway/test/gateway.test.cjs) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Tests

`before` mở HTTP server cổng động, đặt FASTAPI_BASE_URL, timeout 500 ms và origin rồi tạo Nest thật bằng createGateway(true). Server thử nghiệm thu calls và mô phỏng trạng thái, treo POST hoặc đóng socket. `after` đóng app và kết nối. Không cần SQLite.

Tám bài kiểm tra CORS và public, guard trước pipe và me đúng một lần, mặc định mô phỏng và xóa rỗng, body sai không lộ thông tin, query/path ngoài khoảng, JSON hỏng, workload biên và lỗi 502/504 không gửi lại.

Các bài này xác minh giao thức qua HTTP giả lập ở phía Python. Bài verify_ui mới dùng FastAPI và bảng Q thật.

**Vị trí trong mã**

[`assert`](../../../../../gateway/test/gateway.test.cjs#L1) · [`calls`](../../../../../gateway/test/gateway.test.cjs#L6) · [`upstream`](../../../../../gateway/test/gateway.test.cjs#L7) · [`app`](../../../../../gateway/test/gateway.test.cjs#L25) · [`base`](../../../../../gateway/test/gateway.test.cjs#L25) · [`rates`](../../../../../gateway/test/gateway.test.cjs#L26) · [`simulation`](../../../../../gateway/test/gateway.test.cjs#L27) · [`auth`](../../../../../gateway/test/gateway.test.cjs#L28) · [`post`](../../../../../gateway/test/gateway.test.cjs#L29) · [`preflight and public routes bypass authentication and omit credentials`](../../../../../gateway/test/gateway.test.cjs#L48) · [`guard precedes pipes, returns Bearer challenge and reuses /me`](../../../../../gateway/test/gateway.test.cjs#L61) · [`simulation defaults, forwarded request ID, query and empty deletion`](../../../../../gateway/test/gateway.test.cjs#L73) · [`invalid bodies do not reach the write endpoint or leak passwords`](../../../../../gateway/test/gateway.test.cjs#L89) · [`query/path reject non-integers, out-of-range and unsafe integers`](../../../../../gateway/test/gateway.test.cjs#L110) · [`malformed JSON is a 422 without echoing credentials`](../../../../../gateway/test/gateway.test.cjs#L120) · [`experiment defaults and workload boundary`](../../../../../gateway/test/gateway.test.cjs#L131) · [`upstream transport failure is 502, timed-out POST is 504 and never retried`](../../../../../gateway/test/gateway.test.cjs#L142)

## Ví dụ và cách kiểm tra

Khi scenario_name là slow trong server thử, POST không phản hồi. Test đòi status 504 và đúng một call ghi.

Từ gateway chạy `npm.cmd test`. Script build trước rồi Node test runner import dist/main. Đọc tên từng test ở các liên kết mã.

## Đọc cùng

- [Khởi động NestJS và bật middleware, CORS, pipe](../../src/main.ts/README.md) · [`gateway/src/main.ts`](../../../../../gateway/src/main.ts)
- [Xác minh Bearer trước khi xử lý route bảo vệ](../../src/common/guards/auth.guard.ts/README.md) · [`gateway/src/common/guards/auth.guard.ts`](../../../../../gateway/src/common/guards/auth.guard.ts)
- [Chuyển kiểu DTO và tạo lỗi 422](../../src/common/validation.ts/README.md) · [`gateway/src/common/validation.ts`](../../../../../gateway/src/common/validation.ts)
- [Gọi HTTP nội bộ từ NestJS sang FastAPI](../../src/infrastructure/fastapi.client.ts/README.md) · [`gateway/src/infrastructure/fastapi.client.ts`](../../../../../gateway/src/infrastructure/fastapi.client.ts)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../backend/scripts/verify_ui.py)
