# Đánh giá điều khiển đèn trên các lượt xe đến ghép cặp

Ở 200 bước, Q mới có chờ trung bình thấp hơn Fixed-Time trong 6/7 kịch bản và thấp hơn Q cũ trong cả 7 khi chạy chung môi trường. Cao điểm cân bằng là trường hợp Fixed-Time thắng rõ. Khi quá tải, xếp hạng theo thời gian chờ có thể khác xếp hạng theo chi phí có tính xe bị loại.

## Thiết kế và dữ liệu

Một bước bằng một giây mô phỏng. Mỗi hướng có một hàng FIFO, sức chứa 50, tiếp nhận trước khi giải phóng tối đa một xe/hướng xanh/bước. Lượt đến độc lập giữa hướng và giữa bước, với xác suất giữ nguyên trong phiên. Mọi policy xuất phát cùng trạng thái NS xanh, cùng tuổi pha, cùng seed và cùng horizon. RNG của môi trường luôn lấy bốn số theo thứ tự Bắc, Nam, Đông, Tây, kể cả khi hàng đầy. Các horizon dùng cùng seed nên chuỗi ngắn là tiền tố chuỗi dài.

| Kịch bản | Bắc | Nam | Đông | Tây |
|---|---:|---:|---:|---:|
| Thấp | 0,10 | 0,10 | 0,10 | 0,10 |
| Bình thường | 0,25 | 0,25 | 0,25 | 0,25 |
| Cao điểm cân bằng | 0,40 | 0,40 | 0,40 | 0,40 |
| Lệch Bắc–Nam | 0,45 | 0,45 | 0,10 | 0,10 |
| Lệch Đông–Tây | 0,10 | 0,10 | 0,45 | 0,45 |
| Bất đối xứng | 0,50 | 0,20 | 0,35 | 0,10 |
| Quá tải | 0,60 | 0,60 | 0,60 | 0,60 |

**Training** lấy mẫu liên tục trong bảy họ lưu lượng với RNG gốc 42, seed episode từ 100.000. **Validation** dùng bảy bộ xác suất biến đổi theo `round(0.94*p + 0.009, 4)`, seed 100–129, 200 bước. Chỉ validation quyết định checkpoint, reward và chu kỳ fixed. **Test** đóng băng model, dùng xác suất ở bảng trên, seed 1000–1029, 200/500/1000 bước, greedy. Tổng 7 × 30 × 3 × 4 = 2.520 lượt. Các họ kịch bản có chủ ý trùng nhau giữa các tập, trong khi seed và bộ xác suất đánh giá được tách. Các lượt chạy lại nhằm kiểm chứng tính tái lập, không cung cấp tập test độc lập thứ hai.

**Bốn controller.** Fixed-Time xanh 15 bước; Rule-Based đổi khi hàng đỏ vượt hàng xanh hơn một xe; Q cũ dùng bảng 512 × 2 và mã hóa cũ; Q mới dùng bảng 576 × 2. Cả bốn tuân thủ cùng xanh 5–30 và vàng 2 ở test. Legacy đo độ hữu ích của bảng cũ dưới ràng buộc hiện hành. Baseline lịch sử trong commit `1dce5f4` dùng môi trường gốc, seed 2000–2029. Đã chạy lại và khớp 420 dòng baseline. Bảng so sánh trước/sau bên dưới dùng **legacy trong môi trường mới** để giữ phép so sánh ghép cặp. [Audit gốc](INITIAL_AUDIT.md) · [Baseline gốc](../backend/results/baseline_before_improvement.csv)

## Lựa chọn trên validation

Chi phí mỗi lượt = chờ trung bình xe được nhận + 200 × tỷ lệ lượt đến bị loại. Chi phí model là trung bình đồng trọng số trên các cặp kịch bản–seed. Với Fixed-Time, thời gian xanh 8, 15, 24 cho chi phí lần lượt 13,160, 12,157, 14,017. Chọn 15. Training mỗi trial chạy 1.600 episode, 200 bước. Hệ số phạt đổi pha bằng 2 cho cả năm trial.

| Trial | Thay đổi so với queue-switch | Chi phí ep. 800 | Chi phí ep. 1600 |
|---|---|---:|---:|
| state-ablation | Mã hóa cũ, giữ giới hạn đèn hiện hành | 19,924 | 18,232 |
| limit-ablation | max_green 201, vượt horizon, đồng thời thay đổi ngưỡng bin tuổi pha | 15,202 | 13,146 |
| queue-switch | State mới, α 0,10, γ 0,95, phạt drop và starvation bằng 0 | **9,378** | 14,175 |
| drop | Phạt thêm 8 mỗi xe tràn | 12,525 | 11,026 |
| longer-horizon | Phạt drop 8, starvation 0,1, α 0,07, γ 0,98 | 14,582 | 10,166 |

Chọn checkpoint 800 của `queue-switch`, coverage 30,21%. Episode 1600 có chi phí cao hơn dù coverage tăng lên 36,63%. Các ablation chẩn đoán state/giới hạn; ứng viên triển khai phải dùng schema và giới hạn chuẩn. Trial cuối đổi nhiều tham số đồng thời, nên không tách được đóng góp riêng của từng tham số. Cùng seed gốc cũng chưa bảo đảm cùng mọi episode giữa các trial vì số lần thăm dò phụ thuộc đường đi. Kết quả là bằng chứng cho lựa chọn trong phạm vi các cấu hình đã đo. [Metadata cùng checkpoint](../backend/app/modules/simulation/domain/model_metadata.json)

## Cách đọc metrics

- Mỗi lượt tính chờ trung bình trên xe được nhận, gồm thời gian đã chờ của xe còn trong hàng ở thời điểm kết thúc. Xe đi ngay có chờ 0. `total_arrived = total_admitted + dropped_vehicles` và `total_admitted = total_passed + remaining_vehicles`. Chờ trung bình mỗi lượt được làm tròn đến 0,01 giây trước khi tổng hợp.
- Mean, SD mẫu, median, min, max tính trên 30 giá trị chờ trung bình từng seed, mỗi seed có cùng trọng số. `worst_vehicle_wait` là chờ quan sát lớn nhất của một xe trên mọi seed trong nhóm. Throughput dùng xe qua/giây. Drop rate dùng xe loại/lượt đến. `demand_cost` dùng cùng công thức validation với hệ số bằng số bước của horizon.
- Với từng seed i, lấy dᵢ = chờ đối chứng − chờ Q mới. Gain = trung bình dᵢ; cải thiện (%) = 100 × gain / trung bình chờ đối chứng. Dấu âm là Q chờ lâu hơn. Win rate đếm dᵢ > 0. Khoảng 95% xấp xỉ = gain ± 1,96 × SD(dᵢ)/√30. Những khoảng gần hoặc chứa 0 cần diễn giải thận trọng. Chưa hiệu chỉnh so sánh nhiều kịch bản.

## Kết quả 200 bước

Chờ trung bình, đơn vị giây mô phỏng/xe được nhận.

| Kịch bản | Fixed-Time | Rule-Based | Q cũ | Q mới | Giảm chờ Q mới so với Fixed |
|---|---:|---:|---:|---:|---:|
| Thấp | 6,25 | 3,52 | 5,22 | 3,84 | 38,59% |
| Bình thường | 7,22 | 4,50 | 5,67 | 4,36 | 39,55% |
| Cao điểm cân bằng | 10,46 | 15,69 | 13,90 | 12,56 | -20,11% |
| Lệch Bắc–Nam | 12,44 | 4,37 | 4,47 | 4,22 | 66,07% |
| Lệch Đông–Tây | 13,51 | 4,57 | 8,90 | 4,59 | 66,02% |
| Bất đối xứng | 12,99 | 13,55 | 11,64 | 9,46 | 27,21% |
| Quá tải | 31,15 | 41,38 | 31,29 | 30,18 | 3,11% |

| Kịch bản | SD chờ Q | Throughput Q | Drop Q | Q thắng Fixed / Rule | CI 95% gain so với Fixed (s) |
|---|---:|---:|---:|---:|---:|
| Thấp | 0,54 | 0,390 | 0,00% | 100,0% / 23,3% | [2,09 ; 2,73] |
| Bình thường | 0,33 | 0,987 | 0,00% | 100,0% / 60,0% | [2,66 ; 3,05] |
| Cao điểm cân bằng | 4,16 | 1,436 | 0,00% | 33,3% / 93,3% | [-3,28 ; -0,93] |
| Lệch Bắc–Nam | 0,46 | 1,077 | 0,00% | 100,0% / 73,3% | [7,44 ; 9,00] |
| Lệch Đông–Tây | 0,39 | 1,083 | 0,00% | 100,0% / 46,7% | [8,18 ; 9,66] |
| Bất đối xứng | 3,28 | 1,081 | 0,00% | 86,7% / 96,7% | [2,36 ; 4,71] |
| Quá tải | 2,30 | 1,755 | 1,09% | 66,7% / 100,0% | [-0,01 ; 1,95] |

- **Thấp.** Rule-Based có chờ ngắn nhất. So với Rule, Q thắng 7/30 seed và có chờ trung bình cao hơn 0,32 giây/xe.
- **Bình thường.** Q thắng Fixed cả 30 seed. Lợi thế trung bình 0,13 giây trước Rule nhỏ, CI ghép cặp với Rule chứa 0.
- **Cao điểm cân bằng.** Fixed có chờ thấp nhất và throughput khoảng 1,512 xe/s so với 1,436 của Q. Q vẫn tốt hơn Rule ở horizon này.
- **Lệch Bắc–Nam.** Các chính sách thích ứng phục vụ được nhiều xe hơn Fixed. Q và Rule gần nhau (chênh khoảng 0,15 giây/xe), trong khi tiết kiệm của Q so với Fixed khoảng 8,22 giây/xe.
- **Lệch Đông–Tây.** Q giảm chờ khoảng 66% so với Fixed, nhưng Rule nhỉnh hơn Q khoảng 0,02 giây. Pha bắt đầu luôn NS xanh nên hai kịch bản lệch trục không hoàn toàn đối xứng.
- **Bất đối xứng.** Q có chờ thấp nhất, thắng Fixed ở 26/30 seed và Rule ở 29/30. Độ lệch chuẩn chờ của Q là 3,28 giây/xe.
- **Quá tải.** Q có chờ trung bình thấp hơn Fixed 0,97 giây nhưng CI chứa 0. Q loại 1,09% lượt đến, Fixed loại 0,04%. Chi phí tính cả xe loại của Q là 32,36 so với 31,23 của Fixed. Chờ cá thể lớn nhất lần lượt là 150 và 84 giây.

![Chờ trung bình và throughput của bốn controller ở 200 bước](../backend/results/benchmark.png)

## Độ nhạy theo độ dài phiên

Mỗi ô là chờ trung bình theo thứ tự **Fixed / Rule / Q cũ / Q mới**, cùng 30 seed.

| Kịch bản | 500 bước | 1000 bước |
|---|---:|---:|
| Thấp | 6,23 / 3,59 / 5,36 / 3,87 | 6,21 / 3,61 / 5,41 / 3,88 |
| Bình thường | 7,38 / 4,63 / 5,77 / 4,39 | 7,42 / 4,68 / 5,91 / 4,39 |
| Cao điểm cân bằng | 11,99 / 29,59 / 23,45 / 22,56 | 12,30 / 50,02 / 31,09 / 32,24 |
| Lệch Bắc–Nam | 18,07 / 4,52 / 4,59 / 4,29 | 24,38 / 4,60 / 4,63 / 4,35 |
| Lệch Đông–Tây | 19,43 / 4,68 / 14,76 / 4,65 | 25,52 / 4,65 / 23,20 / 4,64 |
| Bất đối xứng | 21,35 / 25,89 / 19,73 / 15,13 | 31,64 / 45,33 / 29,63 / 22,26 |
| Quá tải | 65,06 / 85,47 / 58,38 / 58,25 | 84,13 / 108,01 / 75,39 / 74,41 |

Ở 1000 bước cao điểm cân bằng, chờ của Q là 32,24 giây so với 12,30 của Fixed. Ở quá tải, nhu cầu kỳ vọng 2,4 xe/bước vượt cả công suất hai xe/bước khi xanh liên tục. Tại 1000 bước, Q loại khoảng 16,3% lượt đến, Fixed khoảng 19,0%, Q cũ khoảng 15,7%. So sánh mức chờ riêng lẻ dễ bỏ sót đánh đổi này.

![Reward và chờ trong training, chi phí validation theo checkpoint](../backend/results/learning.png)

## Tái lập và nghiên cứu tiếp

Từ `backend/`, chạy `python -m scripts.train_rl --output <thư-mục-model>` rồi `python -m scripts.evaluate_rl --model <thư-mục-model> --output <thư-mục-kết-quả>` bằng Python trong venv. Lần kiểm chứng tái tạo đúng bảng Q ở cấp byte, các điểm curve, checkpoint và kết quả validation. Thời gian chạy trong metadata phụ thuộc máy. Toàn bộ CSV/JSON benchmark khớp sau chuẩn hóa xuống dòng. [Cấu hình](../backend/results/experiment_config.json) · [Từng lượt](../backend/results/evaluation_raw.csv) · [Thống kê đầy đủ](../backend/results/evaluation_summary.csv) · [JSON](../backend/results/evaluation_summary.json)

Cần lặp training với nhiều seed gốc để đo tính ổn định, kiểm tra controller dưới lưu lượng thay đổi giữa phiên và bổ sung dữ liệu thực trước khi suy rộng. Kết quả hiện tại áp dụng cho môi trường Bernoulli một ngã tư, không có luồng rẽ, người đi bộ hay cụm xe đến theo đoàn.
