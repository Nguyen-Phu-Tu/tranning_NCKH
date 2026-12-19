# usePlayback.ts — Điều khiển thời gian phát trên mảng frame

[`frontend/src/hooks/usePlayback.ts`](../../../../../../frontend/src/hooks/usePlayback.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`usePlayback(frames?)` trả frame tại index, length, playing, speed và các điều khiển. Mặc định index 0, dừng, tốc độ 1. Khi playing, effect hẹn setTimeout sau 1000/speed ms, giới hạn ở length−1 và dừng cuối. Cleanup hủy timer khi đổi trạng thái hoặc tháo component.

`toggle()` phát lại từ đầu nếu đã ở cuối. `pause` chỉ dừng. `reset()` dừng và đặt index=0. `seek` và `setSpeed` là setter. UI giới hạn tốc độ 1/2/4 và giá trị thanh tua. Không gửi HTTP.

**Vị trí trong mã**

[`usePlayback`](../../../../../../frontend/src/hooks/usePlayback.ts#L4) · [`toggle`](../../../../../../frontend/src/hooks/usePlayback.ts#L20) · [`reset`](../../../../../../frontend/src/hooks/usePlayback.ts#L25)

## Ví dụ và cách kiểm tra

Khi 4x, khoảng hẹn là 250 ms. Tua đến index 20 hiển thị bước 21 vì API đã chuyển số bước.

Theo dõi Network từ Play đến Reset, số POST mô phỏng phải giữ nguyên. Kéo tới cuối kiểm tra bước 200.

## Đọc cùng

- [Kiểm soát cấu hình và vòng đời một lần chạy](../useSimulation.ts/README.md) · [`frontend/src/hooks/useSimulation.ts`](../../../../../../frontend/src/hooks/useSimulation.ts)
- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx)
- [Ánh xạ kết quả mô phỏng và đọc thông tin AI](../../api/simulationApi.ts/README.md) · [`frontend/src/api/simulationApi.ts`](../../../../../../frontend/src/api/simulationApi.ts)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../backend/scripts/verify_ui.py)
