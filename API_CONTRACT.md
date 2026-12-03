# Hợp đồng HTTP của Smart Traffic RL

Backend mặc định ở `http://127.0.0.1:8000`. Các đường dẫn bên dưới có tiền tố `/api/v1`, riêng `/health` nằm ở gốc. Gửi body JSON với `Content-Type: application/json`. Sau login, dùng header `Authorization: Bearer <access_token>` hoặc dán token vào **Authorize** ở `/docs`. Thời gian trong DB trả ra ở UTC.

| Method và đường dẫn | Cần JWT | Thành công và nội dung |
|---|---|---|
| GET /health (gốc) | Không | 200 `{"status":"ok"}`, cho biết tiến trình đang phục vụ |
| POST /auth/register | Không | 201 User |
| POST /auth/login | Không | 200 `{access_token, token_type:"bearer", user:User}` |
| GET /auth/me | Có | 200 User của token |
| POST /simulations | Có | 201 `{run_id, model_version, metrics, frames}`, đồng thời lưu lịch sử |
| GET /simulations | Có | 200 `{total, limit, offset, items}` của tài khoản hiện tại |
| DELETE /simulations/{run_id} | Có | 204 body rỗng |
| GET /simulations/training-metrics | Không | 200 mảng `{episode, avg_reward, avg_wait_time}` của checkpoint phát hành |
| GET /model/info | Không | 200 metadata của bảng đang được nạp |
| POST /experiments | Có | 200 `{model_version, config, items}`, ba nhóm thống kê |
| GET /experiments/benchmark | Không | 200 `{config, items}` từ đánh giá offline, 84 nhóm |

## Tài khoản

Register nhận `username` (cắt khoảng trắng, 1–255 ký tự), `email` hợp lệ và `password` ít nhất 6 ký tự, tối đa 72 byte UTF-8. Login nhận JSON gồm `username` và `password`. User có `id` nguyên, `username`, `email`, `created_at` ISO 8601. Trùng tên hay email trả 409. JWT thiếu, hết hạn, sai chữ ký, sai subject hoặc sai thông tin đăng nhập trả 401.

## Mô phỏng và lịch sử

Ví dụ body của `POST /simulations`. Bốn xác suất thuộc [0,1], đủ đúng bốn hướng. Tên kịch bản phải còn ký tự sau khi trim. `steps` mặc định 200, nhận 50–500. `seed` mặc định 42, nhận số nguyên 0 đến 2⁶³−1. Trình duyệt giới hạn đầu vào seed ở số nguyên an toàn của JavaScript.

```json
{
  "scenario_name": "Lệch Bắc–Nam",
  "arrival_rates": {"north": 0.45, "south": 0.45, "east": 0.10, "west": 0.10},
  "steps": 200,
  "seed": 42
}
```

Response gồm `run_id` (ID do DB cấp), `model_version` (chuỗi), `metrics` và đúng `steps` frame. Mỗi frame có `step` từ 0, `baseline` và `rl`, mỗi controller có `phase` và `queues` (bốn số nguyên theo hướng). Pha nhận một trong `NS_GREEN`, `NS_YELLOW`, `EW_GREEN`, `EW_YELLOW`. UI đánh số bước từ 1.

`metrics` có ba đối tượng cùng schema (`baseline` = Fixed-Time, `rule`, `rl`) và `wait_time_reduction_pct` = 100 × (chờ baseline − chờ RL) / chờ baseline, làm tròn hai chữ số. Khi chờ baseline bằng 0, trường tương thích lịch sử trả 0. UI hiển thị N/A vì tỷ lệ không xác định.

Ví dụ phần `metrics.rl` của request trên với model `q2-c61cb99373fc`:

```json
{
  "avg_wait_time": 4.33, "max_wait_time": 15, "p95_wait_time": 9.0,
  "total_arrived": 218, "total_admitted": 218, "total_passed": 209,
  "remaining_vehicles": 9, "dropped_vehicles": 0, "max_queue": 6,
  "avg_queue_length": 4.725, "throughput": 1.045,
  "throughput_rate": 0.9587155963302753, "drop_rate": 0.0, "phase_switches": 21
}
```

| Trường | Cách tính trong một phiên |
|---|---|
| total_arrived, total_admitted, dropped_vehicles | Lượt phát sinh, lượt được nhận, lượt bị loại vì làn đã đủ 50 trước khi phục vụ. Arrived = admitted + dropped. |
| total_passed, remaining_vehicles | Số đã qua và số đang chờ lúc kết thúc. Admitted = passed + remaining. |
| avg_wait_time, max_wait_time, p95_wait_time | Trung bình, cực đại, phân vị 95 trên tất cả xe được nhận. Với xe đã qua, chờ = bước qua − bước đến. Xe còn lại dùng số bước đã trôi qua đến hết phiên. Đơn vị giây mô phỏng. |
| max_queue, avg_queue_length | Hàng dài nhất của **một hướng** ở cuối bước bất kỳ, và trung bình **tổng bốn hướng** theo các bước. |
| throughput, throughput_rate, drop_rate | Xe qua / giây mô phỏng, xe qua / lượt đến, xe bị loại / lượt đến. Hai tỷ lệ là phân số 0–1. |
| phase_switches | Số lần bắt đầu chuyển từ xanh sang vàng, gồm cả đổi bắt buộc. |

Với mẫu rỗng hoặc không có lượt đến, các metrics xe và chờ tương ứng trả 0. Xe bị loại không có thời gian chờ quan sát, cần đọc kèm drop rate.

Lịch sử dùng query `?limit=10&offset=0`, mới nhất trước, cùng thời điểm thì ID lớn trước. `limit` từ 1 và `offset` từ 0, tối đa 2⁶³−1. Item gồm `id, scenario_name, arrival_rates, steps, seed, created_at, baseline_avg_wait, rl_avg_wait, wait_time_reduction_pct, model_version, metrics`. Hai trường cuối có thể là null cho dữ liệu trước migration. Trang ngoài phạm vi trả mảng rỗng. Xóa lượt của tài khoản khác trả 403, ID không tồn tại trả 404. Lịch sử lưu thống kê, frame chỉ thuộc response tạo lượt.

## Model và đánh giá

`/model/info` trả `algorithm, model_version, sha256, curve_sha256, state_version, state_count, action_count, environment, training, training_scenarios, selected_episode, selected_trial, validation_cost, fixed_green, fixed_validation, trials`. Environment mô tả thời lượng pha, xe qua mỗi làn, sức chứa và giây/bước. Training chứa tham số, trọng số reward và seed. Mỗi trial có `config, seconds, checkpoints`, mỗi checkpoint có `episode, cost, coverage`. Đường học công khai trả ba trường ở bảng endpoint, còn file artifact có thêm epsilon và throughput.

Ví dụ body của `POST /experiments`:

```json
{"scenario":"asymmetric","steps":200,"seed_count":5,"start_seed":3000}
```

Chọn một trong `low, normal, peak, ns, ew, asymmetric, overload`. Mặc định 200 bước (50–500), 5 seed (1–30), seed đầu 3000 (0 đến 2⁶³−31). Chạy seed liên tiếp. Tổng `3 × steps × seed_count` tối đa 18.000. API trả lại cấu hình đã dùng và `items` theo controller `fixed, rule, rl`. Benchmark thêm `legacy`, cấu hình gồm model version/hash, environment, fixed_green, mảng steps, số seed, start_seed và bản đồ lưu lượng cho từng scenario.

Mỗi item có `scenario, controller, steps, seeds, mean_wait, std_wait, median_wait, min_wait, max_wait, mean_throughput, mean_drop_rate, demand_cost, worst_vehicle_wait, rl_win_rate, rl_improvement_pct, paired_gain, ci95_low, ci95_high`. Trên dòng đối chứng, win rate là tỷ lệ seed Q mới có chờ thấp hơn nghiêm ngặt. `paired_gain` và CI dùng đơn vị giây/xe. Phần trăm giảm chờ âm thể hiện Q chờ lâu hơn. Mẫu số trung bình bằng 0 trả null, một seed cho SD = 0 và CI = null. Trên dòng RL, so với chính nó cho chênh lệch và win rate bằng 0. [Công thức tổng hợp và dữ liệu đầy đủ](docs/EXPERIMENT_REPORT.md)

## Lỗi

Mọi lỗi ứng dụng có dạng `{"error":{"code":422,"message":"Validation error","details":[...]}}`. Mỗi lỗi validation có `loc, type, msg`; các lỗi khác thường có `details:null`. API trả 422 cho dữ liệu ngoài phạm vi, scenario lạ hoặc vượt tải. Lỗi nạp model hoặc benchmark trả 503 kèm lệnh khắc phục. Lỗi nội bộ trả 500. Dùng `/openapi.json` cho schema máy đọc được và [mã định tuyến](backend/app/modules/simulation/controller.py) để đối chiếu.
