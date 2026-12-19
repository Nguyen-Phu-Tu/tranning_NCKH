# fastapi.client.ts — Gọi HTTP nội bộ từ NestJS sang FastAPI

[`gateway/src/infrastructure/fastapi.client.ts`](../../../../../../gateway/src/infrastructure/fastapi.client.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · NestJS

`FastApiClient` theo Scope.REQUEST nhận ConfigService và REQUEST kiểu GatewayRequest có requestId, bearer, profile. `get(path,query?)` và `post(path,body)` dùng ReadPath/WritePath. `deleteRun(id)` tạo đường dẫn xóa. `send(method,path,body?,query?)` là điểm fetch duy nhất của gateway.

Base mặc định http://127.0.0.1:8000. Health đi ở gốc, còn lại thêm /api/v1. Gắn URLSearchParams, X-Request-ID, Authorization nếu guard đã đặt, JSON khi có body. Mỗi fetch có AbortSignal.timeout (60.000 ms mặc định), redirect error, không tự retry POST.

204 trả undefined. JSON thành công trả dữ liệu cho controller. Lỗi có error.code trùng status và message chuỗi được ném lại với status gốc. Hết hạn trả 504, lỗi vận chuyển hoặc JSON upstream không hợp lệ trả 502.


```mermaid
flowchart TD
 A["send"] --> B["fetch nội bộ"] --> C{"HTTP"}
 C -->|204| D["Không body"]
 C -->|JSON hợp lệ| E["Trả data hoặc ném HttpException"]
 B -->|Lỗi mạng| F["502"]
 B -->|Hết giờ| G["504"]
```

**Vị trí trong mã**

[`GatewayRequest`](../../../../../../gateway/src/infrastructure/fastapi.client.ts#L6) · [`ReadPath`](../../../../../../gateway/src/infrastructure/fastapi.client.ts#L12) · [`WritePath`](../../../../../../gateway/src/infrastructure/fastapi.client.ts#L14) · [`FastApiClient`](../../../../../../gateway/src/infrastructure/fastapi.client.ts#L17) · [`get`](../../../../../../gateway/src/infrastructure/fastapi.client.ts#L20) · [`post`](../../../../../../gateway/src/infrastructure/fastapi.client.ts#L24) · [`deleteRun`](../../../../../../gateway/src/infrastructure/fastapi.client.ts#L28) · [`send`](../../../../../../gateway/src/infrastructure/fastapi.client.ts#L32)

## Ví dụ và cách kiểm tra

POST được bảo vệ có hai ngân sách timeout độc lập cho me và nghiệp vụ. Không dùng địa chỉ gateway làm FASTAPI_BASE_URL.

Bộ test tạo HTTP server tạm kiểm tra forwarded ID, token, 204 và chỉ một POST dù hết thời gian.

## Đọc cùng

- [Cung cấp FastApiClient cho toàn ứng dụng](../fastapi.module.ts/README.md) · [`gateway/src/infrastructure/fastapi.module.ts`](../../../../../../gateway/src/infrastructure/fastapi.module.ts)
- [Xác minh Bearer trước khi xử lý route bảo vệ](../../common/guards/auth.guard.ts/README.md) · [`gateway/src/common/guards/auth.guard.ts`](../../../../../../gateway/src/common/guards/auth.guard.ts)
- [Chuyển nghiệp vụ tài khoản sang Python](../../modules/auth/auth.service.ts/README.md) · [`gateway/src/modules/auth/auth.service.ts`](../../../../../../gateway/src/modules/auth/auth.service.ts)
- [Gửi yêu cầu đánh giá tới FastAPI](../../modules/experiments/experiments.service.ts/README.md) · [`gateway/src/modules/experiments/experiments.service.ts`](../../../../../../gateway/src/modules/experiments/experiments.service.ts)
- [Điều phối năm lời gọi của nhóm mô phỏng](../../modules/simulation/simulation.service.ts/README.md) · [`gateway/src/modules/simulation/simulation.service.ts`](../../../../../../gateway/src/modules/simulation/simulation.service.ts)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../../../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../../../gateway/test/gateway.test.cjs)
- [Mẫu biến môi trường của gateway](../../../.env.example/README.md) · [`gateway/.env.example`](../../../../../../gateway/.env.example)
