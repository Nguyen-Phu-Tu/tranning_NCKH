# NHIỆM VỤ: NÂNG CẤP VÀ HOÀN THIỆN DỰ ÁN SMART TRAFFIC RL

## 1. Vai trò

Bạn hãy đóng vai trò đồng thời là:

- Senior FullStack Software Engineer.
- Reinforcement Learning Engineer.
- Data Scientist.
- Software Architect.
- QA Engineer.

Nhiệm vụ của bạn là trực tiếp phân tích, chỉnh sửa, cải thiện, kiểm thử và hoàn thiện repository hiện tại, không chỉ đưa ra hướng dẫn hoặc đề xuất mã nguồn.

Hãy tiếp cận dự án như một sản phẩm phần mềm tích hợp AI có khả năng vận hành, thực nghiệm, đánh giá và bàn giao.

## 2. Bối cảnh dự án

Tên dự án: Smart Traffic Light Control – Reinforcement Learning.

Đây là dự án của nhóm 2 sinh viên ngành Khoa học dữ liệu, với thời hạn thực hiện 2 tuần.

Yêu cầu của giảng viên:

> 2 người/nhóm, xây dựng một app hoàn chỉnh FullStack từ Backend, Frontend đến Model (Reinforcement Learning). Mục tiêu là một app tích hợp AI và phải có KẾT QUẢ.

Mục tiêu dự án là xây dựng hệ thống mô phỏng và tối ưu hóa điều khiển đèn giao thông tại một ngã tư bằng thuật toán Reinforcement Learning, đồng thời so sánh hiệu quả với các phương pháp điều khiển truyền thống.

Công nghệ hiện tại:

- Frontend: React, TypeScript, Vite, Chart.js.
- Backend: Python, FastAPI.
- Database: SQLite, SQLAlchemy.
- Authentication: JWT, bcrypt.
- AI Model: Tabular Q-Learning, NumPy.
- Testing: pytest, FastAPI TestClient, k6.
- Visualization: mô phỏng giao thông 2.5D.

Dự án đã có kiến trúc FullStack tương đối hoàn chỉnh. Không xây dựng lại toàn bộ dự án từ đầu.

Mục tiêu quan trọng nhất của lần nâng cấp này là:

1. Cải thiện tính chính xác của môi trường mô phỏng.
2. Cải thiện chất lượng mô hình Reinforcement Learning.
3. Xây dựng quy trình thực nghiệm khoa học và có khả năng tái lập.
4. Chứng minh hiệu quả của AI bằng kết quả định lượng thực tế.
5. Hoàn thiện sự tích hợp giữa Model, Backend, Frontend và Database.
6. Đảm bảo dự án có thể cài đặt, chạy, kiểm thử và trình bày trên máy tính khác.

## 3. Nguyên tắc bắt buộc khi thực hiện

- Đọc và hiểu toàn bộ repository trước khi chỉnh sửa.
- Kiểm tra Git status, cấu trúc thư mục, dependencies, API contract và các chức năng hiện có.
- Không xóa hoặc ghi đè những thay đổi chưa commit của người dùng.
- Giữ nguyên kiến trúc hiện tại nếu không có lý do kỹ thuật rõ ràng để thay đổi.
- Ưu tiên code sạch, logic, dễ đọc, dễ bảo trì và phù hợp trình độ sinh viên có thể học và bảo vệ đề tài.
- Không overengineering.
- Không tự ý chuyển Q-Learning sang DQN, PPO hoặc các thuật toán Deep Reinforcement Learning.
- Không thêm thư viện hoặc framework nếu không thực sự cần thiết.
- Không thay đổi giao diện hiện tại một cách toàn diện.
- Không sử dụng mock data, hardcode kết quả hoặc tạo dữ liệu giả để chứng minh AI hiệu quả.
- Không cherry-pick seed, kịch bản hoặc kết quả có lợi cho AI.
- Không thay đổi điều kiện đối chứng để cố tình làm Baseline yếu hơn.
- Không làm mất các chức năng đăng ký, đăng nhập, lịch sử, mô phỏng và biểu đồ hiện tại.
- Mọi thay đổi liên quan đến API phải được đồng bộ giữa Backend, Frontend, Database, TypeScript types, tests và API_CONTRACT.md.
- Không khẳng định một tính năng hoạt động hoặc test đã pass nếu chưa thực sự chạy xác minh.
- Không tự ý push code, force push, xóa branch, reset Git hoặc xóa dữ liệu người dùng.
- Nếu phát hiện vấn đề ngoài danh sách yêu cầu, hãy chủ động đánh giá và sửa nếu vấn đề ảnh hưởng trực tiếp đến tính chính xác, tính ổn định hoặc khả năng vận hành của dự án.

Hãy thực hiện tuần tự từng phase dưới đây. Sau mỗi phase, chạy các kiểm thử liên quan trước khi chuyển sang phase tiếp theo.

---

# PHASE 0 — AUDIT VÀ THIẾT LẬP BASELINE

## 0.1. Phân tích repository

Kiểm tra kỹ các file và module sau:

Backend:

- `backend/app/modules/simulation/domain/traffic_env.py`
- `backend/app/modules/simulation/domain/q_agent.py`
- `backend/scripts/train_rl.py`
- `backend/app/modules/simulation/service.py`
- `backend/app/modules/simulation/controller.py`
- `backend/app/modules/simulation/schemas.py`
- `backend/app/modules/simulation/models.py`
- `backend/app/modules/simulation/repository.py`
- `backend/app/core/config.py`
- `backend/app/core/database.py`
- `backend/app/core/security.py`
- `backend/app/main.py`
- `backend/tests/`

Frontend:

- `frontend/src/App.tsx`
- `frontend/src/traffic.ts`
- `frontend/src/components/IntersectionCanvas.tsx`
- `frontend/src/components/MetricsCharts.tsx`
- `frontend/src/components/HistoryPanel.tsx`
- `frontend/src/components/AuthModal.tsx`
- `frontend/src/services/apiClient.ts`
- `frontend/src/types/simulation.ts`
- `frontend/src/mocks/mockData.ts`

Documentation:

- `README.md`
- `API_CONTRACT.md`
- `frontend/README.md`

Đối chiếu các yêu cầu trong prompt với trạng thái thực tế của repository. Nếu vấn đề đã được xử lý ở phiên bản mới hơn, không triển khai trùng lặp.

## 0.2. Xác minh dự án trước khi chỉnh sửa

Thực hiện các bước phù hợp với môi trường hiện tại:

- Kiểm tra phiên bản Python, Node.js, npm.
- Kiểm tra dependencies.
- Kiểm tra `q_table.npy` và `training_curve.json`.
- Chạy toàn bộ pytest hiện có.
- Chạy frontend lint.
- Chạy frontend production build.
- Kiểm tra khả năng khởi động FastAPI.
- Kiểm tra các API chính.

Nếu thiếu model, hãy huấn luyện lại bằng thuật toán hiện tại.

## 0.3. Lưu kết quả mô hình ban đầu

Trước khi thay đổi thuật toán, đánh giá mô hình Q-Learning hiện tại trên nhiều seed và nhiều kịch bản giao thông.

Lưu kết quả để sau này có thể so sánh:

- Fixed-Time.
- Q-Learning trước cải tiến.
- Q-Learning sau cải tiến.

Không sử dụng các số liệu minh họa trong API_CONTRACT.md hoặc mock data làm kết quả thực nghiệm.

Bảo toàn phiên bản model cũ hoặc lưu đủ thông tin để tái lập kết quả của nó.

Tạo tài liệu:

`docs/INITIAL_AUDIT.md`

Nội dung:

- Kiến trúc hiện tại.
- Chức năng đang hoạt động.
- Các lỗi phát hiện.
- Hạn chế của Model.
- Kết quả test ban đầu.
- Kết quả thực nghiệm ban đầu.
- Kế hoạch chỉnh sửa.

---

# PHASE 1 — CẢI THIỆN TRAFFIC ENVIRONMENT

## 1.1. Cải thiện State Space

State hiện tại của Q-Learning gồm:

- 4 hướng giao thông.
- Mỗi hướng có 4 mức hàng chờ.
- 2 nhóm trạng thái theo trục đèn.

Tổng cộng:

4^4 × 2 = 512 trạng thái.

Vấn đề:

State hiện tại chưa biểu diễn đầy đủ những thông tin ảnh hưởng đến quyết định của agent, đặc biệt là:

- Thời gian đèn xanh đã hoạt động.
- Trạng thái xanh/vàng.
- Điều kiện chuyển pha hợp lệ.
- Nguy cơ một hướng phải chờ quá lâu.

Hãy thiết kế lại State Space theo hướng:

- Giữ lại thông tin hàng chờ của 4 hướng hoặc sử dụng cách tổng hợp hàng chờ hợp lý hơn nếu có bằng chứng thực nghiệm.
- Phân biệt đầy đủ những pha đèn có ảnh hưởng đến quyết định.
- Bổ sung thông tin thời gian trong pha bằng phương pháp discretization phù hợp.
- Bổ sung thông tin cần thiết để xác định hành động hợp lệ.
- Cân nhắc thông tin thời gian chờ của hướng bị đèn đỏ nếu cần thiết.

Không mở rộng State Space một cách thiếu kiểm soát vì có thể khiến Q-table quá thưa, khó hội tụ và cần quá nhiều episode.

Giải thích rõ:

- Các thành phần của state.
- Cách discretization.
- Công thức mã hóa state.
- Tổng số trạng thái.
- Tại sao thiết kế mới phù hợp hơn thiết kế cũ.
- Các giới hạn còn tồn tại của biểu diễn trạng thái.

Không hardcode kích thước `(512, 2)` tại nhiều nơi. Kích thước Q-table phải được xác định từ một nguồn cấu hình hoặc định nghĩa State Space thống nhất.

## 1.2. Cải thiện cơ chế chuyển đèn

Hiện tại môi trường có `min_green` và `yellow_duration` nhưng thiếu giới hạn `max_green`.

Bổ sung cơ chế:

- Minimum green duration.
- Maximum green duration.
- Yellow duration.
- Action validation hoặc action masking.
- Forced switching khi đạt giới hạn cần thiết.
- Cơ chế hạn chế starvation cho hướng giao thông còn lại.

Có thể sử dụng các giá trị khởi đầu để thử nghiệm:

- `min_green = 5`
- `max_green = 30`
- `yellow_duration = 2`

Đây chỉ là thông số khởi đầu, không phải giá trị tối ưu đã được xác nhận. Hãy đánh giá và lựa chọn cấu hình hợp lý.

Đảm bảo:

- Không có hai trục giao thông xung đột cùng xanh.
- Không bỏ qua pha vàng.
- Không chuyển đèn liên tục một cách bất hợp lý.
- Không giải phóng xe trong pha vàng theo quy ước môi trường hiện tại.
- Không giữ đèn xanh vô thời hạn.
- Các controller sử dụng chung những ràng buộc an toàn tương ứng.

Nếu giới hạn hành động được áp dụng, cần đảm bảo agent sử dụng action hợp lệ trong cả training, inference và quá trình tính Q-learning target.

## 1.3. Cải thiện việc sinh và quản lý phương tiện

Hiện tại mỗi hướng có giới hạn hàng chờ 50 xe.

Khi hàng chờ đầy, phương tiện mới đến có thể bị loại bỏ mà không được ghi nhận đầy đủ.

Hãy khắc phục bằng cách theo dõi:

- `total_arrived`: tổng số xe phát sinh.
- `total_admitted`: tổng số xe được tiếp nhận.
- `total_passed`: tổng số xe đã đi qua.
- `remaining_vehicles`: tổng số xe còn trong hàng chờ.
- `dropped_vehicles`: tổng số xe không thể vào hàng chờ.
- Các chỉ số theo từng hướng nếu cần.

Đảm bảo các invariant sau luôn đúng:

`total_arrived = total_admitted + dropped_vehicles`

`total_admitted = total_passed + remaining_vehicles`

Mọi phương tiện phải được ghi nhận chính xác trong quá trình mô phỏng.

Không cho phép việc bỏ qua xe khi hàng chờ đầy vô tình cải thiện kết quả của controller.

## 1.4. Cải thiện hệ thống Metrics

Bổ sung và chuẩn hóa các metrics:

- Average waiting time.
- Maximum waiting time.
- P95 waiting time nếu phù hợp.
- Total arrived.
- Total passed.
- Remaining vehicles.
- Dropped vehicles.
- Maximum queue length.
- Average queue length.
- Throughput.
- Throughput rate.
- Drop rate.
- Số lần chuyển pha đèn.

Định nghĩa rõ ràng cách tính từng metric.

Đặc biệt:

- Phân biệt xe đã đi qua và xe chưa đi qua.
- Không chỉ tính waiting time của xe đã hoàn thành nếu điều đó tạo survivorship bias.
- Với xe còn trong hàng chờ, ghi nhận thời gian chờ tích lũy tại thời điểm kết thúc mô phỏng.
- Phân biệt thời gian chờ quan sát được và thời gian chờ hoàn chỉnh.
- Xử lý đúng trường hợp không có xe hoặc mẫu số bằng 0.
- Không trả về NaN hoặc Infinity cho API JSON.
- Phần trăm cải thiện âm phải được giữ nguyên và hiển thị chính xác.

Thống nhất đơn vị thời gian giữa Backend và Frontend.

Nếu quy ước 1 simulation step = 1 giây mô phỏng, hãy định nghĩa rõ ràng trong cấu hình và tài liệu. Không tự động coi simulation step là giây thực tế nếu chưa có quy ước này.

## 1.5. Cải thiện khả năng tái lập và tính công bằng

Đảm bảo mọi controller trong cùng một lần so sánh nhận được chính xác cùng chuỗi phương tiện phát sinh.

Có thể giữ cơ chế seed hiện tại nếu đã đảm bảo điều kiện này, hoặc tạo trước arrival sequence dùng chung nếu cần.

Các phương pháp phải sử dụng chung:

- Arrival sequence.
- Initial state.
- Simulation duration.
- Lane capacity.
- Cars per step.
- Các quy tắc giao thông liên quan.
- Phương pháp tính metrics.

Bổ sung unit test chứng minh điều kiện đối chứng công bằng.

---

# PHASE 2 — CẢI THIỆN Q-LEARNING MODEL

## 2.1. Đánh giá Reward Function hiện tại

Reward hiện tại chủ yếu dựa trên tổng số xe chờ và hình phạt chuyển đèn.

Hãy phân tích các hạn chế có thể xảy ra:

- Không trực tiếp phản ánh starvation.
- Chưa xử lý đầy đủ tình trạng hàng chờ đầy.
- Có thể khiến agent chuyển đèn không hợp lý.
- Có thể làm agent ưu tiên một hướng quá lâu.
- Chưa cân bằng giữa thời gian chờ, throughput và tính công bằng.

Thiết kế một số reward function ứng viên đơn giản, có cơ sở.

Ví dụ:

`reward = -w_queue * total_queue - w_switch * switched - w_drop * dropped - w_starvation * starvation_penalty`

Có thể bổ sung thành phần thưởng throughput nếu thực nghiệm cho thấy có lợi.

Không thêm quá nhiều thành phần reward cùng lúc mà không kiểm tra ảnh hưởng của chúng.

Thực hiện ablation study đơn giản để đánh giá những thay đổi quan trọng, đặc biệt là:

- State Space mới.
- Reward mới.
- Giới hạn thời gian chuyển pha.

Giải thích rõ tại sao lựa chọn reward cuối cùng.

## 2.2. Cải thiện quy trình training

Thông số hiện tại:

- Episodes = 2000.
- Steps per episode = 200.
- Alpha = 0.1.
- Gamma = 0.95.
- Epsilon giảm từ 1.0 xuống 0.05.

Hãy đánh giá các thông số hiện tại thay vì mặc định chúng tối ưu.

Cho phép cấu hình:

- Episodes.
- Steps per episode.
- Learning rate.
- Discount factor.
- Epsilon start.
- Epsilon end.
- Epsilon decay.
- Training seed.
- Reward weights.
- State configuration.

Thực hiện hyperparameter tuning ở quy mô hợp lý.

Ưu tiên một số cấu hình có cơ sở thay vì grid search quá lớn gây lãng phí tài nguyên.

Ghi nhận:

- Training configuration.
- Training duration.
- Average reward.
- Average waiting time.
- Throughput nếu cần.
- Exploration rate.
- State-action coverage nếu phù hợp.
- Kết quả validation theo checkpoint.

Nếu tăng số episode, phải đánh giá xem kết quả có thực sự cải thiện hay không.

## 2.3. Đa dạng hóa training scenarios

Không chỉ huấn luyện trên một vài lưu lượng cố định.

Xây dựng tập training scenario đa dạng bao gồm:

- Lưu lượng thấp.
- Lưu lượng bình thường.
- Cao điểm cân bằng.
- Lệch Bắc – Nam.
- Lệch Đông – Tây.
- Lưu lượng bất đối xứng giữa từng hướng.

Có thể sinh ngẫu nhiên arrival rates trong các khoảng hợp lý.

Phân biệt tình huống giao thông có thể phục vụ ổn định và tình huống quá tải vượt quá năng lực của ngã tư.

Không kỳ vọng AI giải quyết hoàn toàn tình huống mà lượng xe đến vượt quá năng lực giải phóng xe.

Nếu bổ sung lưu lượng thay đổi theo thời gian, hãy thực hiện ở mức đơn giản và không làm tăng quá nhiều phạm vi dự án.

## 2.4. Tách Training, Validation và Testing

Xây dựng quy trình rõ ràng:

Training:

- Dùng để cập nhật Q-table.

Validation:

- Dùng để lựa chọn State Space, reward, hyperparameters và model tốt nhất.

Testing:

- Chỉ dùng để đánh giá cuối cùng sau khi đã chốt cấu hình.
- Không dùng kết quả test để tiếp tục tuning rồi báo cáo lại như một test độc lập.

Đảm bảo seed và các tập kịch bản phù hợp được tách biệt.

Đánh giá khả năng tổng quát hóa của agent trên một số lưu lượng không xuất hiện chính xác trong training.

Trong validation và testing:

- Không cập nhật Q-table.
- Không sử dụng exploration ngẫu nhiên, trừ khi được định nghĩa rõ là một thí nghiệm riêng.
- Sử dụng greedy policy và các ràng buộc hành động hợp lệ.

## 2.5. Quản lý Model Artifact

Hoàn thiện việc lưu trữ model.

Các artifact cần có:

- Q-table đã huấn luyện.
- Training curve.
- Model metadata.
- Hyperparameters.
- State Space version.
- Reward configuration.
- Training seed.
- Validation summary.
- Model version.

Có thể sử dụng các file:

- `q_table.npy`
- `training_curve.json`
- `model_metadata.json`

Khi load model:

- Kiểm tra shape.
- Kiểm tra dtype.
- Kiểm tra giá trị hữu hạn.
- Kiểm tra State Space version.
- Kiểm tra tính tương thích với Environment.
- Không sử dụng model cũ không tương thích với State Space mới.

Không fallback âm thầm sang mock hoặc rule-based nếu không thể load AI model.

Trả về lỗi rõ ràng kèm hướng dẫn khắc phục.

Có thể load model một lần khi Backend khởi động hoặc sử dụng cơ chế cache phù hợp, thay vì đọc file từ ổ đĩa trong mọi request.

---

# PHASE 3 — XÂY DỰNG HỆ THỐNG THỰC NGHIỆM VÀ BENCHMARK

Đây là phase quan trọng nhất của dự án vì giảng viên yêu cầu ứng dụng phải có KẾT QUẢ.

## 3.1. Bổ sung các phương pháp đối chứng

Hiện tại hệ thống có Fixed-Time và Q-Learning.

Hãy xây dựng ba controller:

### Controller 1: Fixed-Time

Điều khiển đèn theo chu kỳ cố định.

Cho phép cấu hình thời gian đèn xanh hợp lệ.

Đánh giá một số chu kỳ khác nhau trên validation, không chỉ sử dụng duy nhất chu kỳ 15 bước nếu điều đó gây bất lợi không công bằng cho Baseline.

### Controller 2: Rule-Based Adaptive

Điều khiển dựa trên quy tắc thích ứng đơn giản, chẳng hạn:

- Tổng hàng chờ Bắc – Nam.
- Tổng hàng chờ Đông – Tây.
- Chênh lệch hàng chờ.
- Minimum và maximum green.
- Hạn chế starvation.
- Ngưỡng chuyển pha để tránh switching quá thường xuyên.

Không giả danh Rule-Based là Reinforcement Learning.

### Controller 3: Q-Learning

Điều khiển dựa trên Q-table được học từ training.

Cả ba controller phải sử dụng chung Environment và Metrics.

Tách logic controller khỏi Environment nếu phù hợp với kiến trúc hiện tại. Không sao chép toàn bộ logic mô phỏng thành nhiều phiên bản khác nhau.

## 3.2. Xây dựng script đánh giá riêng

Tạo:

`backend/scripts/evaluate_rl.py`

Script này phải có khả năng:

- Load model đã huấn luyện.
- Chạy nhiều scenario.
- Chạy nhiều seed.
- So sánh các controller.
- Tổng hợp kết quả.
- Xuất kết quả CSV và JSON.
- Tái lập kết quả bằng cấu hình đã lưu.

Có thể hỗ trợ CLI arguments:

- `--seeds`
- `--steps`
- `--scenario`
- `--model`
- `--output`

Không bắt buộc thiết kế CLI phức tạp.

## 3.3. Thiết kế Evaluation Scenarios

Tối thiểu gồm:

| Scenario | North | South | East | West |
|---|---:|---:|---:|---:|
| Low traffic | 0.10 | 0.10 | 0.10 | 0.10 |
| Normal | 0.25 | 0.25 | 0.25 | 0.25 |
| Balanced peak | 0.40 | 0.40 | 0.40 | 0.40 |
| NS-heavy | 0.45 | 0.45 | 0.10 | 0.10 |
| EW-heavy | 0.10 | 0.10 | 0.45 | 0.45 |
| Asymmetric | 0.50 | 0.20 | 0.35 | 0.10 |
| Overload | 0.60 | 0.60 | 0.60 | 0.60 |

Đây là bộ kịch bản đề xuất. Có thể bổ sung kịch bản mới nếu cần nhưng phải giữ nguyên các kịch bản quan trọng để đối chiếu.

Mỗi kịch bản nên được đánh giá trên tối thiểu 30 seed khác nhau.

Ví dụ:

- Validation seeds: 100–129.
- Final test seeds: 1000–1029.

Đảm bảo các seed và arrival sequences dùng để test cuối cùng không bị sử dụng để lựa chọn model.

Kiểm tra cả mô phỏng ngắn và dài hơn nếu có thể, chẳng hạn 200, 500 và 1000 steps trong script offline.

Không nhất thiết nâng giới hạn API hiện tại nếu điều đó ảnh hưởng hiệu năng.

## 3.4. Tổng hợp kết quả thống kê

Đối với từng scenario và controller, tính:

- Mean.
- Standard deviation.
- Median nếu hữu ích.
- Min.
- Max.
- Average waiting time.
- Average throughput.
- Maximum waiting time.
- Drop rate.
- Win rate của Q-Learning so với từng Baseline.
- Phần trăm cải thiện thời gian chờ.

Nếu khả thi, tính thêm khoảng tin cậy 95% cho chênh lệch waiting time theo các cặp seed.

Sử dụng so sánh theo từng cặp seed thay vì so sánh các nhóm có điều kiện ngẫu nhiên khác nhau.

Định nghĩa rõ công thức tính phần trăm cải thiện.

Nếu RL kém hơn Baseline, phải hiển thị kết quả âm và giải thích trung thực.

Không đặt mục tiêu bắt buộc AI phải thắng mọi scenario, vì điều đó có thể dẫn đến tối ưu sai hoặc đánh giá thiếu trung thực.

## 3.5. Xuất kết quả thực nghiệm

Tạo thư mục phù hợp, ví dụ:

`backend/results/`

Các file cần thiết:

- `baseline_before_improvement.csv`
- `evaluation_raw.csv`
- `evaluation_summary.csv`
- `evaluation_summary.json`
- `experiment_config.json`

Tạo các biểu đồ:

- Average waiting time theo scenario và controller.
- Throughput theo scenario và controller.
- Training reward theo episode.
- Training waiting time theo episode.
- Validation performance theo checkpoint nếu có.

Các biểu đồ phải được tạo từ kết quả thực tế.

Tạo:

`docs/EXPERIMENT_REPORT.md`

Nội dung:

- Mục tiêu thực nghiệm.
- Thiết kế thí nghiệm.
- Công thức metrics.
- Các controller.
- Cấu hình mô hình.
- Phương pháp tách training/validation/testing.
- Bảng kết quả.
- So sánh trước và sau cải tiến.
- Nhận xét từng scenario.
- Điểm mạnh của Q-Learning.
- Các trường hợp Q-Learning không hiệu quả.
- Hạn chế của môi trường mô phỏng.
- Hướng phát triển.

Không khẳng định kết quả mô phỏng đại diện trực tiếp cho hiệu quả điều khiển giao thông ngoài thực tế.

---

# PHASE 4 — HOÀN THIỆN BACKEND

## 4.1. Đồng bộ API

Cập nhật các module Backend để hỗ trợ:

- Metrics mới.
- Controller mới.
- Model metadata.
- Kết quả benchmark.
- Lịch sử thực nghiệm nếu được triển khai.

Giữ tương thích với chức năng hiện tại khi hợp lý.

Đề xuất các endpoint:

- `POST /api/v1/simulations`
- `GET /api/v1/simulations`
- `DELETE /api/v1/simulations/{run_id}`
- `GET /api/v1/simulations/training-metrics`
- `GET /api/v1/model/info`
- `POST /api/v1/experiments`
- `GET /api/v1/experiments/benchmark`

Tên endpoint có thể điều chỉnh theo kiến trúc hiện tại.

Phân biệt rõ:

- Simulation: một lần mô phỏng tương tác.
- Experiment: đánh giá nhiều scenario hoặc seed.
- Benchmark: kết quả đánh giá chính thức của model đã được thực hiện offline.

## 4.2. Experiment Service

Xây dựng service có khả năng:

- Nhận scenario.
- Nhận số lượng seed hợp lệ.
- Nhận simulation steps.
- Chạy các controller.
- Tổng hợp metrics.
- Trả về kết quả dạng JSON.

Giới hạn workload để tránh request quá nặng.

Kiểm tra tổng số scenario × seed × steps × controller trước khi chạy.

Không gửi toàn bộ animation frames của hàng trăm lượt benchmark về Frontend nếu không cần thiết.

Nếu workload lớn, ưu tiên sử dụng kết quả benchmark offline đã lưu hoặc đề xuất cơ chế đơn giản phù hợp dự án.

Không triển khai Celery, Redis hoặc message queue chỉ để phục vụ chức năng này nếu chưa thực sự cần.

## 4.3. Database

Đảm bảo Database hỗ trợ dữ liệu kết quả mới nếu cần lưu.

Nếu thay đổi schema:

- Không giả định `create_all()` sẽ tự động cập nhật các bảng đã tồn tại.
- Xây dựng phương án migration phù hợp.
- Không xóa file SQLite hiện tại để xử lý lỗi schema.
- Bảo toàn tài khoản và lịch sử đã có.
- Kiểm thử cả database mới và database có dữ liệu cũ.

Cân nhắc lưu model version cùng mỗi kết quả mô phỏng để biết kết quả được tạo bởi phiên bản AI nào.

## 4.4. Configuration và Security

Cải thiện:

- JWT secret.
- CORS.
- Database URL.
- Model artifact path.
- Frontend URL.
- Request validation.
- Giới hạn workload.
- Error handling.

Sử dụng environment variables phù hợp.

Tạo `.env.example` nếu cần.

Không commit secret thật vào Git.

Có thể sử dụng cấu hình development thuận tiện nhưng phải phân biệt rõ với production.

Giữ nguyên và kiểm thử cơ chế authentication, authorization và quyền sở hữu lịch sử của người dùng.

## 4.5. API Documentation

Cập nhật `API_CONTRACT.md` với:

- Endpoint.
- HTTP method.
- Authentication requirement.
- Request schema.
- Response schema.
- Metrics definitions.
- Error responses.
- Ví dụ request/response.
- Các giới hạn của API.

Đảm bảo tài liệu phù hợp với code thực tế.

---

# PHASE 5 — HOÀN THIỆN FRONTEND

## 5.1. Giữ nguyên thiết kế hiện tại

Giữ lại:

- Dashboard.
- Mô phỏng giao thông 2.5D.
- Giao diện cấu hình scenario.
- Authentication.
- History panel.
- Các biểu đồ hiện tại.
- Phong cách giao diện tổng thể.

Chỉ điều chỉnh những phần cần thiết để cải thiện tính nhất quán, trải nghiệm người dùng và khả năng phân tích kết quả.

## 5.2. Simulation Mode

Đảm bảo người dùng có thể:

- Chọn scenario có sẵn.
- Tùy chỉnh lưu lượng 4 hướng.
- Chọn số bước.
- Chọn seed.
- Chạy mô phỏng.
- Play/pause/replay kết quả nếu chức năng hiện tại hỗ trợ.
- Theo dõi trạng thái đèn.
- Theo dõi số xe.
- So sánh các controller.
- Xem metrics.
- Lưu lịch sử.

Không nhất thiết hiển thị đồng thời ba canvas 2.5D nếu điều đó khiến giao diện quá phức tạp.

Có thể giữ hai canvas Fixed-Time và Q-Learning, đồng thời hiển thị Rule-Based trong bảng kết quả hoặc cho phép lựa chọn controller đối chứng.

Animation phải phản ánh dữ liệu Backend thực tế.

Nếu canvas chỉ minh họa trực quan từ queue lengths và phase, hãy phân biệt rõ đây là visualization của mô phỏng chứ không phải mô hình vật lý chính xác vị trí từng xe.

## 5.3. Experiment Mode

Bổ sung một tab hoặc khu vực:

`Experiment Mode / Đánh giá mô hình`

Cho phép người dùng:

- Chọn scenario.
- Chọn số seed trong phạm vi Backend cho phép.
- Chọn số bước.
- Chạy thực nghiệm.
- Xem trạng thái loading.
- Xem bảng kết quả tổng hợp.
- Xem biểu đồ so sánh.

Hiển thị:

- Fixed-Time.
- Rule-Based.
- Q-Learning.
- Mean waiting time.
- Standard deviation.
- Throughput.
- Drop rate.
- Win rate.
- Phần trăm cải thiện.

Sử dụng kết quả thực tế từ Backend.

Có thể bổ sung chức năng tải kết quả CSV.

Phân biệt rõ kết quả thực nghiệm tùy chỉnh của người dùng và kết quả benchmark chính thức đã được thực hiện trên tập test.

## 5.4. Model Information

Bổ sung một panel hoặc tab:

`Model Information / Thông tin mô hình AI`

Hiển thị thông tin thực tế từ model metadata:

- Algorithm.
- Model version.
- State Space.
- Action Space.
- Reward function.
- Training episodes.
- Learning rate.
- Gamma.
- Epsilon.
- Training scenarios.
- Validation performance.

Hiển thị hai biểu đồ riêng biệt:

1. Average reward theo episode.
2. Average waiting time theo episode.

Nếu có validation curve, cân nhắc hiển thị thêm.

Không hardcode thông tin model nếu Backend đã cung cấp metadata.

## 5.5. Phân tích kết quả tự động

Hiển thị nhận xét đơn giản dựa trên metrics thực tế.

Ví dụ:

- Q-Learning giảm thời gian chờ so với Fixed-Time.
- Q-Learning có throughput cao hơn nhưng thời gian chờ lớn nhất vẫn còn cao.
- Rule-Based đạt kết quả tốt hơn Q-Learning trong kịch bản này.
- Lưu lượng hiện tại có dấu hiệu vượt năng lực giải phóng phương tiện của môi trường.

Nhận xét phải được sinh từ dữ liệu bằng logic minh bạch.

Không cần tích hợp thêm LLM hoặc chatbot.

Nếu không có đủ dữ liệu để kết luận, hiển thị rõ điều đó.

## 5.6. History Panel

Cải thiện lịch sử nếu phù hợp:

- Pagination thực tế.
- Hiển thị model version.
- Hiển thị scenario.
- Hiển thị seed.
- Hiển thị kết quả.
- Hiển thị tỷ lệ cải thiện âm và dương.
- Xem chi tiết kết quả đã lưu.

Nếu chưa lưu animation frames, không giả lập lại frames rồi khẳng định đó là bản ghi cũ.

Có thể hỗ trợ chạy lại bằng scenario, seed, cấu hình và model version nếu đảm bảo khả năng tái lập.

Chức năng replay đầy đủ từ lịch sử là ưu tiên thấp hơn benchmark và kiểm thử.

## 5.7. API Client

Kiểm tra `frontend/src/services/apiClient.ts`.

Thay URL Backend cố định bằng cấu hình môi trường phù hợp, ví dụ:

`VITE_API_URL`

Đảm bảo:

- Có giá trị development hợp lý.
- Có `.env.example` nếu cần.
- Live API là chế độ vận hành chính.
- Mock mode nếu được giữ lại phải được gắn nhãn rõ ràng.
- Không âm thầm fallback từ Live API sang mock khi API gặp lỗi.
- Xử lý loading, timeout, authentication expiration và error response.
- Đồng bộ TypeScript interfaces với Backend schemas.

---

# PHASE 6 — KIỂM THỬ VÀ ĐẢM BẢO CHẤT LƯỢNG

## 6.1. Unit Tests

Bổ sung hoặc cập nhật test cho:

- State encoding.
- State Space boundaries.
- Action validation.
- Minimum green.
- Maximum green.
- Yellow phase.
- Forced switching.
- Không có pha đèn xung đột.
- Queue capacity.
- Vehicle conservation invariants.
- Dropped vehicles.
- Waiting time.
- Throughput.
- Trường hợp không có xe.
- Lưu lượng quá tải.
- Seed reproducibility.
- Reward calculation.
- Model loading.
- Model metadata compatibility.
- Q-table shape.
- Greedy inference.

Kiểm thử các controller sử dụng chung arrival sequence.

## 6.2. AI Evaluation Tests

Phân biệt:

- Unit test kiểm tra tính đúng đắn của thuật toán.
- Evaluation kiểm tra chất lượng thực nghiệm của model.

Không phụ thuộc toàn bộ vào một test khẳng định RL phải thắng Baseline trên duy nhất một seed.

Không xóa test cũ chỉ để làm bộ test pass.

Nếu một test chất lượng mô hình không còn phù hợp, giải thích và thay thế bằng tiêu chí kiểm tra có ý nghĩa hơn.

Có thể sử dụng một bộ regression benchmark cố định để phát hiện model suy giảm nghiêm trọng.

## 6.3. API Integration Tests

Kiểm thử:

- Register.
- Login.
- JWT validation.
- Unauthorized access.
- Simulation request.
- Invalid arrival rates.
- Invalid steps.
- Invalid seed.
- Invalid experiment workload.
- Training metrics endpoint.
- Model information endpoint.
- Experiment endpoint.
- History pagination.
- History ownership.
- Delete history.
- Model unavailable.
- Database migration nếu có.

Kiểm tra người dùng không thể xem hoặc xóa dữ liệu không thuộc quyền sở hữu của họ.

## 6.4. Frontend Verification

Chạy:

- `npm run lint`
- `npm run build`

Kiểm tra các lỗi TypeScript, React hooks và API integration.

Nếu môi trường có browser automation phù hợp, hãy kiểm tra toàn bộ user flow:

1. Đăng ký.
2. Đăng nhập.
3. Chọn scenario.
4. Chạy mô phỏng.
5. Xem animation.
6. Xem kết quả.
7. Xem model information.
8. Chạy experiment.
9. Xem lịch sử.
10. Đăng xuất.

Nếu không thể kiểm thử trình duyệt trực tiếp, không khẳng định đã kiểm thử UI. Ghi rõ các bước cần kiểm tra thủ công.

## 6.5. Performance Testing

Sử dụng k6 hiện tại nếu môi trường hỗ trợ.

Đánh giá:

- API response time.
- P95 latency.
- Error rate.
- Concurrent requests.
- Hiệu năng simulation.
- Hiệu năng experiment.
- Database behavior.

Không báo cáo kết quả stress test nếu chưa thực sự chạy.

Không tối ưu hóa quá mức nếu hiệu năng hiện tại đã đáp ứng tốt nhu cầu demo và sử dụng của dự án.

---

# PHASE 7 — TÀI LIỆU, KHẢ NĂNG BÀN GIAO VÀ DEMO

## 7.1. Hoàn thiện README.md

Viết README đầy đủ, ưu tiên tiếng Việt dễ hiểu.

Nội dung:

1. Giới thiệu dự án.
2. Vấn đề cần giải quyết.
3. Mục tiêu.
4. Phạm vi.
5. Các chức năng.
6. Kiến trúc hệ thống.
7. Công nghệ sử dụng.
8. Cấu trúc thư mục.
9. Giải thích Q-Learning.
10. State Space.
11. Action Space.
12. Reward Function.
13. Training pipeline.
14. Evaluation pipeline.
15. Kết quả thực nghiệm thực tế.
16. Cài đặt dependencies.
17. Cấu hình environment variables.
18. Hướng dẫn training model.
19. Hướng dẫn chạy Backend.
20. Hướng dẫn chạy Frontend.
21. Hướng dẫn chạy benchmark.
22. Hướng dẫn chạy tests.
23. Các giới hạn hiện tại.
24. Hướng phát triển.

Có thể sử dụng Mermaid để mô tả kiến trúc và luồng dữ liệu.

Không đưa kết quả giả vào README.

## 7.2. Tạo tài liệu giải thích AI

Tạo:

`docs/RL_MODEL.md`

Giải thích bằng ngôn ngữ dễ hiểu:

- Reinforcement Learning là gì.
- Tại sao chọn Q-Learning.
- Agent là gì.
- Environment là gì.
- State là gì.
- Action là gì.
- Reward là gì.
- Q-table hoạt động như thế nào.
- Epsilon-greedy hoạt động như thế nào.
- Công thức cập nhật Q-Learning.
- Quá trình training.
- Quá trình inference.
- Sự khác biệt giữa training và inference.
- Sự khác biệt giữa Q-Learning và Rule-Based.
- Những hạn chế của Model.

Tài liệu phải giúp sinh viên hiểu được mã nguồn để có thể bảo vệ đề tài, không chỉ chạy code do AI tạo ra.

## 7.3. Tạo tài liệu kiến trúc

Tạo:

`docs/ARCHITECTURE.md`

Bao gồm:

- Sơ đồ kiến trúc FullStack.
- Luồng request từ Frontend đến Backend.
- Luồng xử lý simulation.
- Luồng xử lý experiment.
- Model loading.
- Database.
- Authentication.
- API integration.
- Vai trò của controller, service, repository và domain.
- Các quyết định thiết kế quan trọng.

## 7.4. Tạo tài liệu chuẩn bị bảo vệ

Tạo:

`docs/DEFENSE_GUIDE.md`

Bao gồm:

- Kịch bản demo ứng dụng.
- Cách trình bày bài toán.
- Cách trình bày kiến trúc.
- Cách giải thích Model.
- Cách trình bày kết quả thực nghiệm.
- Các câu hỏi phản biện có khả năng xuất hiện.
- Câu trả lời dựa trên mã nguồn và kết quả thực tế.

Đặc biệt chuẩn bị các câu hỏi:

- Tại sao chọn Reinforcement Learning?
- Tại sao chọn Q-Learning thay vì DQN?
- Dựa vào đâu để chứng minh AI đã học?
- Tại sao không chỉ sử dụng Rule-Based?
- Làm sao đảm bảo so sánh công bằng?
- Tại sao AI không luôn tốt hơn Fixed-Time?
- State Space được xây dựng như thế nào?
- Reward Function ảnh hưởng thế nào đến agent?
- Mô hình có sử dụng dữ liệu giao thông thật không?
- Model có học trực tiếp trong lúc người dùng chạy ứng dụng không?
- Có thể áp dụng hệ thống ngoài thực tế không?
- Giới hạn của hệ thống là gì?

## 7.5. Đảm bảo khả năng tái lập

Đảm bảo một người khác có thể clone repository và chạy dự án theo README.

Kiểm tra:

- `requirements.txt`.
- `package.json`.
- Package lockfile nếu có.
- `.gitignore`.
- `.env.example`.
- Model artifacts hoặc hướng dẫn tái tạo.
- Database initialization.
- Migration nếu cần.
- Training command.
- Evaluation command.
- Backend startup command.
- Frontend startup command.
- Test commands.

Không yêu cầu Docker nếu điều đó không cần thiết. Có thể bổ sung Docker sau khi toàn bộ chức năng chính đã ổn định.

---

# PHASE 8 — FINAL REVIEW VÀ ACCEPTANCE CRITERIA

Sau khi hoàn thành các thay đổi, kiểm tra lại toàn bộ hệ thống.

Dự án chỉ được xem là hoàn thành khi đáp ứng các tiêu chí có thể xác minh sau:

## Frontend

- Build thành công.
- Không có lỗi lint nghiêm trọng.
- Không sử dụng mock data trong chế độ Live.
- Hiển thị được kết quả simulation.
- Hiển thị được kết quả benchmark.
- Hiển thị được thông tin Model.
- Hiển thị chính xác trường hợp AI tốt hơn và kém hơn Baseline.

## Backend

- API khởi động thành công.
- Authentication hoạt động.
- Simulation hoạt động.
- Experiment hoặc benchmark API hoạt động.
- Database hoạt động.
- Request validation phù hợp.
- Model loading hợp lệ.
- API contract được cập nhật.

## AI Model

- Q-Learning training thực sự hoạt động.
- State Space được cải thiện hoặc có bằng chứng cho thấy thiết kế hiện tại phù hợp hơn.
- Reward Function có cơ sở thực nghiệm.
- Có training curve thật.
- Có model metadata.
- Có model version.
- Có evaluation pipeline riêng.
- Có đối chứng Fixed-Time và Rule-Based.
- Có kết quả đánh giá trên nhiều seed.
- Có tách biệt training, validation và testing.
- Không có kết quả được hardcode.
- Các hạn chế được mô tả trung thực.

## Testing

- Unit tests được chạy.
- API integration tests được chạy.
- Frontend build và lint được chạy.
- Các lỗi phát hiện được xử lý hoặc ghi rõ.
- Kết quả benchmark có khả năng tái lập.

## Documentation

- README hoàn chỉnh.
- API_CONTRACT cập nhật.
- Có tài liệu Model.
- Có tài liệu Architecture.
- Có Experiment Report.
- Có hướng dẫn bảo vệ đề tài.

---

# PHASE 9 — BÁO CÁO KẾT QUẢ CUỐI CÙNG

Tạo file:

`docs/FINAL_REVIEW.md`

Báo cáo phải trình bày:

## A. Tổng quan

- Trạng thái dự án trước khi cải thiện.
- Trạng thái dự án sau khi cải thiện.
- Các mục tiêu đã hoàn thành.

## B. Danh sách thay đổi

Với mỗi thay đổi, ghi:

- File hoặc module bị ảnh hưởng.
- Vấn đề ban đầu.
- Giải pháp.
- Lý do lựa chọn.
- Kết quả.
- Những ảnh hưởng đến các thành phần khác.

## C. Kết quả thực nghiệm

Trình bày bảng so sánh:

| Scenario | Fixed-Time | Rule-Based | Q-Learning cũ | Q-Learning mới | Nhận xét |
|---|---|---|---|---|---|

Sử dụng kết quả thực tế được tạo từ các script đã chạy.

Nếu Environment hoặc định nghĩa metric thay đổi, phải đảm bảo việc so sánh model cũ và mới có điều kiện tương thích, hoặc giải thích rõ vì sao không thể so sánh trực tiếp.

Không so sánh thiếu công bằng giữa hai phiên bản môi trường khác nhau.

## D. Kết quả kiểm thử

Báo cáo:

- Số lượng tests đã chạy.
- Số tests pass.
- Số tests fail.
- Frontend lint status.
- Frontend build status.
- API integration status.
- Stress test status nếu đã thực hiện.
- Browser verification status nếu đã thực hiện.

## E. Các vấn đề còn tồn tại

Liệt kê trung thực:

- Hạn chế kỹ thuật.
- Hạn chế của Model.
- Trường hợp AI hoạt động kém.
- Các chức năng chưa hoàn thành.
- Những phần chưa kiểm thử được.
- Các quyết định kỹ thuật cần người dùng xem xét.

## F. Hướng dẫn vận hành nhanh

Cung cấp chính xác các lệnh để:

1. Cài đặt.
2. Train model.
3. Evaluate model.
4. Chạy Backend.
5. Chạy Frontend.
6. Chạy tests.
7. Thực hiện demo.

---

# THỨ TỰ ƯU TIÊN

P0 — Bắt buộc:

- Audit.
- Sửa lỗi Environment và metrics.
- Cải thiện State Space và cơ chế điều khiển.
- Training pipeline.
- Evaluation pipeline.
- Đối chứng công bằng.
- Thực nghiệm nhiều seed.
- Model artifacts.
- Đồng bộ API.
- Kiểm thử.
- README.

P1 — Rất nên thực hiện:

- Experiment Mode.
- Rule-Based hiển thị trong ứng dụng.
- Model Information.
- Training reward chart.
- Phân tích kết quả tự động.
- Xuất CSV.
- Tài liệu kiến trúc và bảo vệ.

P2 — Chỉ thực hiện sau khi P0 và P1 ổn định:

- History replay.
- Các cải tiến UI phụ.
- Tối ưu hiệu năng nâng cao.
- Docker.
- Các tính năng mở rộng khác.

Không để tính năng P2 làm ảnh hưởng đến tiến độ của P0 và P1.

# YÊU CẦU CUỐI CÙNG

Hãy bắt đầu bằng việc kiểm tra toàn bộ repository và thực hiện Phase 0.

Sau đó tiếp tục chỉnh sửa trực tiếp mã nguồn theo từng phase và chạy kiểm thử tương ứng.

Không dừng lại ở việc tạo kế hoạch hoặc giải thích lý thuyết.

Không yêu cầu tôi thực hiện thủ công những tác vụ mà bạn có thể trực tiếp thực hiện trong môi trường hiện tại.

Nếu gặp giới hạn về runtime, dependencies, quyền truy cập hoặc tài nguyên, hãy hoàn thành tối đa những phần khả thi và ghi rõ blocker.

Nếu không thể hoàn thành toàn bộ trong một phiên làm việc, hãy lưu tiến độ tại `docs/IMPLEMENTATION_PROGRESS.md`, ghi rõ phase đã hoàn thành, các file đã chỉnh sửa, kết quả kiểm thử và công việc tiếp theo.

Ưu tiên tạo ra một ứng dụng FullStack tích hợp Reinforcement Learning ổn định, có kết quả thực nghiệm trung thực, có thể tái lập và đủ khả năng bảo vệ trước giảng viên.

Chất lượng mã nguồn, tính đúng đắn của mô hình, tính khoa học của kết quả và khả năng vận hành thực tế quan trọng hơn số lượng tính năng.