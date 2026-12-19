# Kiểm thử với database tạm

[Trang chính](../README.md) · [Cài đặt](INSTALLATION.md) · [Mục lục mã nguồn](SOURCE_CODE_INDEX.md)

## Kiểm tra từng tầng

Từ thư mục gốc, dùng môi trường đã cài và chạy các lệnh tương ứng.

```powershell
npm.cmd --prefix frontend run lint
npm.cmd --prefix frontend run build
npm.cmd --prefix gateway run lint
npm.cmd --prefix gateway test
.\backend\.venv\Scripts\python.exe -m pytest -q -p no:cacheprovider backend\tests
```

- Frontend kiểm tra lint, kiểu TypeScript và đóng gói Vite. Gateway test biên dịch trước, mở upstream HTTP tạm rồi kiểm tra guard, pipe, chuyển tiếp request ID, lỗi kết nối và timeout. [Gateway tests](source/gateway/test/gateway.test.cjs/README.md)
- Python kiểm tra quy tắc môi trường, model, API và giao dịch. Fixture API thay engine/dependency bằng SQLite trong thư mục tạm. Bài kiểm tra nâng cấp schema tự dựng database cũ. [Backend tests](../backend/tests/README.md)

## Chạy xuyên suốt qua trình duyệt

Script dùng Playwright Python và Chrome. Cài Playwright vào môi trường kiểm thử nếu còn thiếu. Chuẩn bị bản build của frontend và gateway, để trống các cổng 5173, 3000, 8000. Khi cần giữ worktree sạch, build và chạy trên bản sao ngoài repository gồm mã ứng dụng và artifact đã có.

```powershell
npm.cmd --prefix frontend run build
npm.cmd --prefix gateway run build
Set-Location .\backend
.\.venv\Scripts\python.exe -m scripts.verify_ui
```

Script khởi động các dịch vụ, trỏ FastAPI vào SQLite trong `TemporaryDirectory`, dùng phiên trình duyệt riêng, rồi tự dừng dịch vụ. Chế độ mặc định phục vụ `frontend/dist`; tùy chọn `--dev` dùng Vite. Chỉ dùng `--baseline` nếu có JSON đối chiếu hợp lệ. `verify_gateway` được gọi trong luồng này để so phản hồi qua hai đường HTTP, gồm auth, mô phỏng, lịch sử và thực nghiệm. Chờ dòng `Browser flow passed` và exit code 0. [Mã verify_ui.py](../backend/scripts/verify_ui.py) · [Mã verify_gateway.py](../backend/scripts/verify_gateway.py)

Khi thử bằng tay, dùng một database riêng cho các thao tác ghi. Chạy FastAPI từ `backend/` với `DATABASE_URL` trỏ tới một file SQLite mới trong thư mục tạm, rồi khởi động gateway và frontend như hướng dẫn cài đặt. Kiểm tra login → POST mô phỏng 201 → `metrics`, `frames` → lịch sử → Play/Pause. Mở Network để kiểm tra `frames[0].step = 0` và giao diện hiển thị Bước 1.

## Kết quả đã thực thi ở Giai đoạn 2

| Kiểm tra | Kết quả |
|---|---|
| Frontend lint và build | PASS trên bản sao cô lập |
| Gateway lint và test | PASS, build và 8 test |
| Backend pytest | PASS, 31 test; cảnh báo deprecation của Starlette TestClient liên quan đến httpx |
| UI bản build và đối chiếu API | PASS, Chrome qua React → NestJS → FastAPI với SQLite tạm. Kiểm tra đăng nhập, tạo lượt chạy, phát lại, lịch sử, thực nghiệm và các ca lỗi/đổi phiên. |
| Ca seed 42 | PASS, chạy domain với model có sẵn. 218 lượt xe đến; chờ trung bình Fixed-Time 10,35, Rule-Based 4,46 và Q-Learning 4,33 giây/xe. Q giảm 58,16%. |
| k6 | Chưa chạy trong đợt bàn giao. Script có bài tải cho mô phỏng và thực nghiệm, cần dùng dịch vụ với database riêng. |

Ca seed 42 đánh giá một chuỗi xe. [Số liệu benchmark nhiều seed và cách đọc](AI_INFERENCE.md#đọc-số-liệu-mà-không-nhầm).
