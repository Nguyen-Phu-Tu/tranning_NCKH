# Vòng đời HTTP dùng chung

[Trang chính](../../../README.md) · [Mục lục](../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../docs/INSTALLATION.md) · [Kiểm thử](../../../docs/TESTING.md)

main.ts gắn logger, CORS và validation pipe. AppModule kích hoạt guard, interceptor và filter qua provider toàn cục. Guard bị từ chối trước khi vào interceptor. Thứ tự được giải thích ở [workflow](../../../docs/WORKFLOW.md).

## Đọc mã

- [`gateway/src/common/middleware/logger.middleware.ts`](middleware/logger.middleware.ts) — [Gắn Request ID và ghi thời lượng HTTP](../../../docs/source/gateway/src/common/middleware/logger.middleware.ts/README.md)
- [`gateway/src/common/decorators/public.decorator.ts`](decorators/public.decorator.ts) — [Gắn metadata công khai cho route](../../../docs/source/gateway/src/common/decorators/public.decorator.ts/README.md)
- [`gateway/src/common/guards/auth.guard.ts`](guards/auth.guard.ts) — [Xác minh Bearer trước khi xử lý route bảo vệ](../../../docs/source/gateway/src/common/guards/auth.guard.ts/README.md)
- [`gateway/src/common/interceptors/logging.interceptor.ts`](interceptors/logging.interceptor.ts) — [Đo thời gian xử lý phía trong Guard](../../../docs/source/gateway/src/common/interceptors/logging.interceptor.ts/README.md)
- [`gateway/src/common/validation.ts`](validation.ts) — [Chuyển kiểu DTO và tạo lỗi 422](../../../docs/source/gateway/src/common/validation.ts/README.md)
- [`gateway/src/common/filters/http-exception.filter.ts`](filters/http-exception.filter.ts) — [Chuyển ngoại lệ NestJS thành cấu trúc error](../../../docs/source/gateway/src/common/filters/http-exception.filter.ts/README.md)
