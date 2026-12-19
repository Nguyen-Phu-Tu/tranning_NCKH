# logger.middleware.ts — Gắn Request ID và ghi thời lượng HTTP

[`gateway/src/common/middleware/logger.middleware.ts`](../../../../../../../gateway/src/common/middleware/logger.middleware.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`LoggerMiddleware.use(req,res,next)` sinh randomUUID, đặt req.requestId và header X-Request-ID, ghi method, req.path và thời điểm ISO. Listener res.once('finish') ghi statusCode và thời gian từ lúc nhận. next() cho phép xử lý tiếp.

main.ts gắn middleware trước CORS. Đường dẫn ghi log bỏ query. Không ghi Authorization hoặc body. FastApiClient truyền cùng ID qua HTTP nội bộ.

**Vị trí trong mã**

[`LoggerMiddleware`](../../../../../../../gateway/src/common/middleware/logger.middleware.ts#L7) · [`use`](../../../../../../../gateway/src/common/middleware/logger.middleware.ts#L10)

## Ví dụ và cách kiểm tra

Một POST tạo một ID. Cả GET xác minh và POST tới FastAPI có ID đó. GET lịch sử tiếp theo có ID mới.

Đối chiếu X-Request-ID ở Network với terminal gateway. Phần ghi nhận ID phía Python nằm trong script test.

## Đọc cùng

- [Khởi động NestJS và bật middleware, CORS, pipe](../../../main.ts/README.md) · [`gateway/src/main.ts`](../../../../../../../gateway/src/main.ts)
- [Đo thời gian xử lý phía trong Guard](../../interceptors/logging.interceptor.ts/README.md) · [`gateway/src/common/interceptors/logging.interceptor.ts`](../../../../../../../gateway/src/common/interceptors/logging.interceptor.ts)
- [Gọi HTTP nội bộ từ NestJS sang FastAPI](../../../infrastructure/fastapi.client.ts/README.md) · [`gateway/src/infrastructure/fastapi.client.ts`](../../../../../../../gateway/src/infrastructure/fastapi.client.ts)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../../backend/scripts/verify_ui.py)
