# tsconfig.node.json — Kiểm tra cấu hình Vite trong môi trường Node

[`frontend/tsconfig.node.json`](../../../../frontend/tsconfig.node.json) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

tsconfig.node.json chỉ include vite.config.ts. Target và lib ES2023, types node, module nodenext, noEmit và verbatimModuleSyntax. File tsbuildinfo riêng tránh trộn trạng thái với project app.

## Ví dụ và cách kiểm tra

Một tham chiếu document trong cấu hình Vite không thuộc môi trường DOM của React.

Xem include và chạy typecheck qua project gốc frontend. Đây không phải tsconfig của server NestJS.

## Đọc cùng

- [Bật plugin React cho Vite](../vite.config.ts/README.md) · [`frontend/vite.config.ts`](../../../../frontend/vite.config.ts)
- [Nối hai project TypeScript frontend](../tsconfig.json/README.md) · [`frontend/tsconfig.json`](../../../../frontend/tsconfig.json)
- [Kiểm tra kiểu cho mã chạy trong trình duyệt](../tsconfig.app.json/README.md) · [`frontend/tsconfig.app.json`](../../../../frontend/tsconfig.app.json)
