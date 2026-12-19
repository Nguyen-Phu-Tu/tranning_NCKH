# tsconfig.json — Nối hai project TypeScript frontend

[`frontend/tsconfig.json`](../../../../frontend/tsconfig.json) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

files rỗng và references trỏ tsconfig.app.json với tsconfig.node.json. tsc -b đọc cả hai. Cấu hình trình duyệt và công cụ build có bộ thư viện và kiểu toàn cục khác nhau.

## Ví dụ và cách kiểm tra

Thay đổi vite.config.ts vẫn được kiểm tra dù nằm ngoài src.

Từ frontend dùng `npm.cmd run typecheck` để buộc kiểm tra lại cả hai reference.

## Đọc cùng

- [Khai báo lệnh và thư viện của dashboard](../package.json/README.md) · [`frontend/package.json`](../../../../frontend/package.json)
- [Kiểm tra kiểu cho mã chạy trong trình duyệt](../tsconfig.app.json/README.md) · [`frontend/tsconfig.app.json`](../../../../frontend/tsconfig.app.json)
- [Kiểm tra cấu hình Vite trong môi trường Node](../tsconfig.node.json/README.md) · [`frontend/tsconfig.node.json`](../../../../frontend/tsconfig.node.json)
