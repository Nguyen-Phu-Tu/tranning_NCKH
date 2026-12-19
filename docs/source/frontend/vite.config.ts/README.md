# vite.config.ts — Bật plugin React cho Vite

[`frontend/vite.config.ts`](../../../../frontend/vite.config.ts) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Frontend

Vite đọc export mặc định từ defineConfig với plugins chứa react(). Không đặt proxy, port hay URL API trong file này. Vite đọc biến VITE_API_URL ở mã trình duyệt. Cổng dev được xác định bằng CLI hoặc mặc định của Vite.

## Ví dụ và cách kiểm tra

Chạy Vite trên 5173 vẫn gửi request trực tiếp từ trình duyệt tới 3000, vì vậy gateway cần cho phép origin tương ứng.

Chạy build rồi xem Network trên dev server. Kiểm tra tsconfig.node.json nếu lỗi kiểu khi nạp cấu hình.

## Đọc cùng

- [Cung cấp trang HTML mà Vite phục vụ](../index.html/README.md) · [`frontend/index.html`](../../../../frontend/index.html)
- [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../src/services/httpClient.ts/README.md) · [`frontend/src/services/httpClient.ts`](../../../../frontend/src/services/httpClient.ts)
- [Khai báo lệnh và thư viện của dashboard](../package.json/README.md) · [`frontend/package.json`](../../../../frontend/package.json)
- [Kiểm tra cấu hình Vite trong môi trường Node](../tsconfig.node.json/README.md) · [`frontend/tsconfig.node.json`](../../../../frontend/tsconfig.node.json)
