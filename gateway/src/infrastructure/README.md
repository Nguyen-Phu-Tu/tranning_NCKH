# Kết nối FastAPI

[Trang chính](../../../README.md) · [Mục lục](../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../docs/INSTALLATION.md) · [Kiểm thử](../../../docs/TESTING.md)

FastApiModule là module toàn cục, còn client sống theo từng request để cô lập ID và Bearer. Đặt FASTAPI_BASE_URL ở origin Python theo [`gateway/.env.example`](../../.env.example).

## Đọc mã

- [`gateway/src/infrastructure/fastapi.module.ts`](fastapi.module.ts) — [Cung cấp FastApiClient cho toàn ứng dụng](../../../docs/source/gateway/src/infrastructure/fastapi.module.ts/README.md)
- [`gateway/src/infrastructure/fastapi.client.ts`](fastapi.client.ts) — [Gọi HTTP nội bộ từ NestJS sang FastAPI](../../../docs/source/gateway/src/infrastructure/fastapi.client.ts/README.md)
