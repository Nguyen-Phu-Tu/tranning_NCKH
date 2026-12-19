# tsconfig.app.json — Kiểm tra kiểu cho mã chạy trong trình duyệt

[`frontend/tsconfig.app.json`](../../../../frontend/tsconfig.app.json) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

tsconfig.app.json bao phủ src, target ES2023, DOM, vite/client, module esnext, bundler và jsx react-jsx. noEmit giao việc đóng gói cho Vite. noUnusedLocals, noUnusedParameters và erasableSyntaxOnly giới hạn cách viết mã. Cache tsc nằm trong node_modules/.tmp.

## Ví dụ và cách kiểm tra

import.meta.env.VITE_API_URL nhận kiểu môi trường từ vite/client. Các kiểu dùng import type để phù hợp verbatimModuleSyntax.

Chạy npm.cmd run typecheck và xem lỗi nằm trong src hay vite.config.ts để xác định project.

## Đọc cùng

- [Nối hai project TypeScript frontend](../tsconfig.json/README.md) · [`frontend/tsconfig.json`](../../../../frontend/tsconfig.json)
- [Thực hiện fetch, giải mã body và bảo vệ phiên mới](../src/services/httpClient.ts/README.md) · [`frontend/src/services/httpClient.ts`](../../../../frontend/src/services/httpClient.ts)
- [Mô tả các kiểu TypeScript trao đổi với API](../src/types/simulation.ts/README.md) · [`frontend/src/types/simulation.ts`](../../../../frontend/src/types/simulation.ts)
