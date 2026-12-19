# Kiểm tra kết nối

[Trang chính](../../../../README.md) · [Mục lục](../../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../../docs/INSTALLATION.md) · [Kiểm thử](../../../../docs/TESTING.md)

Controller nằm cùng HealthModule. GET /health không dùng /api/v1. Dùng địa chỉ nội bộ trong [`gateway/.env.example`](../../../.env.example) và không mở kết nối DB tại Nest.

## Đọc mã

- [`gateway/src/modules/health/health.module.ts`](health.module.ts) — [Kiểm tra đường truyền gateway tới FastAPI](../../../../docs/source/gateway/src/modules/health/health.module.ts/README.md)
