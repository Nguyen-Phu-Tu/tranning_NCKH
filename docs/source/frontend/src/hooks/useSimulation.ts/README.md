# useSimulation.ts — Kiểm soát cấu hình và vòng đời một lần chạy

[`frontend/src/hooks/useSimulation.ts`](../../../../../../frontend/src/hooks/useSimulation.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`useSimulationConfig()` ở App giữ rates theo preset đầu, steps và seed mặc định là chuỗi 200 và 42. Tìm preset bằng so sánh đúng cả bốn hướng. `SimulationConfig` suy ra từ kiểu trả về.

`useSimulation(config,signedIn,showLogin,refreshHistory)` ở trang lấy playback từ run.frames, tải training riêng, hủy cả hai request khi tháo. `start(event)` preventDefault, bỏ submit trùng qua pending, mở đăng nhập cho khách và kiểm tra steps nguyên 50–500 cùng seed nguyên an toàn không âm.

Sau khi khóa busy và tạm dừng phát, hook gửi snapshot của rates và tên preset hoặc Tùy chỉnh. Thành công thì reset, setRun và refreshHistory. Lỗi hợp lệ vào runError, finally giải phóng pending. Kết quả bị hủy không được áp dụng.


```mermaid
flowchart TD
 A["start"] --> B{"Có phiên?"}
 B -->|Chưa| C["Mở đăng nhập"]
 B -->|Có| D["Kiểm tra và khóa submit"] --> E["runSimulation"] --> F["reset và setRun"] --> G["refreshHistory"]
```

**Vị trí trong mã**

[`useSimulationConfig`](../../../../../../frontend/src/hooks/useSimulation.ts#L8) · [`SimulationConfig`](../../../../../../frontend/src/hooks/useSimulation.ts#L16) · [`useSimulation`](../../../../../../frontend/src/hooks/useSimulation.ts#L18) · [`start`](../../../../../../frontend/src/hooks/useSimulation.ts#L41)

## Ví dụ và cách kiểm tra

Hai lần requestSubmit sát nhau trong bài test chỉ tạo một lượt. Nếu login giữa chừng, người dùng bấm chạy lại sau khi đăng nhập.

Theo chuỗi [Chạy mô phỏng](../../../../../WORKFLOW.md) và bài verify_ui. Xác nhận chỉ số frame trở về 0 sau khi chạy mới.

## Đọc cùng

- [Ghép layout, phiên và trang mô phỏng](../../App.tsx/README.md) · [`frontend/src/App.tsx`](../../../../../../frontend/src/App.tsx)
- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx)
- [Nhận kịch bản, lưu lượng và tham số trước submit](../../components/SimulationForm.tsx/README.md) · [`frontend/src/components/SimulationForm.tsx`](../../../../../../frontend/src/components/SimulationForm.tsx)
- [Ánh xạ kết quả mô phỏng và đọc thông tin AI](../../api/simulationApi.ts/README.md) · [`frontend/src/api/simulationApi.ts`](../../../../../../frontend/src/api/simulationApi.ts)
- [Điều khiển thời gian phát trên mảng frame](../usePlayback.ts/README.md) · [`frontend/src/hooks/usePlayback.ts`](../../../../../../frontend/src/hooks/usePlayback.ts)
- [Quản lý trang lịch sử và thứ tự phản hồi](../useHistory.ts/README.md) · [`frontend/src/hooks/useHistory.ts`](../../../../../../frontend/src/hooks/useHistory.ts)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../backend/scripts/verify_ui.py)
