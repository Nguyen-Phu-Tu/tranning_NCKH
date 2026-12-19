# plot_results.py — Vẽ hình báo cáo từ kết quả đã lưu

[`backend/scripts/plot_results.py`](../../../../../backend/scripts/plot_results.py) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Scripts

`main()` dùng backend Agg của Matplotlib và NumPy. Đọc evaluation_summary.json trong results, training_curve.json và model_metadata.json tại domain. Nhóm các dòng 200 bước theo tên kịch bản và chính sách, vẽ mean_wait và mean_throughput.

Hình thứ hai biểu diễn avg_reward, avg_wait_time và validation cost ở các checkpoint của từng thử nghiệm. Hàm ghi đè benchmark.png và learning.png ở 140 dpi rồi đóng figure. Thiếu Matplotlib, khóa JSON hay nhóm dữ liệu sẽ gây lỗi.

**Vị trí trong mã**

[`main`](../../../../../backend/scripts/plot_results.py#L13)

## Ví dụ và cách kiểm tra

Biểu đồ cột gồm cả legacy. Biểu đồ đường học React dùng API thay vì tải hai ảnh này.

Kiểm tra đủ bốn controller ở mốc 200 trong JSON. Matplotlib là phụ thuộc tùy chọn, không nằm trong requirements. Không chạy vẽ trên kết quả gốc.

## Đọc cùng

- [Đánh giá offline mô hình đã đóng băng](../evaluate_rl.py/README.md) · [`backend/scripts/evaluate_rl.py`](../../../../../backend/scripts/evaluate_rl.py)
- [Huấn luyện, chọn checkpoint và xuất bảng Q](../train_rl.py/README.md) · [`backend/scripts/train_rl.py`](../../../../../backend/scripts/train_rl.py)
- [Vẽ chuỗi hàng chờ và đường huấn luyện](../../../frontend/src/components/MetricsCharts.tsx/README.md) · [`frontend/src/components/MetricsCharts.tsx`](../../../../../frontend/src/components/MetricsCharts.tsx)
- [Khóa phiên bản thư viện Python cho ứng dụng và pytest](../../requirements.txt/README.md) · [`backend/requirements.txt`](../../../../../backend/requirements.txt)
