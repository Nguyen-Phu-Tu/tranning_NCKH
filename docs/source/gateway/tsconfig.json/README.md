# tsconfig.json — Biên dịch TypeScript gateway và metadata cho DI

[`gateway/tsconfig.json`](../../../../gateway/tsconfig.json) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

tsc đọc src/**/*.ts từ rootDir src, phát JavaScript vào dist với target ES2022 và module Node16. strict bật kiểm tra kiểu, experimentalDecorators và emitDecoratorMetadata cung cấp metadata cho decorator Nest. esModuleInterop hỗ trợ import, skipLibCheck bỏ kiểm tra declaration của thư viện.

Bộ test CommonJS ngoài src không đi qua tsc. Node test runner chạy chúng sau khi build.

## Ví dụ và cách kiểm tra

src/main.ts thành dist/main.js, đây cũng là file verify_ui khởi chạy.

Chạy npm.cmd run build từ gateway rồi Test-Path .\dist\main.js trong PowerShell.

## Đọc cùng

- [Quản lý dependency và script của NestJS](../package.json/README.md) · [`gateway/package.json`](../../../../gateway/package.json)
- [Khởi động NestJS và bật middleware, CORS, pipe](../src/main.ts/README.md) · [`gateway/src/main.ts`](../../../../gateway/src/main.ts)
- [Đăng ký module và các thành phần toàn cục của NestJS](../src/app.module.ts/README.md) · [`gateway/src/app.module.ts`](../../../../gateway/src/app.module.ts)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../gateway/test/gateway.test.cjs)
