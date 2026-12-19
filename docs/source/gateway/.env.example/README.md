# .env.example — Mẫu biến môi trường của gateway

[`gateway/.env.example`](../../../../gateway/.env.example) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

ConfigModule nạp biến cho Nest. PORT mặc định 3000. FASTAPI_BASE_URL đặt origin http://127.0.0.1:8000. CORS_ORIGINS gồm hai địa chỉ frontend cổng 5173 ngăn bởi dấu phẩy. FASTAPI_TIMEOUT_MS là 60000 cho từng lần fetch.

Giữ base trỏ đến Python để tránh gateway tự gọi chính mình. Client tự thêm prefix phiên bản cho API nghiệp vụ.

## Ví dụ và cách kiểm tra

Vite đổi sang 5174 cần thêm origin đó hoặc đưa Vite về 5173. Trình duyệt kiểm tra cả host lẫn port.

Khởi động lại gateway, kiểm tra health rồi xem preflight. Không dùng biến VITE_API_URL thay cho FASTAPI_BASE_URL.

## Đọc cùng

- [Khởi động NestJS và bật middleware, CORS, pipe](../src/main.ts/README.md) · [`gateway/src/main.ts`](../../../../gateway/src/main.ts)
- [Gọi HTTP nội bộ từ NestJS sang FastAPI](../src/infrastructure/fastapi.client.ts/README.md) · [`gateway/src/infrastructure/fastapi.client.ts`](../../../../gateway/src/infrastructure/fastapi.client.ts)
- [Mẫu địa chỉ API dành cho Vite](../../frontend/.env.example/README.md) · [`frontend/.env.example`](../../../../frontend/.env.example)
