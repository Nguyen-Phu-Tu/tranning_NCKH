# Tài khoản trên gateway

[Trang chính](../../../../README.md) · [Mục lục](../../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../../docs/INSTALLATION.md) · [Kiểm thử](../../../../docs/TESTING.md)

POST register và login đi qua DTO rồi service. GET me dùng hồ sơ từ Guard. Python giữ khóa ký và thông tin tài khoản. TypeScript cần metadata decorator từ [`gateway/tsconfig.json`](../../../tsconfig.json).

## Đọc mã

- [`gateway/src/modules/auth/auth.module.ts`](auth.module.ts) — [Kết nối controller và service xác thực](../../../../docs/source/gateway/src/modules/auth/auth.module.ts/README.md)
- [`gateway/src/modules/auth/auth.controller.ts`](auth.controller.ts) — [Định tuyến tài khoản tại gateway](../../../../docs/source/gateway/src/modules/auth/auth.controller.ts/README.md)
- [`gateway/src/modules/auth/auth.dto.ts`](auth.dto.ts) — [Kiểm tra form đăng ký và đăng nhập tại gateway](../../../../docs/source/gateway/src/modules/auth/auth.dto.ts/README.md)
- [`gateway/src/modules/auth/auth.service.ts`](auth.service.ts) — [Chuyển nghiệp vụ tài khoản sang Python](../../../../docs/source/gateway/src/modules/auth/auth.service.ts/README.md)
