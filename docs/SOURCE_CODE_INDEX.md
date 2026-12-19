# Mục lục mã nguồn

[Trang chính](../README.md) · [Luồng xử lý](WORKFLOW.md) · [Kiểm thử](TESTING.md) · [Bảo vệ](DEFENSE_GUIDE.md)

**83 file mã nguồn và 14 file cấu hình** có trang riêng. Chọn đường dẫn bên trái để mở mã hoặc README bên phải để xem cách giải thích. Các ký hiệu trong trang con dẫn đến dòng khai báo. Ví dụ minh họa được tách khỏi [kết quả kiểm tra thực tế](TESTING.md).

Phạm vi gồm file nhóm viết, kể cả file chưa theo dõi. Không tính bản build, cache, môi trường ảo, thư viện, file khóa, ảnh, dữ liệu đầu ra, bí mật, Markdown và binary. [Mô hình và kết quả](AI_INFERENCE.md) được giải thích ở nơi sử dụng.

## Frontend (27)

| Nguồn | Vai trò | Hướng dẫn |
|---|---|---|
| [`frontend/index.html`](../frontend/index.html) | Cung cấp trang HTML mà Vite phục vụ | [README](source/frontend/index.html/README.md) |
| [`frontend/src/App.css`](../frontend/src/App.css) | Bố trí dashboard thích ứng theo kích thước màn hình | [README](source/frontend/src/App.css/README.md) |
| [`frontend/src/App.tsx`](../frontend/src/App.tsx) | Ghép layout, phiên và trang mô phỏng | [README](source/frontend/src/App.tsx/README.md) |
| [`frontend/src/api/authApi.ts`](../frontend/src/api/authApi.ts) | Gọi ba API xác thực từ trình duyệt | [README](source/frontend/src/api/authApi.ts/README.md) |
| [`frontend/src/api/experimentApi.ts`](../frontend/src/api/experimentApi.ts) | Chuyển yêu cầu benchmark và thử nghiệm sang HTTP | [README](source/frontend/src/api/experimentApi.ts/README.md) |
| [`frontend/src/api/historyApi.ts`](../frontend/src/api/historyApi.ts) | Đọc trang lịch sử và xóa lượt theo ID | [README](source/frontend/src/api/historyApi.ts/README.md) |
| [`frontend/src/api/simulationApi.ts`](../frontend/src/api/simulationApi.ts) | Ánh xạ kết quả mô phỏng và đọc thông tin AI | [README](source/frontend/src/api/simulationApi.ts/README.md) |
| [`frontend/src/components/AuthModal.tsx`](../frontend/src/components/AuthModal.tsx) | Điều khiển hộp thoại tài khoản | [README](source/frontend/src/components/AuthModal.tsx/README.md) |
| [`frontend/src/components/ControllerTable.tsx`](../frontend/src/components/ControllerTable.tsx) | Hiển thị bảng chỉ số cuối phiên của ba chính sách | [README](source/frontend/src/components/ControllerTable.tsx/README.md) |
| [`frontend/src/components/Experiments.tsx`](../frontend/src/components/Experiments.tsx) | Trình bày model, benchmark, biểu đồ cột và CSV | [README](source/frontend/src/components/Experiments.tsx/README.md) |
| [`frontend/src/components/HistoryPanel.tsx`](../frontend/src/components/HistoryPanel.tsx) | Hiển thị lịch sử riêng và yêu cầu xóa | [README](source/frontend/src/components/HistoryPanel.tsx/README.md) |
| [`frontend/src/components/IntersectionCanvas.tsx`](../frontend/src/components/IntersectionCanvas.tsx) | Vẽ ngã tư 2.5D từ một frame | [README](source/frontend/src/components/IntersectionCanvas.tsx/README.md) |
| [`frontend/src/components/MetricsCharts.tsx`](../frontend/src/components/MetricsCharts.tsx) | Vẽ chuỗi hàng chờ và đường huấn luyện | [README](source/frontend/src/components/MetricsCharts.tsx/README.md) |
| [`frontend/src/components/SimulationForm.tsx`](../frontend/src/components/SimulationForm.tsx) | Nhận kịch bản, lưu lượng và tham số trước submit | [README](source/frontend/src/components/SimulationForm.tsx/README.md) |
| [`frontend/src/hooks/useAuth.ts`](../frontend/src/hooks/useAuth.ts) | Quản lý vòng đời phiên đăng nhập chung | [README](source/frontend/src/hooks/useAuth.ts/README.md) |
| [`frontend/src/hooks/useExperiments.ts`](../frontend/src/hooks/useExperiments.ts) | Tách lựa chọn benchmark khỏi thực nghiệm riêng | [README](source/frontend/src/hooks/useExperiments.ts/README.md) |
| [`frontend/src/hooks/useHistory.ts`](../frontend/src/hooks/useHistory.ts) | Quản lý trang lịch sử và thứ tự phản hồi | [README](source/frontend/src/hooks/useHistory.ts/README.md) |
| [`frontend/src/hooks/usePlayback.ts`](../frontend/src/hooks/usePlayback.ts) | Điều khiển thời gian phát trên mảng frame | [README](source/frontend/src/hooks/usePlayback.ts/README.md) |
| [`frontend/src/hooks/useSimulation.ts`](../frontend/src/hooks/useSimulation.ts) | Kiểm soát cấu hình và vòng đời một lần chạy | [README](source/frontend/src/hooks/useSimulation.ts/README.md) |
| [`frontend/src/index.css`](../frontend/src/index.css) | Thiết lập nền tối, điều khiển và khả năng truy cập | [README](source/frontend/src/index.css/README.md) |
| [`frontend/src/layouts/MainLayout.tsx`](../frontend/src/layouts/MainLayout.tsx) | Hiển thị khung điều hướng và hoạt động phiên | [README](source/frontend/src/layouts/MainLayout.tsx/README.md) |
| [`frontend/src/main.tsx`](../frontend/src/main.tsx) | Khởi tạo cây React tại phần tử root | [README](source/frontend/src/main.tsx/README.md) |
| [`frontend/src/pages/SimulationPage.tsx`](../frontend/src/pages/SimulationPage.tsx) | Kết hợp form, hai ngã tư, phân tích và lịch sử | [README](source/frontend/src/pages/SimulationPage.tsx/README.md) |
| [`frontend/src/services/httpClient.ts`](../frontend/src/services/httpClient.ts) | Thực hiện fetch, giải mã body và bảo vệ phiên mới | [README](source/frontend/src/services/httpClient.ts/README.md) |
| [`frontend/src/traffic.ts`](../frontend/src/traffic.ts) | Định nghĩa preset, thứ tự hướng và định dạng hiển thị | [README](source/frontend/src/traffic.ts/README.md) |
| [`frontend/src/types/simulation.ts`](../frontend/src/types/simulation.ts) | Mô tả các kiểu TypeScript trao đổi với API | [README](source/frontend/src/types/simulation.ts/README.md) |
| [`frontend/vite.config.ts`](../frontend/vite.config.ts) | Bật plugin React cho Vite | [README](source/frontend/vite.config.ts/README.md) |

## NestJS (23)

| Nguồn | Vai trò | Hướng dẫn |
|---|---|---|
| [`gateway/src/app.module.ts`](../gateway/src/app.module.ts) | Đăng ký module và các thành phần toàn cục của NestJS | [README](source/gateway/src/app.module.ts/README.md) |
| [`gateway/src/common/decorators/public.decorator.ts`](../gateway/src/common/decorators/public.decorator.ts) | Gắn metadata công khai cho route | [README](source/gateway/src/common/decorators/public.decorator.ts/README.md) |
| [`gateway/src/common/filters/http-exception.filter.ts`](../gateway/src/common/filters/http-exception.filter.ts) | Chuyển ngoại lệ NestJS thành cấu trúc error | [README](source/gateway/src/common/filters/http-exception.filter.ts/README.md) |
| [`gateway/src/common/guards/auth.guard.ts`](../gateway/src/common/guards/auth.guard.ts) | Xác minh Bearer trước khi xử lý route bảo vệ | [README](source/gateway/src/common/guards/auth.guard.ts/README.md) |
| [`gateway/src/common/interceptors/logging.interceptor.ts`](../gateway/src/common/interceptors/logging.interceptor.ts) | Đo thời gian xử lý phía trong Guard | [README](source/gateway/src/common/interceptors/logging.interceptor.ts/README.md) |
| [`gateway/src/common/middleware/logger.middleware.ts`](../gateway/src/common/middleware/logger.middleware.ts) | Gắn Request ID và ghi thời lượng HTTP | [README](source/gateway/src/common/middleware/logger.middleware.ts/README.md) |
| [`gateway/src/common/validation.ts`](../gateway/src/common/validation.ts) | Chuyển kiểu DTO và tạo lỗi 422 | [README](source/gateway/src/common/validation.ts/README.md) |
| [`gateway/src/infrastructure/fastapi.client.ts`](../gateway/src/infrastructure/fastapi.client.ts) | Gọi HTTP nội bộ từ NestJS sang FastAPI | [README](source/gateway/src/infrastructure/fastapi.client.ts/README.md) |
| [`gateway/src/infrastructure/fastapi.module.ts`](../gateway/src/infrastructure/fastapi.module.ts) | Cung cấp FastApiClient cho toàn ứng dụng | [README](source/gateway/src/infrastructure/fastapi.module.ts/README.md) |
| [`gateway/src/main.ts`](../gateway/src/main.ts) | Khởi động NestJS và bật middleware, CORS, pipe | [README](source/gateway/src/main.ts/README.md) |
| [`gateway/src/modules/auth/auth.controller.ts`](../gateway/src/modules/auth/auth.controller.ts) | Định tuyến tài khoản tại gateway | [README](source/gateway/src/modules/auth/auth.controller.ts/README.md) |
| [`gateway/src/modules/auth/auth.dto.ts`](../gateway/src/modules/auth/auth.dto.ts) | Kiểm tra form đăng ký và đăng nhập tại gateway | [README](source/gateway/src/modules/auth/auth.dto.ts/README.md) |
| [`gateway/src/modules/auth/auth.module.ts`](../gateway/src/modules/auth/auth.module.ts) | Kết nối controller và service xác thực | [README](source/gateway/src/modules/auth/auth.module.ts/README.md) |
| [`gateway/src/modules/auth/auth.service.ts`](../gateway/src/modules/auth/auth.service.ts) | Chuyển nghiệp vụ tài khoản sang Python | [README](source/gateway/src/modules/auth/auth.service.ts/README.md) |
| [`gateway/src/modules/experiments/experiments.controller.ts`](../gateway/src/modules/experiments/experiments.controller.ts) | Tách đọc benchmark và chạy thực nghiệm | [README](source/gateway/src/modules/experiments/experiments.controller.ts/README.md) |
| [`gateway/src/modules/experiments/experiments.dto.ts`](../gateway/src/modules/experiments/experiments.dto.ts) | Giới hạn cấu hình và tổng tải thực nghiệm | [README](source/gateway/src/modules/experiments/experiments.dto.ts/README.md) |
| [`gateway/src/modules/experiments/experiments.module.ts`](../gateway/src/modules/experiments/experiments.module.ts) | Đăng ký nhóm endpoint nghiên cứu tại NestJS | [README](source/gateway/src/modules/experiments/experiments.module.ts/README.md) |
| [`gateway/src/modules/experiments/experiments.service.ts`](../gateway/src/modules/experiments/experiments.service.ts) | Gửi yêu cầu đánh giá tới FastAPI | [README](source/gateway/src/modules/experiments/experiments.service.ts/README.md) |
| [`gateway/src/modules/health/health.module.ts`](../gateway/src/modules/health/health.module.ts) | Kiểm tra đường truyền gateway tới FastAPI | [README](source/gateway/src/modules/health/health.module.ts/README.md) |
| [`gateway/src/modules/simulation/simulation.controller.ts`](../gateway/src/modules/simulation/simulation.controller.ts) | Tiếp nhận mô phỏng, lịch sử và thông tin mô hình | [README](source/gateway/src/modules/simulation/simulation.controller.ts/README.md) |
| [`gateway/src/modules/simulation/simulation.dto.ts`](../gateway/src/modules/simulation/simulation.dto.ts) | Ràng buộc bốn hướng, thời lượng, phân trang và ID | [README](source/gateway/src/modules/simulation/simulation.dto.ts/README.md) |
| [`gateway/src/modules/simulation/simulation.module.ts`](../gateway/src/modules/simulation/simulation.module.ts) | Đăng ký nhóm API điều khiển giao thông | [README](source/gateway/src/modules/simulation/simulation.module.ts/README.md) |
| [`gateway/src/modules/simulation/simulation.service.ts`](../gateway/src/modules/simulation/simulation.service.ts) | Điều phối năm lời gọi của nhóm mô phỏng | [README](source/gateway/src/modules/simulation/simulation.service.ts/README.md) |

## FastAPI (19)

| Nguồn | Vai trò | Hướng dẫn |
|---|---|---|
| [`backend/app/__init__.py`](../backend/app/__init__.py) | Khai báo package Python app | [README](source/backend/app/__init__.py/README.md) |
| [`backend/app/core/__init__.py`](../backend/app/core/__init__.py) | Đánh dấu package hạ tầng dùng chung | [README](source/backend/app/core/__init__.py/README.md) |
| [`backend/app/core/config.py`](../backend/app/core/config.py) | Đọc biến môi trường của tiến trình Python | [README](source/backend/app/core/config.py/README.md) |
| [`backend/app/core/database.py`](../backend/app/core/database.py) | Tạo engine và cấp Session cho mỗi request | [README](source/backend/app/core/database.py/README.md) |
| [`backend/app/core/security.py`](../backend/app/core/security.py) | Băm mật khẩu và xác minh người dùng qua JWT | [README](source/backend/app/core/security.py/README.md) |
| [`backend/app/main.py`](../backend/app/main.py) | Khởi động FastAPI và chuẩn hóa phản hồi lỗi | [README](source/backend/app/main.py/README.md) |
| [`backend/app/modules/__init__.py`](../backend/app/modules/__init__.py) | Tổ chức package các miền nghiệp vụ | [README](source/backend/app/modules/__init__.py/README.md) |
| [`backend/app/modules/auth/__init__.py`](../backend/app/modules/auth/__init__.py) | Đánh dấu package tài khoản | [README](source/backend/app/modules/auth/__init__.py/README.md) |
| [`backend/app/modules/auth/controller.py`](../backend/app/modules/auth/controller.py) | Tiếp nhận đăng ký, đăng nhập và hồ sơ | [README](source/backend/app/modules/auth/controller.py/README.md) |
| [`backend/app/modules/auth/models.py`](../backend/app/modules/auth/models.py) | Ánh xạ tài khoản vào bảng users | [README](source/backend/app/modules/auth/models.py/README.md) |
| [`backend/app/modules/auth/repository.py`](../backend/app/modules/auth/repository.py) | Truy vấn và thêm tài khoản bằng SQLAlchemy | [README](source/backend/app/modules/auth/repository.py/README.md) |
| [`backend/app/modules/auth/schemas.py`](../backend/app/modules/auth/schemas.py) | Kiểm tra dữ liệu tài khoản và lọc hồ sơ trả về | [README](source/backend/app/modules/auth/schemas.py/README.md) |
| [`backend/app/modules/auth/service.py`](../backend/app/modules/auth/service.py) | Xử lý nghiệp vụ đăng ký và đăng nhập | [README](source/backend/app/modules/auth/service.py/README.md) |
| [`backend/app/modules/simulation/__init__.py`](../backend/app/modules/simulation/__init__.py) | Nhận diện package mô phỏng và nghiên cứu | [README](source/backend/app/modules/simulation/__init__.py/README.md) |
| [`backend/app/modules/simulation/controller.py`](../backend/app/modules/simulation/controller.py) | Phân tuyến mô phỏng, lịch sử và nghiên cứu | [README](source/backend/app/modules/simulation/controller.py/README.md) |
| [`backend/app/modules/simulation/models.py`](../backend/app/modules/simulation/models.py) | Lưu chỉ số một lượt trong simulation_runs | [README](source/backend/app/modules/simulation/models.py/README.md) |
| [`backend/app/modules/simulation/repository.py`](../backend/app/modules/simulation/repository.py) | Ghi và truy vấn lịch sử theo chủ sở hữu | [README](source/backend/app/modules/simulation/repository.py/README.md) |
| [`backend/app/modules/simulation/schemas.py`](../backend/app/modules/simulation/schemas.py) | Định nghĩa hợp đồng Pydantic cho mô phỏng | [README](source/backend/app/modules/simulation/schemas.py/README.md) |
| [`backend/app/modules/simulation/service.py`](../backend/app/modules/simulation/service.py) | Điều phối ba chính sách và giao dịch mô phỏng | [README](source/backend/app/modules/simulation/service.py/README.md) |

## Domain và AI (5)

| Nguồn | Vai trò | Hướng dẫn |
|---|---|---|
| [`backend/app/modules/simulation/domain/__init__.py`](../backend/app/modules/simulation/domain/__init__.py) | Đánh dấu package thuật toán giao thông | [README](source/backend/app/modules/simulation/domain/__init__.py/README.md) |
| [`backend/app/modules/simulation/domain/controllers.py`](../backend/app/modules/simulation/domain/controllers.py) | Chọn chính sách và chạy từng bước mô phỏng | [README](source/backend/app/modules/simulation/domain/controllers.py/README.md) |
| [`backend/app/modules/simulation/domain/evaluation.py`](../backend/app/modules/simulation/domain/evaluation.py) | Tổng hợp thống kê theo cặp seed | [README](source/backend/app/modules/simulation/domain/evaluation.py/README.md) |
| [`backend/app/modules/simulation/domain/q_agent.py`](../backend/app/modules/simulation/domain/q_agent.py) | Nạp và kiểm tra bảng Q chỉ đọc | [README](source/backend/app/modules/simulation/domain/q_agent.py/README.md) |
| [`backend/app/modules/simulation/domain/traffic_env.py`](../backend/app/modules/simulation/domain/traffic_env.py) | Mô phỏng pha đèn, xe đến, hàng FIFO và reward | [README](source/backend/app/modules/simulation/domain/traffic_env.py/README.md) |

## Scripts (5)

| Nguồn | Vai trò | Hướng dẫn |
|---|---|---|
| [`backend/scripts/evaluate_rl.py`](../backend/scripts/evaluate_rl.py) | Đánh giá offline mô hình đã đóng băng | [README](source/backend/scripts/evaluate_rl.py/README.md) |
| [`backend/scripts/plot_results.py`](../backend/scripts/plot_results.py) | Vẽ hình báo cáo từ kết quả đã lưu | [README](source/backend/scripts/plot_results.py/README.md) |
| [`backend/scripts/train_rl.py`](../backend/scripts/train_rl.py) | Huấn luyện, chọn checkpoint và xuất bảng Q | [README](source/backend/scripts/train_rl.py/README.md) |
| [`backend/scripts/verify_gateway.py`](../backend/scripts/verify_gateway.py) | So sánh trực tiếp API Python và API công khai | [README](source/backend/scripts/verify_gateway.py/README.md) |
| [`backend/scripts/verify_ui.py`](../backend/scripts/verify_ui.py) | Kiểm thử toàn tuyến bằng Chrome và SQLite tạm | [README](source/backend/scripts/verify_ui.py/README.md) |

## Tests (4)

| Nguồn | Vai trò | Hướng dẫn |
|---|---|---|
| [`backend/tests/k6_stress_test.js`](../backend/tests/k6_stress_test.js) | Tạo tải k6 cho mô phỏng hoặc thực nghiệm | [README](source/backend/tests/k6_stress_test.js/README.md) |
| [`backend/tests/test_e2e_api.py`](../backend/tests/test_e2e_api.py) | Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy | [README](source/backend/tests/test_e2e_api.py/README.md) |
| [`backend/tests/test_unit_env.py`](../backend/tests/test_unit_env.py) | Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập | [README](source/backend/tests/test_unit_env.py/README.md) |
| [`gateway/test/gateway.test.cjs`](../gateway/test/gateway.test.cjs) | Kiểm tra lifecycle NestJS với HTTP upstream tạm | [README](source/gateway/test/gateway.test.cjs/README.md) |

## Cấu hình (14)

| Nguồn | Vai trò | Hướng dẫn |
|---|---|---|
| [`.gitignore`](../.gitignore) | Quy tắc bỏ qua tệp cục bộ ở gốc | [README](source/.gitignore/README.md) |
| [`backend/.env.example`](../backend/.env.example) | Mẫu cấu hình tiến trình FastAPI | [README](source/backend/.env.example/README.md) |
| [`backend/requirements.txt`](../backend/requirements.txt) | Khóa phiên bản thư viện Python cho ứng dụng và pytest | [README](source/backend/requirements.txt/README.md) |
| [`frontend/.env.example`](../frontend/.env.example) | Mẫu địa chỉ API dành cho Vite | [README](source/frontend/.env.example/README.md) |
| [`frontend/.gitignore`](../frontend/.gitignore) | Loại đầu ra và thiết lập IDE của frontend khỏi Git | [README](source/frontend/.gitignore/README.md) |
| [`frontend/.oxlintrc.json`](../frontend/.oxlintrc.json) | Thiết lập Oxlint cho React và TypeScript | [README](source/frontend/.oxlintrc.json/README.md) |
| [`frontend/package.json`](../frontend/package.json) | Khai báo lệnh và thư viện của dashboard | [README](source/frontend/package.json/README.md) |
| [`frontend/tsconfig.app.json`](../frontend/tsconfig.app.json) | Kiểm tra kiểu cho mã chạy trong trình duyệt | [README](source/frontend/tsconfig.app.json/README.md) |
| [`frontend/tsconfig.json`](../frontend/tsconfig.json) | Nối hai project TypeScript frontend | [README](source/frontend/tsconfig.json/README.md) |
| [`frontend/tsconfig.node.json`](../frontend/tsconfig.node.json) | Kiểm tra cấu hình Vite trong môi trường Node | [README](source/frontend/tsconfig.node.json/README.md) |
| [`gateway/.env.example`](../gateway/.env.example) | Mẫu biến môi trường của gateway | [README](source/gateway/.env.example/README.md) |
| [`gateway/.gitignore`](../gateway/.gitignore) | Loại bản build và biến riêng của gateway | [README](source/gateway/.gitignore/README.md) |
| [`gateway/package.json`](../gateway/package.json) | Quản lý dependency và script của NestJS | [README](source/gateway/package.json/README.md) |
| [`gateway/tsconfig.json`](../gateway/tsconfig.json) | Biên dịch TypeScript gateway và metadata cho DI | [README](source/gateway/tsconfig.json/README.md) |
