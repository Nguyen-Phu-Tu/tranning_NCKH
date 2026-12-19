# Gateway NestJS

[Trang chính](../README.md) · [Mục lục](../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../docs/INSTALLATION.md) · [Kiểm thử](../docs/TESTING.md)

Node.js nhận HTTP qua Express. Khởi động bằng `npm.cmd run dev` sau `npm.cmd ci` lần đầu. Script build trước khi chạy và không có watch. `tsconfig.json` bật decorator và metadata cho DI.

Mặc định PORT=3000, FASTAPI_BASE_URL trỏ Python 8000, CORS_ORIGINS cho Vite 5173. FASTAPI_TIMEOUT_MS giới hạn từng fetch. `npm.cmd test` dựng Nest với HTTP upstream tạm. Không có ORM tại gateway.

## Các phần liên quan

- [Vòng đời HTTP dùng chung](src/common/README.md)
- [Kết nối FastAPI](src/infrastructure/README.md)
- [Tài khoản trên gateway](src/modules/auth/README.md)
- [Mô phỏng trên gateway](src/modules/simulation/README.md)
- [Thực nghiệm trên gateway](src/modules/experiments/README.md)
- [Kiểm tra kết nối](src/modules/health/README.md)

## Đọc mã

- [`gateway/src/main.ts`](src/main.ts) — [Khởi động NestJS và bật middleware, CORS, pipe](../docs/source/gateway/src/main.ts/README.md)
- [`gateway/src/app.module.ts`](src/app.module.ts) — [Đăng ký module và các thành phần toàn cục của NestJS](../docs/source/gateway/src/app.module.ts/README.md)
- [`gateway/test/gateway.test.cjs`](test/gateway.test.cjs) — [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../docs/source/gateway/test/gateway.test.cjs/README.md)
- [`gateway/.env.example`](.env.example) — [Mẫu biến môi trường của gateway](../docs/source/gateway/.env.example/README.md)
- [`gateway/.gitignore`](.gitignore) — [Loại bản build và biến riêng của gateway](../docs/source/gateway/.gitignore/README.md)
- [`gateway/package.json`](package.json) — [Quản lý dependency và script của NestJS](../docs/source/gateway/package.json/README.md)
- [`gateway/tsconfig.json`](tsconfig.json) — [Biên dịch TypeScript gateway và metadata cho DI](../docs/source/gateway/tsconfig.json/README.md)
