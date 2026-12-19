# Hợp đồng HTTP

[Trang chính](README.md) · [Workflow](docs/WORKFLOW.md) · [Mục lục](docs/SOURCE_CODE_INDEX.md)

## Địa chỉ và quy ước

Trình duyệt dùng origin `http://127.0.0.1:3000`. NestJS gọi `http://127.0.0.1:8000` trên cùng máy. Trong bảng, **cùng path** nghĩa là giữ nguyên method và đường dẫn đầy đủ khi đổi origin. OpenAPI và Swagger tại [FastAPI docs](http://127.0.0.1:8000/docs) mô tả API Python. Gateway không công bố bản Swagger riêng.

- **Public** không yêu cầu Bearer. Guard bỏ qua và client nội bộ không gắn token. **Protected** cần `Authorization: Bearer <TOKEN_MAU>`. Đây là ký hiệu thay thế, không phải thông tin đăng nhập.
- POST dùng `Content-Type: application/json`. GET và DELETE không có body. Không cần gửi ID tài khoản. Gateway sinh `X-Request-ID`, gửi về trình duyệt và chuyển nội bộ. OPTIONS hợp lệ từ origin được phép thường trả 204 do CORS trước Guard.
- Trừ chính GET me, route protected có thêm GET `/api/v1/auth/me` trước khi chuyển yêu cầu nghiệp vụ. Guard dùng kết quả làm req.profile. Khi chuyển tiếp, Python vẫn xác minh token cho thao tác riêng tư.
- Status trong bảng là khi thành công. Tất cả route qua gateway có thể gặp 502, 504 hoặc 500. Các điều kiện đặc thù được ghi theo từng dòng. Không có lớp bọc data.
- Số nguyên an toàn JavaScript có trị tuyệt đối tối đa 9.007.199.254.740.991. Gateway kiểm tra giới hạn này ở seed, start_seed, phân trang và run_id. Python nhận phạm vi lớn hơn. Gửi số JSON và chuỗi đúng kiểu để tránh khác biệt chuyển kiểu giữa Decimal và Pydantic.

## 11 thao tác

| Method và path công khai | FastAPI nội bộ | Quyền | Đầu vào ngoài header | Thành công | Lỗi đặc thù |
|---|---|---|---|---|---|
| GET /health | Cùng path | Public | Không | 200, status ok | 502/504 nếu Python không phản hồi hợp lệ |
| POST /api/v1/auth/register | Cùng path | Public | username, email, password | 201 UserResponse | 409 trùng tên hoặc email, 422 |
| POST /api/v1/auth/login | Cùng path | Public | username, password | 200 TokenResponse | 401 thông tin sai, 422 |
| GET /api/v1/auth/me | Guard gọi cùng path một lần | Protected | Không | 200 UserResponse | 401 thiếu, sai, hết hạn hoặc user không còn |
| POST /api/v1/simulations | Cùng path | Protected | SimulationDto | 201 SimulationRunResponse | 401, 422, 503 |
| GET /api/v1/simulations | Cùng path và limit, offset | Protected | Hai query tùy chọn | 200 PaginatedHistoryResponse | 401, 422 |
| DELETE /api/v1/simulations/{run_id} | Cùng path thay ID | Protected | ID trên path | 204, body rỗng | 401, 403 sai chủ, 404 thiếu lượt, 422 |
| GET /api/v1/simulations/training-metrics | Cùng path | Public | Không | 200 TrainingPoint[] | 503 model hoặc đường học lỗi |
| GET /api/v1/model/info | Cùng path | Public | Không | 200 metadata | 503 model không khả dụng |
| GET /api/v1/experiments/benchmark | Cùng path | Public | Không | 200 config và items | 503 thiếu hoặc sai giao thức báo cáo/model |
| POST /api/v1/experiments | Cùng path | Protected | ExperimentDto | 200 model_version, config, items | 401, 422, 503 |

Các đoạn JSON mô tả **ví dụ**. Chuỗi trong dấu ngoặc nhọn là giá trị thay thế. ID, ngày và danh tính là giả định. Các đoạn trích response được ghi rõ, không dùng để suy ra những trường khác bị loại bỏ ở runtime.

## Tài khoản và health

[`gateway/src/modules/auth/auth.dto.ts`](gateway/src/modules/auth/auth.dto.ts) và [`backend/app/modules/auth/schemas.py`](backend/app/modules/auth/schemas.py) yêu cầu username là chuỗi trim còn 1–255 ký tự. Login yêu cầu password kiểu chuỗi. Register thêm email hợp lệ và password từ 6 ký tự, tối đa 72 byte UTF-8. Chính sách định dạng email do IsEmail và EmailStr kiểm tra ở hai tầng.

Body minh họa cho đăng ký, bỏ trường email khi đăng nhập. Không sử dụng chuỗi minh họa làm mật khẩu.

```json
{"username":"demo_sample","email":"demo@example.com","password":"<MAT_KHAU_MAU>"}
```

Phản hồi login minh họa đầy đủ. Register và me trả riêng object bên trong user. Không trả hashed_password.

```json
{
  "access_token": "<TOKEN_MAU>",
  "token_type": "bearer",
  "user": {"id": 7, "username": "demo_sample", "email": "demo@example.com", "created_at": "2026-01-01T00:00:00Z"}
}
```

Health trả `{"status":"ok"}`. Nó kiểm tra đường gọi đến handler Python. Muốn kiểm tra model, gọi model/info. Đăng xuất xóa dữ liệu ở trình duyệt. Không có API logout hay refresh token.

## Tạo mô phỏng

[`gateway/src/modules/simulation/simulation.dto.ts`](gateway/src/modules/simulation/simulation.dto.ts) và [`backend/app/modules/simulation/schemas.py`](backend/app/modules/simulation/schemas.py) yêu cầu `scenario_name` là chuỗi trim còn nội dung, không cần trùng mã benchmark. `arrival_rates` gồm đúng bốn hướng, mỗi xác suất từ 0 đến 1 kể cả hai đầu. `steps` nguyên 50–500 mặc định 200. `seed` nguyên không âm mặc định 42, trần Python 2⁶³−1. Trường thừa cấp ngoài bị whitelist lọc, thêm hướng thừa là lỗi.

```json
{
  "scenario_name": "Lệch Bắc – Nam",
  "arrival_rates": {"north":0.45,"south":0.45,"east":0.10,"west":0.10},
  "steps": 200,
  "seed": 42
}
```

Trích response 201, chỉ giữ một số chỉ số mỗi bộ và phần tử thứ 21. Số liệu đã đo với cấu hình trên. run_id minh họa.

```json
{
  "run_id": 12,
  "model_version": "q2-c61cb99373fc",
  "metrics": {
    "baseline": {"avg_wait_time":10.35,"total_arrived":218,"total_passed":201},
    "rule": {"avg_wait_time":4.46,"total_arrived":218,"total_passed":209},
    "rl": {"avg_wait_time":4.33,"total_arrived":218,"total_passed":209},
    "wait_time_reduction_pct": 58.16
  },
  "frames": [{
    "step":20,
    "baseline":{"phase":"EW_GREEN","queues":{"north":2,"south":3,"east":0,"west":0}},
    "rl":{"phase":"EW_YELLOW","queues":{"north":2,"south":3,"east":0,"west":0}}
  }]
}
```

Mỗi TrafficMetrics có các trường sau.

| Trường | Kiểu và ý nghĩa |
|---|---|
| avg_wait_time, p95_wait_time, max_wait_time | Số giây chờ trung bình, phân vị 95 và cực đại. Max là số nguyên. Bao gồm xe được nhận còn chờ |
| total_arrived, total_admitted, total_passed | Số nguyên đếm xe tới, được nhận và đã qua |
| remaining_vehicles, dropped_vehicles | Số nguyên đếm xe còn trong hàng và bị loại |
| max_queue, avg_queue_length | Cực đại nguyên của một hướng và trung bình tổng hàng bốn hướng qua các bước |
| throughput, throughput_rate, drop_rate | Xe qua trên giây, tỷ lệ qua trên tổng đến, tỷ lệ loại trên tổng đến. Hai tỷ lệ là phần đơn vị |
| phase_switches | Số nguyên đếm lần bắt đầu chuyển pha |

`wait_time_reduction_pct` là phần trăm so với baseline. Khi baseline bằng 0, server trả 0 và UI hiện N/A. Mỗi frame có step từ 0 tới steps−1, pha NS_GREEN, NS_YELLOW, EW_GREEN hoặc EW_YELLOW và bốn số xe nguyên cho baseline và rl. Rule-Based chỉ có metrics. [`frontend/src/api/simulationApi.ts`](frontend/src/api/simulationApi.ts) thêm scenario_name, arrival_rates và tăng step một đơn vị khi nhận JSON. Không cộng lại khi tua.

## Lịch sử và xóa

`GET /api/v1/simulations?limit=10&offset=0` mặc định limit 10 (≥1), offset 0 (≥0). Cả hai có trần 2⁶³−1 ở Python. Gateway giới hạn ở số nguyên an toàn. Xếp created_at giảm, id giảm khi trùng thời điểm. Trang trống vẫn trả tổng số lượt của tài khoản.

```json
{"total":0,"limit":10,"offset":0,"items":[]}
```

Mỗi item gồm `id`, `scenario_name`, `arrival_rates`, `steps`, `seed`, `baseline_avg_wait`, `rl_avg_wait`, `wait_time_reduction_pct`, `created_at` UTC, `model_version` và `metrics`. Hai trường cuối có thể null ở dữ liệu cũ. Không có frames. Sau POST dùng run_id, trong lịch sử dùng id.

`DELETE /api/v1/simulations/12` lấy số nguyên có dấu từ path. Python cho phép −2⁶³ đến 2⁶³−1. ID không tồn tại trả 404 kể cả khi đúng kiểu. Xóa lượt thuộc người khác trả 403. Không gọi response.json trên 204. Xem [`backend/app/modules/simulation/repository.py`](backend/app/modules/simulation/repository.py) và [`frontend/src/api/historyApi.ts`](frontend/src/api/historyApi.ts).

## Model, đường học và thực nghiệm

**GET model/info** trả metadata của QTrafficAgent gồm phiên bản, môi trường, thông số training, thử nghiệm, checkpoint và checksum. Trích metadata thật dưới đây.

```json
{"algorithm":"Tabular Q-Learning","model_version":"q2-c61cb99373fc","state_count":576,"action_count":2,"selected_trial":"queue-switch","selected_episode":800,"fixed_green":15}
```

**GET simulations/training-metrics** trả mảng, mỗi điểm có episode nguyên, avg_reward và avg_wait_time là số. Ví dụ rút gọn với số giả định (điểm thật đọc từ training_curve.json). API không đưa epsilon và throughput của đường học vào TrainingPoint.

```json
[{"episode":20,"avg_reward":-8.5,"avg_wait_time":7.2}]
```

**GET experiments/benchmark** trả config gồm model_version, sha256, environment, fixed_green, steps, seeds, start_seed và scenarios. Có 84 nhóm, gồm 7 kịch bản × 3 mốc × 4 chính sách. Trích báo cáo đã lưu.

```json
{"config":{"steps":[200,500,1000],"seeds":30,"start_seed":1000},"items":[{"scenario":"peak","steps":200,"controller":"rl","seeds":30,"mean_wait":12.56}]}
```

**POST experiments** cần `scenario` trong low, normal, peak, ns, ew, asymmetric, overload. `seed_count` nguyên 1–30 mặc định 5, `start_seed` nguyên không âm mặc định 3000, Python giới hạn 2⁶³−31. `steps` nguyên 50–500 mặc định 200. Điều kiện tổng `steps × seed_count × 3 ≤ 18000`. Không có arrival_rates tùy ý. Không tạo lịch sử. Xem [`gateway/src/modules/experiments/experiments.dto.ts`](gateway/src/modules/experiments/experiments.dto.ts) và [`backend/app/modules/simulation/domain/evaluation.py`](backend/app/modules/simulation/domain/evaluation.py).

```json
{"scenario":"asymmetric","seed_count":5,"steps":200,"start_seed":3000}
```

Trích dạng kết quả tùy chỉnh, chỉ giữ danh tính ba nhóm.

```json
{"model_version":"q2-c61cb99373fc","config":{"scenario":"asymmetric","seed_count":5,"steps":200,"start_seed":3000},"items":[{"controller":"fixed"},{"controller":"rule"},{"controller":"rl"}]}
```

Mỗi nhóm của cả hai API gồm scenario, controller, steps, seeds, mean_wait, std_wait, median_wait, min_wait, max_wait, worst_vehicle_wait, mean_throughput, mean_drop_rate, demand_cost, paired_gain, ci95_low, ci95_high, rl_win_rate và rl_improvement_pct. Một seed cho hai biên CI null. Mẫu số chờ bằng 0 cho phần trăm cải thiện null. Xem [cách diễn giải](docs/AI_INFERENCE.md).

## Lỗi và cách xử lý

Ví dụ lỗi 422 từ DTO ở gateway khi steps dưới 50.

```json
{"error":{"code":422,"message":"Validation error","details":[{"loc":["body","steps"],"type":"min","msg":"steps must not be less than 50"}]}}
```

`details` có thể null. Trường loc cho biết body, query hoặc path và đường dẫn lồng. Type và msg có thể khác giữa Pydantic và class-validator. 401 kèm WWW-Authenticate Bearer. FastApiClient giữ lỗi đúng cấu trúc từ upstream. Lỗi ngoài dự kiến trả 500 chung. JSON upstream hỏng hoặc mất kết nối có thể cho 502, hết giờ cho 504. 503 thường do model hoặc báo cáo không hợp lệ. Nếu gateway không chạy, fetch báo lỗi mạng và không có HTTP status của gateway. [Chẩn đoán](docs/INSTALLATION.md).
