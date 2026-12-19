# httpClient.ts — Thực hiện fetch, giải mã body và bảo vệ phiên mới

[`frontend/src/services/httpClient.ts`](../../../../../../frontend/src/services/httpClient.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`BASE_URL` lấy VITE_API_URL hoặc http://127.0.0.1:3000/api/v1 và bỏ gạch cuối. `request<T>(path, options)` mặc định GET, gắn Bearer khi authenticated và có token, đặt Content-Type khi có body. Kết hợp tín hiệu hủy với timeout 130 giây cho POST, 70 giây cho GET và DELETE.

Đọc response.text một lần, kiểm tra hủy, parse JSON khi có dữ liệu rồi xét response.ok. Ưu tiên error.message, sau đó detail. `clearToken()` và sessionExpiredEvent chỉ kích hoạt với 401 có token trùng phiên đang lưu. 204 rỗng trả undefined, thành công khác rỗng hoặc JSON hỏng báo lỗi. T là kiểu TypeScript, không xác thực cấu trúc runtime.

Lỗi mạng và timeout có thông báo riêng. Không có retry tự động. Hủy ở client không thu hồi giao dịch đã commit bên Python.

**Vị trí trong mã**

[`BASE_URL`](../../../../../../frontend/src/services/httpClient.ts#L1) · [`tokenKey`](../../../../../../frontend/src/services/httpClient.ts#L2) · [`sessionExpiredEvent`](../../../../../../frontend/src/services/httpClient.ts#L3) · [`clearToken`](../../../../../../frontend/src/services/httpClient.ts#L5) · [`ApiRequest`](../../../../../../frontend/src/services/httpClient.ts#L10) · [`request`](../../../../../../frontend/src/services/httpClient.ts#L17)

## Ví dụ và cách kiểm tra

Một 401 tới muộn mang token cũ không xóa token của lần đăng nhập mới. Khi gateway tắt, lỗi kết nối vẫn giữ phiên.

Xem nhánh late_unauthorized và hai lần tắt server trong verify_ui. Kiểm tra chỉ file này gọi fetch ở frontend.

## Đọc cùng

- [Gọi ba API xác thực từ trình duyệt](../../api/authApi.ts/README.md) · [`frontend/src/api/authApi.ts`](../../../../../../frontend/src/api/authApi.ts)
- [Chuyển yêu cầu benchmark và thử nghiệm sang HTTP](../../api/experimentApi.ts/README.md) · [`frontend/src/api/experimentApi.ts`](../../../../../../frontend/src/api/experimentApi.ts)
- [Đọc trang lịch sử và xóa lượt theo ID](../../api/historyApi.ts/README.md) · [`frontend/src/api/historyApi.ts`](../../../../../../frontend/src/api/historyApi.ts)
- [Ánh xạ kết quả mô phỏng và đọc thông tin AI](../../api/simulationApi.ts/README.md) · [`frontend/src/api/simulationApi.ts`](../../../../../../frontend/src/api/simulationApi.ts)
- [Quản lý vòng đời phiên đăng nhập chung](../../hooks/useAuth.ts/README.md) · [`frontend/src/hooks/useAuth.ts`](../../../../../../frontend/src/hooks/useAuth.ts)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../backend/scripts/verify_ui.py)
- [Mẫu địa chỉ API dành cho Vite](../../../.env.example/README.md) · [`frontend/.env.example`](../../../../../../frontend/.env.example)
