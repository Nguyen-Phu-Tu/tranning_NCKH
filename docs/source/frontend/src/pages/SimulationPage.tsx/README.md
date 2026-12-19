# SimulationPage.tsx — Kết hợp form, hai ngã tư, phân tích và lịch sử

[`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`SimulationPage({config,signedIn,showLogin})` gọi useHistory trước và truyền refreshHistory cho useSimulation. Nhận playback, run, training và trạng thái lỗi. Dùng initialState NS_GREEN hàng rỗng khi chưa có frame. `fill` sinh biến CSS theo phần trăm.

Hai IntersectionCanvas dùng frame.baseline và frame.rl. Thanh tua nhận index từ 0 tới length−1, khóa khi thiếu frame hoặc busy. KPI lấy chờ, xe qua và hàng cực đại, ControllerTable thêm Rule-Based. MetricsCharts dùng toàn bộ chuỗi.

Experiments nhận signedIn. Khách thấy hướng dẫn đăng nhập ở lich-su. Chủ tài khoản nhận HistoryPanel, nút Trước/Sau dùng pageSize và tổng số lượt.

**Vị trí trong mã**

[`initialState`](../../../../../../frontend/src/pages/SimulationPage.tsx#L15) · [`metrics`](../../../../../../frontend/src/pages/SimulationPage.tsx#L16) · [`fill`](../../../../../../frontend/src/pages/SimulationPage.tsx#L21) · [`Props`](../../../../../../frontend/src/pages/SimulationPage.tsx#L23) · [`SimulationPage`](../../../../../../frontend/src/pages/SimulationPage.tsx#L25)

## Ví dụ và cách kiểm tra

Khi baseline chờ 0, change dùng null để hiển thị N/A. Điều này tránh diễn giải tỷ lệ trên mẫu số 0.

Đối chiếu hai canvas sau Reset, ba dòng ControllerTable và lịch sử sau một POST. So cây thành phần trong [kiến trúc](../../../../../ARCHITECTURE.md).

## Đọc cùng

- [Ghép layout, phiên và trang mô phỏng](../../App.tsx/README.md) · [`frontend/src/App.tsx`](../../../../../../frontend/src/App.tsx)
- [Nhận kịch bản, lưu lượng và tham số trước submit](../../components/SimulationForm.tsx/README.md) · [`frontend/src/components/SimulationForm.tsx`](../../../../../../frontend/src/components/SimulationForm.tsx)
- [Quản lý trang lịch sử và thứ tự phản hồi](../../hooks/useHistory.ts/README.md) · [`frontend/src/hooks/useHistory.ts`](../../../../../../frontend/src/hooks/useHistory.ts)
- [Kiểm soát cấu hình và vòng đời một lần chạy](../../hooks/useSimulation.ts/README.md) · [`frontend/src/hooks/useSimulation.ts`](../../../../../../frontend/src/hooks/useSimulation.ts)
- [Vẽ ngã tư 2.5D từ một frame](../../components/IntersectionCanvas.tsx/README.md) · [`frontend/src/components/IntersectionCanvas.tsx`](../../../../../../frontend/src/components/IntersectionCanvas.tsx)
- [Vẽ chuỗi hàng chờ và đường huấn luyện](../../components/MetricsCharts.tsx/README.md) · [`frontend/src/components/MetricsCharts.tsx`](../../../../../../frontend/src/components/MetricsCharts.tsx)
- [Hiển thị bảng chỉ số cuối phiên của ba chính sách](../../components/ControllerTable.tsx/README.md) · [`frontend/src/components/ControllerTable.tsx`](../../../../../../frontend/src/components/ControllerTable.tsx)
- [Trình bày model, benchmark, biểu đồ cột và CSV](../../components/Experiments.tsx/README.md) · [`frontend/src/components/Experiments.tsx`](../../../../../../frontend/src/components/Experiments.tsx)
- [Hiển thị lịch sử riêng và yêu cầu xóa](../../components/HistoryPanel.tsx/README.md) · [`frontend/src/components/HistoryPanel.tsx`](../../../../../../frontend/src/components/HistoryPanel.tsx)
