# Đường cơ sở trước nâng cấp

Commit `1dce5f4eca8d56eec0bc6266b2f7c3b27cb07fa1` chứa toàn bộ code và artifact nguyên bản. Bản sao bảng ở `backend/results/legacy_q_table.npy`, SHA-256 `fdfff4ff721024b837608f119d54f85eaf98ce361482c316420082a489dcc67e`. Tệp tổng hợp môi trường chưa được theo dõi thuộc người dùng.

React/Vite gọi FastAPI qua JWT. Service gọi domain NumPy, repository ghi SQLite. API và UI có đăng ký, đăng nhập, phát lại frame, biểu đồ training và lịch sử. Trong venv Python 3.13.7, pip check sạch, 9 test đạt (gồm khởi động lifespan và E2E), một cảnh báo TestClient/httpx. Node 26.13.1, npm 11.20.0, build thành công. Lint cảnh báo cập nhật state trong effect playback.

Thử nghiệm ban đầu dùng 30 seed 2000–2029, 200 bước và cặp controller trên cùng chuỗi đến. CSV lưu đủ 420 lượt. Thời gian chờ trung bình (bước/xe):

| Kịch bản | Fixed 15 | Q cũ |
|---|---:|---:|
| Low |5.718|5.585|
| Normal |7.014|5.761|
| Peak |10.135|19.290|
| NS |11.136|4.329|
| EW |13.277|11.221|
| Asymmetric |12.232|13.044|
| Overload |29.963|35.911|

Mô hình 512×2 dùng cùng state khi vàng và xanh, không biết có được đổi pha, bỏ lượt đến khi đầy và cho phép giữ xanh vô hạn. Đường học 100 điểm chỉ đo khi còn exploration. Một seed lệch Bắc–Nam không đại diện cho toàn bộ phân phối. Kế hoạch là kiểm kê xe, giới hạn và mask hành động, chọn model và chu kỳ fixed trên validation, khóa cấu hình trước benchmark cuối, rồi tích hợp API/UI và kiểm tra lại cả hệ thống.
