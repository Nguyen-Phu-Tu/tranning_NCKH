# Phân công học và bảo vệ Smart Traffic

[Kiến thức chung](SHARED_KNOWLEDGE.md) · [Tứ](MEMBER_1_STUDY_GUIDE.md) · [Thành viên 2](MEMBER_2_STUDY_GUIDE.md) · [Lịch học](STUDY_ROADMAP.md) · [Báo cáo](PRESENTATION_PLAN.md)

**Đề xuất C.** Nguyễn Phú Tứ (TV1) theo một quyết định đèn từ dữ liệu đến kết quả. TV2 theo một yêu cầu từ trình duyệt đến khi xác định được người dùng và hiển thị phản hồi. Phân công này xác định người học sâu và trả lời trước. Hai bạn tự nêu phần đã trực tiếp thực hiện khi được hỏi về tác giả hoặc việc dùng AI. Chưa có dữ liệu về sở trường TV2.

## Cách ước lượng

Mỗi cột chấm từ 1 (ít công ôn) tới 10 (cần luyện nhiều). **Mã** xét độ rộng phần phải đọc, **Logic** xét số nhánh và trạng thái, **Nền** xét kiến thức mới, **Phụ** xét số thành phần liên quan, **Giải** xét độ khó giảng lại, **Hỏi** xét câu hỏi nối tiếp, **Vai** xét tầm quan trọng, **Rủi** xét tác động khi demo lỗi. Điểm là nhận định để ưu tiên, không quy đổi cơ học sang giờ.

| Cụm học | Mã | Logic | Nền | Phụ | Giải | Hỏi | Vai | Rủi | Lý do và người chính | Giờ |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
| Môi trường và điều khiển | 7 | 9 | 7 | 5 | 8 | 9 | 10 | 8 | TV1 phải tự tính một bước, pha vàng, FIFO, xe bị loại | 3 |
| Training và validation | 7 | 10 | 9 | 6 | 9 | 10 | 10 | 5 | TV1 phải phân biệt điểm tức thời, giá trị Q và chọn checkpoint | 3 |
| Inference, evaluation và benchmark | 7 | 8 | 9 | 8 | 9 | 10 | 10 | 9 | TV1 kiểm tra model, phép so theo cặp và trường hợp thua | 3 |
| FastAPI Simulation, DB và lịch sử | 8 | 8 | 7 | 9 | 7 | 8 | 9 | 9 | TV1 theo dõi quyền, flush, commit, rollback và response | 3 |
| Biểu đồ, thực nghiệm, test Python | 8 | 7 | 7 | 7 | 7 | 8 | 8 | 7 | TV1 kiểm tra nguồn số liệu và giả thuyết bằng test | 2 |
| React, form, Canvas và playback | 9 | 7 | 7 | 7 | 6 | 6 | 8 | 9 | TV2 phải thao tác trực tiếp và giải thích hai khung | 3 |
| Hook, phiên, HTTP client và API | 8 | 9 | 8 | 9 | 8 | 9 | 9 | 9 | TV2 xử lý hủy, phản hồi muộn, status và đồng bộ lịch sử | 3 |
| NestJS và giao tiếp Python | 8 | 8 | 8 | 9 | 8 | 9 | 9 | 10 | TV2 lần theo hai request nội bộ và thứ tự guard, pipe | 3 |
| Auth hai tầng và khởi động | 7 | 8 | 8 | 8 | 7 | 8 | 8 | 9 | TV2 truy vết JWT, bcrypt và user trong DB | 2,5 |
| Tích hợp, kiểm thử gateway và demo | 7 | 7 | 7 | 9 | 6 | 8 | 9 | 10 | TV2 khoanh vùng lỗi cổng, hết phiên, timeout | 2 |

## So sánh phương án

Ước lượng cho mỗi người gồm 3,5 giờ cùng luyện. Các mốc dựa trên buổi đọc, tự giải thích và thực hành, giả định cả hai có sẵn môi trường chạy. Thời gian có thể điều chỉnh sau buổi đầu.

| Cách chia | TV1 / TV2 | Điểm thuận lợi | Bất lợi và rủi ro |
|---|---|---|---|
| A. TV1 toàn Python, DB, AI và đánh giá. TV2 React, NestJS, guard, HTTP, tích hợp và demo | 20 / 15 giờ, 57% / 43% | Ranh giới theo ngôn ngữ rõ | TV1 phải ôn cả Auth Python và toán. TV2 dễ dừng ở guard khi bị hỏi ai xác minh JWT. |
| B. TV1 chỉ thuật toán, môi trường, training, inference, phân tích. TV2 toàn web, hai backend, DB, auth và tích hợp | 14 / 21 giờ, 40% / 60% | TV1 có nhiều thời gian luyện thuật toán | TV2 phải giải thích cả giao dịch lẫn React. TV1 dễ bỏ lỡ nơi mô hình được gọi thật. |
| **C. TV1 phụ trách kết quả xuyên suốt, TV2 phụ trách yêu cầu và phiên** | **17,5 / 17 giờ, 50,7% / 49,3%** | TV1 tận dụng định hướng dữ liệu và trình bày tới biểu đồ. TV2 theo được JWT từ form tới Python. | Hai người cùng đi qua DB và API. Luyện chuyển lời ở các điểm dưới để tránh trả lời chồng nhau. |

## Điểm bàn giao

| Sự kiện | Người dẫn | Người phối hợp và bằng chứng |
|---|---|---|
| Đăng nhập, gửi POST | TV2 chỉ form, Bearer và guard | TV1 giải thích user.id trong controller và quyền chủ sở hữu |
| FastAPI nhận SimulationCreateRequest | TV1 giải thích ba chính sách, giao dịch và kết quả | TV2 đối chiếu SimulationDto, ID của request và 201 |
| Phản hồi metrics, frames | TV2 chỉ khung hình và cách đánh số | TV1 chỉ mẫu số thời gian chờ, nguồn biểu đồ và benchmark |
| Mất mạng sau khi gửi | TV2 kiểm tra health và lịch sử trước khi thử lại | TV1 phân biệt flush và commit, xác định khả năng đã lưu |

## Ma trận trách nhiệm

Mỗi dòng có một người học chính. Người còn lại học đến mức giải thích đầu vào, đầu ra tại các điểm bàn giao. Thứ tự đọc và mức ưu tiên nằm trong hai hướng dẫn cá nhân. Phạm vi theo [mục lục Giai đoạn 2](../SOURCE_CODE_INDEX.md), gồm 83 nguồn và 14 cấu hình. Artifact, báo cáo và database được giải thích tại module sử dụng.

| Nguồn | Chính | Nội dung cần nắm | Tra cứu |
|---|---|---|---|
| [frontend/index.html](../../frontend/index.html) | TV2 | Cung cấp trang HTML mà Vite phục vụ | [README](../source/frontend/index.html/README.md) |
| [frontend/src/App.css](../../frontend/src/App.css) | TV2 | Bố trí dashboard thích ứng theo kích thước màn hình | [README](../source/frontend/src/App.css/README.md) |
| [frontend/src/App.tsx](../../frontend/src/App.tsx) | TV2 | Ghép layout, phiên và trang mô phỏng | [README](../source/frontend/src/App.tsx/README.md) |
| [frontend/src/api/authApi.ts](../../frontend/src/api/authApi.ts) | TV2 | Gọi ba API xác thực từ trình duyệt | [README](../source/frontend/src/api/authApi.ts/README.md) |
| [frontend/src/api/experimentApi.ts](../../frontend/src/api/experimentApi.ts) | TV1 | Chuyển yêu cầu benchmark và thử nghiệm sang HTTP | [README](../source/frontend/src/api/experimentApi.ts/README.md) |
| [frontend/src/api/historyApi.ts](../../frontend/src/api/historyApi.ts) | TV2 | Đọc trang lịch sử và xóa lượt theo ID | [README](../source/frontend/src/api/historyApi.ts/README.md) |
| [frontend/src/api/simulationApi.ts](../../frontend/src/api/simulationApi.ts) | TV2 | Ánh xạ kết quả mô phỏng và đọc thông tin AI | [README](../source/frontend/src/api/simulationApi.ts/README.md) |
| [frontend/src/components/AuthModal.tsx](../../frontend/src/components/AuthModal.tsx) | TV2 | Điều khiển hộp thoại tài khoản | [README](../source/frontend/src/components/AuthModal.tsx/README.md) |
| [frontend/src/components/ControllerTable.tsx](../../frontend/src/components/ControllerTable.tsx) | TV1 | Hiển thị bảng chỉ số cuối phiên của ba chính sách | [README](../source/frontend/src/components/ControllerTable.tsx/README.md) |
| [frontend/src/components/Experiments.tsx](../../frontend/src/components/Experiments.tsx) | TV1 | Trình bày model, benchmark, biểu đồ cột và CSV | [README](../source/frontend/src/components/Experiments.tsx/README.md) |
| [frontend/src/components/HistoryPanel.tsx](../../frontend/src/components/HistoryPanel.tsx) | TV2 | Hiển thị lịch sử riêng và yêu cầu xóa | [README](../source/frontend/src/components/HistoryPanel.tsx/README.md) |
| [frontend/src/components/IntersectionCanvas.tsx](../../frontend/src/components/IntersectionCanvas.tsx) | TV2 | Vẽ ngã tư 2.5D từ một frame | [README](../source/frontend/src/components/IntersectionCanvas.tsx/README.md) |
| [frontend/src/components/MetricsCharts.tsx](../../frontend/src/components/MetricsCharts.tsx) | TV1 | Vẽ chuỗi hàng chờ và đường huấn luyện | [README](../source/frontend/src/components/MetricsCharts.tsx/README.md) |
| [frontend/src/components/SimulationForm.tsx](../../frontend/src/components/SimulationForm.tsx) | TV2 | Nhận kịch bản, lưu lượng và tham số trước submit | [README](../source/frontend/src/components/SimulationForm.tsx/README.md) |
| [frontend/src/hooks/useAuth.ts](../../frontend/src/hooks/useAuth.ts) | TV2 | Quản lý vòng đời phiên đăng nhập chung | [README](../source/frontend/src/hooks/useAuth.ts/README.md) |
| [frontend/src/hooks/useExperiments.ts](../../frontend/src/hooks/useExperiments.ts) | TV1 | Tách lựa chọn benchmark khỏi thực nghiệm riêng | [README](../source/frontend/src/hooks/useExperiments.ts/README.md) |
| [frontend/src/hooks/useHistory.ts](../../frontend/src/hooks/useHistory.ts) | TV2 | Quản lý trang lịch sử và thứ tự phản hồi | [README](../source/frontend/src/hooks/useHistory.ts/README.md) |
| [frontend/src/hooks/usePlayback.ts](../../frontend/src/hooks/usePlayback.ts) | TV2 | Điều khiển thời gian phát trên mảng frame | [README](../source/frontend/src/hooks/usePlayback.ts/README.md) |
| [frontend/src/hooks/useSimulation.ts](../../frontend/src/hooks/useSimulation.ts) | TV2 | Kiểm soát cấu hình và vòng đời một lần chạy | [README](../source/frontend/src/hooks/useSimulation.ts/README.md) |
| [frontend/src/index.css](../../frontend/src/index.css) | TV2 | Thiết lập nền tối, điều khiển và khả năng truy cập | [README](../source/frontend/src/index.css/README.md) |
| [frontend/src/layouts/MainLayout.tsx](../../frontend/src/layouts/MainLayout.tsx) | TV2 | Hiển thị khung điều hướng và hoạt động phiên | [README](../source/frontend/src/layouts/MainLayout.tsx/README.md) |
| [frontend/src/main.tsx](../../frontend/src/main.tsx) | TV2 | Khởi tạo cây React tại phần tử root | [README](../source/frontend/src/main.tsx/README.md) |
| [frontend/src/pages/SimulationPage.tsx](../../frontend/src/pages/SimulationPage.tsx) | TV2 | Kết hợp form, hai ngã tư, phân tích và lịch sử | [README](../source/frontend/src/pages/SimulationPage.tsx/README.md) |
| [frontend/src/services/httpClient.ts](../../frontend/src/services/httpClient.ts) | TV2 | Thực hiện fetch, giải mã body và bảo vệ phiên mới | [README](../source/frontend/src/services/httpClient.ts/README.md) |
| [frontend/src/traffic.ts](../../frontend/src/traffic.ts) | TV2 | Định nghĩa preset, thứ tự hướng và định dạng hiển thị | [README](../source/frontend/src/traffic.ts/README.md) |
| [frontend/src/types/simulation.ts](../../frontend/src/types/simulation.ts) | TV2 | Mô tả các kiểu TypeScript trao đổi với API | [README](../source/frontend/src/types/simulation.ts/README.md) |
| [frontend/vite.config.ts](../../frontend/vite.config.ts) | TV2 | Bật plugin React cho Vite | [README](../source/frontend/vite.config.ts/README.md) |
| [gateway/src/app.module.ts](../../gateway/src/app.module.ts) | TV2 | Đăng ký module và các thành phần toàn cục của NestJS | [README](../source/gateway/src/app.module.ts/README.md) |
| [gateway/src/common/decorators/public.decorator.ts](../../gateway/src/common/decorators/public.decorator.ts) | TV2 | Gắn metadata công khai cho route | [README](../source/gateway/src/common/decorators/public.decorator.ts/README.md) |
| [gateway/src/common/filters/http-exception.filter.ts](../../gateway/src/common/filters/http-exception.filter.ts) | TV2 | Chuyển ngoại lệ NestJS thành cấu trúc error | [README](../source/gateway/src/common/filters/http-exception.filter.ts/README.md) |
| [gateway/src/common/guards/auth.guard.ts](../../gateway/src/common/guards/auth.guard.ts) | TV2 | Xác minh Bearer trước khi xử lý route bảo vệ | [README](../source/gateway/src/common/guards/auth.guard.ts/README.md) |
| [gateway/src/common/interceptors/logging.interceptor.ts](../../gateway/src/common/interceptors/logging.interceptor.ts) | TV2 | Đo thời gian xử lý phía trong Guard | [README](../source/gateway/src/common/interceptors/logging.interceptor.ts/README.md) |
| [gateway/src/common/middleware/logger.middleware.ts](../../gateway/src/common/middleware/logger.middleware.ts) | TV2 | Gắn Request ID và ghi thời lượng HTTP | [README](../source/gateway/src/common/middleware/logger.middleware.ts/README.md) |
| [gateway/src/common/validation.ts](../../gateway/src/common/validation.ts) | TV2 | Chuyển kiểu DTO và tạo lỗi 422 | [README](../source/gateway/src/common/validation.ts/README.md) |
| [gateway/src/infrastructure/fastapi.client.ts](../../gateway/src/infrastructure/fastapi.client.ts) | TV2 | Gọi HTTP nội bộ từ NestJS sang FastAPI | [README](../source/gateway/src/infrastructure/fastapi.client.ts/README.md) |
| [gateway/src/infrastructure/fastapi.module.ts](../../gateway/src/infrastructure/fastapi.module.ts) | TV2 | Cung cấp FastApiClient cho toàn ứng dụng | [README](../source/gateway/src/infrastructure/fastapi.module.ts/README.md) |
| [gateway/src/main.ts](../../gateway/src/main.ts) | TV2 | Khởi động NestJS và bật middleware, CORS, pipe | [README](../source/gateway/src/main.ts/README.md) |
| [gateway/src/modules/auth/auth.controller.ts](../../gateway/src/modules/auth/auth.controller.ts) | TV2 | Định tuyến tài khoản tại gateway | [README](../source/gateway/src/modules/auth/auth.controller.ts/README.md) |
| [gateway/src/modules/auth/auth.dto.ts](../../gateway/src/modules/auth/auth.dto.ts) | TV2 | Kiểm tra form đăng ký và đăng nhập tại gateway | [README](../source/gateway/src/modules/auth/auth.dto.ts/README.md) |
| [gateway/src/modules/auth/auth.module.ts](../../gateway/src/modules/auth/auth.module.ts) | TV2 | Kết nối controller và service xác thực | [README](../source/gateway/src/modules/auth/auth.module.ts/README.md) |
| [gateway/src/modules/auth/auth.service.ts](../../gateway/src/modules/auth/auth.service.ts) | TV2 | Chuyển nghiệp vụ tài khoản sang Python | [README](../source/gateway/src/modules/auth/auth.service.ts/README.md) |
| [gateway/src/modules/experiments/experiments.controller.ts](../../gateway/src/modules/experiments/experiments.controller.ts) | TV2 | Tách đọc benchmark và chạy thực nghiệm | [README](../source/gateway/src/modules/experiments/experiments.controller.ts/README.md) |
| [gateway/src/modules/experiments/experiments.dto.ts](../../gateway/src/modules/experiments/experiments.dto.ts) | TV2 | Giới hạn cấu hình và tổng tải thực nghiệm | [README](../source/gateway/src/modules/experiments/experiments.dto.ts/README.md) |
| [gateway/src/modules/experiments/experiments.module.ts](../../gateway/src/modules/experiments/experiments.module.ts) | TV2 | Đăng ký nhóm endpoint nghiên cứu tại NestJS | [README](../source/gateway/src/modules/experiments/experiments.module.ts/README.md) |
| [gateway/src/modules/experiments/experiments.service.ts](../../gateway/src/modules/experiments/experiments.service.ts) | TV2 | Gửi yêu cầu đánh giá tới FastAPI | [README](../source/gateway/src/modules/experiments/experiments.service.ts/README.md) |
| [gateway/src/modules/health/health.module.ts](../../gateway/src/modules/health/health.module.ts) | TV2 | Kiểm tra đường truyền gateway tới FastAPI | [README](../source/gateway/src/modules/health/health.module.ts/README.md) |
| [gateway/src/modules/simulation/simulation.controller.ts](../../gateway/src/modules/simulation/simulation.controller.ts) | TV2 | Tiếp nhận mô phỏng, lịch sử và thông tin mô hình | [README](../source/gateway/src/modules/simulation/simulation.controller.ts/README.md) |
| [gateway/src/modules/simulation/simulation.dto.ts](../../gateway/src/modules/simulation/simulation.dto.ts) | TV2 | Ràng buộc bốn hướng, thời lượng, phân trang và ID | [README](../source/gateway/src/modules/simulation/simulation.dto.ts/README.md) |
| [gateway/src/modules/simulation/simulation.module.ts](../../gateway/src/modules/simulation/simulation.module.ts) | TV2 | Đăng ký nhóm API điều khiển giao thông | [README](../source/gateway/src/modules/simulation/simulation.module.ts/README.md) |
| [gateway/src/modules/simulation/simulation.service.ts](../../gateway/src/modules/simulation/simulation.service.ts) | TV2 | Điều phối năm lời gọi của nhóm mô phỏng | [README](../source/gateway/src/modules/simulation/simulation.service.ts/README.md) |
| [backend/app/__init__.py](../../backend/app/__init__.py) | TV2 | Khai báo package Python app | [README](../source/backend/app/__init__.py/README.md) |
| [backend/app/core/__init__.py](../../backend/app/core/__init__.py) | TV2 | Đánh dấu package hạ tầng dùng chung | [README](../source/backend/app/core/__init__.py/README.md) |
| [backend/app/core/config.py](../../backend/app/core/config.py) | TV2 | Đọc biến môi trường của tiến trình Python | [README](../source/backend/app/core/config.py/README.md) |
| [backend/app/core/database.py](../../backend/app/core/database.py) | TV1 | Tạo engine và cấp Session cho mỗi request | [README](../source/backend/app/core/database.py/README.md) |
| [backend/app/core/security.py](../../backend/app/core/security.py) | TV2 | Băm mật khẩu và xác minh người dùng qua JWT | [README](../source/backend/app/core/security.py/README.md) |
| [backend/app/main.py](../../backend/app/main.py) | TV2 | Khởi động FastAPI và chuẩn hóa phản hồi lỗi | [README](../source/backend/app/main.py/README.md) |
| [backend/app/modules/__init__.py](../../backend/app/modules/__init__.py) | TV2 | Tổ chức package các miền nghiệp vụ | [README](../source/backend/app/modules/__init__.py/README.md) |
| [backend/app/modules/auth/__init__.py](../../backend/app/modules/auth/__init__.py) | TV2 | Đánh dấu package tài khoản | [README](../source/backend/app/modules/auth/__init__.py/README.md) |
| [backend/app/modules/auth/controller.py](../../backend/app/modules/auth/controller.py) | TV2 | Tiếp nhận đăng ký, đăng nhập và hồ sơ | [README](../source/backend/app/modules/auth/controller.py/README.md) |
| [backend/app/modules/auth/models.py](../../backend/app/modules/auth/models.py) | TV2 | Ánh xạ tài khoản vào bảng users | [README](../source/backend/app/modules/auth/models.py/README.md) |
| [backend/app/modules/auth/repository.py](../../backend/app/modules/auth/repository.py) | TV2 | Truy vấn và thêm tài khoản bằng SQLAlchemy | [README](../source/backend/app/modules/auth/repository.py/README.md) |
| [backend/app/modules/auth/schemas.py](../../backend/app/modules/auth/schemas.py) | TV2 | Kiểm tra dữ liệu tài khoản và lọc hồ sơ trả về | [README](../source/backend/app/modules/auth/schemas.py/README.md) |
| [backend/app/modules/auth/service.py](../../backend/app/modules/auth/service.py) | TV2 | Xử lý nghiệp vụ đăng ký và đăng nhập | [README](../source/backend/app/modules/auth/service.py/README.md) |
| [backend/app/modules/simulation/__init__.py](../../backend/app/modules/simulation/__init__.py) | TV1 | Nhận diện package mô phỏng và nghiên cứu | [README](../source/backend/app/modules/simulation/__init__.py/README.md) |
| [backend/app/modules/simulation/controller.py](../../backend/app/modules/simulation/controller.py) | TV1 | Phân tuyến mô phỏng, lịch sử và nghiên cứu | [README](../source/backend/app/modules/simulation/controller.py/README.md) |
| [backend/app/modules/simulation/models.py](../../backend/app/modules/simulation/models.py) | TV1 | Lưu chỉ số một lượt trong simulation_runs | [README](../source/backend/app/modules/simulation/models.py/README.md) |
| [backend/app/modules/simulation/repository.py](../../backend/app/modules/simulation/repository.py) | TV1 | Ghi và truy vấn lịch sử theo chủ sở hữu | [README](../source/backend/app/modules/simulation/repository.py/README.md) |
| [backend/app/modules/simulation/schemas.py](../../backend/app/modules/simulation/schemas.py) | TV1 | Định nghĩa hợp đồng Pydantic cho mô phỏng | [README](../source/backend/app/modules/simulation/schemas.py/README.md) |
| [backend/app/modules/simulation/service.py](../../backend/app/modules/simulation/service.py) | TV1 | Điều phối ba chính sách và giao dịch mô phỏng | [README](../source/backend/app/modules/simulation/service.py/README.md) |
| [backend/app/modules/simulation/domain/__init__.py](../../backend/app/modules/simulation/domain/__init__.py) | TV1 | Đánh dấu package thuật toán giao thông | [README](../source/backend/app/modules/simulation/domain/__init__.py/README.md) |
| [backend/app/modules/simulation/domain/controllers.py](../../backend/app/modules/simulation/domain/controllers.py) | TV1 | Chọn chính sách và chạy từng bước mô phỏng | [README](../source/backend/app/modules/simulation/domain/controllers.py/README.md) |
| [backend/app/modules/simulation/domain/evaluation.py](../../backend/app/modules/simulation/domain/evaluation.py) | TV1 | Tổng hợp thống kê theo cặp seed | [README](../source/backend/app/modules/simulation/domain/evaluation.py/README.md) |
| [backend/app/modules/simulation/domain/q_agent.py](../../backend/app/modules/simulation/domain/q_agent.py) | TV1 | Nạp và kiểm tra bảng Q chỉ đọc | [README](../source/backend/app/modules/simulation/domain/q_agent.py/README.md) |
| [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) | TV1 | Mô phỏng pha đèn, xe đến, hàng FIFO và reward | [README](../source/backend/app/modules/simulation/domain/traffic_env.py/README.md) |
| [backend/scripts/evaluate_rl.py](../../backend/scripts/evaluate_rl.py) | TV1 | Đánh giá offline mô hình đã đóng băng | [README](../source/backend/scripts/evaluate_rl.py/README.md) |
| [backend/scripts/plot_results.py](../../backend/scripts/plot_results.py) | TV1 | Vẽ hình báo cáo từ kết quả đã lưu | [README](../source/backend/scripts/plot_results.py/README.md) |
| [backend/scripts/train_rl.py](../../backend/scripts/train_rl.py) | TV1 | Huấn luyện, chọn checkpoint và xuất bảng Q | [README](../source/backend/scripts/train_rl.py/README.md) |
| [backend/scripts/verify_gateway.py](../../backend/scripts/verify_gateway.py) | TV2 | So sánh trực tiếp API Python và API công khai | [README](../source/backend/scripts/verify_gateway.py/README.md) |
| [backend/scripts/verify_ui.py](../../backend/scripts/verify_ui.py) | TV2 | Kiểm thử toàn tuyến bằng Chrome và SQLite tạm | [README](../source/backend/scripts/verify_ui.py/README.md) |
| [backend/tests/k6_stress_test.js](../../backend/tests/k6_stress_test.js) | TV2 | Tạo tải k6 cho mô phỏng hoặc thực nghiệm | [README](../source/backend/tests/k6_stress_test.js/README.md) |
| [backend/tests/test_e2e_api.py](../../backend/tests/test_e2e_api.py) | TV1 | Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy | [README](../source/backend/tests/test_e2e_api.py/README.md) |
| [backend/tests/test_unit_env.py](../../backend/tests/test_unit_env.py) | TV1 | Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập | [README](../source/backend/tests/test_unit_env.py/README.md) |
| [gateway/test/gateway.test.cjs](../../gateway/test/gateway.test.cjs) | TV2 | Kiểm tra lifecycle NestJS với HTTP upstream tạm | [README](../source/gateway/test/gateway.test.cjs/README.md) |
| [.gitignore](../../.gitignore) | TV2 | Quy tắc bỏ qua tệp cục bộ ở gốc | [README](../source/.gitignore/README.md) |
| [backend/.env.example](../../backend/.env.example) | TV2 | Mẫu cấu hình tiến trình FastAPI | [README](../source/backend/.env.example/README.md) |
| [backend/requirements.txt](../../backend/requirements.txt) | TV1 | Khóa phiên bản thư viện Python cho ứng dụng và pytest | [README](../source/backend/requirements.txt/README.md) |
| [frontend/.env.example](../../frontend/.env.example) | TV2 | Mẫu địa chỉ API dành cho Vite | [README](../source/frontend/.env.example/README.md) |
| [frontend/.gitignore](../../frontend/.gitignore) | TV2 | Loại đầu ra và thiết lập IDE của frontend khỏi Git | [README](../source/frontend/.gitignore/README.md) |
| [frontend/.oxlintrc.json](../../frontend/.oxlintrc.json) | TV2 | Thiết lập Oxlint cho React và TypeScript | [README](../source/frontend/.oxlintrc.json/README.md) |
| [frontend/package.json](../../frontend/package.json) | TV2 | Khai báo lệnh và thư viện của dashboard | [README](../source/frontend/package.json/README.md) |
| [frontend/tsconfig.app.json](../../frontend/tsconfig.app.json) | TV2 | Kiểm tra kiểu cho mã chạy trong trình duyệt | [README](../source/frontend/tsconfig.app.json/README.md) |
| [frontend/tsconfig.json](../../frontend/tsconfig.json) | TV2 | Nối hai project TypeScript frontend | [README](../source/frontend/tsconfig.json/README.md) |
| [frontend/tsconfig.node.json](../../frontend/tsconfig.node.json) | TV2 | Kiểm tra cấu hình Vite trong môi trường Node | [README](../source/frontend/tsconfig.node.json/README.md) |
| [gateway/.env.example](../../gateway/.env.example) | TV2 | Mẫu biến môi trường của gateway | [README](../source/gateway/.env.example/README.md) |
| [gateway/.gitignore](../../gateway/.gitignore) | TV2 | Loại bản build và biến riêng của gateway | [README](../source/gateway/.gitignore/README.md) |
| [gateway/package.json](../../gateway/package.json) | TV2 | Quản lý dependency và script của NestJS | [README](../source/gateway/package.json/README.md) |
| [gateway/tsconfig.json](../../gateway/tsconfig.json) | TV2 | Biên dịch TypeScript gateway và metadata cho DI | [README](../source/gateway/tsconfig.json/README.md) |
