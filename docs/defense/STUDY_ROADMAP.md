# Lộ trình bảy ngày

[Ma trận và mức ưu tiên](WORK_DISTRIBUTION.md) · [Hướng dẫn TV1](MEMBER_1_STUDY_GUIDE.md) · [Hướng dẫn TV2](MEMBER_2_STUDY_GUIDE.md) · [Hỏi chéo](SHARED_KNOWLEDGE.md)

Các tên file bên dưới tra theo bảng đọc trong hướng dẫn cá nhân. Mỗi buổi gồm đọc, thực hành và 30 phút cuối kiểm tra chéo. TV1 học 150 phút mỗi ngày. TV2 học 150 phút ngày 1–6 và 120 phút ngày 7. Tổng tương ứng 17,5 và 17 giờ. Nếu chậm, ưu tiên P0 và rút thời gian tra cứu P2.

| Ngày | TV1 · đọc và thực hành | TV2 · đọc và thực hành | Kiểm tra chéo và tiêu chí hoàn thành |
|---|---|---|---|
| 1. Bản đồ hệ thống | Đọc traffic_env.py và controllers.py. Vẽ một ngã tư, tự cho xe đến và qua trong ba giây. | Đọc SimulationPage.tsx, useSimulation.ts và simulationApi.ts. Vẽ từ nút bấm tới POST. | Mỗi người vẽ lại phần của bạn. “Ai sinh xe, ai hiển thị xe?” Đạt khi chỉ đúng hai ranh giới HTTP, cổng và nơi giữ DB. |
| 2. Một quyết định | Đọc get_state, valid_actions, step và greedy. Tính hàng 297, minh họa hai giây vàng. | Đọc httpClient.ts, auth.guard.ts và fastapi.client.ts. Vẽ GET me và POST xuống Python. | “Nếu xanh được 3 giây thì sao? Nếu thiếu token thì sao?” Mỗi người dự đoán kết quả trước khi nhìn mã. |
| 3. Học và kiểm tra | Đọc train_rl.py, q_agent.py và metadata. Tự tính Q cũ −10, reward −7, Q tiếp −8. | Đọc main.ts, app.module.ts, validation.ts, simulation.dto.ts và logging.interceptor.ts. Xếp thứ tự xử lý 49 bước khi có token hợp lệ. | “Dòng nào học, dòng nào chặn?” TV1 tính ra −10,46. TV2 chỉ rõ 422 nếu gửi thẳng HTTP, form thường chặn trước đó. |
| 4. Phiên và lưu dữ liệu | Đọc simulation/controller.py, schemas.py, service.py, repository.py, models.py và database.py. Vẽ từ user.id đến commit. | Đọc useAuth.ts, authApi.ts, security.py, auth/service.py và useHistory.ts. Theo luồng login, khôi phục phiên, xóa. | “Chủ khác xóa thì sao? flush đã đủ chưa?” Giải thích 403, 404, 204 và điểm commit. |
| 5. Chứng minh kết quả | Đọc evaluation.py, evaluate_rl.py, MetricsCharts.tsx và evaluation_summary.csv. Tính % giảm của seed 42 và so với benchmark. | Đọc usePlayback.ts, IntersectionCanvas.tsx, SimulationForm.tsx và gateway.test.cjs. Tập demo với DB riêng theo hướng dẫn chung. | “Frame 20 hiển thị bước nào? Vì sao hai % giảm khác nhau?” Chỉ được bước 21, phép tính 58,16% và nhóm 30 seed. |
| 6. Phản biện | Đọc test_unit_env.py, test_e2e_api.py, useExperiments.ts và Experiments.tsx. Chuẩn bị kịch bản quá tải và diễn giải drop_rate. | Đọc verify_ui.py, verify_gateway.py, http-exception.filter.ts và HTTP client. Tập xử lý 401/502/503/504 bằng tình huống giả định. | Mỗi người bốc 5 câu nâng cao của bạn, yêu cầu người phụ trách giải thích bằng code. Ghi câu còn lúng túng. Đạt khi mỗi người tự trả lời ít nhất 4/5. |
| 7. Tổng duyệt | Dùng AI_INFERENCE.md, hướng dẫn cá nhân và bảng số liệu. Tập giải thích trường hợp thắng, thua và kiểm tra lại câu sai ngày 6. | Dùng WORKFLOW.md và INSTALLATION.md. Tập chuyển màn hình, kiểm tra health, demo chính và dự phòng. | Chạy [bản 15 phút](PRESENTATION_PLAN.md) rồi đổi vai hỏi chéo 15 phút. Đạt khi đúng giờ, cả hai trả lời được phần giao nhau và xác định được nguồn mọi con số đã nói. |

## Cách tổ chức buổi tập

- Đọc bằng cách dự đoán trước đầu ra của một hàm, sau đó mở mã và tìm điều kiện làm thay đổi kết quả.
- Khi thực hành, dùng dữ liệu và model hiện có. Các thao tác ghi dùng [DB luyện tập riêng](SHARED_KNOWLEDGE.md). Chỉ đọc script training và đánh giá offline.
- Người nghe đặt câu hỏi tiếp theo dựa trên điều người nói vừa khẳng định. Nếu chưa biết, nêu rõ cần kiểm tra ở đâu, mở file và sửa câu trả lời ngay.
