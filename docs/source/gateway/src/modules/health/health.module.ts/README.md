# health.module.ts — Kiểm tra đường truyền gateway tới FastAPI

[`gateway/src/modules/health/health.module.ts`](../../../../../../../gateway/src/modules/health/health.module.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`HealthModule` đăng ký HealthController trong cùng file. `health()` là GET /health công khai, gọi thẳng FastApiClient.get('/health'). Đây là route không có prefix phiên bản và không cần service trung gian.

Python trả status ok khi handler phản hồi. Lỗi kết nối cho 502 hoặc hết giờ cho 504. Handler health không thử đọc bảng Q hay truy vấn lịch sử.

**Vị trí trong mã**

[`HealthController`](../../../../../../../gateway/src/modules/health/health.module.ts#L6) · [`health`](../../../../../../../gateway/src/modules/health/health.module.ts#L10) · [`HealthModule`](../../../../../../../gateway/src/modules/health/health.module.ts#L14)

## Ví dụ và cách kiểm tra

Nếu health trả 200 mà model/info trả 503, kiểm tra artifact và MODEL_DIR trước khi điều tra CORS.

So health tại 3000 và 8000, đối chiếu bước kiểm tra X-Request-ID trong verify_ui.

## Đọc cùng

- [Đăng ký module và các thành phần toàn cục của NestJS](../../../app.module.ts/README.md) · [`gateway/src/app.module.ts`](../../../../../../../gateway/src/app.module.ts)
- [Gọi HTTP nội bộ từ NestJS sang FastAPI](../../../infrastructure/fastapi.client.ts/README.md) · [`gateway/src/infrastructure/fastapi.client.ts`](../../../../../../../gateway/src/infrastructure/fastapi.client.ts)
- [Khởi động FastAPI và chuẩn hóa phản hồi lỗi](../../../../../backend/app/main.py/README.md) · [`backend/app/main.py`](../../../../../../../backend/app/main.py)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../../backend/scripts/verify_ui.py)
