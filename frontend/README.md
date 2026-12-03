# Dashboard Smart Traffic RL

Từ thư mục này, chạy `npm ci` rồi `npm run dev`. Khởi động FastAPI ở cổng 8000 theo [hướng dẫn toàn dự án](../README.md). Vite dùng `VITE_API_URL` trong môi trường hoặc file `.env` tạo từ [.env.example](.env.example).

Dashboard dùng API thật. Khách xem được đường học, thông tin model và benchmark. Người đăng nhập có thể tạo mô phỏng, điều khiển phát lại frame, xem/xóa lịch sử và chạy thực nghiệm nhiều seed. Hai bộ chọn kịch bản cho benchmark và thực nghiệm hoạt động độc lập.

Chạy `npm run lint` và `npm run build` trước khi bàn giao. Build tạo `dist/`. Script Playwright trong backend dùng bản build này với API và SQLite tạm. [Lệnh kiểm thử trình duyệt](../README.md#kiểm-thử)
