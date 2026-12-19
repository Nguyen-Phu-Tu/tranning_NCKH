# authApi.ts — Gọi ba API xác thực từ trình duyệt

[`frontend/src/api/authApi.ts`](../../../../../../frontend/src/api/authApi.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`registerUser(username, password, email, signal)` trim email, gửi POST /auth/register, nhận UserProfile. `loginUser(username, password, signal)` gửi POST /auth/login, nhận AuthResponse. Hai POST không gắn token.

`getCurrentUser(signal)` trả null ngay khi thiếu tokenKey, nếu có thì GET /auth/me với authenticated. HTTP Client xử lý status. useAuth quyết định khi nào lưu token hay bỏ kết quả đã hủy.

**Vị trí trong mã**

[`registerUser`](../../../../../../frontend/src/api/authApi.ts#L4) · [`loginUser`](../../../../../../frontend/src/api/authApi.ts#L10) · [`getCurrentUser`](../../../../../../frontend/src/api/authApi.ts#L14)

## Ví dụ và cách kiểm tra

Reload ở trạng thái khách không phát sinh GET me từ hàm khôi phục. Sau đăng ký, useAuth còn phải gọi login.

Kiểm tra thứ tự POST và GET trong Network. Đăng nhập sai nhận 401 nhưng không kích hoạt xóa token của request công khai.

## Đọc cùng

- [Quản lý vòng đời phiên đăng nhập chung](../../hooks/useAuth.ts/README.md) · [`frontend/src/hooks/useAuth.ts`](../../../../../../frontend/src/hooks/useAuth.ts)
- [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../../services/httpClient.ts/README.md) · [`frontend/src/services/httpClient.ts`](../../../../../../frontend/src/services/httpClient.ts)
- [Mô tả các kiểu TypeScript trao đổi với API](../../types/simulation.ts/README.md) · [`frontend/src/types/simulation.ts`](../../../../../../frontend/src/types/simulation.ts)
- [Định tuyến tài khoản tại gateway](../../../../gateway/src/modules/auth/auth.controller.ts/README.md) · [`gateway/src/modules/auth/auth.controller.ts`](../../../../../../gateway/src/modules/auth/auth.controller.ts)
