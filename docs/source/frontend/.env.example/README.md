# .env.example — Mẫu địa chỉ API dành cho Vite

[`frontend/.env.example`](../../../../frontend/.env.example) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

`VITE_API_URL` mẫu là http://127.0.0.1:3000/api/v1. Vite cung cấp giá trị khi dev hoặc build. httpClient có cùng mặc định, bỏ dấu gạch cuối rồi nối path. Mọi biến VITE_ có thể xuất hiện trên trình duyệt.

## Ví dụ và cách kiểm tra

Với path /simulations, URL có đúng một /api/v1. Cấu hình cũ trỏ 8000 sẽ bỏ qua gateway.

Khởi động lại Vite hoặc build lại sau thay đổi, kiểm tra Request URL của GET model/info.

## Đọc cùng

- [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../src/services/httpClient.ts/README.md) · [`frontend/src/services/httpClient.ts`](../../../../frontend/src/services/httpClient.ts)
- [Bật plugin React cho Vite](../vite.config.ts/README.md) · [`frontend/vite.config.ts`](../../../../frontend/vite.config.ts)
- [Mẫu biến môi trường của gateway](../../gateway/.env.example/README.md) · [`gateway/.env.example`](../../../../gateway/.env.example)
