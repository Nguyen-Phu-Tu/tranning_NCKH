# Trạng thái và tác vụ React

[Trang chính](../../../README.md) · [Mục lục](../../../docs/SOURCE_CODE_INDEX.md) · [Cài đặt](../../../docs/INSTALLATION.md) · [Kiểm thử](../../../docs/TESTING.md)

App sở hữu useAuth và cấu hình nhập. Key của trang cô lập tác vụ theo phiên. Khi trang bị tháo, các effect hủy request hoặc timer. Quy tắc gọi hook được kiểm tra bởi [`frontend/.oxlintrc.json`](../../.oxlintrc.json).

## Đọc mã

- [`frontend/src/hooks/useAuth.ts`](useAuth.ts) — [Quản lý vòng đời phiên đăng nhập chung](../../../docs/source/frontend/src/hooks/useAuth.ts/README.md)
- [`frontend/src/hooks/useExperiments.ts`](useExperiments.ts) — [Tách lựa chọn benchmark khỏi thực nghiệm riêng](../../../docs/source/frontend/src/hooks/useExperiments.ts/README.md)
- [`frontend/src/hooks/useHistory.ts`](useHistory.ts) — [Quản lý trang lịch sử và thứ tự phản hồi](../../../docs/source/frontend/src/hooks/useHistory.ts/README.md)
- [`frontend/src/hooks/usePlayback.ts`](usePlayback.ts) — [Điều khiển thời gian phát trên mảng frame](../../../docs/source/frontend/src/hooks/usePlayback.ts/README.md)
- [`frontend/src/hooks/useSimulation.ts`](useSimulation.ts) — [Kiểm soát cấu hình và vòng đời một lần chạy](../../../docs/source/frontend/src/hooks/useSimulation.ts/README.md)
