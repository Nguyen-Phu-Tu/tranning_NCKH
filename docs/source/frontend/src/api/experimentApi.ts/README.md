# experimentApi.ts — Chuyển yêu cầu benchmark và thử nghiệm sang HTTP

[`frontend/src/api/experimentApi.ts`](../../../../../../frontend/src/api/experimentApi.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`getBenchmark(signal)` đọc GET /experiments/benchmark công khai thành Benchmark. `runExperiment(scenario, seed_count, steps, signal)` gửi POST /experiments có Bearer và trả ExperimentResult. Hàm không truyền start_seed nên server lấy 3000.

Client giữ tên trường dạng snake_case. Lỗi validation, xác thực, timeout hoặc hủy được hook xử lý khi promise bị từ chối.

**Vị trí trong mã**

[`getBenchmark`](../../../../../../frontend/src/api/experimentApi.ts#L4) · [`runExperiment`](../../../../../../frontend/src/api/experimentApi.ts#L8)

## Ví dụ và cách kiểm tra

asymmetric, 5 seed, 200 bước tạo tổng tải 3.000 bước điều khiển, trả ba dòng chính sách.

So request trong Network với config ở response và ba dòng của CSV tải về.

## Đọc cùng

- [Tách lựa chọn benchmark khỏi thực nghiệm riêng](../../hooks/useExperiments.ts/README.md) · [`frontend/src/hooks/useExperiments.ts`](../../../../../../frontend/src/hooks/useExperiments.ts)
- [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../../services/httpClient.ts/README.md) · [`frontend/src/services/httpClient.ts`](../../../../../../frontend/src/services/httpClient.ts)
- [Mô tả các kiểu TypeScript trao đổi với API](../../types/simulation.ts/README.md) · [`frontend/src/types/simulation.ts`](../../../../../../frontend/src/types/simulation.ts)
- [Tách đọc benchmark và chạy thực nghiệm](../../../../gateway/src/modules/experiments/experiments.controller.ts/README.md) · [`gateway/src/modules/experiments/experiments.controller.ts`](../../../../../../gateway/src/modules/experiments/experiments.controller.ts)
