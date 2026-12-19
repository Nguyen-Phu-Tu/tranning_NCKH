# historyApi.ts — Đọc trang lịch sử và xóa lượt theo ID

[`frontend/src/api/historyApi.ts`](../../../../../../frontend/src/api/historyApi.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`pageSize` bằng 10. `getSimulationHistory(offset, signal)` gửi GET /simulations?limit=10&offset=… có Bearer, nhận PaginatedHistoryResponse. `deleteSimulationHistory(id, signal)` gửi DELETE /simulations/{id} có Bearer, trả void sau 204. Không truyền user_id.

useHistory phản ứng với thành công bằng tải lại trang. Lỗi 403 hoặc 404 cần hiển thị thay vì tự xóa dòng trên UI.

**Vị trí trong mã**

[`pageSize`](../../../../../../frontend/src/api/historyApi.ts#L4) · [`getSimulationHistory`](../../../../../../frontend/src/api/historyApi.ts#L6) · [`deleteSimulationHistory`](../../../../../../frontend/src/api/historyApi.ts#L10)

## Ví dụ và cách kiểm tra

Với 13 lượt, offset 10 trả 3 dòng cuối. ID bản ghi khác chỉ số dòng trong trang.

Xem Network lúc bấm Sau và lúc xóa, kiểm tra không cố parse JSON sau 204.

## Đọc cùng

- [Quản lý trang lịch sử và thứ tự phản hồi](../../hooks/useHistory.ts/README.md) · [`frontend/src/hooks/useHistory.ts`](../../../../../../frontend/src/hooks/useHistory.ts)
- [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../../services/httpClient.ts/README.md) · [`frontend/src/services/httpClient.ts`](../../../../../../frontend/src/services/httpClient.ts)
- [Mô tả các kiểu TypeScript trao đổi với API](../../types/simulation.ts/README.md) · [`frontend/src/types/simulation.ts`](../../../../../../frontend/src/types/simulation.ts)
- [Tiếp nhận mô phỏng, lịch sử và thông tin mô hình](../../../../gateway/src/modules/simulation/simulation.controller.ts/README.md) · [`gateway/src/modules/simulation/simulation.controller.ts`](../../../../../../gateway/src/modules/simulation/simulation.controller.ts)
