# Experiments.tsx — Trình bày model, benchmark, biểu đồ cột và CSV

[`frontend/src/components/Experiments.tsx`](../../../../../../frontend/src/components/Experiments.tsx) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`Experiments({signedIn})` nhận trạng thái đăng nhập, lấy dữ liệu và handler từ useExperiments. Thẻ model hiển thị tham số metadata. Benchmark lọc theo benchmarkScenario và horizon. Form tùy chỉnh dùng scenario, seeds, steps, khóa khi chưa đăng nhập hoặc quá tải.

`Results({items})` nhận GroupSummary[], dựng bảng và Bar của Chart.js. `download()` bỏ qua mảng rỗng, lấy khóa của dòng đầu làm tiêu đề, biến null thành ô trống, tạo Blob và URL tạm, kích hoạt tải rồi thu hồi URL sau một giây. CSV xuất những dòng đang truyền vào bảng.

**Vị trí trong mã**

[`names`](../../../../../../frontend/src/components/Experiments.tsx#L8) · [`scenarios`](../../../../../../frontend/src/components/Experiments.tsx#L9) · [`Results`](../../../../../../frontend/src/components/Experiments.tsx#L12) · [`download`](../../../../../../frontend/src/components/Experiments.tsx#L13) · [`Experiments`](../../../../../../frontend/src/components/Experiments.tsx#L35)

## Ví dụ và cách kiểm tra

Giữ benchmark ở normal, chọn asymmetric trong form. CSV của kết quả tùy chỉnh phải có fixed, rule, rl cùng mã asymmetric.

Dùng bài kiểm tra CSV trong verify_ui. Đổi benchmark sang peak rồi kiểm tra nhãn so với đối chứng đổi theo dữ liệu.

## Đọc cùng

- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx)
- [Tách lựa chọn benchmark khỏi thực nghiệm riêng](../../hooks/useExperiments.ts/README.md) · [`frontend/src/hooks/useExperiments.ts`](../../../../../../frontend/src/hooks/useExperiments.ts)
- [Định nghĩa preset, thứ tự hướng và định dạng hiển thị](../../traffic.ts/README.md) · [`frontend/src/traffic.ts`](../../../../../../frontend/src/traffic.ts)
- [Mô tả các kiểu TypeScript trao đổi với API](../../types/simulation.ts/README.md) · [`frontend/src/types/simulation.ts`](../../../../../../frontend/src/types/simulation.ts)
- [Kiểm thử toàn tuyến bằng Chrome và SQLite tạm](../../../../backend/scripts/verify_ui.py/README.md) · [`backend/scripts/verify_ui.py`](../../../../../../backend/scripts/verify_ui.py)
