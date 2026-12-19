# index.html — Cung cấp trang HTML mà Vite phục vụ

[`frontend/index.html`](../../../../frontend/index.html) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Frontend

Khi mở địa chỉ frontend, trình duyệt nhận HTML tiếng Việt, UTF-8, viewport theo thiết bị và theme-color #0b1120. Phần body có div id root và script module /src/main.tsx. Vite xử lý đường dẫn module khi build.

## Ví dụ và cách kiểm tra

Khi JavaScript chưa chạy, root trống. React gắn dashboard vào đúng phần tử đó.

Xem Elements và Network khi mở 5173. Nếu thiếu root, kiểm tra chỗ gọi createRoot.

## Đọc cùng

- [Khởi tạo cây React tại phần tử root](../src/main.tsx/README.md) · [`frontend/src/main.tsx`](../../../../frontend/src/main.tsx)
- [Bật plugin React cho Vite](../vite.config.ts/README.md) · [`frontend/vite.config.ts`](../../../../frontend/vite.config.ts)
