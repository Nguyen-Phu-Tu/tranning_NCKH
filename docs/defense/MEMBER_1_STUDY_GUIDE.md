# Nguyễn Phú Tứ · Từ một giây mô phỏng đến kết luận thực nghiệm

[Phân công](WORK_DISTRIBUTION.md) · [Ôn chung](SHARED_KNOWLEDGE.md) · [Giải thích toán và dữ liệu](../AI_INFERENCE.md)

Em chịu trách nhiệm giải thích vì sao đèn đổi, kết quả được đo ra sao, Python trả gì cho web và nhóm có thể kết luận đến đâu. Ôn Python cơ bản, hàng đợi vào trước ra trước, xác suất, trung bình, mảng NumPy hai chiều và giao dịch SQLite. Sau đó học theo ba bài thực hành.

1. **Tính tay một quyết định.** Bắc–Nam có 4 xe, Đông–Tây trống, Đông–Tây xanh đủ 5 giây. Trong `get_state`, hai nhóm hàng là 3 và 0, pha 2, thời gian 1. Mã hàng là `((3 × 6 + 0) × 4 + 2) × 4 + 1 = 297`. Mở `greedy`, giải thích tại sao phải kiểm tra hành động hợp lệ trước khi so hai ô. Lần theo `step` từ quyết định tới frame.
2. **Tự tính một lần học.** Ví dụ giả định Q cũ −10, reward −7, Q tốt nhất hợp lệ tiếp theo −8. Khi chưa hết ván, mục tiêu là −7 + 0,95 × (−8) = −14,6. Dòng `table[state, action] += cfg.alpha * (target - table[state, action])` đưa ô này về −10,46. Thử tính lại khi đây là bước cuối, đáp án −9,7. Chỉ đọc script, dùng [metadata](../../backend/app/modules/simulation/domain/model_metadata.json) để tra cấu hình đã chọn.
3. **Theo một lượt từ API tới kết quả.** Nhận rates, steps, seed và user đã xác thực từ TV2. Chỉ ba lần gọi `simulate` trong `run_simulation`, giải thích vì sao chỉ hai chính sách có frame. Theo dõi `repository.create`, `db.commit()`, rồi đối chiếu metrics với [bảng tổng hợp](../../backend/results/evaluation_summary.csv). Tách kết quả một seed, trung bình nhiều seed và đường học.

## Thứ tự đọc và tra cứu

P0 cần giải thích độc lập. P1 cần lần được luồng và nêu tác dụng. P2 chỉ cần biết tìm ở đâu. Đọc năm dòng đầu trước, sau đó đi tiếp theo thứ tự trong từng mức.

| STT | Mức | Mã | Mục tiêu | Tài liệu |
|---:|---|---|---|---|
| 1 | P0 | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) | Mô phỏng pha đèn, xe đến, hàng FIFO và reward | [README](../source/backend/app/modules/simulation/domain/traffic_env.py/README.md) |
| 2 | P0 | [backend/app/modules/simulation/domain/controllers.py](../../backend/app/modules/simulation/domain/controllers.py) | Chọn chính sách và chạy từng bước mô phỏng | [README](../source/backend/app/modules/simulation/domain/controllers.py/README.md) |
| 3 | P0 | [backend/scripts/train_rl.py](../../backend/scripts/train_rl.py) | Huấn luyện, chọn checkpoint và xuất bảng Q | [README](../source/backend/scripts/train_rl.py/README.md) |
| 4 | P0 | [backend/app/modules/simulation/domain/q_agent.py](../../backend/app/modules/simulation/domain/q_agent.py) | Nạp và kiểm tra bảng Q chỉ đọc | [README](../source/backend/app/modules/simulation/domain/q_agent.py/README.md) |
| 5 | P0 | [backend/app/modules/simulation/domain/evaluation.py](../../backend/app/modules/simulation/domain/evaluation.py) | Tổng hợp thống kê theo cặp seed | [README](../source/backend/app/modules/simulation/domain/evaluation.py/README.md) |
| 6 | P0 | [backend/app/modules/simulation/service.py](../../backend/app/modules/simulation/service.py) | Điều phối ba chính sách và giao dịch mô phỏng | [README](../source/backend/app/modules/simulation/service.py/README.md) |
| 7 | P0 | [backend/app/modules/simulation/schemas.py](../../backend/app/modules/simulation/schemas.py) | Định nghĩa hợp đồng Pydantic cho mô phỏng | [README](../source/backend/app/modules/simulation/schemas.py/README.md) |
| 8 | P0 | [backend/app/modules/simulation/controller.py](../../backend/app/modules/simulation/controller.py) | Phân tuyến mô phỏng, lịch sử và nghiên cứu | [README](../source/backend/app/modules/simulation/controller.py/README.md) |
| 9 | P1 | [backend/app/modules/simulation/repository.py](../../backend/app/modules/simulation/repository.py) | Ghi và truy vấn lịch sử theo chủ sở hữu | [README](../source/backend/app/modules/simulation/repository.py/README.md) |
| 10 | P1 | [backend/app/modules/simulation/models.py](../../backend/app/modules/simulation/models.py) | Lưu chỉ số một lượt trong simulation_runs | [README](../source/backend/app/modules/simulation/models.py/README.md) |
| 11 | P1 | [backend/app/core/database.py](../../backend/app/core/database.py) | Tạo engine và cấp Session cho mỗi request | [README](../source/backend/app/core/database.py/README.md) |
| 12 | P1 | [backend/scripts/evaluate_rl.py](../../backend/scripts/evaluate_rl.py) | Đánh giá offline mô hình đã đóng băng | [README](../source/backend/scripts/evaluate_rl.py/README.md) |
| 13 | P1 | [backend/tests/test_unit_env.py](../../backend/tests/test_unit_env.py) | Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập | [README](../source/backend/tests/test_unit_env.py/README.md) |
| 14 | P1 | [backend/tests/test_e2e_api.py](../../backend/tests/test_e2e_api.py) | Kiểm thử hợp đồng FastAPI và tính nguyên tử của lượt chạy | [README](../source/backend/tests/test_e2e_api.py/README.md) |
| 15 | P1 | [frontend/src/components/MetricsCharts.tsx](../../frontend/src/components/MetricsCharts.tsx) | Vẽ chuỗi hàng chờ và đường huấn luyện | [README](../source/frontend/src/components/MetricsCharts.tsx/README.md) |
| 16 | P1 | [frontend/src/components/Experiments.tsx](../../frontend/src/components/Experiments.tsx) | Trình bày model, benchmark, biểu đồ cột và CSV | [README](../source/frontend/src/components/Experiments.tsx/README.md) |
| 17 | P1 | [frontend/src/components/ControllerTable.tsx](../../frontend/src/components/ControllerTable.tsx) | Hiển thị bảng chỉ số cuối phiên của ba chính sách | [README](../source/frontend/src/components/ControllerTable.tsx/README.md) |
| 18 | P1 | [frontend/src/hooks/useExperiments.ts](../../frontend/src/hooks/useExperiments.ts) | Tách lựa chọn benchmark khỏi thực nghiệm riêng | [README](../source/frontend/src/hooks/useExperiments.ts/README.md) |
| 19 | P1 | [frontend/src/api/experimentApi.ts](../../frontend/src/api/experimentApi.ts) | Chuyển yêu cầu benchmark và thử nghiệm sang HTTP | [README](../source/frontend/src/api/experimentApi.ts/README.md) |
| 20 | P2 | [backend/scripts/plot_results.py](../../backend/scripts/plot_results.py) | Vẽ hình báo cáo từ kết quả đã lưu | [README](../source/backend/scripts/plot_results.py/README.md) |
| 21 | P2 | [backend/requirements.txt](../../backend/requirements.txt) | Khóa phiên bản thư viện Python cho ứng dụng và pytest | [README](../source/backend/requirements.txt/README.md) |
| 22 | P2 | [backend/app/modules/simulation/domain/__init__.py](../../backend/app/modules/simulation/domain/__init__.py) | Đánh dấu package thuật toán giao thông | [README](../source/backend/app/modules/simulation/domain/__init__.py/README.md) |
| 23 | P2 | [backend/app/modules/simulation/__init__.py](../../backend/app/modules/simulation/__init__.py) | Nhận diện package mô phỏng và nghiên cứu | [README](../source/backend/app/modules/simulation/__init__.py/README.md) |

## 20 câu vấn đáp

| # | Câu hỏi | Cách trả lời | Mở mã |
|---:|---|---|---|
| 1 | Môi trường giữ gì? | Pha, đồng hồ, hàng xe theo hướng, bộ sinh xe và các bộ đếm. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `TrafficIntersectionEnv` |
| 2 | AI có đọc riêng từng hướng? | Môi trường lưu bốn hàng. Đầu vào của bảng hiện tại gộp Bắc + Nam và Đông + Tây. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `axis_queues` |
| 3 | Vì sao 576 hàng? | Mỗi trục có 6 mức hàng, nhân 4 pha và 4 nhóm thời gian. Một số tổ hợp không đạt được. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `get_state` |
| 4 | Khi nào AI được chọn? | Xanh từ 5 đến dưới 30 giây. Trước đó giữ, đủ 30 bắt buộc đổi. Vàng tự hoàn tất. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `valid_actions` |
| 5 | Thứ tự một giây? | Chọn hành động trước, xét pha, sinh xe, cho xe qua, ghi frame và điểm, tăng đồng hồ. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `step` |
| 6 | 0,45 có nghĩa gì? | Mỗi giây ở hướng đó có xác suất 45% xuất hiện một xe. Có thể có giây không xe nào đến. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `step` |
| 7 | Xe đến gặp hàng đủ 50 thì sao? | Bị tính vào dropped ngay trước khâu phục vụ, kể cả khi có xe đi trong giây đó. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `step` |
| 8 | Cuối bước còn 5 xe thì điểm bao nhiêu? | Với bảng hiện tại, giữ là −5, bắt đầu đổi là −7. Giây vàng tiếp theo chỉ tính xe chờ. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `step` |
| 9 | Rule-Based đổi khi nào? | Khi hàng trục đỏ nhiều hơn trục xanh ít nhất 2 xe thì yêu cầu đổi. Luật pha vẫn áp dụng. | [backend/app/modules/simulation/domain/controllers.py](../../backend/app/modules/simulation/domain/controllers.py) · `rule` |
| 10 | Fixed-Time có chu kỳ 15 giây à? | 15 giây là đoạn xanh của một trục. Một vòng đầy đủ gồm hai đoạn xanh và hai đoạn vàng, tổng 34 giây. | [backend/app/modules/simulation/domain/controllers.py](../../backend/app/modules/simulation/domain/controllers.py) · `simulate` |
| 11 | AI thử hay chọn theo bảng? | Khi có hai lựa chọn, epsilon quyết định có thử ngẫu nhiên. Xác suất thử giảm từ 1 về 0,05. | [backend/scripts/train_rl.py](../../backend/scripts/train_rl.py) · `train` |
| 12 | Alpha và gamma làm gì? | Alpha 0,1 điều chỉnh 10% khoảng cách tới mục tiêu. Gamma 0,95 giảm trọng số của giá trị tương lai. | [backend/scripts/train_rl.py](../../backend/scripts/train_rl.py) · `train` |
| 13 | Tại sao dùng bảng ván 800? | Cấu hình thắng đạt chi phí kiểm tra ở 800 thấp hơn ở 1.600. Chi phí mỗi lượt là chờ trung bình cộng 200 lần tỷ lệ loại. | [backend/scripts/train_rl.py](../../backend/scripts/train_rl.py) · `validation` |
| 14 | Nạp nhầm bảng thì sao? | Kiểm tra kích thước, phiên bản, môi trường, checksum và giá trị hữu hạn. Sai bộ artifact gây ModelUnavailable. | [backend/app/modules/simulation/domain/q_agent.py](../../backend/app/modules/simulation/domain/q_agent.py) · `QTrafficAgent.__init__` |
| 15 | Bấm chạy nhiều có học thêm? | Backend dùng lại agent trong tiến trình. Bảng chỉ đọc, cập nhật điểm diễn ra khi train. | [backend/app/modules/simulation/domain/q_agent.py](../../backend/app/modules/simulation/domain/q_agent.py) · `get_agent` |
| 16 | Phần trăm giảm tính thế nào? | Lấy chờ Fixed trừ chờ Q, chia chờ Fixed, nhân 100. Mốc Fixed bằng 0 thì service trả 0. | [backend/app/modules/simulation/service.py](../../backend/app/modules/simulation/service.py) · `run_simulation` |
| 17 | flush có đủ để lưu bền chưa? | flush gửi thay đổi để có ID. Service dựng response và commit giao dịch. | [backend/app/modules/simulation/repository.py](../../backend/app/modules/simulation/repository.py) · `create` |
| 18 | Sai chủ và thiếu lượt khác nhau thế nào? | Thiếu lượt trả 404. Có lượt nhưng khác chủ trả 403. Lệnh xóa tiếp tục ràng buộc chủ. | [backend/app/modules/simulation/service.py](../../backend/app/modules/simulation/service.py) · `delete_run` |
| 19 | Ai tạo bảng chính thức? | Script đánh giá gọi hàm này cho từng cấu hình. Endpoint benchmark đọc báo cáo đã lưu và kiểm tra giao thức. | [backend/app/modules/simulation/domain/evaluation.py](../../backend/app/modules/simulation/domain/evaluation.py) · `evaluate_scenario` |
| 20 | Đường học lấy từ lần chạy vừa rồi à? | Đường học dùng training của checkpoint. Mảng frames của lần chạy dùng để vẽ hàng chờ theo thời gian. | [frontend/src/components/MetricsCharts.tsx](../../frontend/src/components/MetricsCharts.tsx) · `MetricsCharts` |

## Năm câu phản biện nâng cao

| # | Câu hỏi | Cách trả lời | Mở mã |
|---:|---|---|---|
| 21 | Vì sao xe còn kẹt vẫn ảnh hưởng trung bình? | Cộng thời gian xe đã qua và thời gian đang chờ, chia số đã nhận. Xe bị loại nằm ngoài mẫu số nên cần xem drop_rate. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `get_metrics` |
| 22 | Giảm trung bình có phải trung bình các phần trăm? | Hàm lấy trung bình chênh lệch theo cặp rồi chia trung bình của đối chứng. Từng seed có mẫu số khác nhau nên hai cách có thể lệch. | [backend/app/modules/simulation/domain/evaluation.py](../../backend/app/modules/simulation/domain/evaluation.py) · `evaluate_scenario` |
| 23 | Vì sao không lấy max toàn bảng ở mọi bước? | Chỉ được chọn ở hàng của trạng thái hiện tại. Nếu chỉ một hành động hợp lệ, điểm cao của lựa chọn bị cấm có thể làm sai cả quyết định và mục tiêu học. | [backend/app/modules/simulation/domain/controllers.py](../../backend/app/modules/simulation/domain/controllers.py) · `greedy` |
| 24 | Hai hàng Bắc 8 Nam 0 và Bắc 4 Nam 4 có khác nhau với AI? | Cùng mã nếu các yếu tố còn lại giống nhau. Khi xanh, trường hợp sau có thể giải phóng hai xe mỗi giây, trường hợp đầu chỉ một. Việc gộp làm mất thông tin. | [backend/app/modules/simulation/domain/traffic_env.py](../../backend/app/modules/simulation/domain/traffic_env.py) · `get_state` |
| 25 | Q giảm chờ lúc quá tải có đủ kết luận thắng? | Ở 200 bước Q loại khoảng 1,09% so với Fixed khoảng 0,039%. So thêm số xe qua và demand_cost. Cần dữ liệu khác để suy rộng ra giao thông thật. | [backend/app/modules/simulation/domain/evaluation.py](../../backend/app/modules/simulation/domain/evaluation.py) · `evaluate_scenario` |

## Giới hạn ôn tập và tự kiểm tra

TV2 giải thích chi tiết lifecycle NestJS và phiên React. Em cần hiểu hợp đồng giao tiếp, tránh nhầm reward với giây chờ, checkpoint 800 với số ván đã thử và bảng Q cũ 512 với bảng hiện tại.

- [ ] Tính tay hàng 297 và một cập nhật Q, giải thích dấu âm.
- [ ] Mở đúng đoạn đọc bảng, đoạn cập nhật và đoạn kiểm tra luật pha.
- [ ] So một seed với 30 seed và nêu một kịch bản Q thua.
- [ ] Theo một lượt từ DTO tới ID bản ghi, chỉ ra chỗ commit.
- [ ] Trả lời năm câu nâng cao mà không nhìn cột đáp án.
