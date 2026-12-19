# .gitignore — Quy tắc bỏ qua tệp cục bộ ở gốc

[`.gitignore`](../../../.gitignore) · [Mục lục mã nguồn](../../SOURCE_CODE_INDEX.md) · Cấu hình

Git đọc quy tắc cho môi trường Python, cache pytest, SQLite, WAL/SHM, .env của backend và frontend, node_modules và dist của frontend. Gateway có file riêng. Quy tắc không tự bỏ theo dõi file đã commit.

## Ví dụ và cách kiểm tra

backend/traffic.db và backend/.venv nằm ngoài danh sách nguồn. Tên venv không có dấu chấm không được quy tắc .venv bao phủ.

Dùng `git check-ignore -v backend/traffic.db` và kiểm tra git status trước khi chia sẻ.

## Đọc cùng

- [Loại đầu ra và thiết lập IDE của frontend khỏi Git](../frontend/.gitignore/README.md) · [`frontend/.gitignore`](../../../frontend/.gitignore)
- [Loại bản build và biến riêng của gateway](../gateway/.gitignore/README.md) · [`gateway/.gitignore`](../../../gateway/.gitignore)
