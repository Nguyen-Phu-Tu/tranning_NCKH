# Q-Learning trong một lượt mô phỏng

[Trang chính](../README.md) · [Mã domain](../backend/app/modules/simulation/domain/README.md) · [Kiểm thử](TESTING.md) · [Hợp đồng](../API_CONTRACT.md)

**Khi bấm Chạy, Python đọc ô Q để ra quyết định.** Việc cập nhật bảng diễn ra trong script huấn luyện offline. Ba bộ điều khiển cùng gặp một chuỗi xe đến nhưng lịch chọn pha khác nhau làm hàng chờ và số xe bị loại khác nhau.

## Bốn giai đoạn

| Công việc | Đầu vào và xử lý | Đầu ra |
|---|---|---|
| Training | [`backend/scripts/train_rl.py`](../backend/scripts/train_rl.py) sample_rates lấy xác suất trong 7 họ. train dùng RNG seed 42 cho quy trình, lấy seed môi trường riêng từ 100.000 đến dưới 2³² cho từng episode. Khám phá epsilon-greedy khi có hai hành động | Cập nhật bảng Q và tổng hợp đường học mỗi nhóm 20 episode hoặc checkpoint |
| Validation | validation thử nhu cầu riêng `round(0.94p + 0.009, 4)` trên 7 kịch bản, seed 100–129, mỗi lượt 200 bước | Chọn checkpoint giữa và cuối theo chi phí nhỏ nhất. Các thử nghiệm ablation phục vụ đối chiếu, không được chọn làm bản triển khai |
| Benchmark | [`backend/scripts/evaluate_rl.py`](../backend/scripts/evaluate_rl.py) dùng bảng đã đóng băng, 30 seed 1000–1029, các mốc 200, 500 và 1000. [`backend/app/modules/simulation/domain/evaluation.py`](../backend/app/modules/simulation/domain/evaluation.py) so cặp theo seed | 2.520 lượt, 84 nhóm ghi trong results. Web đọc [báo cáo đã có](../backend/results/evaluation_summary.json) |
| Inference và thử nghiệm | [`backend/app/modules/simulation/service.py`](../backend/app/modules/simulation/service.py) lấy agent, gọi simulate với seed do người dùng chọn. POST experiments dùng dải seed mặc định từ 3000 | Một lượt có frames và metrics được lưu tóm tắt. Thực nghiệm chỉ trả nhóm thống kê, không học và không ghi lịch sử |

[Metadata đang dùng](../backend/app/modules/simulation/domain/model_metadata.json) ghi `q2-c61cb99373fc`, loại `queue-switch`, episode 800 trong kế hoạch 1.600 episode × 200 bước. Alpha 0,10, gamma 0,95, epsilon từ 1 tới 0,05 theo 80% lịch. Đường học được chọn có 40 điểm. Chi phí validation tại 800 xấp xỉ 9,3784 và tại 1600 xấp xỉ 14,1753. Fixed-Time chọn xanh 15 giây từ 8, 15, 24 bằng validation riêng.

[`backend/app/modules/simulation/domain/q_agent.py`](../backend/app/modules/simulation/domain/q_agent.py) kiểm tra shape, float64, số hữu hạn, checksum bảng và đường học cùng thông số môi trường, sau đó đặt table.flags.writeable = False. get_agent có cache một đối tượng trên tiến trình. Thiếu artifact hợp lệ gây ModelUnavailable, API trả 503. Không huấn luyện lại để khắc phục lỗi đường dẫn.

## Vì sao có 576 trạng thái?

Trong [`backend/app/modules/simulation/domain/traffic_env.py`](../backend/app/modules/simulation/domain/traffic_env.py), `axis_queues()` trả tổng Bắc + Nam và Đông + Tây. `get_state()` dùng bisect_left với BINS = (0, 1, 3, 7, 15). Mỗi tổng có 6 mức gồm 0, 1, 2–3, 4–7, 8–15 và ≥16. Mã pha theo thứ tự NS_GREEN=0, NS_YELLOW=1, EW_GREEN=2, EW_YELLOW=3. Mã thời gian đếm số ngưỡng đã đạt trong 5, 17 và 30 giây.

```text
queues = bin_NS × 6 + bin_EW
state  = (queues × 4 + phase_index) × 4 + timing
số hàng Q = 6 × 6 × 4 × 4 = 576
```

Ví dụ giả định, tổng Bắc–Nam là 5, Đông–Tây là 1, NS_GREEN được 6 giây. Hai bin bằng 3 và 1. state = ((3 × 6 + 1) × 4 + 0) × 4 + 1 = 305. Số 576 là kích thước không gian mã hóa. Không phải mọi tổ hợp đều có thể đạt được, chẳng hạn đèn vàng chỉ dài hai giây.

| Điều kiện tại đầu bước | valid_actions() | Cách chọn |
|---|---|---|
| Đèn vàng hoặc xanh dưới 5 giây | (0,) | Giữ, môi trường tự hoàn tất pha vàng |
| Xanh từ 5 tới dưới 30 giây | (0, 1) | 0 giữ, 1 bắt đầu đổi. greedy dùng np.argmax, hòa thì chọn chỉ số đầu |
| Xanh đã đạt 30 giây | (1,) | Buộc đổi, bỏ qua điểm Q của hành động giữ |

[`backend/app/modules/simulation/domain/controllers.py`](../backend/app/modules/simulation/domain/controllers.py) dùng `greedy(table, state, legal)` để trả ngay hành động duy nhất khi bị giới hạn. Trên web không có nhánh khám phá ngẫu nhiên. Chỉ script train có cập nhật sau mỗi bước.

```text
target = reward + gamma × Q[state_mới, hành_động_hợp_lệ_tốt_nhất]
Q[state, action] += alpha × (target − Q[state, action])
```

Bước cuối của episode dùng target = reward. Bản legacy mã hóa từng hàng bằng 4 mức (0, 1–3, 4–7, ≥8) và một bit trục, tức 512 trạng thái. Benchmark chạy bảng cũ cùng ràng buộc môi trường để đối chiếu.

## Một giây trong môi trường

```mermaid
flowchart LR
 S["Đọc trạng thái đầu giây"] --> A["Chọn giữ hoặc đổi"] --> P["Xét giới hạn và pha"]
 P --> I["Sinh xe, nhận hoặc loại"] --> O["Phục vụ hướng xanh theo FIFO"]
 O --> F["Đo hàng, ghi frame, tính reward"] --> N["Tăng đồng hồ, cập nhật pha tiếp theo"]
 N --> S
```

1. Mỗi controller khởi tạo môi trường riêng với cùng rates, seed, steps. Hàng rỗng, ban đầu NS_GREEN. Chính sách quyết định trước khi biết xe ngẫu nhiên của bước này.
2. Chuyển hợp lệ bắt đầu NS_YELLOW hoặc EW_YELLOW ngay trong giây đó. Hai giây vàng không cho xe đi. Hết vàng, trục kia xanh ở state tiếp theo. Frame vẫn ghi pha thực sự phục vụ giây vừa qua.
3. `default_rng(seed)` sinh bốn số uniform mỗi giây theo thứ tự north, south, east, west. So từng số với xác suất hướng đó. Mỗi hướng có tối đa một xe mới mỗi bước, xác suất 0,45 không đảm bảo đúng 90 xe trong 200 bước.
4. Hàng có sức chứa 50 xe **mỗi hướng**. Đã đầy lúc xe đến thì tính dropped, ngay cả khi lát nữa có xe đi. Hàng là deque chứa bước đến. Mỗi hướng xanh cho tối đa một xe ra, có thể hai xe trên một trục trong một giây. Xe vừa đến có thể qua ngay.
5. Tính tổng số xe còn chờ, ghi số xe từng hướng và pha. Tăng đồng hồ rồi tính trạng thái cho quyết định sau. Canvas vẽ tối đa 12 hình xe một hướng, nhãn dùng số thật của hàng.

**Reward checkpoint** bằng âm tổng hàng cuối bước trừ 2 nếu bắt đầu chuyển pha. Hệ số drop và starvation đều bằng 0 trong checkpoint. Với 5 xe còn chờ, reward là −5 nếu giữ hoặc −7 nếu vừa bắt đầu chuyển. `Config.drop` mặc định 8 ở script thử nghiệm không phải hệ số của bảng thắng.

**Chi phí validation** cho mỗi lượt là avg_wait_time + 200 × drop_rate, sau đó lấy trung bình. `demand_cost` của một nhóm bằng mean_wait + steps × mean_drop_rate. Đây là các tiêu chí đánh giá có tính đến xe bị loại, khác reward học từng bước.

## Đọc số liệu mà không nhầm

- Fixed-Time yêu cầu đổi sau 15 giây xanh. Rule-Based đề nghị đổi khi tổng xe trục đỏ lớn hơn tổng trục xanh cộng 1. Q-Learning chọn theo bảng và hành động hợp lệ. Môi trường thực thi ràng buộc pha cho cả ba.
- `total_arrived = total_passed + remaining_vehicles + dropped_vehicles`. `total_admitted = total_passed + remaining_vehicles`. Throughput là số qua chia số giây. Tỷ lệ qua và loại dùng tổng đến làm mẫu số, bằng 0 nếu không có xe.
- Chờ trung bình gồm thời gian tới lúc qua của xe đã đi và thời gian chờ tới cuối lượt của xe còn hàng, chia số xe được nhận. Xe bị loại không được tính vào chờ. Xe còn hàng có thể còn chờ lâu hơn nếu tiếp tục chạy. Không có xe được nhận thì trung bình bằng 0.
- Mức giảm một lượt bằng 100 × (chờ Fixed − chờ RL) / chờ Fixed từ trung bình làm tròn hai chữ số. Benchmark dùng trung bình chênh lệch của từng cặp seed. Tỷ lệ thắng chỉ đếm cặp có chênh lệch dương. Biên 95% xấp xỉ dùng 1,96 lần sai số chuẩn, thiếu khi chỉ có một seed.

**Ca chạy đã xác minh** với ns, 200 giây, seed 42 có 89 + 81 + 29 + 19 = 218 xe. Fixed-Time qua 201, còn 17, chờ 10,35 giây/xe. Rule-Based và RL cùng qua 209, còn 9 nhưng lần lượt chờ 4,46 và 4,33. Cả ba không loại xe. RL giảm 58,16% so với Fixed-Time.

**Báo cáo lưu sẵn**, mỗi hàng dưới đây là trung bình 30 seed ở 200 bước, không phải số liệu một seed.

| Kịch bản | Chờ Fixed-Time | Chờ RL | Tỷ lệ loại Fixed-Time | Tỷ lệ loại RL |
|---|---:|---:|---:|---:|
| ns | 12,44 s | 4,22 s | 0% | 0% |
| peak | 10,46 s | 12,56 s | 0% | 0% |
| overload | 31,15 s | 30,18 s | 0,039% | 1,090% |

Ở peak, Q chờ lâu hơn. Ở overload, Q giảm chờ trung bình nhưng loại nhiều xe hơn. Vì vậy khi bảo vệ cần cùng xem số qua, số còn hàng, tỷ lệ loại và độ dài mô phỏng. Mô hình một nút giao với xác suất Bernoulli và năng lực phục vụ cố định chưa chứng minh hiệu quả trên mạng đường thật.
