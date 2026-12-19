# App.tsx — Ghép layout, phiên và trang mô phỏng

[`frontend/src/App.tsx`](../../../../../frontend/src/App.tsx) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Frontend

`App()` không nhận props. Gọi useAuth và useSimulationConfig ở đầu hàm, truyền auth vào MainLayout, truyền config, signedIn và showLogin vào SimulationPage. Khóa key lấy từ auth.session.

Khi phiên đổi, React tạo lại trang và chạy cleanup của các hook con. Cấu hình nhập thuộc App nên còn nguyên. Kết quả, lịch sử và trình phát thuộc trang cũ được giải phóng.

**Vị trí trong mã**

[`App`](../../../../../frontend/src/App.tsx#L7)

## Ví dụ và cách kiểm tra

Chọn Lệch Bắc – Nam khi đang là khách, mở đăng nhập rồi kiểm tra form còn thông số cũ, không có kết quả tài khoản trước.

Xem bài test đổi tab trong verify_ui và điểm tăng session ở changeSession.

## Đọc cùng

- [Khởi tạo cây React tại phần tử root](../main.tsx/README.md) · [`frontend/src/main.tsx`](../../../../../frontend/src/main.tsx)
- [Quản lý vòng đời phiên đăng nhập chung](../hooks/useAuth.ts/README.md) · [`frontend/src/hooks/useAuth.ts`](../../../../../frontend/src/hooks/useAuth.ts)
- [Kiểm soát cấu hình và vòng đời một lần chạy](../hooks/useSimulation.ts/README.md) · [`frontend/src/hooks/useSimulation.ts`](../../../../../frontend/src/hooks/useSimulation.ts)
- [Hiển thị khung điều hướng và hoạt động phiên](../layouts/MainLayout.tsx/README.md) · [`frontend/src/layouts/MainLayout.tsx`](../../../../../frontend/src/layouts/MainLayout.tsx)
- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../frontend/src/pages/SimulationPage.tsx)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../backend/scripts/verify_ui.py)
