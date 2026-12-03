# Bảo vệ đề tài Smart Traffic RL

## Demo trong 6 phút

| Thời gian | Người trình bày và thao tác | Điều cần giải thích |
|---|---|---|
| 0:00–0:45 | Thành viên 1 giới thiệu một ngã tư và mở dashboard | Một chu kỳ cố định phải chia thời gian xanh giữa hai trục kể cả khi nhu cầu lệch. Tiêu chí là chờ, xe qua, xe còn lại và xe bị loại. |
| 0:45–2:00 | Thành viên 1 đăng nhập, chọn Lệch Bắc–Nam, 200 bước, seed 42 và chạy | Cùng 218 lượt đến. Fixed chờ 10,35 s/xe, Rule 4,46, Q 4,33. Bấm Play rồi Pause, chỉ ra hai bước vàng và hàng xe theo hướng. Đây là một lượt minh họa. |
| 2:00–3:00 | Thành viên 2 mở thông tin model và đường học | Diễn giải state, hai action và ví dụ cost của checkpoint 800 (9,378) so với 1600 (14,175). Chỉ ra phiên bản bảng đang phục vụ. |
| 3:00–4:15 | Thành viên 2 chọn benchmark 200 bước, xem lần lượt Lệch Bắc–Nam và Cao điểm đều | Dùng 30 cặp seed. Q giảm chờ 66,07% ở kịch bản lệch Bắc–Nam nhưng tăng 20,11% ở cao điểm cân bằng. Cho xem thêm 1000 bước hoặc drop rate quá tải. |
| 4:15–5:15 | Thành viên 1 chạy thực nghiệm bất đối xứng, 5 seed, 200 bước rồi tải CSV | Request mới dùng seed từ 3000. Bảng công bố đọc từ benchmark offline. Cả hai dùng cùng domain và phép thống kê. |
| 5:15–6:00 | Thành viên 1 mở chi tiết lịch sử, tải lại trang, đăng xuất | Model version và kết quả còn trong SQLite. Thành viên 2 kết luận phạm vi áp dụng và hướng nghiên cứu tiếp. |

Khởi động hai tiến trình theo [README](../README.md). Khi chuẩn bị demo, mở `/health`, `/api/v1/model/info` và `/api/v1/experiments/benchmark`; ba endpoint lần lượt kiểm tra API, artifact và kết quả công bố. [Sơ đồ để trình bày](ARCHITECTURE.md)

## Các câu hỏi phản biện

**Vì sao dùng RL?** Cho thêm một giây xanh tác động đến nhiều bước sau, nhất là khi đổi trục phải trả hai giây vàng. Reward và hệ số discount cho phép học đánh đổi này từ rollout.

**Vì sao chọn Q-Learning thay vì DQN?** Với state rời rạc hiện tại chỉ có 1.152 ô. Bảng chạy được trên CPU, dễ kiểm tra mask, cập nhật và tái lập. Dự án chưa có bằng chứng rằng chi phí mạng nơ-ron sẽ mang lại lợi ích ở quy mô này.

**Dựa vào đâu biết model đã học?** Bảng bắt đầu bằng 0, vòng training cập nhật theo reward và giá trị tương lai. Mỗi checkpoint được đánh giá riêng bằng greedy. Train lại bằng seed 42 tái tạo đúng bảng `q2-c61cb99373fc`. Trên tập test, có cả kịch bản thắng và thua. Hai checkpoint và một seed training chưa đủ để chứng minh hội tụ.

**Vì sao không chỉ dùng Rule-Based?** Rule dựa trên một ngưỡng chênh hàng chờ và rất cạnh tranh. Ở 200 bước lưu lượng thấp, Rule là 3,52 s/xe so với Q 3,84. Ở kịch bản bất đối xứng, Q là 9,46 so với Rule 13,55. Quyết định sử dụng cần xét loại nhu cầu và chi phí duy trì model.

**Làm sao so sánh công bằng?** Cùng seed luôn sinh bốn lượt rút ngẫu nhiên theo hướng cho mỗi bước, bất kể action. Các controller có cùng hàng rỗng, pha đầu, giới hạn, thời lượng và công thức metric. Fixed chọn chu kỳ trên validation. Q cũ được chạy lại với giới hạn mới để đối chiếu. CI được tính từ chênh lệch trên từng cặp seed.

**Vì sao AI thua Fixed-Time khi cao điểm cân bằng?** Chu kỳ cố định phân bổ đều và có throughput cao hơn Q ở kịch bản này. Tại 1000 bước, chờ Fixed 12,30 còn Q 32,24 s/xe. State gộp hàng và đích validation trên nhiều loại lưu lượng là các nguyên nhân có thể khảo sát. Benchmark hiện tại đo được chênh lệch, chưa tách được nguyên nhân.

**State được xây dựng thế nào?** Hai tổng hàng chờ, mỗi tổng có sáu mức, kết hợp bốn pha và bốn khoảng tuổi. Tích là 576. Các ngưỡng 5 và 30 thể hiện lúc được phép và lúc bắt buộc đổi. Gộp trục giảm kích thước bảng, đồng thời mất thông tin về các làn riêng.

**Reward ảnh hưởng hành vi ra sao?** Chi phí hàng chờ khuyến khích giải phóng xe, phạt đổi pha khuyến khích cân nhắc trước khi chuyển. Reward cuối cùng có hệ số 2 cho đổi pha. Thêm phạt drop 8 cho chi phí validation tốt nhất của trial là 11,026, so với 9,378 của cấu hình chọn. Vẫn đo drop rate trong kết quả cuối.

**Chờ thấp có thể do bỏ xe không?** Có. Một lượt bị loại được tính vào total_arrived và dropped_vehicles, nằm ngoài mẫu xe được nhận dùng tính chờ. Vì vậy phải đọc drop rate. Ở quá tải 200 bước, Q chờ ít hơn Fixed nhưng có chi phí gồm xe loại cao hơn (32,36 so với 31,23).

**Model dùng dữ liệu giao thông thật không? Có học khi chạy ứng dụng không?** Nhu cầu được sinh bằng mô phỏng Bernoulli. Training offline mới cập nhật bảng. API nạp bảng chỉ đọc và chạy greedy. Lịch sử người dùng không tham gia training.

**Có thể áp dụng trực tiếp ngoài đường không?** Chứng cứ hiện tại giới hạn ở simulator một ngã tư. Để nghiên cứu triển khai cần hiệu chỉnh theo quan sát thực tế, mô hình luồng rẽ/người đi bộ, thiết bị, thời gian an toàn tại địa điểm và thử nghiệm có giám sát.

**Giới hạn nào quan trọng nhất?** Nhu cầu cố định trong phiên, một seed training, state gộp, thời gian chờ bị cắt cuối phiên và tải vượt khả năng phục vụ. Về phần mềm, frame chỉ có trong phiên tương tác và SQLite có thể xuất hiện request ghi chậm khi đồng thời. [Dữ liệu để trả lời chi tiết](EXPERIMENT_REPORT.md) · [Kết quả kiểm thử](FINAL_REVIEW.md)
