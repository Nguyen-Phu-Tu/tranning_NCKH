# Bảng Q điều khiển một ngã tư như thế nào?

Mỗi giây, bộ điều khiển quan sát hàng chờ và đèn rồi chọn giữ hay đổi pha. Đổi sớm có thể cứu một hàng dài, nhưng hai giây vàng khiến cả hai trục dừng. Reinforcement Learning (học tăng cường) dùng hệ quả của chuỗi quyết định để học giá trị của hành động. Với 576 trạng thái và hai hành động, có thể lưu toàn bộ giá trị bằng 1.152 số thực và kiểm tra trực tiếp từng hàng.

## Environment, state và action

**Environment** là `TrafficIntersectionEnv`. Mỗi episode bắt đầu với hàng rỗng, đèn Bắc–Nam xanh, tuổi pha bằng 0. Tại một bước, môi trường nhận action, quyết định pha, phát sinh tối đa một xe mỗi hướng theo xác suất Bernoulli, nhận hoặc loại xe, rồi phục vụ FIFO tối đa một xe trên mỗi làn xanh. Frame ghi pha đã phục vụ và kích thước hàng cuối bước. Sau đó đồng hồ tăng để tạo state cho quyết định tiếp theo.

**State** dùng tổng số xe Bắc + Nam và Đông + Tây. Mỗi tổng ánh xạ vào một trong sáu mức: 0, 1, 2–3, 4–7, 8–15, từ 16 trở lên. Chỉ số pha lần lượt 0–3 cho NS xanh, NS vàng, EW xanh, EW vàng. Chỉ số thời gian bằng số ngưỡng trong (5, 17, 30) mà tuổi pha đã đạt. Với cấu hình mặc định:

```text
s = ((bin_NS × 6 + bin_EW) × 4 + chỉ_số_pha) × 4 + mức_thời_gian
0 ≤ s < 6 × 6 × 4 × 4 = 576
```

Ví dụ, Bắc có 2 xe, Nam có 1, Đông và Tây rỗng. Khi NS xanh được 5 giây, chỉ số là ((2 × 6 + 0) × 4 + 0) × 4 + 1 = 193. Với cùng hàng xe ở giây thứ 4, state là 192 và chỉ được giữ pha. State cũ có 512 hàng, dùng bốn mức cho từng hướng và một bit trục. State mới phân biệt pha vàng và thời điểm được đổi. Các tuổi vàng dài hơn pha vàng thực tế tạo một số ô bảng không tới được.

**Agent** tra bảng Q. Action 0 là giữ, 1 là yêu cầu đổi. Trong vàng hoặc trước 5 giây xanh chỉ có 0 hợp lệ. Khi đạt 30 giây xanh chỉ có 1 hợp lệ. Trong khoảng còn lại có cả hai. Cả thăm dò, lựa chọn greedy và tính giá trị tương lai khi học đều áp dụng mask. Môi trường cũng chặn yêu cầu đổi sớm và ép đổi đúng hạn khi controller chọn giữ. Giới hạn đảm bảo mỗi trục được phục vụ định kỳ; thời gian một *xe* phải chờ còn phụ thuộc số xe đi trước.

## Mục tiêu và cập nhật

Reward tính sau khi phục vụ xe. Bản được chọn dùng `r = −Σ(queue cuối bước) − 2 × switched`. Một xe còn chờ thêm một bước đóng góp một xe-giây vào tổng hàng chờ. Khoản phạt đổi pha giúp agent cân nhắc hai giây mất khả năng phục vụ. Ở trạng thái bão hòa, xe bị loại không còn làm hàng chờ dài thêm. Vì vậy validation tính cả drop rate và benchmark công bố riêng số xe bị loại. Các ứng viên có thêm phạt drop hoặc thời gian chờ quá hạn đã được đo trên validation.

```text
target = r                                      ở bước cuối episode
target = r + γ × max Q(s_mới, a_hợp_lệ)         ở các bước khác
Q(s, a) ← Q(s, a) + α × (target − Q(s, a))
```

Ví dụ với Q hiện tại bằng 0, r = −4 và giá trị tương lai tốt nhất bằng −2, γ = 0,95 cho target −5,9. Với α = 0,1, giá trị mới là −0,59. Một hành động tích lũy ít chi phí hơn sẽ có giá trị cao hơn dù cả hai giá trị đều âm.

## Từ training đến inference

1. Script khởi tạo bảng bằng 0. RNG gốc seed 42 chọn một trong bảy họ lưu lượng, lấy xác suất riêng theo hướng và sinh seed môi trường từ 100.000 đến 2³²−1. Họ thấp, thường, cao và quá tải lấy mỗi hướng trong các khoảng [0,04;0,16], [0,18;0,32], [0,35;0,46], [0,52;0,66]. Họ lệch trục lấy hai hướng chính trong [0,38;0,55], hai hướng phụ trong [0,05;0,18]. Họ bất đối xứng lấy mỗi hướng trong [0,06;0,54].
2. Trong 1.600 episode × 200 bước cho mỗi trial, epsilon-greedy chọn ngẫu nhiên giữa hai action hợp lệ với xác suất ε, các lượt còn lại dùng argmax. Với duy nhất một action hợp lệ, agent luôn chọn action đó. ε giảm tuyến tính từ 1 xuống 0,05 trong 80% lịch học rồi giữ nguyên. Curve lưu trung bình từng khối 20 episode và epsilon tại điểm ghi.
3. Ở episode 800 và 1600, script đóng băng bảng tạm, chạy greedy trên validation. Checkpoint tốt nhất đủ điều kiện triển khai có chi phí 9,378 ở episode 800. Bảng Q, phần curve đến checkpoint đó và metadata được lưu cùng nhau. Metadata còn giữ kết quả và thời lượng của các trial.
4. API nạp bảng khi cần lần đầu, kiểm tra float64, shape, giá trị hữu hạn, checksum, phiên bản state, environment, chu kỳ fixed và checksum đường học. Inference chỉ đọc bảng, chọn argmax hợp lệ (hòa chọn chỉ số thấp hơn). Hai người chạy cùng lưu lượng, seed, số bước và bộ artifact sẽ có cùng kết quả mô phỏng.

**Rule-Based** đổi khi hàng chờ phía đỏ lớn hơn phía xanh hơn một xe. Nó chỉ dùng điều kiện đó và giới hạn đèn chung. Q-Learning học tác động nhiều bước qua target có γ, và còn phụ thuộc mức hàng chờ, pha, tuổi pha cùng độ phủ training. Rule-Based có thể tốt hơn ở trạng thái thưa xe. So sánh cả ba phương pháp giúp biết khi nào chi phí training mang lại lợi ích.

## Giới hạn cần nhớ khi bảo vệ

Hai trạng thái có thể cùng chỉ số dù một trạng thái dồn hết xe vào Bắc còn trạng thái kia chia đều Bắc–Nam. Hai hướng xanh được phục vụ song song nên sự khác biệt này có ý nghĩa. Tuổi của xe chờ lâu nhất và xác suất đến cũng bị ẩn. Bảng không mô tả đầy đủ một quá trình Markov. Coverage 30,21% ở checkpoint chọn đo trên *tất cả* ô, gồm cả ô bất khả đạt và action bị cấm. Một seed training cùng một số ít checkpoint chưa đủ để kết luận hội tụ. [Môi trường](../backend/app/modules/simulation/domain/traffic_env.py) · [Vòng học](../backend/scripts/train_rl.py) · [Bằng chứng thực nghiệm](EXPERIMENT_REPORT.md)
