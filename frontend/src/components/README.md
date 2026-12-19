# Các thành phần và biểu mẫu

[Trang chính](../../../README.md) · [Mục lục](../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../docs/INSTALLATION.md) · [Kiểm thử](../../../docs/TESTING.md)

SimulationForm gửi cấu hình. IntersectionCanvas lấy một frame, MetricsCharts lấy cả chuỗi. ControllerTable dùng lại ở bảng phân tích và lịch sử. Các component nhận props hoặc dùng hook ở đầu hàm. Cấu hình kiểu JSX ở [`frontend/tsconfig.app.json`](../../tsconfig.app.json).

## Đọc mã

- [`frontend/src/components/AuthModal.tsx`](AuthModal.tsx) — [Điều khiển hộp thoại tài khoản](../../../docs/source/frontend/src/components/AuthModal.tsx/README.md)
- [`frontend/src/components/ControllerTable.tsx`](ControllerTable.tsx) — [Hiển thị bảng chỉ số cuối phiên của ba chính sách](../../../docs/source/frontend/src/components/ControllerTable.tsx/README.md)
- [`frontend/src/components/Experiments.tsx`](Experiments.tsx) — [Trình bày model, benchmark, biểu đồ cột và CSV](../../../docs/source/frontend/src/components/Experiments.tsx/README.md)
- [`frontend/src/components/HistoryPanel.tsx`](HistoryPanel.tsx) — [Hiển thị lịch sử riêng và yêu cầu xóa](../../../docs/source/frontend/src/components/HistoryPanel.tsx/README.md)
- [`frontend/src/components/IntersectionCanvas.tsx`](IntersectionCanvas.tsx) — [Vẽ ngã tư 2.5D từ một frame](../../../docs/source/frontend/src/components/IntersectionCanvas.tsx/README.md)
- [`frontend/src/components/MetricsCharts.tsx`](MetricsCharts.tsx) — [Vẽ chuỗi hàng chờ và đường huấn luyện](../../../docs/source/frontend/src/components/MetricsCharts.tsx/README.md)
- [`frontend/src/components/SimulationForm.tsx`](SimulationForm.tsx) — [Nhận kịch bản, lưu lượng và tham số trước submit](../../../docs/source/frontend/src/components/SimulationForm.tsx/README.md)
