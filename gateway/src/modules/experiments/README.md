# Thực nghiệm trên gateway

[Trang chính](../../../../README.md) · [Mục lục](../../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../../docs/INSTALLATION.md) · [Kiểm thử](../../../../docs/TESTING.md)

Benchmark công khai dùng dữ liệu đã tính. POST có Bearer và giới hạn tích 18.000. Timeout được đọc từ [`gateway/.env.example`](../../../.env.example).

## Đọc mã

- [`gateway/src/modules/experiments/experiments.module.ts`](experiments.module.ts) — [Đăng ký nhóm endpoint nghiên cứu tại NestJS](../../../../docs/source/gateway/src/modules/experiments/experiments.module.ts/README.md)
- [`gateway/src/modules/experiments/experiments.controller.ts`](experiments.controller.ts) — [Tách đọc benchmark và chạy thực nghiệm](../../../../docs/source/gateway/src/modules/experiments/experiments.controller.ts/README.md)
- [`gateway/src/modules/experiments/experiments.dto.ts`](experiments.dto.ts) — [Giới hạn cấu hình và tổng tải thực nghiệm](../../../../docs/source/gateway/src/modules/experiments/experiments.dto.ts/README.md)
- [`gateway/src/modules/experiments/experiments.service.ts`](experiments.service.ts) — [Gửi yêu cầu đánh giá tới FastAPI](../../../../docs/source/gateway/src/modules/experiments/experiments.service.ts/README.md)
