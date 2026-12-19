# IntersectionCanvas.tsx — Vẽ ngã tư 2.5D từ một frame

[`frontend/src/components/IntersectionCanvas.tsx`](../../../../../../frontend/src/components/IntersectionCanvas.tsx) · [Mục lục mã nguồn](../../../../../SOURCE_CODE_INDEX.md) · Frontend

`IntersectionCanvas({title,isAI,state,step})` nhận AgentStepState gồm phase và queues, cùng số bước hiển thị. ResizeObserver và sự kiện resize đặt kích thước canvas theo devicePixelRatio. Effect cập nhật latest và vẽ lại. Khi tháo, observer và listener được dọn. Không có context 2D thì bỏ qua.

`project` chiếu điểm 3D lên màn hình. `face`, `rect`, `solid` và `block` dựng hình, `toWorld` và `laneRect` xoay theo hướng. `ground`, `building`, `tree`, `car`, `signal` vẽ vật thể. `activeLamp` chọn màu theo pha. `paintObjects` sắp thứ tự che khuất và `draw` ghép cảnh, nhãn cùng số xe.

Thứ tự vẽ north, east, south, west khác thứ tự sinh xe. Mỗi hướng vẽ tối đa 12 xe, đổi màu từ 7. Nhãn và tổng vẫn dùng giá trị đầy đủ.

**Vị trí trong mã**

[`Context`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L6) · [`Props`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L7) · [`approaches`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L8) · [`Point`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L12) · [`Face`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L13) · [`Footprint`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L14) · [`SceneObject`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L15) · [`unit`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L16) · [`project`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L17) · [`face`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L21) · [`rect`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L34) · [`solid`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L40) · [`block`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L54) · [`toWorld`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L61) · [`laneRect`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L70) · [`tile`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L74) · [`ground`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L77) · [`building`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L117) · [`tree`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L141) · [`carColors`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L153) · [`car`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L157) · [`lampColors`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L172) · [`activeLamp`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L173) · [`signal`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L177) · [`paintObjects`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L199) · [`paint`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L209) · [`draw`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L217) · [`IntersectionCanvas`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L271) · [`paint`](../../../../../../frontend/src/components/IntersectionCanvas.tsx#L279)

## Ví dụ và cách kiểm tra

Hàng bắc có 17 xe sẽ hiện nhãn 17 dù chỉ có 12 hình. Đây là hình minh họa số xe còn chờ, không phải tọa độ xe được mô phỏng.

Ở bước 21 ca ns, so aria-label của hai canvas với EW_GREEN và EW_YELLOW. Thay đổi kích thước cửa sổ để kiểm tra vẽ lại.

## Đọc cùng

- [Kết hợp form, hai ngã tư, phân tích và lịch sử](../../pages/SimulationPage.tsx/README.md) · [`frontend/src/pages/SimulationPage.tsx`](../../../../../../frontend/src/pages/SimulationPage.tsx)
- [Điều khiển thời gian phát trên mảng frame](../../hooks/usePlayback.ts/README.md) · [`frontend/src/hooks/usePlayback.ts`](../../../../../../frontend/src/hooks/usePlayback.ts)
- [Định nghĩa preset, thứ tự hướng và định dạng hiển thị](../../traffic.ts/README.md) · [`frontend/src/traffic.ts`](../../../../../../frontend/src/traffic.ts)
- [Mô tả các kiểu TypeScript trao đổi với API](../../types/simulation.ts/README.md) · [`frontend/src/types/simulation.ts`](../../../../../../frontend/src/types/simulation.ts)
