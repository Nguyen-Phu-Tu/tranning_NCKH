# SimulationForm.tsx — Nhận kịch bản, lưu lượng và tham số trước submit

[`frontend/src/components/SimulationForm.tsx`](../../../../../../frontend/src/components/SimulationForm.tsx) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`SimulationForm({config,busy,runError,start})` là form có điều khiển. Chọn preset thay đồng thời bốn rates. Khi không khớp preset, hiển thị Tùy chỉnh. `FlowField({direction,value,onChange})` dùng biểu tượng và nhãn theo hướng. Slider 0–1 bước 0,01 cập nhật bản sao của rates.

Steps và seed lưu dạng chuỗi để có thể xóa nội dung trước khi nhập. Form dùng noValidate, nên `start` kiểm tra lại số nguyên và giới hạn. busy khóa fieldset, runError hiện dưới dạng cảnh báo.

**Vị trí trong mã**

[`arrows`](../../../../../../frontend/src/components/SimulationForm.tsx#L7) · [`FlowField`](../../../../../../frontend/src/components/SimulationForm.tsx#L9) · [`Props`](../../../../../../frontend/src/components/SimulationForm.tsx#L20) · [`SimulationForm`](../../../../../../frontend/src/components/SimulationForm.tsx#L22)

## Ví dụ và cách kiểm tra

Từ mặc định 0,25, tăng Bắc thêm một nấc thành 0,26 chuyển sang Tùy chỉnh. Chọn lại Lệch Bắc – Nam sẽ khôi phục bốn giá trị đặt sẵn.

Nhập 49 bước hoặc seed âm và kiểm tra có thông báo, không có POST. Sau đó chọn cấu hình hợp lệ.

## Đọc cùng

- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx)
- [Kiểm soát cấu hình và vòng đời một lần chạy](../../hooks/useSimulation.ts/README.md) · [`frontend/src/hooks/useSimulation.ts`](../../../../../../frontend/src/hooks/useSimulation.ts)
- [Định nghĩa preset, thứ tự hướng và định dạng hiển thị](../../traffic.ts/README.md) · [`frontend/src/traffic.ts`](../../../../../../frontend/src/traffic.ts)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../backend/scripts/verify_ui.py)
