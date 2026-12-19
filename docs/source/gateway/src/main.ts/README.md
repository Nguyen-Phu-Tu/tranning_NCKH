# main.ts — Khởi động NestJS và bật middleware, CORS, pipe

[`gateway/src/main.ts`](../../../../../gateway/src/main.ts) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · NestJS

`createGateway(quiet=false)` tạo Nest application dùng Express mặc định. quiet tắt logger khi test. Lấy LoggerMiddleware từ DI rồi bind use. CORS tách CORS_ORIGINS theo dấu phẩy, cho GET/POST/DELETE/OPTIONS, cho hai header Authorization và Content-Type, công khai X-Request-ID. Sau đó gắn validationPipe và trả app.

`bootstrap()` chạy khi file là entry point, nghe PORT mặc định 3000 trên 127.0.0.1. Khi test import createGateway, test tự chọn port. Hai origin mặc định là localhost và 127.0.0.1 ở 5173.

**Vị trí trong mã**

[`createGateway`](../../../../../gateway/src/main.ts#L8) · [`bootstrap`](../../../../../gateway/src/main.ts#L24)

## Ví dụ và cách kiểm tra

Một OPTIONS từ React được CORS xử lý trước guard nên không cần JWT.

Kiểm tra GET /health và test preflight. Xem biến CORS khi chạy Vite ở cổng khác.

## Đọc cùng

- [Đăng ký module và các thành phần toàn cục của NestJS](../app.module.ts/README.md) · [`gateway/src/app.module.ts`](../../../../../gateway/src/app.module.ts)
- [Gắn Request ID và ghi thời lượng HTTP](../common/middleware/logger.middleware.ts/README.md) · [`gateway/src/common/middleware/logger.middleware.ts`](../../../../../gateway/src/common/middleware/logger.middleware.ts)
- [Chuyển kiểu DTO và tạo lỗi 422](../common/validation.ts/README.md) · [`gateway/src/common/validation.ts`](../../../../../gateway/src/common/validation.ts)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../../gateway/test/gateway.test.cjs)
- [Mẫu biến môi trường của gateway](../../.env.example/README.md) · [`gateway/.env.example`](../../../../../gateway/.env.example)
