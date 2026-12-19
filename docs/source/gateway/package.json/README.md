# package.json — Quản lý dependency và script của NestJS

[`gateway/package.json`](../../../../gateway/package.json) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

Package private yêu cầu Node ≥22. Nest common/core/platform-express, config, class-transformer, class-validator, reflect-metadata và rxjs phục vụ runtime. TypeScript 5.9, kiểu Node/Express và Oxlint phục vụ phát triển.

build dùng tsc -p tsconfig.json, start dùng node dist/main.js, dev chạy build rồi start một lần. typecheck dùng tsc --noEmit, lint kiểm tra src và test, test build lại rồi dùng node --test với file .test.cjs.

## Ví dụ và cách kiểm tra

Sửa mã khi đang chạy dev sẽ cần khởi động lại để biên dịch bản mới. Không có watch trong script này.

Đọc npm.cmd run, sau đó npm.cmd test trong gateway. Không cần FastAPI thật cho bộ test này.

## Đọc cùng

- [Khởi động NestJS và bật middleware, CORS, pipe](../src/main.ts/README.md) · [`gateway/src/main.ts`](../../../../gateway/src/main.ts)
- [Biên dịch TypeScript gateway và metadata cho DI](../tsconfig.json/README.md) · [`gateway/tsconfig.json`](../../../../gateway/tsconfig.json)
- [Kiểm tra lifecycle NestJS với HTTP upstream tạm](../test/gateway.test.cjs/README.md) · [`gateway/test/gateway.test.cjs`](../../../../gateway/test/gateway.test.cjs)
