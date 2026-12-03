# Kiến trúc và luồng dữ liệu

```mermaid
flowchart LR
  UI[React, canvas, Chart.js] --> Client[API client]
  Client -->|HTTP JSON, Bearer JWT| Routes[FastAPI routes và schemas]
  Routes --> Auth[Xác thực tài khoản]
  Routes --> Service[Simulation service]
  Auth --> Repo[SQLAlchemy repositories]
  Service --> Repo
  Repo --> DB[(SQLite)]
  Service --> Sim[Controller, TrafficIntersectionEnv]
  Train[train_rl] --> Model[Bảng Q, metadata, curve]
  Model --> Sim
  Model --> Eval[evaluate_rl]
  Eval --> Sim
  Eval --> Results[CSV và JSON benchmark]
  Results --> Service
```

## Từ thao tác trên dashboard đến response

- **Tài khoản.** Frontend đăng ký bằng JSON rồi đăng nhập để lấy token. Repository kiểm tra tên/email và lưu bcrypt hash. Token mang user ID và hạn dùng. Với request riêng tư, FastAPI xác minh chữ ký, hạn và tài khoản trong DB. Backend lọc lịch sử theo ID này. Frontend lưu token trong localStorage, phục hồi phiên bằng `/auth/me` và xử lý 401 của phiên hiện tại.
- **Mô phỏng.** Route xác thực, schema kiểm tra lưu lượng, seed, số bước. Service tạo ba môi trường độc lập có cùng seed. Mỗi môi trường rút đúng bốn số ngẫu nhiên theo cùng thứ tự ở mỗi bước. Controller chỉ quyết định đèn. Service ghép frame Fixed-Time và RL theo bước, lưu thống kê cả ba controller cùng phiên bản model trong một giao dịch rồi trả về ID và frames. UI phát lại các frame nhận được.
- **Thực nghiệm.** Route giới hạn tổng khối lượng; service chạy `evaluate_scenario` trên mỗi seed với Fixed-Time, Rule-Based, Q-Learning. Nó ghép cặp kết quả theo seed, trả thống kê, bỏ frames và không tạo bản ghi lịch sử. Script offline dùng cùng hàm, thêm bảng Q cũ và nhiều kịch bản/horizon.
- **Benchmark công bố.** Endpoint đọc JSON trên đĩa và đối chiếu cấu hình với model đang phục vụ, bảy scenario, ba horizon, bốn controller và số seed từng nhóm. Dashboard lọc theo scenario/horizon. Tải CSV xuất các dòng đang xem. Chạy đánh giá ngắn từ CLI có thư mục riêng để số liệu thử không thay báo cáo công bố.
- **Nạp model.** `get_agent()` cache theo tiến trình, bảng NumPy chỉ đọc. Khi thiếu artifact hoặc sai các điều kiện tương thích, API trả 503 kèm lệnh tái tạo. Startup API và `/health` có thể thành công trước lần sử dụng model đầu tiên. Dùng `/model/info` và `/experiments/benchmark` để kiểm tra sẵn sàng cho demo.

## Phân công giữa các lớp

| Lớp | Trách nhiệm và nơi thay đổi |
|---|---|
| Controller HTTP, schemas | Định tuyến, kiểu dữ liệu, xác thực đầu vào/đầu ra. Xem các module auth và simulation. |
| Service | Điều phối một ca sử dụng, tính thống kê so sánh, giới hạn dữ liệu trả về và transaction. |
| Repository, models | Truy vấn SQLAlchemy, quyền sở hữu, sắp thứ tự và phân trang. |
| Domain controller | Chính sách quyết định hành động. Cả ba đều dùng cùng môi trường vật lý rời rạc và metrics. |
| Frontend | API client gửi token, áp dụng timeout 30 giây, hiển thị lỗi. Components dùng dữ liệu API và dịch nhãn/đơn vị cho người dùng. |

## Lưu trữ và vận hành

`users` sở hữu nhiều `simulation_runs`. Mỗi lượt lưu bốn lưu lượng, steps, seed, thời điểm UTC, các cột tóm tắt tương thích phiên bản đầu, model version và toàn bộ metrics JSON. Frame chỉ sống trong response tạo mô phỏng. Bản ghi cũ vẫn có tên, seed và kết quả ban đầu, trường phiên bản/metrics bổ sung là null.

Khi khởi động SQLite, lifespan mở transaction `BEGIN IMMEDIATE`, tạo bảng thiếu, kiểm tra cột và bổ sung hai cột cho schema cũ. Không cần xóa DB. Kiểm thử đọc lại cả tài khoản và lịch sử trước migration. Các request dùng session riêng. SQLite tuần tự hóa ghi, nên khi nhiều request đồng thời cần đọc cả đuôi latency ngoài P95.

Tách phần học và benchmark khỏi request tương tác giúp chạy demo bằng CPU thông thường, tái lập kết quả và truy ra model đã tạo một lượt. Giới hạn workload đồng bộ phù hợp cho một ngã tư và quy mô demo. [API](../API_CONTRACT.md) · [Bố cục thư mục và cấu hình](../README.md)
