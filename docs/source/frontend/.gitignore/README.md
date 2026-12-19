# .gitignore — Loại đầu ra và thiết lập IDE của frontend khỏi Git

[`frontend/.gitignore`](../../../../frontend/.gitignore) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

Git áp dụng trong cây frontend cho log, node_modules, dist, dist-ssr, *.local và phần lớn cấu hình trình soạn thảo. Ngoại lệ cho phép .vscode/extensions.json. Quy tắc .env cơ bản ở file gốc.

## Ví dụ và cách kiểm tra

Sau Vite build, frontend/dist/index.html không phải mã HTML đầu vào của nhóm.

Dùng `git check-ignore -v frontend/dist/index.html` ở gốc và đối chiếu frontend/index.html được theo dõi.

## Đọc cùng

- [Quy tắc bỏ qua tệp cục bộ ở gốc](../../.gitignore/README.md) · [`.gitignore`](../../../../.gitignore)
- [Cung cấp trang HTML mà Vite phục vụ](../index.html/README.md) · [`frontend/index.html`](../../../../frontend/index.html)
- [Khai báo lệnh và thư viện của dashboard](../package.json/README.md) · [`frontend/package.json`](../../../../frontend/package.json)
