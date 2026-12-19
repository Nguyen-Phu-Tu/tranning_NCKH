# Tiến độ Giai đoạn 2

Repository: `C:/Workspace/NCKH/smart_traffic`. Nhánh `wip/giai-doan-2` tại `80f09f4`, trùng upstream khi kiểm kê. Mốc so sánh `main` là `4532779`. Worktree sạch trước khi sửa. Chênh lệch có sẵn gồm 173 file, trong đó có gateway, frontend tách lớp, test bổ sung và tài liệu.

Đã đọc toàn bộ prompt Giai đoạn 2 từ Downloads. Hai bản có cùng SHA-256.

| Nhóm | Mục kiểm kê | README đã kiểm tra | Thiếu |
|---|---:|---:|---:|
| Backend | 34 | 34 | 0 |
| Frontend | 34 | 34 | 0 |
| Gateway | 28 | 28 | 0 |
| Cấu hình gốc | 1 | 1 | 0 |
| Tổng | 97 (83 mã nguồn, 14 cấu hình) | 97 | 0 |

| Yêu cầu prompt gốc | Trạng thái bàn giao | Căn cứ |
|---|---|---|
| §1 Repository và diff | COMPLETED | Nhánh, mốc, trạng thái và diff đã kiểm tra |
| §1, §4A Luồng thực tế, kiến trúc và workflow | COMPLETED | Đối chiếu đăng ký middleware, guard, interceptor, pipe, filter và route với mã. Demo bản build đi qua cả ba dịch vụ. |
| §2 README riêng, mục lục, README module | COMPLETED | 97/97 mục, các module dẫn về mục lục và file thuộc trách nhiệm của mình. |
| §3 Nội dung từng README | COMPLETED | Rà theo nhóm nguồn, kiểm tra cấu trúc, định danh tại dòng được dẫn và liên kết. Giữ tài liệu riêng đã đầy đủ và đúng. |
| §4 README gốc | COMPLETED | Dùng đúng thư mục làm việc, bổ sung các đích còn thiếu. |
| §4B Hợp đồng API | COMPLETED | Giữ 11 thao tác đã mô tả. Kiểm tra khai báo route, DTO mô phỏng, 11 khối JSON và các ca upstream qua gateway. |
| §4C AI và RL | COMPLETED | Đối chiếu metadata và benchmark với tài liệu. Model `q2-c61cb99373fc`, 576 trạng thái, episode 800, xanh cố định 15 giây. |
| §4D Cài đặt, kiểm thử; §4E Bảo vệ | COMPLETED | Thêm ba tài liệu, kịch bản demo bốn phút và 15 câu hỏi kèm code. |
| §5 Kiểm tra, demo, link và Git sau sửa | COMPLETED | Build, lint, test và demo đã chạy. Không còn link tương đối hỏng. Chỉ có Markdown thay đổi. |
| §6 Báo cáo | COMPLETED | Số liệu và giới hạn được ghi tại đây và tài liệu kiểm thử. |

## Các nhóm đã kiểm tra

- README riêng của backend, frontend, gateway và cấu hình gốc: 97 cặp nguồn/tài liệu, đủ 97 mục trong index. Rà theo lô tối đa 9 file cho liên kết trực tiếp, định danh tại dòng đích, dấu hiệu viết dở và trùng nguyên văn. Không phát hiện mục thiếu hoặc sai dòng trong các kiểm tra này.
- Backend pytest: 31 đạt, một cảnh báo deprecation của Starlette TestClient. Dùng DB tạm trong fixture và `DATABASE_URL=sqlite://` cho lần chạy kiểm tra.
- Frontend build và lint đạt trên bản sao cô lập. Gateway lint, build và 8 test đạt trên bản sao cô lập.
- Demo Playwright qua NestJS và FastAPI đạt trên bản build với SQLite tạm, exit code 0 và `Browser flow passed`.
- Ca domain seed 42 xác nhận 218 xe đến, Fixed-Time 10,35, Rule-Based 4,46 và Q-Learning 4,33 giây/xe. Frame API 20 tương ứng bước 21 trên web.
- Đã thêm hướng dẫn cài đặt và kiểm thử, sửa tên thư mục trong README gốc.

## Vấn đề và bàn giao

- Kiểm kê đầu kỳ có 55 liên kết hỏng vì thiếu ba tài liệu đích. Đã tạo đủ và kiểm tra lại 126 file Markdown, không còn liên kết nội bộ hỏng. Phạm vi gồm đường dẫn, chữ hoa/thường, anchor tài liệu và dòng nguồn được tham chiếu.
- Cảnh báo tương thích Starlette TestClient và httpx nằm ở công cụ kiểm thử. Toàn bộ pytest vẫn đạt. Có thể xem xét dependency và rerun ở giai đoạn nâng cấp riêng.
- Không phát hiện lỗi chặn demo bản build trong các ca đã chạy. Chưa chạy tải k6 hoặc chế độ UI `--dev`. Chưa đo hiệu năng và tải đồng thời trong đợt này.
- Các tác vụ Giai đoạn 2 đang thực hiện hoặc còn thiếu: không có. Bước tiếp theo khi cần là người dùng xem diff Markdown. Không có commit, push, merge, reset hay chuyển nhánh.

[Cài đặt](INSTALLATION.md) · [Kiểm thử](TESTING.md) · [Bảo vệ](DEFENSE_GUIDE.md)
