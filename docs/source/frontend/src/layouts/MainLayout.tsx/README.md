# MainLayout.tsx — Hiển thị khung điều hướng và hoạt động phiên

[`frontend/src/layouts/MainLayout.tsx`](../../../../../../frontend/src/layouts/MainLayout.tsx) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`MainLayout({auth,children})` nhận giá trị trả về của useAuth và ReactNode. Dựng header, nav, thông báo authError, main và AuthModal khi open. Có user thì hiện username và nút logout, khách thấy showLogin.

`nav` mô tả bốn anchor. activeSection khởi tạo từ hash hoặc mo-phong. `updateNav` chọn section cuối có top ≤110px, ưu tiên lich-su khi cuộn chạm đáy. Effect gắn listener thụ động và tháo khi kết thúc.

**Vị trí trong mã**

[`nav`](../../../../../../frontend/src/layouts/MainLayout.tsx#L6) · [`Props`](../../../../../../frontend/src/layouts/MainLayout.tsx#L9) · [`MainLayout`](../../../../../../frontend/src/layouts/MainLayout.tsx#L11) · [`updateNav`](../../../../../../frontend/src/layouts/MainLayout.tsx#L15)

## Ví dụ và cách kiểm tra

Chuỗi LIVE FASTAPI là nhãn tĩnh. URL thật do HTTP Client cấu hình. Cuộn tới Thực nghiệm làm thay đổi mục được chọn.

Bấm lần lượt bốn liên kết trong nav, quan sát hash và aria-current. Xem Network thay vì suy luận theo nhãn header.

## Đọc cùng

- [Ghép layout, phiên và trang mô phỏng](../../App.tsx/README.md) · [`frontend/src/App.tsx`](../../../../../../frontend/src/App.tsx)
- [Quản lý vòng đời phiên đăng nhập chung](../../hooks/useAuth.ts/README.md) · [`frontend/src/hooks/useAuth.ts`](../../../../../../frontend/src/hooks/useAuth.ts)
- [Điều khiển hộp thoại tài khoản](../../components/AuthModal.tsx/README.md) · [`frontend/src/components/AuthModal.tsx`](../../../../../../frontend/src/components/AuthModal.tsx)
- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx)
- [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../../services/httpClient.ts/README.md) · [`frontend/src/services/httpClient.ts`](../../../../../../frontend/src/services/httpClient.ts)
