# App.css — Bố trí dashboard thích ứng theo kích thước màn hình

[`frontend/src/App.css`](../../../../../frontend/src/App.css) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Frontend

App import stylesheet cho .shell, .topbar, .nav và .workspace. .config, .flow, .number-grid định vị form. .map-grid, .map-area, .phase và .player quản lý hai canvas, đèn và điều khiển. .adaptive phân biệt khung AI.

.kpis, .chart-grid, .table-scroll và .research trình bày số liệu. .pager và .auth-tabs phục vụ lịch sử và hộp thoại. aria-pressed đổi kiểu tốc độ và tab. .positive, .warning, .neutral phản ánh nhãn thay đổi.

Từ 1500px tăng khoảng trống. Ở 1050px KPI chuyển hai cột. 820px đưa cấu hình lên trên. 600px xếp hai ngã tư và biểu đồ theo chiều dọc.

**Vị trí trong mã**

[`.nav`](../../../../../frontend/src/App.css#L19) · [`.workspace`](../../../../../frontend/src/App.css#L31) · [`.map-area`](../../../../../frontend/src/App.css#L67) · [`.player`](../../../../../frontend/src/App.css#L74) · [`.kpis`](../../../../../frontend/src/App.css#L86) · [`.chart`](../../../../../frontend/src/App.css#L107) · [`.auth-tabs`](../../../../../frontend/src/App.css#L126) · [`.research`](../../../../../frontend/src/App.css#L166)

## Ví dụ và cách kiểm tra

Thu cửa sổ xuống 580px để kiểm tra hai canvas còn đọc được và bảng có thể cuộn ngang.

Dùng chế độ thiết bị trong DevTools, xem computed grid của .workspace, .map-grid và trạng thái 4x.

## Đọc cùng

- [Ghép layout, phiên và trang mô phỏng](../App.tsx/README.md) · [`frontend/src/App.tsx`](../../../../../frontend/src/App.tsx)
- [Thiết lập nền tối, điều khiển và khả năng truy cập](../index.css/README.md) · [`frontend/src/index.css`](../../../../../frontend/src/index.css)
- [Hiển thị khung điều hướng và hoạt động phiên](../layouts/MainLayout.tsx/README.md) · [`frontend/src/layouts/MainLayout.tsx`](../../../../../frontend/src/layouts/MainLayout.tsx)
- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../frontend/src/pages/SimulationPage.tsx)
- [Vẽ ngã tư 2.5D từ một frame](../components/IntersectionCanvas.tsx/README.md) · [`frontend/src/components/IntersectionCanvas.tsx`](../../../../../frontend/src/components/IntersectionCanvas.tsx)
