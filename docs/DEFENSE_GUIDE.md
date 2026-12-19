# Hướng dẫn bảo vệ Smart Traffic Light Control

[Chạy dự án](INSTALLATION.md) · [Luồng xử lý](WORKFLOW.md) · [AI và benchmark](AI_INFERENCE.md) · [Kết quả kiểm thử](TESTING.md)

## Demo trong bốn phút

Chuẩn bị dashboard và một tài khoản demo trong database riêng. Mở sẵn Network ở nhóm Fetch/XHR và các file kỹ thuật bên dưới.

| Thời gian | Thao tác | Lời trình bày gợi ý |
|---|---|---|
| 0:00–0:40 | Bạn 1 giới thiệu, mở dashboard rồi đăng nhập. Trong Network chỉ host cổng 3000, giữ phần Authorization khỏi màn hình trình chiếu. | “Nhóm em hỏi liệu đèn có thể đổi sớm khi hướng đang xanh đã hết xe. React gửi yêu cầu đến NestJS. NestJS kiểm tra và chuyển xuống FastAPI, nơi chạy mô phỏng và quản lý lịch sử.” |
| 0:40–1:45 | Chọn **Lệch Bắc–Nam**, **200 bước**, **seed 42**. Bấm chạy. Chỉ status 201, các trường `metrics`, `frames`, rồi tua đến **bước 21**. | “Hai bộ điều khiển gặp cùng chuỗi xe đến. Ở bước này, cả hai khung đều có 2 xe Bắc và 3 xe Nam chờ. Fixed-Time vẫn xanh Đông–Tây. Q-Learning bắt đầu vàng Đông–Tây để đổi trục. Trên API đây là frame `step=20`, giao diện đếm từ 1.” |
| 1:45–2:40 | Bạn 2 chỉ vào ba lời gọi `simulate()`, rồi mở `greedy()`. Trở lại dashboard, chỉ thời gian chờ và lịch sử. | “Service Python chạy ba chính sách. Q-Learning tra bảng để chọn giữ hoặc đổi theo luật pha. Trong lượt này, 218 xe đến. Fixed-Time chờ 10,35, Rule-Based 4,46 và Q-Learning 4,33 giây/xe. Service lưu các chỉ số và UI tải lại lịch sử.” |
| 2:40–4:00 | Mở **Thực nghiệm**, chọn benchmark 200 bước. Lần lượt chỉ kịch bản lệch Bắc–Nam và cao điểm đều. | “Trung bình 30 seed, ở lệch Bắc–Nam, Q giảm thời gian chờ từ 12,44 xuống 4,22 giây/xe, khoảng 66%. Ở cao điểm đều, Fixed-Time đạt 10,46 còn Q đạt 12,56. Giữ nhịp đều có thể phục vụ tốt hơn khi cả hai trục đông và mỗi lần đổi mất hai giây vàng.” |

## Câu hỏi phản biện

| Câu hỏi | Trả lời ngắn | File hoặc hàm để mở |
|---|---|---|
| 1. Hai dịch vụ backend chia việc ra sao? | Gateway nhận HTTP công khai, xác thực qua Python, kiểm tra DTO và chuyển tiếp. FastAPI sở hữu nghiệp vụ, model và SQLite. | [createGateway](../gateway/src/main.ts), [run_simulation](../backend/app/modules/simulation/service.py#L31) |
| 2. Khi bấm Chạy, component và hook làm gì? | Form đưa cấu hình vào hook; hook kiểm tra, quản lý trạng thái đang gửi, gọi API và cập nhật kết quả khi nhận phản hồi. | [SimulationPage](../frontend/src/pages/SimulationPage.tsx), [useSimulation](../frontend/src/hooks/useSimulation.ts#L18) |
| 3. API frontend khác HTTP client ở đâu? | `runSimulation` biết route và đổi cách đánh số bước cho giao diện. `request` biết ghép URL, thêm Bearer, gọi fetch và đọc phản hồi. | [runSimulation](../frontend/src/api/simulationApi.ts), [request](../frontend/src/services/httpClient.ts#L17) |
| 4. Middleware ghi gì? | Tạo request ID để nối log của một yêu cầu qua nhiều tầng và ghi trạng thái khi phản hồi kết thúc. | [LoggerMiddleware](../gateway/src/common/middleware/logger.middleware.ts) |
| 5. Guard xác minh token thế nào? | Guard gọi `GET /api/v1/auth/me` ở FastAPI. Endpoint Python kiểm tra JWT và tìm user. | [AuthGuard.canActivate](../gateway/src/common/guards/auth.guard.ts), [get_current_user](../backend/app/core/security.py#L41) |
| 6. Interceptor làm gì ở hai chiều? | Ghi thời điểm bắt đầu và thời gian kết thúc hoặc lỗi của luồng handler. | [LoggingInterceptor.intercept](../gateway/src/common/interceptors/logging.interceptor.ts) |
| 7. Pipe kiểm tra gì? | `ValidationPipe` chuyển và kiểm tra DTO, ví dụ bốn xác suất 0–1 và 50–500 bước. FastAPI kiểm tra lại bằng Pydantic. | [validationPipe](../gateway/src/common/validation.ts), [SimulationDto](../gateway/src/modules/simulation/simulation.dto.ts), [SimulationCreateRequest](../backend/app/modules/simulation/schemas.py#L21) |
| 8. Controller và service phối hợp ra sao? | Controller chuyển tham số. Service gateway gọi HTTP nội bộ, còn service Python chạy ba chính sách và ghép kết quả. | [SimulationController](../gateway/src/modules/simulation/simulation.controller.ts), [SimulationService](../gateway/src/modules/simulation/simulation.service.ts), [run_simulation](../backend/app/modules/simulation/service.py#L31) |
| 9. Repository lưu gì? | Ghi lượt chạy gồm người dùng, kịch bản, phiên bản model và chỉ số. Service commit. Frame được trả về để frontend phát lại. | [create](../backend/app/modules/simulation/repository.py#L10), [SimulationRun](../backend/app/modules/simulation/models.py) |
| 10. Dữ liệu xe lấy từ đâu? | Môi trường dùng xác suất do người dùng chọn và seed để sinh xe theo bốn hướng vào mỗi giây. | [TrafficIntersectionEnv.step](../backend/app/modules/simulation/domain/traffic_env.py#L138) |
| 11. AI học ở đâu và điểm tính thế nào? | Training cập nhật một ô Q sau mỗi lần thử. Với bảng đang dùng, trừ một điểm cho mỗi xe còn chờ cuối bước và thêm hai điểm khi bắt đầu đổi pha. | [Reward](../backend/app/modules/simulation/domain/traffic_env.py#L175), [Cập nhật Q](../backend/scripts/train_rl.py#L91) |
| 12. Inference nằm ở đâu? | Backend nạp bảng Q đã học. Với cả hai hành động hợp lệ, `greedy` chọn điểm cao hơn. Luật pha giới hạn xanh 5–30 giây và vàng 2 giây. | [Nạp bảng](../backend/app/modules/simulation/domain/q_agent.py#L29), [greedy](../backend/app/modules/simulation/domain/controllers.py#L18) |
| 13. So thế nào cho công bằng? | Dùng cùng rates, seed và số bước cho các chính sách. Lượt trên trang mô phỏng minh họa một seed; benchmark công bố dùng 30 seed cho từng nhóm. | [evaluate_scenario](../backend/app/modules/simulation/domain/evaluation.py#L24), [Số liệu nguồn](../backend/results/evaluation_summary.json) |
| 14. Giới hạn của kết quả là gì? | Đây là mô phỏng một ngã tư. Khi quá tải, Q có thể cho chờ trung bình thấp hơn mà loại nhiều xe hơn. Phải xem đồng thời thời gian chờ, số xe qua và tỷ lệ loại. | [get_metrics](../backend/app/modules/simulation/domain/traffic_env.py), [Cách đọc số liệu](AI_INFERENCE.md#đọc-số-liệu-mà-không-nhầm) |
| 15. Bấm Play hay tua thì server làm gì? | Hook đổi vị trí trong mảng frame đã nhận, React vẽ lại khung tương ứng. | [usePlayback](../frontend/src/hooks/usePlayback.ts#L4) |

Nếu được hỏi về đóng góp cá nhân, nêu một việc mình trực tiếp làm và mở bằng chứng tương ứng, chẳng hạn kết quả kiểm tra một seed, ca test hoặc phần code mình đã đối chiếu.
