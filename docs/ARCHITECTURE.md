# Kiến trúc và quyền sở hữu dữ liệu

[Trang chính](../README.md) · [Workflow](WORKFLOW.md) · [Hợp đồng HTTP](../API_CONTRACT.md) · [Mục lục](SOURCE_CODE_INDEX.md)

## Hai ranh giới HTTP

```mermaid
flowchart LR
 subgraph UI["Trình duyệt · Vite 5173"]
  A["React + TypeScript"] --> H["API theo chức năng và fetch"]
 end
 subgraph GW["Node.js · NestJS 3000"]
  N["Express, Guard, Pipe"] --> S["Controller và Service"] --> C["FastApiClient"]
 end
 subgraph PY["Python · FastAPI 8000"]
  P["Router, Depends và Pydantic"] --> U["Service"]
  U --> D["Domain và NumPy"]
  D --> Q["QTrafficAgent đọc bảng Q"]
  U --> R["Repository"] --> O["SQLAlchemy"] --> DB[("SQLite")]
  U --> B["Báo cáo benchmark đã lưu"]
 end
 H -->|"HTTP công khai /api/v1"| N
 C -->|"HTTP nội bộ, Bearer nếu cần"| P
```

Vite phục vụ trang và bundle. JavaScript trong trình duyệt gọi gateway, không có cấu hình proxy trong [`frontend/vite.config.ts`](../frontend/vite.config.ts). Cả hai server API chạy loopback khi demo. HTTP nội bộ là quy ước triển khai cùng máy. FastAPI vẫn nhận được request trực tiếp và tự kiểm tra người dùng trên route riêng tư.

| Quyết định | Nơi thực hiện | Cách xác minh |
|---|---|---|
| Chọn URL và gắn token | [`frontend/src/services/httpClient.ts`](../frontend/src/services/httpClient.ts) | Network hiển thị cổng 3000, một prefix /api/v1 |
| Gắn middleware, CORS và pipe | [`gateway/src/main.ts`](../gateway/src/main.ts) | createGateway gọi app.use, enableCors và useGlobalPipes |
| Bật guard, interceptor và filter | [`gateway/src/app.module.ts`](../gateway/src/app.module.ts) | Xem APP_GUARD, APP_INTERCEPTOR, APP_FILTER và imports |
| Xác minh tài khoản | [`gateway/src/common/guards/auth.guard.ts`](../gateway/src/common/guards/auth.guard.ts) gọi [`backend/app/core/security.py`](../backend/app/core/security.py) qua route me | Nest giữ profile cho request, Python kiểm chữ ký, hạn và ID người dùng |
| Quyết định, mô phỏng và tính chỉ số | [`backend/app/modules/simulation/domain/controllers.py`](../backend/app/modules/simulation/domain/controllers.py), [`backend/app/modules/simulation/domain/traffic_env.py`](../backend/app/modules/simulation/domain/traffic_env.py), [`backend/app/modules/simulation/service.py`](../backend/app/modules/simulation/service.py) | simulate chạy ba lần, get_metrics tổng hợp từng chính sách |
| Lưu kết quả | [`backend/app/modules/simulation/repository.py`](../backend/app/modules/simulation/repository.py), [`backend/app/modules/simulation/models.py`](../backend/app/modules/simulation/models.py) | Repository flush, service commit. SQLAlchemy và SQLite ở phía Python |
| Đọc model | [`backend/app/modules/simulation/domain/q_agent.py`](../backend/app/modules/simulation/domain/q_agent.py) | Nạp một lần theo tiến trình, xác minh checksum và đặt bảng chỉ đọc |

## Cây giao diện

```text
index.html → main.tsx → App
  MainLayout
    header, nav, thông báo phiên
    main
      SimulationPage (key theo phiên)
        Mô phỏng
          SimulationForm → FlowField × 4, số bước, seed
          IntersectionCanvas × 2, điều khiển phát
        Phân tích → MetricsCharts, ControllerTable
        Experiments → Results, biểu đồ, CSV
        Lịch sử → HistoryPanel → ControllerTable nếu có metrics
    AuthModal khi mở
```

[`frontend/src/App.tsx`](../frontend/src/App.tsx) giữ phiên và cấu hình. [`frontend/src/layouts/MainLayout.tsx`](../frontend/src/layouts/MainLayout.tsx) là Layout. [`frontend/src/pages/SimulationPage.tsx`](../frontend/src/pages/SimulationPage.tsx) là Page. Bốn tab thực chất là liên kết đến section trên một trang. Không có DashboardTemplate riêng. [`frontend/src/components/SimulationForm.tsx`](../frontend/src/components/SimulationForm.tsx) là Form và FlowField đóng vai trò Form Item. Hook chạy ở cấp cao nhất khi React render, hàm start do hook trả về mới xử lý submit.

Một module NestJS tập hợp controller và provider lúc khởi động. Nó không phải một lần gọi bổ sung giữa service và database. Hai thành phần dùng chung là [FastApiModule](../gateway/src/infrastructure/README.md) và ConfigModule. Client có scope từng request nên bearer không dùng chung giữa hai tài khoản.

## Dữ liệu sống ở đâu?

| Dữ liệu | Vòng đời và nguồn |
|---|---|
| Phiên | Token trong localStorage. Hồ sơ trong useAuth. Tab khác thay token làm đổi session và tạo lại trang. Đăng xuất cục bộ không thu hồi JWT đã phát |
| Cấu hình, lượt chạy, playback | Cấu hình ở App. Run và chỉ số frame ở trang theo phiên. Phát lại chỉ đọc RAM trình duyệt |
| Tài khoản và lịch sử | users và simulation_runs dùng chung database. user_id lấy từ JWT đã xác minh. Mỗi lượt lưu tham số, summary, metrics_json và model_version, không lưu frames |
| Model và learning curve | q_table.npy, model_metadata.json, training_curve.json trong domain hoặc MODEL_DIR. Xem [chi tiết](AI_INFERENCE.md) |
| Benchmark | results/evaluation_summary.json được kiểm tra khi đọc. Thực nghiệm tùy chỉnh tính trực tiếp và không thêm bản ghi mô phỏng |

Khi khởi động, [`backend/app/main.py`](../backend/app/main.py) tạo bảng và bổ sung hai cột tùy chọn cho schema cũ nếu thiếu. [`backend/app/core/database.py`](../backend/app/core/database.py) cấp session và đóng nó sau request. [Các kiểm thử](TESTING.md) dùng SQLite tạm.
