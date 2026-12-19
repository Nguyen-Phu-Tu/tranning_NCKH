# HistoryPanel.tsx — Hiển thị lịch sử riêng và yêu cầu xóa

[`frontend/src/components/HistoryPanel.tsx`](../../../../../../frontend/src/components/HistoryPanel.tsx) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`HistoryPanel({items, pending, remove, error})` nhận SimulationHistoryItem[], danh sách ID đang xóa, callback và thông báo. Bảng hiển thị tên kịch bản, seed, steps, phiên bản, ngày giờ địa phương, bốn xác suất và chờ.

Có metrics thì mở được ControllerTable. Phiên bản cũ có thể thiếu metrics. Khi baseline bằng 0, waitChange nhận null. Nút xóa gọi remove(item.id) và bị vô hiệu trong pending. Nếu không có item hay lỗi thì hiện trạng thái trống.

**Vị trí trong mã**

[`Props`](../../../../../../frontend/src/components/HistoryPanel.tsx#L6) · [`HistoryPanel`](../../../../../../frontend/src/components/HistoryPanel.tsx#L12)

## Ví dụ và cách kiểm tra

Nhấn Chi tiết sau reload xem được số liệu cũ. Lịch sử không chứa frames để phát lại.

Kiểm tra lượt cũ thiếu model_version và thao tác xóa hàng cuối. Phân trang nằm ở SimulationPage.

## Đọc cùng

- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx)
- [Quản lý trang lịch sử và thứ tự phản hồi](../../hooks/useHistory.ts/README.md) · [`frontend/src/hooks/useHistory.ts`](../../../../../../frontend/src/hooks/useHistory.ts)
- [Hiển thị bảng chỉ số cuối phiên của ba chính sách](../ControllerTable.tsx/README.md) · [`frontend/src/components/ControllerTable.tsx`](../../../../../../frontend/src/components/ControllerTable.tsx)
- [Định nghĩa preset, thứ tự hướng và định dạng hiển thị](../../traffic.ts/README.md) · [`frontend/src/traffic.ts`](../../../../../../frontend/src/traffic.ts)
