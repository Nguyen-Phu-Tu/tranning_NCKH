# Smart Traffic Light Control

**[Mục lục mã nguồn](docs/SOURCE_CODE_INDEX.md)** · [Cài đặt Windows](docs/INSTALLATION.md) · [Luồng xử lý](docs/WORKFLOW.md) · [Hướng dẫn bảo vệ](docs/DEFENSE_GUIDE.md)

Dự án mô phỏng một ngã tư bốn hướng để so sánh **Fixed-Time, Rule-Based và Tabular Q-Learning** trên cùng chuỗi xe đến. Mỗi giây, mô hình quyết định giữ hoặc đổi pha. Dashboard hiển thị hai ngã tư, số liệu của ba chính sách, biểu đồ và lịch sử riêng theo tài khoản.

| Thư mục | Trách nhiệm | Địa chỉ mặc định |
|---|---|---|
| [frontend](frontend/README.md) | React, TypeScript, Vite, Canvas 2D và Chart.js | http://127.0.0.1:5173 |
| [gateway](gateway/README.md) | NestJS trên Express, kiểm tra DTO và gọi API nội bộ | http://127.0.0.1:3000/health |
| [backend](backend/README.md) | FastAPI, NumPy, SQLAlchemy, SQLite và JWT | http://127.0.0.1:8000/health |
| [docs](docs/SOURCE_CODE_INDEX.md) | Tra cứu từng file và tài liệu chung | Markdown trong kho mã |

## Chạy nhanh trên Windows

Mở PowerShell ở thư mục gốc repository chứa cả ba ứng dụng `backend/`, `gateway/` và `frontend/`. Cài lần đầu với Python 3.13 và Node.js phù hợp theo [hướng dẫn cài đặt](docs/INSTALLATION.md). Nếu đã có môi trường hoạt động, bỏ qua khối cài đặt.

```powershell
py -3.13 -m venv backend\.venv
.\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
npm.cmd --prefix gateway ci
npm.cmd --prefix frontend ci
```

Mỗi terminal dưới đây bắt đầu riêng tại gốc. Chờ dịch vụ trước sẵn sàng rồi mở dịch vụ sau.

**Terminal 1 · FastAPI**

```powershell
Set-Location .\backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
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

Mở [dashboard](http://127.0.0.1:5173). Khách có thể xem thông tin AI và benchmark. Đăng ký hoặc đăng nhập, chọn **Lệch Bắc – Nam**, 200 bước, seed 42 và bấm **Chạy mô phỏng so sánh**. Đợi xuất hiện bước 1/200, thử Play rồi mở Lịch sử. Lượt thành công được lưu vào SQLite của phiên chạy. Nếu cần kiểm thử tách biệt, dùng [script với DB tạm](docs/TESTING.md).

## Đọc theo mục tiêu

- [Kiến trúc và cây giao diện](docs/ARCHITECTURE.md) giải thích trách nhiệm của hai dịch vụ và vị trí Repository.
- [Workflow](docs/WORKFLOW.md) lần theo nút chạy từ React đến SQLite rồi trở lại, kèm bảng đối chiếu với giảng viên.
- [Hợp đồng API](API_CONTRACT.md) mô tả 11 thao tác, quyền, ràng buộc và JSON.
- [AI và dữ liệu thực nghiệm](docs/AI_INFERENCE.md) giải thích cách tính state, reward, seed và giới hạn khi diễn giải kết quả.
- [Kiểm thử](docs/TESTING.md) tách lệnh có thể chạy khỏi số liệu đã kiểm tra.
- [Kịch bản bảo vệ](docs/DEFENSE_GUIDE.md) có demo bốn phút và câu hỏi kèm vị trí mở mã.

Không cần huấn luyện lại để chạy web. Bảng Q cung cấp sẵn được kiểm tra trước khi đọc. Đây là mô phỏng với xe đến ngẫu nhiên theo xác suất, chưa kết nối cảm biến đường phố.
