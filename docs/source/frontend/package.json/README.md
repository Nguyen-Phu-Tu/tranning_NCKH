# package.json — Khai báo lệnh và thư viện của dashboard

[`frontend/package.json`](../../../../frontend/package.json) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

Package ESM private. React và React DOM quản lý UI, Chart.js cùng react-chartjs-2 vẽ đồ thị và lucide-react cung cấp icon. Vite và plugin React chạy dev/build.

dev gọi vite, typecheck dùng tsc -b --force, build chạy tsc -b rồi vite build, lint chạy oxlint, preview dùng vite preview. Không có script npm test tại frontend.

## Ví dụ và cách kiểm tra

Build thành công tạo dist cho script Chrome. preview dùng cổng khác có thể cần thay CORS.

Dùng npm.cmd run để xem script, sau đó làm theo [kiểm thử](../../../TESTING.md) thay vì gọi npm test trong frontend.

## Đọc cùng

- [Bật plugin React cho Vite](../vite.config.ts/README.md) · [`frontend/vite.config.ts`](../../../../frontend/vite.config.ts)
- [Thiết lập Oxlint cho React và TypeScript](../.oxlintrc.json/README.md) · [`frontend/.oxlintrc.json`](../../../../frontend/.oxlintrc.json)
- [Nối hai project TypeScript frontend](../tsconfig.json/README.md) · [`frontend/tsconfig.json`](../../../../frontend/tsconfig.json)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../backend/scripts/verify_ui.py)
