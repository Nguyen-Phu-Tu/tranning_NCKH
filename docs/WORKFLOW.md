# Từ nút Chạy mô phỏng đến kết quả

[Trang chính](../README.md) · [Kiến trúc](ARCHITECTURE.md) · [Hợp đồng API](../API_CONTRACT.md) · [Mục lục](SOURCE_CODE_INDEX.md)

## Một POST thành công

Điều kiện là tài khoản đã đăng nhập, form hợp lệ và model sẵn sàng. Một request từ React tạo **hai lần gọi nội bộ** trước khi phản hồi. GET hồ sơ xác minh phiên trước khi Nest kiểm tra DTO. Sau POST thành công, hook tải lại lịch sử bằng một request riêng với ID mới.

```mermaid
sequenceDiagram
    actor U as Người dùng
    participant F as Form và hook React
    participant H as simulationApi và httpClient
    participant N as NestJS
    participant C as FastApiClient
    participant P as FastAPI
    participant D as Domain
    participant R as Repository và SQLite
    U->>F: Submit
    F->>F: start kiểm tra phiên, khóa và tạm dừng
    F->>H: runSimulation(body, signal)
    H->>N: POST /api/v1/simulations và Bearer
    N->>N: LoggerMiddleware, AuthGuard
    N->>C: Xác minh Bearer
    C->>P: GET /api/v1/auth/me
    P->>R: Tìm user theo sub sau kiểm tra JWT
    R-->>P: User
    P-->>C: 200 UserResponse
    C-->>N: req.profile
    N->>N: Interceptor vào, pipe, create, service
    N->>C: post với DTO
    C->>P: POST /api/v1/simulations cùng Request ID
    P->>P: Depends xác minh lại, Pydantic, create_simulation
    P->>D: run_simulation gọi simulate cho fixed, rule, rl
    D-->>P: 3 bộ metrics và 2 chuỗi frame
    P->>R: create, add và flush
    R-->>P: SimulationRun có id
    P->>P: Dựng SimulationRunResponse
    P->>R: db.commit()
    R-->>P: Giao dịch hoàn tất
    P-->>C: 201 JSON nội bộ
    C-->>N: Service trả controller, interceptor ra
    N-->>H: HTTP 201, không bọc thêm data
    H->>H: Đọc body, xét status, cộng 1 vào step
    H-->>F: Run đã ghép tên và lưu lượng
    F->>F: reset, setRun, refreshHistory
    F->>H: GET trang lịch sử đầu tiên
    H->>N: GET /api/v1/simulations?limit=10&offset=0
    Note over N,P: GET lịch sử cũng qua Guard và FastAPI
    N-->>H: 200 trang của chủ sở hữu
    H-->>F: Cập nhật danh sách nếu còn hiệu lực
    F-->>U: Hai ngã tư, bảng ba chính sách, lịch sử
```

React có thể hiển thị kết quả trước khi GET lịch sử hoàn tất. Nếu chỉ GET thất bại thì historyError hiện riêng. Không cần gửi lại POST.

## Đối chiếu với quy trình của giảng viên

**Đã có** nghĩa là thành phần đang chạy. **Tương đương** chỉ phần được thực hiện tại ranh giới hoặc tầng khác. **Không áp dụng** là bước tùy chọn không có nghiệp vụ riêng. **Chưa có** dành cho thành phần được hỏi nhưng chưa hiện diện.

| Bước | Vai trò | Điểm mở trong mã | Trạng thái và căn cứ |
|---|---|---|---|
| 1. Client | Nhập và bấm nút | [`frontend/index.html`](../frontend/index.html), [`frontend/src/main.tsx`](../frontend/src/main.tsx) | Đã có, trình duyệt gắn React vào root |
| 2. FE Component | Form nhận hành động | [`frontend/src/components/SimulationForm.tsx`](../frontend/src/components/SimulationForm.tsx) SimulationForm | Đã có, onSubmit nhận start từ props |
| 3. Hook | Lấy cấu hình, chặn gửi trùng | [`frontend/src/hooks/useSimulation.ts`](../frontend/src/hooks/useSimulation.ts) useSimulation, start | Đã có, hook được gọi lúc render, handler chạy khi submit |
| 4. FE Service đi | Nghiệp vụ độc lập | [`frontend/src/pages/SimulationPage.tsx`](../frontend/src/pages/SimulationPage.tsx) | Không áp dụng, hook gọi API trực tiếp |
| 5. API | Tạo lời gọi có kiểu | [`frontend/src/api/simulationApi.ts`](../frontend/src/api/simulationApi.ts) runSimulation | Đã có, truyền body và signal |
| 6. HTTP Client | Chuẩn bị header, signal và fetch | [`frontend/src/services/httpClient.ts`](../frontend/src/services/httpClient.ts) request | Đã có, đọc Bearer khi authenticated |
| 7. HTTP Request | Truyền JSON đến gateway | [`frontend/.env.example`](../frontend/.env.example) | Đã có, POST cổng 3000 |
| 8. Node.js HTTP Server | Nhận kết nối qua Express | [`gateway/src/main.ts`](../gateway/src/main.ts) bootstrap | Đã có, app.listen trên loopback |
| 9. Middleware | Nhận diện và ghi log | [`gateway/src/common/middleware/logger.middleware.ts`](../gateway/src/common/middleware/logger.middleware.ts) use | Đã có, app.use trước CORS |
| 10. Guard | Xác thực | [`gateway/src/common/guards/auth.guard.ts`](../gateway/src/common/guards/auth.guard.ts) canActivate | Đã có, GET me qua client nội bộ. Từ chối trước interceptor |
| 11. Interceptor vào | Bắt đầu đo | [`gateway/src/common/interceptors/logging.interceptor.ts`](../gateway/src/common/interceptors/logging.interceptor.ts) intercept | Đã có, trước next.handle |
| 12. Pipe | Kiểm tra và chuyển DTO | [`gateway/src/common/validation.ts`](../gateway/src/common/validation.ts), [`gateway/src/modules/simulation/simulation.dto.ts`](../gateway/src/modules/simulation/simulation.dto.ts) | Đã có, global pipe và Type/ValidateNested |
| 13. Controller | Nhận DTO | [`gateway/src/modules/simulation/simulation.controller.ts`](../gateway/src/modules/simulation/simulation.controller.ts) create | Đã có, POST mặc định 201 |
| 14. Service | Điều phối | [`gateway/src/modules/simulation/simulation.service.ts`](../gateway/src/modules/simulation/simulation.service.ts) create | Đã có, gọi FastApiClient |
| 15. Ranh giới bổ sung | HTTP tới Python | [`gateway/src/infrastructure/fastapi.client.ts`](../gateway/src/infrastructure/fastapi.client.ts) send, [`backend/app/modules/simulation/controller.py`](../backend/app/modules/simulation/controller.py) create_simulation | Tương đương phần chuyển tiếp, Python kiểm tra auth và schema lần nữa |
| 16. Service và Domain | Tính trước khi lưu | [`backend/app/modules/simulation/service.py`](../backend/app/modules/simulation/service.py) run_simulation, [`backend/app/modules/simulation/domain/controllers.py`](../backend/app/modules/simulation/domain/controllers.py) simulate | Đã có, cùng seed, rates và số bước |
| 17. Repository đi | Tạo bản ghi ORM | [`backend/app/modules/simulation/repository.py`](../backend/app/modules/simulation/repository.py) create | Tương đương, nằm ở Python sau HTTP nội bộ. Chưa có repository NestJS và không cần ORM thứ hai |
| 18. Database | Lưu SQLite | [`backend/app/core/database.py`](../backend/app/core/database.py), [`backend/app/modules/simulation/models.py`](../backend/app/modules/simulation/models.py) | Đã có, Session dùng engine của FastAPI |
| 19. Repository về | Trả đối tượng có ID | [`backend/app/modules/simulation/repository.py`](../backend/app/modules/simulation/repository.py) create | Đã có, flush cấp ID trong giao dịch |
| 20. Service về | Kết thúc giao dịch | [`backend/app/modules/simulation/service.py`](../backend/app/modules/simulation/service.py) run_simulation | Đã có, dựng response và commit trước khi trả |
| 21. Controller về | Xuất JSON nội bộ, trả lại qua Nest | [`backend/app/modules/simulation/controller.py`](../backend/app/modules/simulation/controller.py), [`gateway/src/infrastructure/fastapi.client.ts`](../gateway/src/infrastructure/fastapi.client.ts), [`gateway/src/modules/simulation/simulation.service.ts`](../gateway/src/modules/simulation/simulation.service.ts), [`gateway/src/modules/simulation/simulation.controller.ts`](../gateway/src/modules/simulation/simulation.controller.ts) | Tương đương, HTTP nối hai controller qua client và service |
| 22. Interceptor ra | Ghi nhận hoàn tất | [`gateway/src/common/interceptors/logging.interceptor.ts`](../gateway/src/common/interceptors/logging.interceptor.ts) tap | Đã có, quan sát complete hoặc error, giữ body |
| 23. HTTP Response | HTTP 201 và ID | [`gateway/src/common/middleware/logger.middleware.ts`](../gateway/src/common/middleware/logger.middleware.ts), [`gateway/src/modules/simulation/simulation.controller.ts`](../gateway/src/modules/simulation/simulation.controller.ts) | Đã có, finish ghi mã thực tế |
| 24. FE HTTP Client | Đọc một lần và xét thành công | [`frontend/src/services/httpClient.ts`](../frontend/src/services/httpClient.ts) request | Đã có, text rồi parse nếu có dữ liệu, xét response.ok |
| 25. API về | Đổi dữ liệu hiển thị | [`frontend/src/api/simulationApi.ts`](../frontend/src/api/simulationApi.ts) runSimulation | Đã có, bổ sung tên, rates và cộng 1 cho step |
| 26. FE Service về | Biến đổi nghiệp vụ riêng | [`frontend/src/api/simulationApi.ts`](../frontend/src/api/simulationApi.ts) | Không áp dụng, API trả trực tiếp cho hook |
| 27. Hook | Đặt kết quả và tải trang đầu | [`frontend/src/hooks/useSimulation.ts`](../frontend/src/hooks/useSimulation.ts), [`frontend/src/hooks/useHistory.ts`](../frontend/src/hooks/useHistory.ts), [`frontend/src/hooks/usePlayback.ts`](../frontend/src/hooks/usePlayback.ts) | Đã có, bỏ qua signal đã hủy |
| 28. Component | Render lại | [`frontend/src/pages/SimulationPage.tsx`](../frontend/src/pages/SimulationPage.tsx), [`frontend/src/components/IntersectionCanvas.tsx`](../frontend/src/components/IntersectionCanvas.tsx), [`frontend/src/components/MetricsCharts.tsx`](../frontend/src/components/MetricsCharts.tsx), [`frontend/src/components/ControllerTable.tsx`](../frontend/src/components/ControllerTable.tsx) | Đã có, hai canvas cùng frame và ba hàng metrics |
| 29. Client | Xem, tua, đọc lịch sử | [`frontend/src/components/HistoryPanel.tsx`](../frontend/src/components/HistoryPanel.tsx) | Đã có, tua dùng dữ liệu của lượt đang ở bộ nhớ |

Cây Layout → Page → Component → Form → Form Item mô tả phần tử chứa nhau, xem [kiến trúc](ARCHITECTURE.md). Template riêng chưa có. Module tổ chức dependency. Hook trả hàm xử lý sự kiện cho form. HTTP client là nơi thực sự gọi fetch.

## Đăng nhập và khôi phục phiên

```mermaid
sequenceDiagram
    actor U as Người dùng
    participant F as AuthModal và useAuth
    participant A as authApi và httpClient
    participant G as NestJS
    participant P as FastAPI
    participant R as users
    U->>F: Gửi thông tin đăng nhập
    opt Đăng ký trước
      F->>A: registerUser
      A->>G: POST /api/v1/auth/register
      G->>P: Public, DTO, AuthService.register
      P->>R: Kiểm tra trùng, băm, flush, commit
      P-->>G: 201 UserResponse
      G-->>A: 201
      A-->>F: Hồ sơ
    end
    F->>A: loginUser
    A->>G: POST /api/v1/auth/login
    G->>P: Public, DTO, AuthService.login
    P->>R: Tra username
    R-->>P: User hoặc không tìm thấy
    alt Hợp lệ
      P-->>G: 200 TokenResponse
      G-->>A: 200 JSON
      A-->>F: Phiên
      F->>F: Lưu token, changeSession
      F-->>U: Tên tài khoản và trang mới
    else Sai thông tin
      P-->>G: 401
      G-->>A: error
      A-->>F: Ném lỗi
      F-->>U: Thông báo trong dialog
    end
```

[`frontend/src/components/AuthModal.tsx`](../frontend/src/components/AuthModal.tsx) gọi authenticate của [`frontend/src/hooks/useAuth.ts`](../frontend/src/hooks/useAuth.ts). [`frontend/src/api/authApi.ts`](../frontend/src/api/authApi.ts) gửi thông tin qua [`gateway/src/modules/auth/auth.controller.ts`](../gateway/src/modules/auth/auth.controller.ts) tới [`backend/app/modules/auth/service.py`](../backend/app/modules/auth/service.py). Sau đăng ký thành công, hook thực hiện login riêng. Reload có token thì GET me, Guard đã nạp profile nên handler trả thẳng. Khi đổi phiên, key mới làm React tháo trang cũ và hủy tác vụ. Token bị xóa khi logout hoặc khi 401 của request xác thực vẫn khớp token đang lưu.

## Các nhánh còn lại và lỗi

- **Lịch sử** dùng [`frontend/src/api/historyApi.ts`](../frontend/src/api/historyApi.ts) và [`frontend/src/hooks/useHistory.ts`](../frontend/src/hooks/useHistory.ts). GET xác định chủ từ JWT, trả tổng và trang mới nhất trước. DELETE kiểm tra tồn tại và chủ, xóa có điều kiện rồi commit. 204 khiến hook đọc lại trang, có thể lùi trang nếu vừa xóa dòng cuối.
- **Benchmark** dùng GET công khai, Python kiểm tra báo cáo đã có. Hai lựa chọn ở [`frontend/src/hooks/useExperiments.ts`](../frontend/src/hooks/useExperiments.ts) độc lập. POST thực nghiệm cần JWT, chạy ba chính sách trên nhiều seed, chỉ trả tổng hợp. CSV được tạo trong trình duyệt.
- **Play, Pause, Reset, tua** thao tác trên run.frames. Thời gian hẹn 1000/speed ms. Không gọi API, không lưu thêm lượt. Không có chức năng phát lại từ hàng lịch sử sau reload.
- **Lỗi trước controller** gồm JSON hỏng, Guard từ chối hoặc DTO sai. Lỗi parser có thể đến trước Guard. Middleware ghi mã cuối, filter tạo cấu trúc lỗi, interceptor chỉ thấy lỗi nếu đã chạy.
- **Lỗi Python** như không phải chủ (403), không có lượt (404), model lỗi (503) đi qua FastApiClient và [`gateway/src/common/filters/http-exception.filter.ts`](../gateway/src/common/filters/http-exception.filter.ts). Ghi lỗi trước commit được hoàn tác khi đóng session. Sau commit, mất kết nối không tự xóa bản ghi.
- **502/504** biểu thị lỗi upstream hoặc hết giờ, không làm mất đăng nhập. Kiểm tra lịch sử trước khi gửi lại vì chưa có khóa idempotency phía server. Nếu gateway tắt hẳn, trình duyệt nhận lỗi kết nối thay vì status từ Nest.
