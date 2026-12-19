# test_unit_env.py — Kiểm tra quy tắc giao thông, mô hình và khả năng tái lập

[`backend/tests/test_unit_env.py`](../../../../../backend/tests/test_unit_env.py) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Tests

Pytest dựng TrafficIntersectionEnv với seed xác định. Các test state và phase xác minh bin, giới hạn xanh, vàng và hành động bắt buộc. Nhóm FIFO tái tạo chuỗi đến theo từng hướng rồi so hàng, lượng loại và reward. Kiểm tra cả nhu cầu rỗng, thời gian chờ bị cắt ở cuối phiên và cùng seed.

Nhóm bảo mật kiểm tra bcrypt và sub của JWT. Nhóm model làm hỏng bản sao trong tmp_path và kiểm tra che hành động trái phép. Nhóm benchmark tái hiện 3 seed đầu tại mốc 200 và đối chiếu CSV. Đánh giá tùy chỉnh chuyển RESULTS vào thư mục tạm trước khi gọi main.

**Vị trí trong mã**

[`test_state_covers_all_queue_bins_and_axes`](../../../../../backend/tests/test_unit_env.py#L20) · [`test_phase_time_queue_encoding_and_forced_switch`](../../../../../backend/tests/test_unit_env.py#L41) · [`test_vehicle_conservation_and_paired_demand`](../../../../../backend/tests/test_unit_env.py#L60) · [`test_censored_wait_reward_and_empty_demand`](../../../../../backend/tests/test_unit_env.py#L75) · [`test_switch_stops_all_traffic_for_full_yellow`](../../../../../backend/tests/test_unit_env.py#L88) · [`test_same_seed_and_actions_reproduce_traffic`](../../../../../backend/tests/test_unit_env.py#L107) · [`test_rl_reduces_wait_on_ns_heavy_scenario`](../../../../../backend/tests/test_unit_env.py#L115) · [`test_password_verification`](../../../../../backend/tests/test_unit_env.py#L121) · [`test_access_token_contains_user_id`](../../../../../backend/tests/test_unit_env.py#L128) · [`test_rejects_incompatible_artifact`](../../../../../backend/tests/test_unit_env.py#L137) · [`test_greedy_masks_illegal_action`](../../../../../backend/tests/test_unit_env.py#L164) · [`test_same_lane_arrivals_and_fifo_for_different_policies`](../../../../../backend/tests/test_unit_env.py#L172) · [`test_published_benchmark_reproduces_paired_seeds`](../../../../../backend/tests/test_unit_env.py#L201) · [`test_custom_evaluation_preserves_official_results`](../../../../../backend/tests/test_unit_env.py#L219)

## Ví dụ và cách kiểm tra

Bài giảm chờ Bắc–Nam chỉ chứng minh ca cấu hình đã chỉ định. Không suy rộng sang giờ cao điểm.

Từ backend dùng `.\.venv\Scripts\python.exe -m pytest -q tests/test_unit_env.py`. Các liên kết bên dưới trỏ tới từng test và tham số.

## Đọc cùng

- [Băm mật khẩu và xác minh người dùng qua JWT](../../app/core/security.py/README.md) · [`backend/app/core/security.py`](../../../../../backend/app/core/security.py)
- [Chọn chính sách và chạy từng bước mô phỏng](../../app/modules/simulation/domain/controllers.py/README.md) · [`backend/app/modules/simulation/domain/controllers.py`](../../../../../backend/app/modules/simulation/domain/controllers.py)
- [Tổng hợp thống kê theo cặp seed](../../app/modules/simulation/domain/evaluation.py/README.md) · [`backend/app/modules/simulation/domain/evaluation.py`](../../../../../backend/app/modules/simulation/domain/evaluation.py)
- [Nạp và kiểm tra bảng Q chỉ đọc](../../app/modules/simulation/domain/q_agent.py/README.md) · [`backend/app/modules/simulation/domain/q_agent.py`](../../../../../backend/app/modules/simulation/domain/q_agent.py)
- [Mô phỏng pha đèn, xe đến, hàng FIFO và reward](../../app/modules/simulation/domain/traffic_env.py/README.md) · [`backend/app/modules/simulation/domain/traffic_env.py`](../../../../../backend/app/modules/simulation/domain/traffic_env.py)
- [Đánh giá offline mô hình đã đóng băng](../../scripts/evaluate_rl.py/README.md) · [`backend/scripts/evaluate_rl.py`](../../../../../backend/scripts/evaluate_rl.py)
