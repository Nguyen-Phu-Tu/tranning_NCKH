# useExperiments.ts — Tách lựa chọn benchmark khỏi thực nghiệm riêng

[`frontend/src/hooks/useExperiments.ts`](../../../../../../frontend/src/hooks/useExperiments.ts) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`useExperiments(signedIn)` khởi tạo hai lựa chọn normal độc lập, horizon và steps đều 200, seeds bằng 5. Effect tải model và benchmark song song qua hai API, lưu loadError nếu lỗi và hủy khi tháo trang.

`submit(event)` chặn hành vi form mặc định, từ chối khách, request đang chờ hoặc tải trên 18.000. Gọi runExperiment với signal riêng, lưu result nếu còn hiệu lực. Catch cập nhật error, finally mở khóa busy. Kết quả có config riêng để ghi đúng nhãn sau khi đổi lựa chọn.

**Vị trí trong mã**

[`useExperiments`](../../../../../../frontend/src/hooks/useExperiments.ts#L7) · [`fail`](../../../../../../frontend/src/hooks/useExperiments.ts#L24) · [`submit`](../../../../../../frontend/src/hooks/useExperiments.ts#L35)

## Ví dụ và cách kiểm tra

Chọn peak cho benchmark và asymmetric cho thực nghiệm. Thay đổi horizon không làm steps của lần thử thay đổi.

Quan sát hai select khi chạy, xác nhận chỉ submit thực nghiệm tạo POST, chọn benchmark lọc dữ liệu đã tải.

## Đọc cùng

- [Trình bày model, benchmark, biểu đồ cột và CSV](../../components/Experiments.tsx/README.md) · [`frontend/src/components/Experiments.tsx`](../../../../../../frontend/src/components/Experiments.tsx)
- [Chuyển yêu cầu benchmark và thử nghiệm sang HTTP](../../api/experimentApi.ts/README.md) · [`frontend/src/api/experimentApi.ts`](../../../../../../frontend/src/api/experimentApi.ts)
- [Ánh xạ kết quả mô phỏng và đọc thông tin AI](../../api/simulationApi.ts/README.md) · [`frontend/src/api/simulationApi.ts`](../../../../../../frontend/src/api/simulationApi.ts)
- [Mô tả các kiểu TypeScript trao đổi với API](../../types/simulation.ts/README.md) · [`frontend/src/types/simulation.ts`](../../../../../../frontend/src/types/simulation.ts)
