# .gitignore — Loại bản build và biến riêng của gateway

[`gateway/.gitignore`](../../../../gateway/.gitignore) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

Git bỏ qua node_modules/, dist/, .env và .env.local trong cây gateway. .env.example và package-lock.json vẫn có thể đưa vào kho. Quy tắc không ngăn nội dung nhạy cảm đã được theo dõi từ trước.

## Ví dụ và cách kiểm tra

gateway/dist/main.js được tạo bởi build, còn entry point cần đọc là gateway/src/main.ts.

Chạy `git check-ignore -v gateway/dist/main.js` từ gốc. So với git status của file mẫu.

## Đọc cùng

- [Quy tắc bỏ qua tệp cục bộ ở gốc](../../.gitignore/README.md) · [`.gitignore`](../../../../.gitignore)
- [Mẫu biến môi trường của gateway](../.env.example/README.md) · [`gateway/.env.example`](../../../../gateway/.env.example)
- [Khởi động NestJS và bật middleware, CORS, pipe](../src/main.ts/README.md) · [`gateway/src/main.ts`](../../../../gateway/src/main.ts)
