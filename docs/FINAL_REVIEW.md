# Biên bản bàn giao Smart Traffic RL · 03/12/2026

## A. Điểm tiếp nhận và kết quả

Repository là thư mục `tranning_NCKH`, nhánh `wip/master-prompt`. Khi tiếp nhận, HEAD và origin cùng ở `a060448` (WIP), trước đó là `1dce5f4` (fullstack ban đầu). Cây làm việc sạch. Có Master Prompt và Initial Audit. Chưa có Implementation Progress, báo cáo thực nghiệm, tài liệu model/kiến trúc/bảo vệ hay báo cáo cuối. README gốc chỉ có tên repo và hợp đồng API còn minh họa response cũ.

Commit WIP đã triển khai phần lớn Phase 0–6 và lưu artifact. Lượt bàn giao này tái chạy baseline gốc, training, benchmark, API, browser và k6, khép các điểm còn dở của Phase 3–6, hoàn thiện tài liệu và đối chiếu các tiêu chí Phase 7–9. Kết quả mới đặt trên cây làm việc của nhánh để nhóm review. Kiểm thử và tái tạo model sử dụng database/thư mục đầu ra riêng.

## B. Thay đổi theo phase

| Phase và module | Vấn đề ban đầu | Giải pháp, lý do và kết quả tích hợp |
|---|---|---|
| 0 · docs/INITIAL_AUDIT.md, results/baseline_before_improvement.csv, legacy_q_table.npy | Một kết quả minh họa khó đại diện chất lượng và khó so sánh khi đổi môi trường | Commit WIP giữ bảng Q cũ và 420 lượt gốc. Lượt này trích mã từ commit trước WIP vào thư mục tạm, kiểm hash bảng cũ, chạy lại đủ 420 lượt và đối chiếu mọi metric trong CSV. |
| 1 · domain/traffic_env.py | State thiếu tuổi pha; làn đầy làm mất lượt đến; thời gian xanh có thể kéo dài | State 576, xanh 5–30, vàng 2, mask, theo dõi FIFO và xe loại. Unit test kiểm từng pha, chuỗi đến theo làn, bảo toàn xe, reward và đơn vị. Controller, API và UI cùng dùng metrics mới. |
| 2 · scripts/train_rl.py, domain/q_agent.py và ba artifact | Model cũ thiếu thông tin tương thích và quy trình chọn checkpoint | Năm trial, hai checkpoint mỗi trial và tập validation riêng. Bảng Q mới chọn ở episode 800, cache chỉ đọc. Train lại khớp bảng tại cấp byte và khớp curve, metadata khoa học sau khi bỏ trường thời lượng đo trên máy. |
| 3 · domain/controllers.py, evaluation.py, scripts/evaluate_rl.py, plot_results.py, results/ | Thiếu so sánh nhiều seed; khi tiếp nhận, CLI tùy chỉnh có thể ghi đè benchmark chuẩn | Bốn controller offline, 30 seed ghép cặp, ba horizon. Dùng chung cấu hình benchmark giữa CLI/API, mặc định đưa lượt tùy chỉnh vào results/custom. Tái tạo toàn bộ CSV/JSON và chạy script vẽ cả hai hình trong thư mục tạm. |
| 4 · modules/auth, simulation, core/security.py, app/main.py, API_CONTRACT.md | API cũ chỉ mô tả hai controller; token URL OAuth2 quảng bá đăng nhập form trong khi client gửi JSON | Auth công bố HTTP Bearer đúng với cách login thực tế. Simulation ghi ba bộ metrics và phiên bản model; API experiment giới hạn 18.000 bước. Endpoint công bố kiểm tra cấu hình, model và đủ nhóm. Migration được xác minh qua HTTP bằng một bản ghi có trước nâng cấp. |
| 5 · frontend/src, frontend/README.md | Dashboard cần dữ liệu thật cho thuật toán, đường học và lịch sử; một bộ chọn scenario dùng chung làm hai bảng thay đổi ngoài ý muốn | Bản WIP đã có canvas, phát lại, bảng ba controller, model info, benchmark và CSV. Bổ sung bộ chọn độc lập cho thí nghiệm tùy chỉnh, đồng bộ các trường thống kê TypeScript. Edge kiểm chứng cả trường hợp Q tăng và giảm chờ. |
| 6 · tests/test_unit_env.py, test_e2e_api.py, scripts/verify_ui.py, results/k6_*.txt | Fixture artifact thiếu curve có thể che lỗi kiểm shape/dtype; thiếu bảo vệ benchmark và kiểm kết quả export | Mỗi ca hỏng model nay có curve hợp lệ trừ ca chủ động làm hỏng curve. Bổ sung kiểm checksum, token hết hạn, hợp đồng Bearer, benchmark thiếu nhóm/sai seed/config, CLI tùy chỉnh và đọc lịch sử cũ. Browser tải CSV và kiểm controller/scenario. Thay log k6 bằng số đo lần cuối. |
| 7–9 · README, frontend/README, API_CONTRACT và docs | Tài liệu chưa đủ cài đặt, giải thích model, công bố số liệu và bảo vệ | Có lệnh cài, train, evaluate, chạy app và test; giải thích kiến trúc và model; báo cáo có cả trường hợp Q thua; kịch bản demo cùng câu hỏi phản biện. |

## C. Kết quả mô hình

Model `q2-c61cb99373fc`. Trung bình thời gian chờ quan sát (giây/xe được nhận) trên 30 seed test ở 200 bước. Cột cuối cho biết chiều và độ lớn thay đổi so với Fixed. Q cũ và Q mới trong bảng đều chạy trong cùng môi trường hiện hành, cùng chuỗi xe và giới hạn đèn.

| Kịch bản | Fixed-Time | Rule-Based | Q cũ | Q mới | Giảm chờ Q mới so với Fixed |
|---|---:|---:|---:|---:|---:|
| Thấp | 6,25 | 3,52 | 5,22 | 3,84 | 38,59% |
| Bình thường | 7,22 | 4,50 | 5,67 | 4,36 | 39,55% |
| Cao điểm cân bằng | 10,46 | 15,69 | 13,90 | 12,56 | -20,11% |
| Lệch Bắc–Nam | 12,44 | 4,37 | 4,47 | 4,22 | 66,07% |
| Lệch Đông–Tây | 13,51 | 4,57 | 8,90 | 4,59 | 66,02% |
| Bất đối xứng | 12,99 | 13,55 | 11,64 | 9,46 | 27,21% |
| Quá tải | 31,15 | 41,38 | 31,29 | 30,18 | 3,11% |

Khi cao điểm cân bằng kéo dài 1000 bước, Fixed đạt 12,30 s/xe, Q mới đạt 32,24. Khi quá tải 200 bước, thời gian chờ trung bình của Q thấp hơn Fixed nhưng drop rate cao hơn (1,09% và 0,04%). Tập lịch sử 420 lượt dùng seed và luật đèn cũ; số liệu đó được lưu riêng. Bảng chính thức gồm 2.520 lượt và 84 nhóm đã được tái lập sau chỉnh sửa CLI. [Phương pháp, kết quả từng kịch bản, độ phân tán và CI](EXPERIMENT_REPORT.md)

## D. Kiểm thử đã chạy

Môi trường Windows, Python 3.13.7, NumPy 2.5.5, Node 26.13.1, npm 11.20.0, k6 2.4.0. Đã cài lại backend trong venv mới bằng requirements và frontend bằng lockfile.

| Kiểm tra | Kết quả quan sát |
|---|---|
| Baseline khi nhận WIP | Pytest 23/23. Frontend lint, build và luồng browser lúc tiếp nhận đều đạt. |
| Backend sau chỉnh sửa | **30 chạy, 30 đạt, 0 lỗi** trên venv cài bằng pip. 23 ca unit/regression và 7 ca API gồm các trường hợp parametrized. `pip check` sạch. Có một cảnh báo Starlette TestClient dùng httpx. |
| API | Uvicorn trả 200 cho health trên TCP. Đăng ký, đăng nhập, Bearer, từ chối trái quyền, simulation, workload, training, metadata, benchmark, phân trang/xóa lịch sử, lỗi model và đọc lịch sử sau migration đã được kiểm. |
| Frontend | `npm ci`, `npm run lint` và `npm run build` thành công; TypeScript và Vite tạo production bundle. |
| Browser | Playwright chạy Edge headless trên production build, chuyển cổng request tới FastAPI thật dùng SQLite tạm. Đăng ký, đăng nhập, chọn scenario, mô phỏng, Play/Pause, model, hai dấu thay đổi chờ, experiment, nội dung CSV, reload, xem/xóa lịch sử và logout đều đạt. |
| Tái lập | 420 lượt gốc, bảng Q cũ, bảng Q mới, training curve, checkpoint, cấu hình và toàn bộ benchmark khớp. Hai hình được render từ dữ liệu thực. |
| k6 simulation + history | Tối đa 20 VU, 1.480 vòng tạo lượt và đọc lịch sử, 2.962 HTTP request tính cả setup, 0 lỗi. P95 **287,95 ms**, max **10,15 s**. SQLite có đủ 1.480 lượt gắn model version, integrity_check trả ok. |
| k6 experiment | Tối đa 20 VU, 2.417 thực nghiệm, 2.419 HTTP request tính cả setup, 0 lỗi. P95 **339,21 ms**, max **470,48 ms**. |

Hai profile đều đạt ngưỡng P95 < 1 giây và lỗi < 1%. P95 là trên HTTP request của từng profile, không phải thời gian của cả vòng thao tác. [Log simulation](../backend/results/k6_simulation.txt) · [Log experiment](../backend/results/k6_experiment.txt)

## E. Giới hạn và quyết định bàn giao

- Model được giữ ở checkpoint đã chọn trên validation. Tập test chỉ dùng để kiểm chứng. Chưa đo phương sai qua nhiều seed training. Kết quả áp dụng cho simulator, một số lưu lượng cho lợi thế rõ ràng cho Fixed-Time hoặc Rule-Based.
- Các thời gian chờ cuối phiên là quan sát bị cắt với xe còn trong hàng; xe bị từ chối được tính riêng. Với demand cao, cần đọc đồng thời wait, throughput, drop rate và chờ lớn nhất.
- SQLite đáp ứng ngưỡng tải demo đã kiểm nhưng có đuôi latency dài ở profile ghi/đọc. Chưa benchmark tải production hay thiết bị ngoài thực địa. Kiểm thử UI trực tiếp dùng Edge trên Windows; các trình duyệt và hệ điều hành khác chưa được chạy trong lượt này.
- Lịch sử lưu metric theo model version. Phát lại frame có trong phiên mô phỏng hiện tại. Replay đầy đủ từ DB, Docker và phối hợp nhiều ngã tư là hạng mục mở rộng, không thuộc luồng demo đã xác minh.
- Cảnh báo TestClient thuộc cặp phiên bản Starlette/httpx hiện khóa trong requirements. Toàn bộ test API hiện đạt. Nhóm có thể đánh giá nâng dependency kiểm thử riêng trong lần cập nhật tiếp theo.

## F. Vận hành nhanh

PowerShell, bắt đầu ở gốc repo. Để demo ngay, dùng model và benchmark kèm theo. Hai lệnh train/evaluate sau đây dùng thư mục tạm cho một lần tái lập riêng.

```powershell
cd backend
py -3.13 -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
.\.venv\Scripts\python -m pytest -q
.\.venv\Scripts\python -m scripts.train_rl --output "$env:TEMP/traffic-review-model"
.\.venv\Scripts\python -m scripts.evaluate_rl --model "$env:TEMP/traffic-review-model" --output "$env:TEMP/traffic-review-results"
.\.venv\Scripts\python -m uvicorn app.main:app --port 8000
```

Trong terminal thứ hai từ gốc repo:

```powershell
cd frontend
npm.cmd ci
npm.cmd run lint
npm.cmd run build
npm.cmd run dev -- --host 127.0.0.1 --port 5173
```

Mở dashboard ở cổng 5173, đăng nhập, chạy Lệch Bắc–Nam 200 bước seed 42, sau đó so sánh với benchmark Cao điểm cân bằng. [Kịch bản demo](DEFENSE_GUIDE.md) · [Thiết lập, kiểm thử Edge và k6](../README.md) · [Model](RL_MODEL.md) · [Kiến trúc](ARCHITECTURE.md)
