# MetricsCharts.tsx — Vẽ chuỗi hàng chờ và đường huấn luyện

[`frontend/src/components/MetricsCharts.tsx`](../../../../../../frontend/src/components/MetricsCharts.tsx) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`MetricsCharts({frames,training,trainingError})` nhận SimulationFrame[], TrainingMetricPoint[] và chuỗi lỗi. Chart.js được đăng ký ở cấp module. `options(xTitle,unit,linear=false)` cấu hình trục, tooltip và tắt animation.

Biểu đồ hàng chờ lấy nhãn step, cộng bốn hướng mỗi frame cho baseline và rl. Chưa có lượt thì hiện hướng dẫn. Hai đồ thị theo episode dùng avg_wait_time và avg_reward, trục x tuyến tính. Lỗi tải training có ô thông báo riêng.

**Vị trí trong mã**

[`options`](../../../../../../frontend/src/components/MetricsCharts.tsx#L10) · [`Props`](../../../../../../frontend/src/components/MetricsCharts.tsx#L25) · [`MetricsCharts`](../../../../../../frontend/src/components/MetricsCharts.tsx#L26)

## Ví dụ và cách kiểm tra

Ở bước 21 của ca mẫu, cả hai đường có giá trị 5 vì hàng là 2, 3, 0, 0. Pha đèn có thể khác dù tổng giống nhau.

Mở trang khách xem Reward theo episode, chạy một lượt rồi tìm Tổng hàng chờ theo bước. Phát lại không tải lại chuỗi.

## Đọc cùng

- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx)
- [Kiểm soát cấu hình và vòng đời một lần chạy](../../hooks/useSimulation.ts/README.md) · [`frontend/src/hooks/useSimulation.ts`](../../../../../../frontend/src/hooks/useSimulation.ts)
- [Định nghĩa preset, thứ tự hướng và định dạng hiển thị](../../traffic.ts/README.md) · [`frontend/src/traffic.ts`](../../../../../../frontend/src/traffic.ts)
- [Mô tả các kiểu TypeScript trao đổi với API](../../types/simulation.ts/README.md) · [`frontend/src/types/simulation.ts`](../../../../../../frontend/src/types/simulation.ts)
