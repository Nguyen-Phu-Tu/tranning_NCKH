# logging.interceptor.ts — Đo thời gian xử lý phía trong Guard

[`gateway/src/common/interceptors/logging.interceptor.ts`](../../../../../../../gateway/src/common/interceptors/logging.interceptor.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`LoggingInterceptor.intercept(ctx,next)` đọc requestId, lưu mốc Date.now, ghi tên handler rồi trả Observable của next.handle().pipe(tap(...)). Khi complete, ghi success và thời lượng. Khi error, ghi cảnh báo rồi để ngoại lệ đi tiếp. Không bọc JSON vào data.

Đoạn đo bao gồm pipe, controller và các lời gọi service. Guard có thể kết thúc sớm trước khi interceptor chạy.

**Vị trí trong mã**

[`LoggingInterceptor`](../../../../../../../gateway/src/common/interceptors/logging.interceptor.ts#L6) · [`intercept`](../../../../../../../gateway/src/common/interceptors/logging.interceptor.ts#L9)

## Ví dụ và cách kiểm tra

Một DTO sai với token hợp lệ tạo log start rồi error. Thiếu token có thể chỉ có log HTTP 401 của middleware.

So hai loại log theo cùng requestId, tránh coi thời lượng handler là tổng thời gian trình duyệt chờ.

## Đọc cùng

- [Đăng ký module và các thành phần toàn cục của NestJS](../../../app.module.ts/README.md) · [`gateway/src/app.module.ts`](../../../../../../../gateway/src/app.module.ts)
- [Xác minh Bearer trước khi xử lý route bảo vệ](../../guards/auth.guard.ts/README.md) · [`gateway/src/common/guards/auth.guard.ts`](../../../../../../../gateway/src/common/guards/auth.guard.ts)
- [Gắn Request ID và ghi thời lượng HTTP](../../middleware/logger.middleware.ts/README.md) · [`gateway/src/common/middleware/logger.middleware.ts`](../../../../../../../gateway/src/common/middleware/logger.middleware.ts)
- [Chuyển kiểu DTO và tạo lỗi 422](../../validation.ts/README.md) · [`gateway/src/common/validation.ts`](../../../../../../../gateway/src/common/validation.ts)
- [Chuyển ngoại lệ NestJS thành cấu trúc error](../../filters/http-exception.filter.ts/README.md) · [`gateway/src/common/filters/http-exception.filter.ts`](../../../../../../../gateway/src/common/filters/http-exception.filter.ts)
