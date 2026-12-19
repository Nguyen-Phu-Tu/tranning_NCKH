# Ba kịch bản báo cáo

[Kiến thức và cách chạy](SHARED_KNOWLEDGE.md) · [Demo mẫu Giai đoạn 2](../DEFENSE_GUIDE.md) · [Dữ liệu kiểm chứng](../TESTING.md)

TV1 là Nguyễn Phú Tứ. TV2 điều khiển máy, kể cả khi TV1 giải thích bảng. Mỗi dòng ứng với một slide hoặc một màn hình demo, theo đúng thứ tự. Các mốc đã tính thời gian đổi cửa sổ. Chuẩn bị ba dịch vụ, tài khoản thử và trang benchmark. Mở sẵn [workflow](../WORKFLOW.md), [bảng báo cáo](../../backend/results/evaluation_summary.csv) và [mã điều khiển](../../backend/app/modules/simulation/domain/controllers.py).

## Bản 10 phút · Một quyết định và một đối chứng

| Slide | Mốc | Người | Nội dung |
|---|---|---|---|
| 1 | 0–1 phút | TV2 | Hỏi “Hướng đang xanh đã hết xe, tại sao phía kia vẫn chờ?” Giới thiệu tiêu chí giây/xe. |
| 2 | 1–3 | TV2 | Chỉ sơ đồ React → NestJS → FastAPI → SQLite và vị trí Guard. |
| 3 | 3–5 | TV1 | Vẽ một hàng Q hai cột, giải thích điểm −7 với 5 xe chờ khi đổi. |
| 4 | 5–7 | TV2 | Demo lệch Bắc–Nam, 200 bước, seed 42. Chạy, tua đến bước 21 và chỉ hai đèn Đông–Tây. |
| 5 | 7–9 | TV1 | So 10,35 với 4,33 rồi chuyển sang benchmark 30 seed. Nêu thêm cao điểm đều. |
| 6 | 9–10 | TV1 | Chốt giới hạn của ngã tư mô phỏng và câu hỏi mở về lưu lượng thay đổi. |

**Chuyển lời.** TV2 → TV1 “Yêu cầu đã tới Python. Vì sao cùng số xe mà hai đèn có thể khác nhau?” TV1 → TV2 “Mời bạn cho thầy thấy quyết định đó trên web.” TV2 → TV1 “Một lượt đã rõ, kết quả có lặp lại qua 30 lượt không?”

**Dự phòng.** Nếu mất mạng hoặc gateway, dành tối đa 20 giây kiểm tra health. Mở kết quả đã lưu ở tài liệu kiểm thử, nói rõ đây là lần chạy đã kiểm chứng, rồi dùng bảng CSV cho slide 5.

## Bản 15 phút · Từ request đến kết quả

| Slide | Mốc | Người | Nội dung |
|---|---|---|---|
| 1 | 0–1 | TV2 | Mục tiêu và ba cách điều khiển. |
| 2 | 1–3 | TV2 | Đăng nhập, mở Network, mô tả token và hai chặng HTTP, tránh chiếu thông tin đăng nhập. |
| 3 | 3–5 | TV2 | Demo gửi kịch bản lệch Bắc–Nam, 200 bước, seed 42. Chỉ POST 201, GET lịch sử và frames. |
| 4 | 5–7 | TV1 | Theo ba lần simulate và quyền sở hữu bản ghi. |
| 5 | 7–10 | TV1 | State 297, lựa chọn hợp lệ, reward, công thức Q, checkpoint và inference. |
| 6 | 10–12 | TV2 | Play, Pause, bước 21, giải thích bước API 20. Chỉ lịch sử và nguồn biểu đồ. |
| 7 | 12–14 | TV1 | Đối chiếu mức giảm 58,16% của lượt đang chạy với 66,07% của 30 seed. |
| 8 | 14–15 | TV1 | Cao điểm đều và lý do cần thêm tỷ lệ loại xe. |

**Chuyển lời.** TV2 → TV1 “JSON đã có ba nhóm chỉ số, Python tính chúng ra sao?” TV1 → TV2 “Bảng đã chọn hành động, em mời bạn chỉ frame ứng với hành động ấy.” TV2 → TV1 “Vậy nên dựa vào lượt này hay cả benchmark để kết luận?”

**Dự phòng.** Nếu 401, đăng nhập lại một lần. Nếu 502/504 sau POST, xem lịch sử trước khi thử lại. Nếu UI vẫn lỗi, chỉ ví dụ response trong [hợp đồng](../../API_CONTRACT.md) và số liệu ở [AI inference](../AI_INFERENCE.md), phân biệt ví dụ JSON với dữ liệu đã đo.

## Bản 20 phút · Phân tích thuật toán và phản biện

| Slide | Mốc | Người | Nội dung |
|---|---|---|---|
| 1 | 0–2 | TV2 | Bài toán, người dùng, tiêu chí và phạm vi mô phỏng. |
| 2 | 2–4 | TV2 | Trình bày component, hook, HTTP client, guard, interceptor và pipe. |
| 3 | 4–6 | TV2 | Demo login, chạy 200 bước seed 42, quan sát status và phân biệt hai request qua Network. |
| 4 | 6–8 | TV1 | Cùng seed, Bernoulli bốn hướng, FIFO, giới hạn 50 và công thức chờ. |
| 5 | 8–11 | TV1 | Tính một cập nhật Q bằng tay. Giải thích epsilon, validation và model được chọn. |
| 6 | 11–13 | TV1 | Tua bước 21, so Rule với Q, phân tích ảnh hưởng của hai giây vàng. |
| 7 | 13–15 | TV2 | Demo lịch sử, chuyển sang Thực nghiệm, phân biệt benchmark đã lưu và chạy mới. Nếu đủ thời gian, chọn bất đối xứng 5 seed × 200 bước. |
| 8 | 15–18 | TV1 | Phân tích ba kịch bản lệch, cao điểm và quá tải. Chỉ ra trường hợp Q giảm chờ nhưng loại nhiều xe. |
| 9 | 18–19 | TV2 | Giới thiệu phạm vi test và ví dụ 422, 401. |
| 10 | 19–20 | TV1 | Hạn chế, đề xuất kiểm tra với lưu lượng thay đổi theo thời gian. |

**Chuyển lời.** TV2 → TV1 “Mời bạn giải thích dữ liệu xe mà Python vừa tạo.” TV1 → TV2 “Ta vừa xem một seed, bạn mở phần đánh giá nhiều seed giúp mình.” TV2 → TV1 “Nhìn thêm xe bị loại thì kết luận thay đổi thế nào?” Sau slide 8, TV1 hỏi “Nhóm đã kiểm tra luồng nào?” TV2 kết thúc phần test bằng “Còn điều gì chưa thể kết luận ngoài mô phỏng?”

**Dự phòng.** Nếu thực nghiệm mới chạy chậm, chuyển sang báo cáo công bố, giữ nguyên nhãn 30 seed. Khi model báo 503, dùng metadata và mã nạp bảng để giải thích kiểm tra artifact, sau đó phân tích CSV có sẵn. Nếu hết thời gian, bỏ lượt tùy chỉnh, giữ ví dụ Q thua.
