# useHistory.ts — Quản lý trang lịch sử và thứ tự phản hồi

[`frontend/src/hooks/useHistory.ts`](../../../../../../frontend/src/hooks/useHistory.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`useHistory(signedIn)` tải trang đầu khi có phiên. `refreshHistory(offset=0)` hủy lần đọc trước, ghi requestedOffset, lấy trang rồi cập nhật historyOffset, historyTotal, history và historyError nếu signal còn hiệu lực. Trang trống sau xóa được điều hướng về offset cuối hợp lệ.

`remove(id)` dùng Map để chặn xóa lặp cùng ID, lưu danh sách deleting, gọi DELETE rồi làm mới offset mới nhất. Lỗi đi vào historyError. Cleanup hủy cả lần đọc và mọi thao tác xóa. Hủy phía trình duyệt không bảo đảm server chưa ghi.


```mermaid
flowchart TD
 A["refreshHistory"] --> B["Hủy lần đọc trước"] --> C["GET trang"] --> D{"Trang trống sau xóa?"}
 D -->|Có| E["Tính lại offset cuối"] --> A
 D -->|Không| F["Cập nhật danh sách"]
```

**Vị trí trong mã**

[`useHistory`](../../../../../../frontend/src/hooks/useHistory.ts#L6) · [`remove`](../../../../../../frontend/src/hooks/useHistory.ts#L45)

## Ví dụ và cách kiểm tra

Nếu đang ở offset 10 và xóa dòng thứ 11 duy nhất, lần đọc thấy total 10 nên quay về offset 0.

Chạy verify_ui, xem pager 1–10 và 11–13. Kiểm tra 204 được theo sau bằng một GET của trang.

## Đọc cùng

- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx)
- [Đọc trang lịch sử và xóa lượt theo ID](../../api/historyApi.ts/README.md) · [`frontend/src/api/historyApi.ts`](../../../../../../frontend/src/api/historyApi.ts)
- [Hiển thị lịch sử riêng và yêu cầu xóa](../../components/HistoryPanel.tsx/README.md) · [`frontend/src/components/HistoryPanel.tsx`](../../../../../../frontend/src/components/HistoryPanel.tsx)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../backend/scripts/verify_ui.py)
