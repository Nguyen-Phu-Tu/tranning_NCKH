# verify_ui.py — Kiểm thử toàn tuyến bằng Chrome và SQLite tạm

[`backend/scripts/verify_ui.py`](../../../../../backend/scripts/verify_ui.py) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Scripts

`main()` nhận --channel (chrome), --dev (Vite thay bản dist), --baseline tùy chọn. `start_node` quản lý tiến trình con qua ExitStack. Server tĩnh hoặc Vite dùng 5173, gateway dist/main.js dùng 3000, Uvicorn dùng socket 8000 với DATABASE_URL trỏ TemporaryDirectory. Ba cổng phải trống.

`record_request` thu method, path, ID tại HTTP nội bộ. Playwright đăng ký, đổi lưu lượng, thử input sai, submit hai lần, đối chiếu guard và POST, kiểm tra phát, biểu đồ, CSV, reload, xóa, đăng nhập và phân trang. `verify_gateway` thực hiện so sánh API.

`late_unauthorized` mô phỏng 401 cũ. `hold_simulation` giữ phản hồi thật trong khi tab khác đổi phiên. Cuối bài script dừng lần lượt hai server riêng và xác nhận phiên còn nguyên. Lỗi assertion hoặc thiếu trình duyệt làm bài test thất bại.

**Vị trí trong mã**

[`main`](../../../../../backend/scripts/verify_ui.py#L22) · [`start_node`](../../../../../backend/scripts/verify_ui.py#L34) · [`record_request`](../../../../../backend/scripts/verify_ui.py#L58) · [`late_unauthorized`](../../../../../backend/scripts/verify_ui.py#L196) · [`hold_simulation`](../../../../../backend/scripts/verify_ui.py#L216)

## Ví dụ và cách kiểm tra

Một ID tại POST tương ứng GET /api/v1/auth/me rồi POST /api/v1/simulations bên Python. Bước API 0 phải hiện 1.

Xem [cách chạy](../../../../TESTING.md) và chờ cả hai thông báo Gateway comparison passed và Browser flow passed.

## Đọc cùng

- [So sánh trực tiếp API Python và API công khai](../verify_gateway.py/README.md) · [`backend/scripts/verify_gateway.py`](../../../../../backend/scripts/verify_gateway.py)
- [Quản lý vòng đời phiên đăng nhập chung](../../../frontend/src/hooks/useAuth.ts/README.md) · [`frontend/src/hooks/useAuth.ts`](../../../../../frontend/src/hooks/useAuth.ts)
- [Điều khiển thời gian phát trên mảng frame](../../../frontend/src/hooks/usePlayback.ts/README.md) · [`frontend/src/hooks/usePlayback.ts`](../../../../../frontend/src/hooks/usePlayback.ts)
- [Kiểm soát cấu hình và vòng đời một lần chạy](../../../frontend/src/hooks/useSimulation.ts/README.md) · [`frontend/src/hooks/useSimulation.ts`](../../../../../frontend/src/hooks/useSimulation.ts)
- [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../../../frontend/src/services/httpClient.ts/README.md) · [`frontend/src/services/httpClient.ts`](../../../../../frontend/src/services/httpClient.ts)
- [Khởi động NestJS và bật middleware, CORS, pipe](../../../gateway/src/main.ts/README.md) · [`gateway/src/main.ts`](../../../../../gateway/src/main.ts)
