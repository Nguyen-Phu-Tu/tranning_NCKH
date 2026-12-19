# main.tsx — Khởi tạo cây React tại phần tử root

[`frontend/src/main.tsx`](../../../../../frontend/src/main.tsx) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Frontend

Trình duyệt thực thi module do index.html khai báo. File import CSS chung và App, tìm root rồi dùng createRoot(...).render với StrictMode. Không nhận props và không tự gọi API.

Dấu ! trên getElementById là khẳng định kiểu. Nếu HTML thiếu root thì không có vùng gắn React. Ở development StrictMode có thể chạy lại effect và cleanup để phát hiện tác động phụ.

## Ví dụ và cách kiểm tra

Có thể thấy GET công khai bị hủy rồi gọi lại trong development. POST mô phỏng được kích hoạt bởi sự kiện submit riêng.

Kiểm tra div#root trong Elements, rồi đối chiếu bài kiểm tra submit kép của verify_ui.

## Đọc cùng

- [Cung cấp trang HTML mà Vite phục vụ](../../index.html/README.md) · [`frontend/index.html`](../../../../../frontend/index.html)
- [Ghép layout, phiên và trang mô phỏng](../App.tsx/README.md) · [`frontend/src/App.tsx`](../../../../../frontend/src/App.tsx)
- [Thiết lập nền tối, điều khiển và khả năng truy cập](../index.css/README.md) · [`frontend/src/index.css`](../../../../../frontend/src/index.css)
