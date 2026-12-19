# useAuth.ts — Quản lý vòng đời phiên đăng nhập chung

[`frontend/src/hooks/useAuth.ts`](../../../../../../frontend/src/hooks/useAuth.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`useAuth()` được gọi một lần ở App, trả user, session, open, authError, authenticate, logout, showLogin, close. `restore` đọc người dùng qua API. `syncStorage` xử lý token đổi hoặc storage bị xóa ở tab khác. `expire` xử lý sự kiện do HTTP Client phát.

`authenticate(username,password,email?)` hủy request xác thực trước, đăng ký nếu có email, đăng nhập và chỉ lưu access_token khi signal còn hiệu lực. `changeSession(next,message)` hủy tác vụ, tăng phiên, thay user, đóng modal và đặt lỗi. `logout` xóa token ở máy và đổi phiên. Cleanup gỡ listener. Không có endpoint refresh hoặc thu hồi JWT.


```mermaid
flowchart TD
 A["restore hoặc authenticate"] --> B["Xác minh qua API"] --> C["changeSession"] --> D["Trang theo phiên mới"]
 E["401 đúng phiên hoặc logout"] --> C
```

**Vị trí trong mã**

[`useAuth`](../../../../../../frontend/src/hooks/useAuth.ts#L7) · [`changeSession`](../../../../../../frontend/src/hooks/useAuth.ts#L14) · [`restore`](../../../../../../frontend/src/hooks/useAuth.ts#L23) · [`syncStorage`](../../../../../../frontend/src/hooks/useAuth.ts#L32) · [`expire`](../../../../../../frontend/src/hooks/useAuth.ts#L38) · [`authenticate`](../../../../../../frontend/src/hooks/useAuth.ts#L51) · [`logout`](../../../../../../frontend/src/hooks/useAuth.ts#L61)

## Ví dụ và cách kiểm tra

Đổi token ở tab thứ hai khiến trang đổi key. Kết quả đang tới của tài khoản cũ không được hiển thị ở trang mới.

Xem kiểm thử hold_simulation và late_unauthorized trong verify_ui. Không ghi JWT vào log khi trình bày.

## Đọc cùng

- [Ghép layout, phiên và trang mô phỏng](../../App.tsx/README.md) · [`frontend/src/App.tsx`](../../../../../../frontend/src/App.tsx)
- [Gọi ba API xác thực từ trình duyệt](../../api/authApi.ts/README.md) · [`frontend/src/api/authApi.ts`](../../../../../../frontend/src/api/authApi.ts)
- [Điều khiển hộp thoại tài khoản](../../components/AuthModal.tsx/README.md) · [`frontend/src/components/AuthModal.tsx`](../../../../../../frontend/src/components/AuthModal.tsx)
- [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../../services/httpClient.ts/README.md) · [`frontend/src/services/httpClient.ts`](../../../../../../frontend/src/services/httpClient.ts)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../backend/scripts/verify_ui.py)
