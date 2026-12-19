# Cài đặt và chạy trên Windows

[Trang chính](../README.md) · [Kiến trúc](ARCHITECTURE.md) · [Kiểm thử](TESTING.md)

## Chuẩn bị lần đầu

Mở PowerShell ở gốc repository, nơi có ba thư mục `backend/`, `gateway/`, `frontend/`. Phiên kiểm chứng dùng Python 3.13.7, Node.js 26.13.1 và npm 11.20.0. Gateway khai báo Node.js >=22. Dùng tổ hợp đã kiểm chứng để chạy cùng phiên bản Vite và NestJS trong lockfile.

```powershell
py -3.13 -m venv backend\.venv
.\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
npm.cmd --prefix gateway ci
npm.cmd --prefix frontend ci
```

## Chạy lại từ ba terminal

Mỗi terminal bắt đầu tại thư mục gốc. Chờ FastAPI khỏe rồi mở gateway, sau đó mở frontend. Model và benchmark dùng artifact có sẵn.

**Terminal 1 · FastAPI**

```powershell
Set-Location .\backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

**Terminal 2 · NestJS**

```powershell
Set-Location .\gateway
npm.cmd run dev
```

**Terminal 3 · React**

```powershell
Set-Location .\frontend
npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Từ PowerShell khác, kiểm tra từng chặng trước khi mở dashboard.

```powershell
Invoke-RestMethod http://127.0.0.1:8000/health
Invoke-RestMethod http://127.0.0.1:3000/health
Invoke-RestMethod http://127.0.0.1:3000/api/v1/model/info | Select-Object model_version
```

Mở [dashboard](http://127.0.0.1:5173), đăng ký hoặc đăng nhập, chọn **Lệch Bắc–Nam**, 200 bước, seed 42. Chạy mô phỏng, thử Play/Pause và mở Lịch sử. Gateway kiểm tra được FastAPI khi `/health` của gateway trả thành công. Trang model kiểm tra thêm artifact mà backend đang đọc.

## Biến môi trường

| Tiến trình | Biến chính | Cách dùng |
|---|---|---|
| FastAPI | `DATABASE_URL`, `SECRET_KEY`, `APP_ENV`, `CORS_ORIGINS`, `MODEL_DIR` | Gán trong PowerShell trước khi mở Uvicorn. SQLite mặc định nằm trong thư mục làm việc của tiến trình. Khi `APP_ENV=production`, cấu hình đòi khóa riêng từ 32 ký tự và loại khóa phát triển. `MODEL_DIR` là đường dẫn tới bộ artifact đồng nhất. |
| NestJS | `PORT`, `FASTAPI_BASE_URL`, `CORS_ORIGINS`, `FASTAPI_TIMEOUT_MS` | Đặt trong shell hoặc `.env` trong thư mục gateway. Địa chỉ FastAPI mặc định là `http://127.0.0.1:8000`, không kèm prefix API. |
| Vite | `VITE_API_URL` | Đặt trong shell hoặc `.env` frontend, ví dụ `http://127.0.0.1:3000/api/v1`. Khởi động lại dev server hoặc build lại khi đổi URL. |

Đối chiếu [mẫu FastAPI](../backend/.env.example), [mẫu NestJS](../gateway/.env.example) và [mẫu Vite](../frontend/.env.example).

## Chẩn đoán khi demo

| Dấu hiệu | Chỗ kiểm tra |
|---|---|
| Cổng bận | Dùng `Get-NetTCPConnection -State Listen -LocalPort 8000,3000,5173` xem tiến trình giữ cổng. Nếu đổi cổng, cập nhật cả URL tầng gọi và CORS tương ứng. |
| Lỗi mạng hoặc CORS | Kiểm tra frontend thực sự gọi cổng gateway trong Network. So origin của trang với `CORS_ORIGINS` của gateway. Kiểm tra health của hai dịch vụ theo thứ tự trên. |
| 401 | Đăng nhập lại và kiểm tra request có header Bearer. Guard gọi FastAPI để xác nhận phiên; token hết hạn hoặc user không còn tồn tại đều khiến yêu cầu bị từ chối. |
| 422 | Đọc `error.details`. Ví dụ, mô phỏng chỉ nhận 50–500 bước, xác suất 0–1 và seed trong giới hạn mô tả ở hợp đồng. |
| 502 | Gateway gặp lỗi kết nối hoặc phản hồi upstream không đọc được. Kiểm tra health và `FASTAPI_BASE_URL`. |
| 503 | Kiểm tra model, metadata, đường học hoặc benchmark tùy endpoint lỗi. Đối chiếu thư mục artifact với bản cung cấp trong repository. |
| 504 | Gateway vượt thời gian chờ FastAPI. Kiểm tra log và kích thước bài chạy. Nếu POST bị timeout, kiểm tra lịch sử trước khi gửi lại vì phía Python có thể vẫn đang xử lý. |

[Hợp đồng lỗi](../API_CONTRACT.md#lỗi-và-cách-xử-lý) · [Luồng xử lý](WORKFLOW.md)
