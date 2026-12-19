# ControllerTable.tsx — Hiển thị bảng chỉ số cuối phiên của ba chính sách

[`frontend/src/components/ControllerTable.tsx`](../../../../../../frontend/src/components/ControllerTable.tsx) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`ControllerTable({metrics})` nhận trường metrics của SimulationRunResponse. Tạo ba hàng baseline, rule và rl với nhãn người đọc. Các cột gồm chờ trung bình, P95, chờ lâu nhất, đến, qua, còn chờ, bị loại, throughput và lần đổi pha. `formatNumber(v,2)` định dạng theo tiếng Việt.

Component dùng chung cho phân tích và Chi tiết lịch sử. Caller chỉ render khi đã có metrics. Component không tính lại thống kê từ frame.

**Vị trí trong mã**

[`ControllerTable`](../../../../../../frontend/src/components/ControllerTable.tsx#L4)

## Ví dụ và cách kiểm tra

Ca ns đã đo có RL qua 209, còn 9, bị loại 0. Tổng bằng 218 xe đến.

So bảng sau POST với bảng trong Chi tiết của cùng lượt sau reload.

## Đọc cùng

- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx)
- [Hiển thị lịch sử riêng và yêu cầu xóa](../HistoryPanel.tsx/README.md) · [`frontend/src/components/HistoryPanel.tsx`](../../../../../../frontend/src/components/HistoryPanel.tsx)
- [Định nghĩa preset, thứ tự hướng và định dạng hiển thị](../../traffic.ts/README.md) · [`frontend/src/traffic.ts`](../../../../../../frontend/src/traffic.ts)
- [Mô tả các kiểu TypeScript trao đổi với API](../../types/simulation.ts/README.md) · [`frontend/src/types/simulation.ts`](../../../../../../frontend/src/types/simulation.ts)
