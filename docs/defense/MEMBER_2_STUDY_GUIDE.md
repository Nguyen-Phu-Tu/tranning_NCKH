# Thành viên 2 · Theo yêu cầu từ React qua NestJS đến FastAPI

[Phân công](WORK_DISTRIBUTION.md) · [Ôn chung](SHARED_KNOWLEDGE.md) · [Sơ đồ hai chiều](../WORKFLOW.md)

Em dẫn demo, giải thích phiên đăng nhập, xử lý form, hai chặng HTTP, quyền truy cập và cập nhật giao diện. Ôn trước component, props, state, hook, Promise và HTTP (method, URL, header, body, status). Tiếp theo học JWT, dependency injection và thứ tự các thành phần NestJS.

1. **Theo thao tác bấm.** Từ `SimulationPage` tìm prop `start` của `SimulationForm`. Trong hook đọc `if (pending.current) return`, kiểm tra 50–500 bước, tạo AbortController và gọi API. Đầu vào là cấu hình form, đầu ra thành công là lượt có metrics và frames. Chỉ ra `setRun(result)` và lần gọi `refreshHistory()` riêng.
2. **Theo request.** Vẽ đường đi của `POST /api/v1/simulations`. Chỉ nơi gắn Bearer, kiểm tra public, gọi me, kiểm tra DTO và gọi Python. Đọc `app.module.ts` để chứng minh Guard, Interceptor và Filter đã đăng ký. Mở `main.ts` để tìm middleware và pipe. Đến `create_simulation` thì mời TV1 giải thích phần tính.
3. **Theo phản hồi.** Tìm `step: frame.step + 1`, chỉ frame API 20 ứng với bước 21. So sánh POST trả 201 và DELETE trả 204. Dùng Network trong buổi tập với DB riêng để xem URL và status, che header xác thực. Luyện phân biệt mất mạng, hết phiên và upstream timeout.

## Thứ tự đọc và tra cứu

P0 cần giải thích độc lập. P1 cần lần được luồng và nêu tác dụng. P2 chỉ cần biết tìm ở đâu. Đọc năm dòng đầu trước, sau đó đi tiếp theo thứ tự trong từng mức.

| STT | Mức | Mã | Mục tiêu | Tài liệu |
|---:|---|---|---|---|
| 1 | P0 | [frontend/src/pages/SimulationPage.tsx](../../frontend/src/pages/SimulationPage.tsx) | Kết hợp form, hai ngã tư, phân tích và lịch sử | [README](../source/frontend/src/pages/SimulationPage.tsx/README.md) |
| 2 | P0 | [frontend/src/hooks/useSimulation.ts](../../frontend/src/hooks/useSimulation.ts) | Kiểm soát cấu hình và vòng đời một lần chạy | [README](../source/frontend/src/hooks/useSimulation.ts/README.md) |
| 3 | P0 | [frontend/src/api/simulationApi.ts](../../frontend/src/api/simulationApi.ts) | Ánh xạ kết quả mô phỏng và đọc thông tin AI | [README](../source/frontend/src/api/simulationApi.ts/README.md) |
| 4 | P0 | [frontend/src/services/httpClient.ts](../../frontend/src/services/httpClient.ts) | Thực hiện fetch, giải mã body và bảo vệ phiên mới | [README](../source/frontend/src/services/httpClient.ts/README.md) |
| 5 | P0 | [gateway/src/common/guards/auth.guard.ts](../../gateway/src/common/guards/auth.guard.ts) | Xác minh Bearer trước khi xử lý route bảo vệ | [README](../source/gateway/src/common/guards/auth.guard.ts/README.md) |
| 6 | P0 | [gateway/src/infrastructure/fastapi.client.ts](../../gateway/src/infrastructure/fastapi.client.ts) | Gọi HTTP nội bộ từ NestJS sang FastAPI | [README](../source/gateway/src/infrastructure/fastapi.client.ts/README.md) |
| 7 | P0 | [gateway/src/main.ts](../../gateway/src/main.ts) | Khởi động NestJS và bật middleware, CORS, pipe | [README](../source/gateway/src/main.ts/README.md) |
| 8 | P0 | [gateway/src/app.module.ts](../../gateway/src/app.module.ts) | Đăng ký module và các thành phần toàn cục của NestJS | [README](../source/gateway/src/app.module.ts/README.md) |
| 9 | P0 | [gateway/src/modules/simulation/simulation.controller.ts](../../gateway/src/modules/simulation/simulation.controller.ts) | Tiếp nhận mô phỏng, lịch sử và thông tin mô hình | [README](../source/gateway/src/modules/simulation/simulation.controller.ts/README.md) |
| 10 | P0 | [gateway/src/modules/simulation/simulation.service.ts](../../gateway/src/modules/simulation/simulation.service.ts) | Điều phối năm lời gọi của nhóm mô phỏng | [README](../source/gateway/src/modules/simulation/simulation.service.ts/README.md) |
| 11 | P0 | [gateway/src/modules/simulation/simulation.dto.ts](../../gateway/src/modules/simulation/simulation.dto.ts) | Ràng buộc bốn hướng, thời lượng, phân trang và ID | [README](../source/gateway/src/modules/simulation/simulation.dto.ts/README.md) |
| 12 | P0 | [gateway/src/common/validation.ts](../../gateway/src/common/validation.ts) | Chuyển kiểu DTO và tạo lỗi 422 | [README](../source/gateway/src/common/validation.ts/README.md) |
| 13 | P0 | [frontend/src/hooks/useAuth.ts](../../frontend/src/hooks/useAuth.ts) | Quản lý vòng đời phiên đăng nhập chung | [README](../source/frontend/src/hooks/useAuth.ts/README.md) |
| 14 | P0 | [backend/app/core/security.py](../../backend/app/core/security.py) | Băm mật khẩu và xác minh người dùng qua JWT | [README](../source/backend/app/core/security.py/README.md) |
| 15 | P1 | [backend/app/modules/auth/service.py](../../backend/app/modules/auth/service.py) | Xử lý nghiệp vụ đăng ký và đăng nhập | [README](../source/backend/app/modules/auth/service.py/README.md) |
| 16 | P1 | [frontend/src/hooks/useHistory.ts](../../frontend/src/hooks/useHistory.ts) | Quản lý trang lịch sử và thứ tự phản hồi | [README](../source/frontend/src/hooks/useHistory.ts/README.md) |
| 17 | P1 | [frontend/src/hooks/usePlayback.ts](../../frontend/src/hooks/usePlayback.ts) | Điều khiển thời gian phát trên mảng frame | [README](../source/frontend/src/hooks/usePlayback.ts/README.md) |
| 18 | P1 | [frontend/src/App.tsx](../../frontend/src/App.tsx) | Ghép layout, phiên và trang mô phỏng | [README](../source/frontend/src/App.tsx/README.md) |
| 19 | P1 | [frontend/src/components/SimulationForm.tsx](../../frontend/src/components/SimulationForm.tsx) | Nhận kịch bản, lưu lượng và tham số trước submit | [README](../source/frontend/src/components/SimulationForm.tsx/README.md) |
| 20 | P1 | [gateway/src/common/interceptors/logging.interceptor.ts](../../gateway/src/common/interceptors/logging.interceptor.ts) | Đo thời gian xử lý phía trong Guard | [README](../source/gateway/src/common/interceptors/logging.interceptor.ts/README.md) |
| 21 | P1 | [gateway/src/common/middleware/logger.middleware.ts](../../gateway/src/common/middleware/logger.middleware.ts) | Gắn Request ID và ghi thời lượng HTTP | [README](../source/gateway/src/common/middleware/logger.middleware.ts/README.md) |
| 22 | P1 | [gateway/src/common/filters/http-exception.filter.ts](../../gateway/src/common/filters/http-exception.filter.ts) | Chuyển ngoại lệ NestJS thành cấu trúc error | [README](../source/gateway/src/common/filters/http-exception.filter.ts/README.md) |
| 23 | P1 | [gateway/src/modules/auth/auth.controller.ts](../../gateway/src/modules/auth/auth.controller.ts) | Định tuyến tài khoản tại gateway | [README](../source/gateway/src/modules/auth/auth.controller.ts/README.md) |
| 24 | P1 | [gateway/src/modules/auth/auth.dto.ts](../../gateway/src/modules/auth/auth.dto.ts) | Kiểm tra form đăng ký và đăng nhập tại gateway | [README](../source/gateway/src/modules/auth/auth.dto.ts/README.md) |
| 25 | P1 | [gateway/src/modules/auth/auth.service.ts](../../gateway/src/modules/auth/auth.service.ts) | Chuyển nghiệp vụ tài khoản sang Python | [README](../source/gateway/src/modules/auth/auth.service.ts/README.md) |
| 26 | P1 | [backend/app/modules/auth/controller.py](../../backend/app/modules/auth/controller.py) | Tiếp nhận đăng ký, đăng nhập và hồ sơ | [README](../source/backend/app/modules/auth/controller.py/README.md) |
| 27 | P1 | [backend/app/modules/auth/models.py](../../backend/app/modules/auth/models.py) | Ánh xạ tài khoản vào bảng users | [README](../source/backend/app/modules/auth/models.py/README.md) |
| 28 | P1 | [backend/app/modules/auth/repository.py](../../backend/app/modules/auth/repository.py) | Truy vấn và thêm tài khoản bằng SQLAlchemy | [README](../source/backend/app/modules/auth/repository.py/README.md) |
| 29 | P1 | [backend/app/modules/auth/schemas.py](../../backend/app/modules/auth/schemas.py) | Kiểm tra dữ liệu tài khoản và lọc hồ sơ trả về | [README](../source/backend/app/modules/auth/schemas.py/README.md) |
| 30 | P1 | [backend/app/main.py](../../backend/app/main.py) | Khởi động FastAPI và chuẩn hóa phản hồi lỗi | [README](../source/backend/app/main.py/README.md) |
| 31 | P1 | [backend/app/core/config.py](../../backend/app/core/config.py) | Đọc biến môi trường của tiến trình Python | [README](../source/backend/app/core/config.py/README.md) |
| 32 | P1 | [frontend/src/api/authApi.ts](../../frontend/src/api/authApi.ts) | Gọi ba API xác thực từ trình duyệt | [README](../source/frontend/src/api/authApi.ts/README.md) |
| 33 | P1 | [frontend/src/api/historyApi.ts](../../frontend/src/api/historyApi.ts) | Đọc trang lịch sử và xóa lượt theo ID | [README](../source/frontend/src/api/historyApi.ts/README.md) |
| 34 | P1 | [frontend/src/components/AuthModal.tsx](../../frontend/src/components/AuthModal.tsx) | Điều khiển hộp thoại tài khoản | [README](../source/frontend/src/components/AuthModal.tsx/README.md) |
| 35 | P1 | [frontend/src/components/HistoryPanel.tsx](../../frontend/src/components/HistoryPanel.tsx) | Hiển thị lịch sử riêng và yêu cầu xóa | [README](../source/frontend/src/components/HistoryPanel.tsx/README.md) |
| 36 | P1 | [frontend/src/components/IntersectionCanvas.tsx](../../frontend/src/components/IntersectionCanvas.tsx) | Vẽ ngã tư 2.5D từ một frame | [README](../source/frontend/src/components/IntersectionCanvas.tsx/README.md) |
| 37 | P1 | [frontend/src/types/simulation.ts](../../frontend/src/types/simulation.ts) | Mô tả các kiểu TypeScript trao đổi với API | [README](../source/frontend/src/types/simulation.ts/README.md) |
| 38 | P1 | [frontend/src/traffic.ts](../../frontend/src/traffic.ts) | Định nghĩa preset, thứ tự hướng và định dạng hiển thị | [README](../source/frontend/src/traffic.ts/README.md) |
| 39 | P1 | [backend/scripts/verify_ui.py](../../backend/scripts/verify_ui.py) | Kiểm thử toàn tuyến bằng Chrome và SQLite tạm | [README](../source/backend/scripts/verify_ui.py/README.md) |
| 40 | P1 | [backend/scripts/verify_gateway.py](../../backend/scripts/verify_gateway.py) | So sánh trực tiếp API Python và API công khai | [README](../source/backend/scripts/verify_gateway.py/README.md) |
| 41 | P1 | [gateway/test/gateway.test.cjs](../../gateway/test/gateway.test.cjs) | Kiểm tra lifecycle NestJS với HTTP upstream tạm | [README](../source/gateway/test/gateway.test.cjs/README.md) |
| 42 | P1 | [gateway/src/modules/health/health.module.ts](../../gateway/src/modules/health/health.module.ts) | Kiểm tra đường truyền gateway tới FastAPI | [README](../source/gateway/src/modules/health/health.module.ts/README.md) |
| 43 | P1 | [gateway/src/modules/experiments/experiments.controller.ts](../../gateway/src/modules/experiments/experiments.controller.ts) | Tách đọc benchmark và chạy thực nghiệm | [README](../source/gateway/src/modules/experiments/experiments.controller.ts/README.md) |
| 44 | P1 | [gateway/src/modules/experiments/experiments.dto.ts](../../gateway/src/modules/experiments/experiments.dto.ts) | Giới hạn cấu hình và tổng tải thực nghiệm | [README](../source/gateway/src/modules/experiments/experiments.dto.ts/README.md) |
| 45 | P1 | [gateway/src/modules/experiments/experiments.service.ts](../../gateway/src/modules/experiments/experiments.service.ts) | Gửi yêu cầu đánh giá tới FastAPI | [README](../source/gateway/src/modules/experiments/experiments.service.ts/README.md) |
| 46 | P2 | [gateway/src/common/decorators/public.decorator.ts](../../gateway/src/common/decorators/public.decorator.ts) | Gắn metadata công khai cho route | [README](../source/gateway/src/common/decorators/public.decorator.ts/README.md) |
| 47 | P2 | [frontend/src/layouts/MainLayout.tsx](../../frontend/src/layouts/MainLayout.tsx) | Hiển thị khung điều hướng và hoạt động phiên | [README](../source/frontend/src/layouts/MainLayout.tsx/README.md) |
| 48 | P2 | [frontend/src/main.tsx](../../frontend/src/main.tsx) | Khởi tạo cây React tại phần tử root | [README](../source/frontend/src/main.tsx/README.md) |
| 49 | P2 | [frontend/index.html](../../frontend/index.html) | Cung cấp trang HTML mà Vite phục vụ | [README](../source/frontend/index.html/README.md) |
| 50 | P2 | [frontend/src/App.css](../../frontend/src/App.css) | Bố trí dashboard thích ứng theo kích thước màn hình | [README](../source/frontend/src/App.css/README.md) |
| 51 | P2 | [frontend/src/index.css](../../frontend/src/index.css) | Thiết lập nền tối, điều khiển và khả năng truy cập | [README](../source/frontend/src/index.css/README.md) |
| 52 | P2 | [frontend/vite.config.ts](../../frontend/vite.config.ts) | Bật plugin React cho Vite | [README](../source/frontend/vite.config.ts/README.md) |
| 53 | P2 | [gateway/src/infrastructure/fastapi.module.ts](../../gateway/src/infrastructure/fastapi.module.ts) | Cung cấp FastApiClient cho toàn ứng dụng | [README](../source/gateway/src/infrastructure/fastapi.module.ts/README.md) |
| 54 | P2 | [gateway/src/modules/auth/auth.module.ts](../../gateway/src/modules/auth/auth.module.ts) | Kết nối controller và service xác thực | [README](../source/gateway/src/modules/auth/auth.module.ts/README.md) |
| 55 | P2 | [gateway/src/modules/experiments/experiments.module.ts](../../gateway/src/modules/experiments/experiments.module.ts) | Đăng ký nhóm endpoint nghiên cứu tại NestJS | [README](../source/gateway/src/modules/experiments/experiments.module.ts/README.md) |
| 56 | P2 | [gateway/src/modules/simulation/simulation.module.ts](../../gateway/src/modules/simulation/simulation.module.ts) | Đăng ký nhóm API điều khiển giao thông | [README](../source/gateway/src/modules/simulation/simulation.module.ts/README.md) |
| 57 | P2 | [backend/app/__init__.py](../../backend/app/__init__.py) | Khai báo package Python app | [README](../source/backend/app/__init__.py/README.md) |
| 58 | P2 | [backend/app/core/__init__.py](../../backend/app/core/__init__.py) | Đánh dấu package hạ tầng dùng chung | [README](../source/backend/app/core/__init__.py/README.md) |
| 59 | P2 | [backend/app/modules/__init__.py](../../backend/app/modules/__init__.py) | Tổ chức package các miền nghiệp vụ | [README](../source/backend/app/modules/__init__.py/README.md) |
| 60 | P2 | [backend/app/modules/auth/__init__.py](../../backend/app/modules/auth/__init__.py) | Đánh dấu package tài khoản | [README](../source/backend/app/modules/auth/__init__.py/README.md) |
| 61 | P2 | [backend/tests/k6_stress_test.js](../../backend/tests/k6_stress_test.js) | Tạo tải k6 cho mô phỏng hoặc thực nghiệm | [README](../source/backend/tests/k6_stress_test.js/README.md) |
| 62 | P2 | [.gitignore](../../.gitignore) | Quy tắc bỏ qua tệp cục bộ ở gốc | [README](../source/.gitignore/README.md) |
| 63 | P2 | [backend/.env.example](../../backend/.env.example) | Mẫu cấu hình tiến trình FastAPI | [README](../source/backend/.env.example/README.md) |
| 64 | P2 | [frontend/.env.example](../../frontend/.env.example) | Mẫu địa chỉ API dành cho Vite | [README](../source/frontend/.env.example/README.md) |
| 65 | P2 | [frontend/.gitignore](../../frontend/.gitignore) | Loại đầu ra và thiết lập IDE của frontend khỏi Git | [README](../source/frontend/.gitignore/README.md) |
| 66 | P2 | [frontend/.oxlintrc.json](../../frontend/.oxlintrc.json) | Thiết lập Oxlint cho React và TypeScript | [README](../source/frontend/.oxlintrc.json/README.md) |
| 67 | P2 | [frontend/package.json](../../frontend/package.json) | Khai báo lệnh và thư viện của dashboard | [README](../source/frontend/package.json/README.md) |
| 68 | P2 | [frontend/tsconfig.app.json](../../frontend/tsconfig.app.json) | Kiểm tra kiểu cho mã chạy trong trình duyệt | [README](../source/frontend/tsconfig.app.json/README.md) |
| 69 | P2 | [frontend/tsconfig.json](../../frontend/tsconfig.json) | Nối hai project TypeScript frontend | [README](../source/frontend/tsconfig.json/README.md) |
| 70 | P2 | [frontend/tsconfig.node.json](../../frontend/tsconfig.node.json) | Kiểm tra cấu hình Vite trong môi trường Node | [README](../source/frontend/tsconfig.node.json/README.md) |
| 71 | P2 | [gateway/.env.example](../../gateway/.env.example) | Mẫu biến môi trường của gateway | [README](../source/gateway/.env.example/README.md) |
| 72 | P2 | [gateway/.gitignore](../../gateway/.gitignore) | Loại bản build và biến riêng của gateway | [README](../source/gateway/.gitignore/README.md) |
| 73 | P2 | [gateway/package.json](../../gateway/package.json) | Quản lý dependency và script của NestJS | [README](../source/gateway/package.json/README.md) |
| 74 | P2 | [gateway/tsconfig.json](../../gateway/tsconfig.json) | Biên dịch TypeScript gateway và metadata cho DI | [README](../source/gateway/tsconfig.json/README.md) |

## 20 câu vấn đáp

| # | Câu hỏi | Cách trả lời | Mở mã |
|---:|---|---|---|
| 1 | Ai kết nối form với kết quả? | Page nối các hook, truyền start cho form và truyền frame hiện tại cho hai Canvas. | [frontend/src/pages/SimulationPage.tsx](../../frontend/src/pages/SimulationPage.tsx) · `SimulationPage` |
| 2 | Vì sao chọn kịch bản trước đăng nhập vẫn giữ được? | Config nằm ở App và truyền xuống page. Khi phiên đổi, page có key mới còn config vẫn ở cấp cha. | [frontend/src/hooks/useSimulation.ts](../../frontend/src/hooks/useSimulation.ts) · `useSimulationConfig` |
| 3 | Nếu chưa đăng nhập? | Mở hộp đăng nhập rồi kết thúc lần submit đó. Sau khi đăng nhập có thể bấm chạy. | [frontend/src/hooks/useSimulation.ts](../../frontend/src/hooks/useSimulation.ts) · `useSimulation.start` |
| 4 | Bấm nhanh hai lần thì sao? | pending.current đánh dấu đang gửi và chặn lần gọi kế tiếp trong hook. | [frontend/src/hooks/useSimulation.ts](../../frontend/src/hooks/useSimulation.ts) · `useSimulation.start` |
| 5 | Chuyển dữ liệu gì sang API? | POST tên kịch bản, bốn xác suất, seed và số bước. Khi nhận về ghép thông tin form và tăng số bước hiển thị lên một. | [frontend/src/api/simulationApi.ts](../../frontend/src/api/simulationApi.ts) · `runSimulation` |
| 6 | Gửi token ở đâu? | Chỉ với authenticated, lấy token từ localStorage và đặt Authorization Bearer khi có. | [frontend/src/services/httpClient.ts](../../frontend/src/services/httpClient.ts) · `request` |
| 7 | Vì sao DELETE 204 không làm hỏng JSON? | Client đọc text trước. Chuỗi rỗng bỏ qua JSON.parse và được chấp nhận cho 204. | [frontend/src/services/httpClient.ts](../../frontend/src/services/httpClient.ts) · `request` |
| 8 | NestJS bắt đầu ở đâu? | Tạo app từ AppModule, bật logger middleware, CORS và validationPipe. bootstrap sau đó mở cổng. | [gateway/src/main.ts](../../gateway/src/main.ts) · `createGateway` |
| 9 | Theo một request bằng cách nào? | Đối chiếu X-Request-ID trong phản hồi và log. Client nội bộ chuyển cùng ID xuống Python. | [gateway/src/common/middleware/logger.middleware.ts](../../gateway/src/common/middleware/logger.middleware.ts) · `LoggerMiddleware.use` |
| 10 | Khi nào bỏ qua xác thực? | Handler hoặc class có metadata Public. Các route còn lại cần Bearer hợp lệ và tra hồ sơ qua Python. | [gateway/src/common/guards/auth.guard.ts](../../gateway/src/common/guards/auth.guard.ts) · `AuthGuard.canActivate` |
| 11 | Vì sao log handler có thể thiếu khi bị 401? | Guard chạy trước interceptor. Nếu bị từ chối tại đó thì middleware vẫn ghi trạng thái cuối. | [gateway/src/common/interceptors/logging.interceptor.ts](../../gateway/src/common/interceptors/logging.interceptor.ts) · `LoggingInterceptor.intercept` |
| 12 | Pipe làm gì khi dữ liệu sai? | Đổi và kiểm tra DTO, trả 422 với chi tiết vị trí lỗi. Ví dụ steps bằng 49 bị loại. | [gateway/src/common/validation.ts](../../gateway/src/common/validation.ts) · `validationPipe` |
| 13 | Controller chuyển gì? | DTO đã kiểm tra sang service. POST tạo thành công trả 201. | [gateway/src/modules/simulation/simulation.controller.ts](../../gateway/src/modules/simulation/simulation.controller.ts) · `SimulationController.create` |
| 14 | Dữ liệu đi tiếp tới đâu? | Service dùng FastApiClient chuyển POST mô phỏng xuống FastAPI. | [gateway/src/modules/simulation/simulation.service.ts](../../gateway/src/modules/simulation/simulation.service.ts) · `SimulationService.create` |
| 15 | Vì sao health không dùng prefix API? | Client dựng URL riêng cho /health, còn các route nghiệp vụ có /api/v1. | [gateway/src/infrastructure/fastapi.client.ts](../../gateway/src/infrastructure/fastapi.client.ts) · `FastApiClient.send` |
| 16 | Ai xác minh mật khẩu? | Service Python tìm user, kiểm tra mật khẩu với bcrypt rồi trả token và thông tin user nếu đúng. | [backend/app/modules/auth/service.py](../../backend/app/modules/auth/service.py) · `login` |
| 17 | Token hết hạn thì sao? | Kiểm tra JWT, sub và exp, tra người dùng. Token sai hoặc hết hạn dẫn tới 401. | [backend/app/core/security.py](../../backend/app/core/security.py) · `get_current_user` |
| 18 | Đăng ký xong vì sao đã có phiên? | Hook gọi đăng ký rồi đăng nhập để lấy token và cập nhật phiên. | [frontend/src/hooks/useAuth.ts](../../frontend/src/hooks/useAuth.ts) · `useAuth.authenticate` |
| 19 | Khi xóa bản ghi cuối trang? | Hook tải lại danh sách và có thể lùi về trang trước để tránh để người dùng ở trang rỗng. | [frontend/src/hooks/useHistory.ts](../../frontend/src/hooks/useHistory.ts) · `useHistory.remove` |
| 20 | Play có gọi lại model? | Bộ hẹn giờ cập nhật index trong frames đã tải. Pause và tua chỉ đổi trạng thái phát. | [frontend/src/hooks/usePlayback.ts](../../frontend/src/hooks/usePlayback.ts) · `usePlayback` |

## Năm câu phản biện nâng cao

| # | Câu hỏi | Cách trả lời | Mở mã |
|---:|---|---|---|
| 21 | Vì sao một POST trên trình duyệt có hai request Python? | Guard gọi GET me trước, sau đó service chuyển POST nghiệp vụ. Python kiểm tra quyền ở request nghiệp vụ. Riêng GET /auth/me cũng yêu cầu Bearer và handler dùng lại profile từ Guard. | [gateway/src/common/guards/auth.guard.ts](../../gateway/src/common/guards/auth.guard.ts) · `AuthGuard.canActivate` |
| 22 | 401 từ phiên cũ có làm mất phiên mới? | Chỉ xóa nếu token dùng khi gửi vẫn trùng token lưu hiện tại. Hook phiên xử lý sự kiện hết hạn. | [frontend/src/services/httpClient.ts](../../frontend/src/services/httpClient.ts) · `request` |
| 23 | Nếu 504 sau POST thì có nên tự gửi lại? | Python có thể đã commit. Kiểm tra lịch sử trước, vì client không tự retry và máy chủ chưa có khóa chống trùng cho lần gửi mới. | [gateway/src/infrastructure/fastapi.client.ts](../../gateway/src/infrastructure/fastapi.client.ts) · `FastApiClient.send` |
| 24 | Phân biệt 502 và 503 như thế nào? | Client tạo 502 khi upstream mất kết nối hoặc phản hồi hỏng. 503 có thể do Python báo lỗi model hoặc benchmark. Xem body chuẩn hóa và kiểm tra health, model/info. | [gateway/src/common/filters/http-exception.filter.ts](../../gateway/src/common/filters/http-exception.filter.ts) · `HttpExceptionFilter.catch` |
| 25 | Vì sao cần key phiên dù đã hủy fetch? | Đổi key tháo cây page cũ và tạo state theo tài khoản mới. Hủy fetch hạn chế callback cũ. Cả hai không bảo đảm giao dịch đã dừng ở server. | [frontend/src/App.tsx](../../frontend/src/App.tsx) · `App` |

## Giới hạn ôn tập và tự kiểm tra

Để TV1 trình bày phép cập nhật Q, thống kê theo cặp và chi tiết lưu kết quả. Em cần biết đầu vào, đầu ra và một quyết định AI. Tránh nhầm component với hook, Guard với nơi ký JWT, và session trình duyệt với giao dịch SQLite.

- [ ] Giải thích từ onSubmit đến fetch, đọc được request và status.
- [ ] Chỉ nơi đăng ký guard, interceptor và pipe, giải thích thêm GET me.
- [ ] Phân biệt 401, 422, 502, 503, 504 và lỗi mạng.
- [ ] Chỉ đúng giai đoạn nhận frame, cập nhật state và tải lịch sử.
- [ ] Dẫn demo trong thời gian cho phép, xử lý được tình huống mất dịch vụ.
