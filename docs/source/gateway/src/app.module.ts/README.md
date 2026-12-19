# app.module.ts — Đăng ký module và các thành phần toàn cục của NestJS

[`gateway/src/app.module.ts`](../../../../../gateway/src/app.module.ts) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · NestJS

`AppModule` là module gốc cho NestFactory. ConfigModule.forRoot với isGlobal cung cấp ConfigService. FastApiModule xuất client nội bộ. AuthModule, SimulationModule, ExperimentsModule và HealthModule đưa controller vào ứng dụng.

Các token APP_GUARD, APP_INTERCEPTOR, APP_FILTER lần lượt nối AuthGuard, LoggingInterceptor và HttpExceptionFilter. LoggerMiddleware là provider còn main.ts gọi app.use. Pipe cũng được bật ở main.ts.

**Vị trí trong mã**

[`AppModule`](../../../../../gateway/src/app.module.ts#L26)

## Ví dụ và cách kiểm tra

Một controller không có @Public sẽ đi qua guard ngay cả khi không gắn @UseGuards trên từng method.

Mở createGateway và đối chiếu test thiếu Bearer bị chặn trước validation. Tìm cả imports và providers khi thêm route.

## Đọc cùng

- [Khởi động NestJS và bật middleware, CORS, pipe](../main.ts/README.md) · [`gateway/src/main.ts`](../../../../../gateway/src/main.ts)
- [Cung cấp FastApiClient cho toàn ứng dụng](../infrastructure/fastapi.module.ts/README.md) · [`gateway/src/infrastructure/fastapi.module.ts`](../../../../../gateway/src/infrastructure/fastapi.module.ts)
- [Xác minh Bearer trước khi xử lý route bảo vệ](../common/guards/auth.guard.ts/README.md) · [`gateway/src/common/guards/auth.guard.ts`](../../../../../gateway/src/common/guards/auth.guard.ts)
- [Đo thời gian xử lý phía trong Guard](../common/interceptors/logging.interceptor.ts/README.md) · [`gateway/src/common/interceptors/logging.interceptor.ts`](../../../../../gateway/src/common/interceptors/logging.interceptor.ts)
- [Chuyển ngoại lệ NestJS thành cấu trúc error](../common/filters/http-exception.filter.ts/README.md) · [`gateway/src/common/filters/http-exception.filter.ts`](../../../../../gateway/src/common/filters/http-exception.filter.ts)
- [Gắn Request ID và ghi thời lượng HTTP](../common/middleware/logger.middleware.ts/README.md) · [`gateway/src/common/middleware/logger.middleware.ts`](../../../../../gateway/src/common/middleware/logger.middleware.ts)
- [Kết nối controller và service xác thực](../modules/auth/auth.module.ts/README.md) · [`gateway/src/modules/auth/auth.module.ts`](../../../../../gateway/src/modules/auth/auth.module.ts)
- [Đăng ký nhóm endpoint nghiên cứu tại NestJS](../modules/experiments/experiments.module.ts/README.md) · [`gateway/src/modules/experiments/experiments.module.ts`](../../../../../gateway/src/modules/experiments/experiments.module.ts)
- [Kiểm tra đường truyền gateway tới FastAPI](../modules/health/health.module.ts/README.md) · [`gateway/src/modules/health/health.module.ts`](../../../../../gateway/src/modules/health/health.module.ts)
- [Đăng ký nhóm API điều khiển giao thông](../modules/simulation/simulation.module.ts/README.md) · [`gateway/src/modules/simulation/simulation.module.ts`](../../../../../gateway/src/modules/simulation/simulation.module.ts)
