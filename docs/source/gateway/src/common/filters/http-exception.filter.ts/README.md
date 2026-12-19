# http-exception.filter.ts — Chuyển ngoại lệ NestJS thành cấu trúc error

[`gateway/src/common/filters/http-exception.filter.ts`](../../../../../../../gateway/src/common/filters/http-exception.filter.ts) · [Mục lục mã nguồn](../../../../../../SOURCE_CODE_INDEX.md) · NestJS

`HttpExceptionFilter.catch(exception, host)` chạy qua APP_FILTER. Nếu là HttpException, lấy status và response. Với error dạng object thì giữ body. Trạng thái 401 thêm WWW-Authenticate Bearer.

POST JSON bị Express từ chối với 400 được đổi thành 422 cùng chi tiết json_invalid, không phản chiếu nội dung nhập. 400 khác dùng Bad request. Lỗi ngoài HttpException trả 500 chung, details null.

**Vị trí trong mã**

[`HttpExceptionFilter`](../../../../../../../gateway/src/common/filters/http-exception.filter.ts#L5) · [`catch`](../../../../../../../gateway/src/common/filters/http-exception.filter.ts#L6)

## Ví dụ và cách kiểm tra

Một phản hồi 503 đúng dạng từ Python giữ nguyên code/message/details. JSON sai cú pháp có loc là body.

Dùng test malformed JSON và test public routes trong bộ gateway. Kiểm tra không có dữ liệu đăng nhập trong message.

## Đọc cùng

- [Đăng ký module và các thành phần toàn cục của NestJS](../../../app.module.ts/README.md) · [`gateway/src/app.module.ts`](../../../../../../../gateway/src/app.module.ts)
- [Chuyển kiểu DTO và tạo lỗi 422](../../validation.ts/README.md) · [`gateway/src/common/validation.ts`](../../../../../../../gateway/src/common/validation.ts)
- [Gọi HTTP nội bộ từ NestJS sang FastAPI](../../../infrastructure/fastapi.client.ts/README.md) · [`gateway/src/infrastructure/fastapi.client.ts`](../../../../../../../gateway/src/infrastructure/fastapi.client.ts)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../../../../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../../../../gateway/test/gateway.test.cjs)
