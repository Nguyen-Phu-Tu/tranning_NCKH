# Dashboard Smart Traffic RL

[Trang chính](../README.md) · [Mục lục](../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../docs/INSTALLATION.md) · [Kiểm thử](../docs/TESTING.md)

React 19 hiển thị mô phỏng, biểu đồ Chart.js và lịch sử. Khách xem đường học, model và benchmark. Tài khoản đăng nhập được chạy, phát frame, quản lý lịch sử và thử nhiều seed. Hai bộ chọn benchmark và thực nghiệm hoạt động độc lập.

Từ frontend, cài lần đầu bằng `npm.cmd ci` rồi `npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort`. Khởi động FastAPI 8000 và NestJS 3000 trước. `VITE_API_URL` cần trỏ vào gateway kèm /api/v1.

`package.json` khai báo lint, typecheck và build. `tsconfig.json` tham chiếu app và node. Vite tạo dist cho Playwright. Không cần dùng dữ liệu giả.

## Các phần liên quan

- [Các thành phần và biểu mẫu](src/components/README.md)
- [Trạng thái và tác vụ React](src/hooks/README.md)
- [Các API theo tính năng](src/api/README.md)
- [Trang mô phỏng](src/pages/README.md)

## Đọc mã

- [`frontend/index.html`](index.html) — [Cung cấp trang HTML mà Vite phục vụ](../docs/source/frontend/index.html/README.md)
- [`frontend/src/main.tsx`](src/main.tsx) — [Khởi tạo cây React tại phần tử root](../docs/source/frontend/src/main.tsx/README.md)
- [`frontend/src/App.tsx`](src/App.tsx) — [Ghép layout, phiên và trang mô phỏng](../docs/source/frontend/src/App.tsx/README.md)
- [`frontend/vite.config.ts`](vite.config.ts) — [Bật plugin React cho Vite](../docs/source/frontend/vite.config.ts/README.md)
- [`frontend/.env.example`](.env.example) — [Mẫu địa chỉ API dành cho Vite](../docs/source/frontend/.env.example/README.md)
- [`frontend/.gitignore`](.gitignore) — [Loại đầu ra và thiết lập IDE của frontend khỏi Git](../docs/source/frontend/.gitignore/README.md)
- [`frontend/.oxlintrc.json`](.oxlintrc.json) — [Thiết lập Oxlint cho React và TypeScript](../docs/source/frontend/.oxlintrc.json/README.md)
- [`frontend/package.json`](package.json) — [Khai báo lệnh và thư viện của dashboard](../docs/source/frontend/package.json/README.md)
- [`frontend/tsconfig.app.json`](tsconfig.app.json) — [Kiểm tra kiểu cho mã chạy trong trình duyệt](../docs/source/frontend/tsconfig.app.json/README.md)
- [`frontend/tsconfig.json`](tsconfig.json) — [Nối hai project TypeScript frontend](../docs/source/frontend/tsconfig.json/README.md)
- [`frontend/tsconfig.node.json`](tsconfig.node.json) — [Kiểm tra cấu hình Vite trong môi trường Node](../docs/source/frontend/tsconfig.node.json/README.md)
