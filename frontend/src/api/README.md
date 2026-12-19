# Các API theo tính năng

[Trang chính](../../../README.md) · [Mục lục](../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../docs/INSTALLATION.md) · [Kiểm thử](../../../docs/TESTING.md)

Mỗi hàm nhận AbortSignal và trả promise. Chỉ lớp HTTP chung đọc biến VITE_API_URL trong [`frontend/.env.example`](../../.env.example). Hai API mô phỏng và lịch sử nhận hình dạng dữ liệu khác nhau. Xem [hợp đồng HTTP](../../../API_CONTRACT.md).

## Đọc mã

- [`frontend/src/api/authApi.ts`](authApi.ts) — [Gọi ba API xác thực từ trình duyệt](../../../docs/source/frontend/src/api/authApi.ts/README.md)
- [`frontend/src/api/experimentApi.ts`](experimentApi.ts) — [Chuyển yêu cầu benchmark và thử nghiệm sang HTTP](../../../docs/source/frontend/src/api/experimentApi.ts/README.md)
- [`frontend/src/api/historyApi.ts`](historyApi.ts) — [Đọc trang lịch sử và xóa lượt theo ID](../../../docs/source/frontend/src/api/historyApi.ts/README.md)
- [`frontend/src/api/simulationApi.ts`](simulationApi.ts) — [Ánh xạ kết quả mô phỏng và đọc thông tin AI](../../../docs/source/frontend/src/api/simulationApi.ts/README.md)
- [`frontend/src/services/httpClient.ts`](../services/httpClient.ts) — [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../../../docs/source/frontend/src/services/httpClient.ts/README.md)
- [`frontend/src/types/simulation.ts`](../types/simulation.ts) — [Mô tả các kiểu TypeScript trao đổi với API](../../../docs/source/frontend/src/types/simulation.ts/README.md)
