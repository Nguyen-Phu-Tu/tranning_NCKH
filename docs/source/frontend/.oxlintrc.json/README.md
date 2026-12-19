# .oxlintrc.json — Thiết lập Oxlint cho React và TypeScript

[`frontend/.oxlintrc.json`](../../../../frontend/.oxlintrc.json) · [Mục lục mã nguồn](../../../SOURCE_CODE_INDEX.md) · Cấu hình

`npm run lint` trong frontend nạp cấu hình plugin react, typescript và oxc. react/rules-of-hooks ở mức error. react/only-export-components cảnh báo, cho phép xuất hằng số. Schema đặt dưới node_modules sau cài đặt.

## Ví dụ và cách kiểm tra

Gọi useSimulation trong callback submit vi phạm quy tắc hook. Trang gọi hook ở cấp cao nhất rồi truyền start cho form.

Từ frontend chạy `npm.cmd run lint`, đọc cả cảnh báo dù exit code thành công.

## Đọc cùng

- [Khai báo lệnh và thư viện của dashboard](../package.json/README.md) · [`frontend/package.json`](../../../../frontend/package.json)
- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../src/pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../frontend/src/pages/SimulationPage.tsx)
- [Nhận kịch bản, lưu lượng và tham số trước submit](../src/components/SimulationForm.tsx/README.md) · [`frontend/src/components/SimulationForm.tsx`](../../../../frontend/src/components/SimulationForm.tsx)
