# Kiến thức chung để hai người có thể đổi vai

[Phân công](WORK_DISTRIBUTION.md) · [Sơ đồ đầy đủ](../ARCHITECTURE.md) · [Hợp đồng HTTP](../../API_CONTRACT.md) · [Giải thích Q-Learning](../AI_INFERENCE.md)

## Một phút giải thích hệ thống

“Mục tiêu là giảm số giây một xe phải chờ tại một ngã tư giả lập. Nhóm cho ba cách điều khiển gặp cùng chuỗi xe. Đèn hẹn giờ chia xanh đều, Rule-Based so độ dài hai hàng, còn Q-Learning tra điểm đã học cho hai lựa chọn giữ hoặc đổi. Nhóm đo cả số xe qua, thời gian chờ và số xe bị loại khi hàng đầy.”

```mermaid
sequenceDiagram
    participant R as React
    participant G as NestJS
    participant P as FastAPI
    participant D as SQLite
    R->>G: POST /api/v1/simulations với Bearer
    G->>P: Guard gọi GET /api/v1/auth/me
    P->>D: Tìm user theo JWT
    P-->>G: Hồ sơ hợp lệ
    G->>P: Sau khi kiểm tra DTO, chuyển POST
    P->>P: Xác thực lại, chạy ba chính sách và ghép frame
    P->>D: Ghi lượt chạy, lấy ID và commit
    P-->>G: 201 và kết quả
    G-->>R: 201 và JSON
    R->>R: Đổi step từ 0 lên 1, cập nhật state
    R->>G: GET lịch sử riêng, cũng qua Guard
```

Đây là đường thành công. Xem [workflow có nhánh lỗi và login](../WORKFLOW.md). Cây component mô tả màn hình. Trình tự HTTP bắt đầu từ sự kiện submit. Hook gọi API trực tiếp; HTTP client nằm trong thư mục services. Repository ở Python. Trong bản hiện tại, `useSimulation.start` quản lý lượt chạy và `httpClient.request` gửi tới cổng 3000. Khi dùng tài liệu cũ, thay chỉ dẫn tìm `App.tsx.start` hoặc `apiClient.ts` bằng hai vị trí này. [Hook](../../frontend/src/hooks/useSimulation.ts) · [HTTP client](../../frontend/src/services/httpClient.ts)

## Ba mốc cần chứng minh

- **Học trước.** Mỗi giây thử hành động hợp lệ, trừ một điểm mỗi xe còn chờ và hai điểm khi bắt đầu đổi. Cập nhật một ô dựa trên điểm đó cùng ước lượng ở bước tiếp. Cấu hình được chọn lưu bảng của ván 800 trong 1.600 ván. Khi chạy web, bảng chỉ đọc. [Thông tin model](../../backend/app/modules/simulation/domain/model_metadata.json)
- **Một lượt cụ thể.** Giai đoạn 2 đã xác minh 200 bước, seed 42, xác suất Bắc/Nam 0,45 mỗi hướng và Đông/Tây 0,10 mỗi hướng. Có 218 xe tới, Fixed-Time 10,35, Rule-Based 4,46 và Q 4,33 giây/xe. Mức giảm 58,16% lấy Fixed làm mốc. Ở bước 21 trên UI, cả hai khung có 2 xe Bắc và 3 xe Nam. Đông–Tây bên Fixed còn xanh, bên Q đã vàng. [Kiểm thử](../TESTING.md) · [Demo](../DEFENSE_GUIDE.md)
- **Nhiều lượt.** Ở 200 bước, 30 seed, Q giảm 66,07% so với Fixed khi lệch Bắc–Nam nhưng tăng 20,11% ở cao điểm đều. Khi quá tải, tỷ lệ loại của Q khoảng 1,09%, còn tỷ lệ loại của Fixed khoảng 0,039%. Trình bày cả hai giá trị tuyệt đối khi so. [Bảng báo cáo](../../backend/results/evaluation_summary.csv)

Ưu điểm là tái hiện được tình huống, tra được điểm và kiểm tra cùng đầu vào. Giới hạn gồm một nút giao, xe sinh theo xác suất cố định trong từng kịch bản, tối đa một xe mỗi hướng mỗi giây và hàng 50 xe mỗi hướng. Mô phỏng chưa cung cấp bằng chứng cho một nút giao thực tế có người đi bộ, rẽ trái hoặc nhiều làn.

## Khởi động khi tập

Dùng [hướng dẫn cài lần đầu](../INSTALLATION.md) và [cách tách DB kiểm thử](../TESTING.md). Mỗi khối bên dưới chạy ở một terminal riêng từ gốc. Lệnh đầu dùng database tạm mới trong phiên PowerShell để luyện demo.

```powershell
Set-Location backend
$practiceDb = Join-Path ([IO.Path]::GetTempPath()) ("traffic-practice-" + [guid]::NewGuid().ToString("N") + ".db")
$env:DATABASE_URL = "sqlite:///" + $practiceDb.Replace('\','/')
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

```powershell
npm.cmd --prefix gateway run dev
```

```powershell
npm.cmd --prefix frontend run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Kiểm tra lần lượt [Python](http://127.0.0.1:8000/health), [gateway](http://127.0.0.1:3000/health), [model](http://127.0.0.1:3000/api/v1/model/info) và [web](http://127.0.0.1:5173). Dùng tài khoản tập mới. Không trình chiếu token hoặc mật khẩu. Dừng bằng Ctrl+C. File SQLite tạm do lệnh thủ công tạo còn trên máy sau khi dừng.

## 15 câu hỏi chéo

TV1 trả lời các câu về web và TV2 trả lời các câu về AI trước. Bạn phụ trách kiểm tra lại bằng mã.

| Câu | Ý cần nói | Bằng chứng |
|---|---|---|
| 1. Ai giữ cấu hình khi phiên thay đổi? | App giữ config trên page có key theo phiên. | [frontend/src/App.tsx](../../frontend/src/App.tsx) · `App` |
| 2. Bấm Chạy lúc chưa đăng nhập? | Hook mở login rồi dừng submit. | [frontend/src/hooks/useSimulation.ts](../../frontend/src/hooks/useSimulation.ts) · `useSimulation` |
| 3. Tầng nào đọc lỗi HTTP trên web? | Client đọc text, phân tích JSON và kiểm tra response.ok. | [frontend/src/services/httpClient.ts](../../frontend/src/services/httpClient.ts) · `request` |
| 4. Ai kiểm tra phiên ở gateway? | Guard gọi me, Python xác minh chữ ký và hạn. | [gateway/src/common/guards/auth.guard.ts](../../gateway/src/common/guards/auth.guard.ts) · `AuthGuard.canActivate` |
| 5. Tại sao có thể nhận 422 trước khi chạy AI? | DTO sai bị chặn trước controller. | [gateway/src/common/validation.ts](../../gateway/src/common/validation.ts) · `validationPipe` |
| 6. Nếu FastAPI mất kết nối? | Gateway có thể trả 502. Nếu gateway tắt thì trình duyệt báo lỗi mạng. | [gateway/src/infrastructure/fastapi.client.ts](../../gateway/src/infrastructure/fastapi.client.ts) · `FastApiClient.send` |
| 7. Ai quyết định người sở hữu lịch sử? | Controller đưa user.id đã xác thực xuống service. | [backend/app/modules/simulation/service.py](../../backend/app/modules/simulation/service.py) · `run_simulation` |
| 8. Ai commit? | Repository flush lấy ID, service commit. | [backend/app/modules/simulation/repository.py](../../backend/app/modules/simulation/repository.py) · `create` |
| 9. Có phát lại từ lịch sử sau reload không? | Playback cần frames của lượt vừa chạy. Lịch sử giữ số liệu tổng hợp. | [frontend/src/hooks/usePlayback.ts](../../frontend/src/hooks/usePlayback.ts) · `usePlayback` |
| 10. Sao cùng seed mà hàng chờ khác? | Xe đến giống nhau, hành động thay đổi số xe được phục vụ. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `step` |
| 11. Nếu đèn mới xanh ba giây? | Chỉ được giữ vì chưa đủ năm giây. | [backend/app/modules/simulation/domain/controllers.py](../../backend/app/modules/simulation/domain/controllers.py) · `greedy` |
| 12. Giữ và đổi có điểm nào để so? | Hai ô Q cùng hàng trạng thái, được cập nhật khi học. | [backend/scripts/train_rl.py](../../backend/scripts/train_rl.py) · `train` |
| 13. Web chạy nhiều có đổi Q không? | Agent dùng lại bảng chỉ đọc. | [backend/app/modules/simulation/domain/q_agent.py](../../backend/app/modules/simulation/domain/q_agent.py) · `get_agent` |
| 14. Một lượt tốt chứng minh điều gì? | Kết quả cho đúng chuỗi đó. Kiểm tra nhiều cặp seed để đánh giá tính ổn định. | [backend/app/modules/simulation/domain/evaluation.py](../../backend/app/modules/simulation/domain/evaluation.py) · `evaluate_scenario` |
| 15. Vì sao xem thêm drop_rate? | Xe bị loại không tham gia mẫu số thời gian chờ. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `get_metrics` |
