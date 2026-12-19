# AuthModal.tsx — Điều khiển hộp thoại tài khoản

[`frontend/src/components/AuthModal.tsx`](../../../../../../frontend/src/components/AuthModal.tsx) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`AuthModal({close, authenticate})` được MainLayout gắn khi open. Effect dùng ref mở showModal và đóng khi tháo. State cục bộ giữ chế độ đăng ký, username, email, password, busy và error.

`submit(e)` chặn tải lại trang, bỏ qua khi busy, gọi authenticate với email chỉ khi đăng ký. Lỗi được đổi thành chuỗi rồi mở khóa form. Đăng ký yêu cầu email hợp lệ và mật khẩu tối thiểu 6 ký tự ở HTML. Backend còn kiểm tra số byte. Escape và nút đóng bị chặn khi đang gửi.

**Vị trí trong mã**

[`Props`](../../../../../../frontend/src/components/AuthModal.tsx#L5) · [`AuthModal`](../../../../../../frontend/src/components/AuthModal.tsx#L10) · [`submit`](../../../../../../frontend/src/components/AuthModal.tsx#L23)

## Ví dụ và cách kiểm tra

Sau khi nhập sai, đổi tab sẽ xóa thông báo lỗi. Đăng nhập thành công làm useAuth đóng dialog.

Chạy verify_ui và quan sát nhánh sai mật khẩu trước lần đăng nhập lại.

## Đọc cùng

- [Hiển thị khung điều hướng và hoạt động phiên](../../layouts/MainLayout.tsx/README.md) · [`frontend/src/layouts/MainLayout.tsx`](../../../../../../frontend/src/layouts/MainLayout.tsx)
- [Quản lý vòng đời phiên đăng nhập chung](../../hooks/useAuth.ts/README.md) · [`frontend/src/hooks/useAuth.ts`](../../../../../../frontend/src/hooks/useAuth.ts)
- [Định nghĩa preset, thứ tự hướng và định dạng hiển thị](../../traffic.ts/README.md) · [`frontend/src/traffic.ts`](../../../../../../frontend/src/traffic.ts)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../backend/scripts/verify_ui.py)
