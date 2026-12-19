# train_rl.py — Huấn luyện, chọn checkpoint và xuất bảng Q

[`backend/scripts/train_rl.py`](../../../../../backend/scripts/train_rl.py) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Scripts

`Config` mặc định 1.600 episode, 200 bước, alpha 0,10, gamma 0,95, seed 42, epsilon từ 1 xuống 0,05 trong 80% lịch học. `sample_rates(rng)` chọn một trong bảy họ, lấy xác suất liên tục riêng cho trục chính và phụ khi lệch.

`train(cfg)` khởi tạo Q bằng 0, dùng epsilon-greedy trên hành động hợp lệ. Target là reward cộng gamma nhân Q tốt nhất hợp lệ ở state mới, bỏ phần tương lai ở bước cuối. Cập nhật một ô theo alpha, ghi curve theo nhóm 20 hoặc checkpoint. Trả bản sao tốt nhất cùng thống kê coverage.

`validation(policy, seeds, **kwargs)` lấy trung bình chờ cộng 200 × drop_rate trên các cấu hình VALIDATION. `main()` so checkpoint giữa/cuối với seed 100–129, loại các thử nghiệm ablation khỏi danh sách thắng, chọn fixed_green trong 8/15/24. `save_json` từ chối NaN. Ghi NumPy, metadata, curve và checksum vào thư mục output.


```mermaid
flowchart TD
 A["sample_rates"] --> B["Chọn action hợp lệ"] --> C["step và cập nhật Q"] --> D{"Checkpoint?"}
 D -->|Có| E["validation"] --> F["Giữ bản có chi phí thấp"]
 D -->|Chưa| B
```

**Vị trí trong mã**

[`Config`](../../../../../backend/scripts/train_rl.py#L22) · [`sample_rates`](../../../../../backend/scripts/train_rl.py#L38) · [`validation`](../../../../../backend/scripts/train_rl.py#L50) · [`train`](../../../../../backend/scripts/train_rl.py#L60) · [`save_json`](../../../../../backend/scripts/train_rl.py#L114) · [`main`](../../../../../backend/scripts/train_rl.py#L118)

## Ví dụ và cách kiểm tra

Config mặc định drop=8 nhưng checkpoint được chọn là queue-switch, drop=0 tại episode 800. Đừng lấy tham số mặc định thay cho metadata phiên bản đang chạy.

Đọc selected_trial, selected_episode và trials trong metadata. Chỉ đọc trong buổi demo vì main có thể ghi đè model.

## Đọc cùng

- [Chọn chính sách và chạy từng bước mô phỏng](../../app/modules/simulation/domain/controllers.py/README.md) · [`backend/app/modules/simulation/domain/controllers.py`](../../../../../backend/app/modules/simulation/domain/controllers.py)
- [Tổng hợp thống kê theo cặp seed](../../app/modules/simulation/domain/evaluation.py/README.md) · [`backend/app/modules/simulation/domain/evaluation.py`](../../../../../backend/app/modules/simulation/domain/evaluation.py)
- [Nạp và kiểm tra bảng Q chỉ đọc](../../app/modules/simulation/domain/q_agent.py/README.md) · [`backend/app/modules/simulation/domain/q_agent.py`](../../../../../backend/app/modules/simulation/domain/q_agent.py)
- [Mô phỏng pha đèn, xe đến, hàng FIFO và reward](../../app/modules/simulation/domain/traffic_env.py/README.md) · [`backend/app/modules/simulation/domain/traffic_env.py`](../../../../../backend/app/modules/simulation/domain/traffic_env.py)
