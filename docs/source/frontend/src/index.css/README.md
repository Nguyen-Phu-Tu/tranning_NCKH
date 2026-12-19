# index.css — Thiết lập nền tối, điều khiển và khả năng truy cập

[`frontend/src/index.css`](../../../../../frontend/src/index.css) · [Mục lục mã nguồn](../../../../SOURCE_CODE_INDEX.md) · Frontend

main.tsx import CSS toàn cục. :root đặt font, color-scheme và biến --bg, --panel, --line, --muted, --accent, --mono. Reset box-sizing và khoảng cách, body rộng tối thiểu 300px. :focus-visible hiển thị viền và .sr-only giữ nội dung cho trình đọc màn hình.

input range có quy tắc riêng cho WebKit và Firefox. Track WebKit dùng --fill đặt từ React. Trạng thái disabled giảm opacity và thay con trỏ.

**Vị trí trong mã**

[`:root`](../../../../../frontend/src/index.css#L1) · [`:focus-visible`](../../../../../frontend/src/index.css#L28) · [`input[type=range]`](../../../../../frontend/src/index.css#L33) · [`.sr-only`](../../../../../frontend/src/index.css#L40)

## Ví dụ và cách kiểm tra

Với lưu lượng 0,45, FlowField truyền --fill là 45%. Màu track thay đổi cùng thanh trượt.

Dùng phím Tab kiểm tra viền focus rồi dùng phím mũi tên thay đổi range. So computed style khi busy.

## Đọc cùng

- [Khởi tạo cây React tại phần tử root](../main.tsx/README.md) · [`frontend/src/main.tsx`](../../../../../frontend/src/main.tsx)
- [Bố trí dashboard thích ứng theo kích thước màn hình](../App.css/README.md) · [`frontend/src/App.css`](../../../../../frontend/src/App.css)
- [Nhận kịch bản, lưu lượng và tham số trước submit](../components/SimulationForm.tsx/README.md) · [`frontend/src/components/SimulationForm.tsx`](../../../../../frontend/src/components/SimulationForm.tsx)
- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../frontend/src/pages/SimulationPage.tsx)
