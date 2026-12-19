# traffic.ts — Định nghĩa preset, thứ tự hướng và định dạng hiển thị

[`frontend/src/traffic.ts`](../../../../../frontend/src/traffic.ts) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Frontend

`directions` dùng north, south, east, west. `directionNames` ánh xạ nhãn tiếng Việt. `presets` có 7 cấu hình, bắt đầu bằng Giờ bình thường. `sumQueues(q)` cộng bốn số. `formatNumber(n,digits=1)` dùng vi-VN và số chữ số thập phân tối đa.

`waitChange(pct)` trả label và color. null là N/A, 0 là Không đổi, dương giảm chờ, âm tăng chờ, trị tuyệt đối nhỏ hơn 0,1 hiện dưới ngưỡng. `errorMessage(e)` chọn Error.message hoặc câu dự phòng.

**Vị trí trong mã**

[`directions`](../../../../../frontend/src/traffic.ts#L3) · [`directionNames`](../../../../../frontend/src/traffic.ts#L4) · [`presets`](../../../../../frontend/src/traffic.ts#L5) · [`sumQueues`](../../../../../frontend/src/traffic.ts#L14) · [`formatNumber`](../../../../../frontend/src/traffic.ts#L15) · [`waitChange`](../../../../../frontend/src/traffic.ts#L17) · [`errorMessage`](../../../../../frontend/src/traffic.ts#L24)

## Ví dụ và cách kiểm tra

58,16 được hiển thị thành Giảm chờ 58,2%. Giá trị −62,53 tạo cảnh báo tăng chờ. Các chuỗi này không sửa số trong JSON.

Đổi hai kịch bản ns và peak, so nhãn với trường wait_time_reduction_pct. Chú ý thứ tự preset khác danh sách mã Python.

## Đọc cùng

- [Nhận kịch bản, lưu lượng và tham số trước submit](../components/SimulationForm.tsx/README.md) · [`frontend/src/components/SimulationForm.tsx`](../../../../../frontend/src/components/SimulationForm.tsx)
- [Kiểm soát cấu hình và vòng đời một lần chạy](../hooks/useSimulation.ts/README.md) · [`frontend/src/hooks/useSimulation.ts`](../../../../../frontend/src/hooks/useSimulation.ts)
- [Hiển thị bảng chỉ số cuối phiên của ba chính sách](../components/ControllerTable.tsx/README.md) · [`frontend/src/components/ControllerTable.tsx`](../../../../../frontend/src/components/ControllerTable.tsx)
- [Hiển thị lịch sử riêng và yêu cầu xóa](../components/HistoryPanel.tsx/README.md) · [`frontend/src/components/HistoryPanel.tsx`](../../../../../frontend/src/components/HistoryPanel.tsx)
- [Chọn chính sách và chạy từng bước mô phỏng](../../../backend/app/modules/simulation/domain/controllers.py/README.md) · [`backend/app/modules/simulation/domain/controllers.py`](../../../../../backend/app/modules/simulation/domain/controllers.py)
