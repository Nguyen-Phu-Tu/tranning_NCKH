import type { ArrivalRates, Direction } from './types/simulation'

export const directions: Direction[] = ['north', 'south', 'east', 'west']
export const directionNames = { north: 'Bắc', south: 'Nam', east: 'Đông', west: 'Tây' }
export const presets = [
  { name: 'Giờ bình thường', rates: { north: .25, south: .25, east: .25, west: .25 } },
  { name: 'Cao điểm đều', rates: { north: .40, south: .40, east: .40, west: .40 } },
  { name: 'Lệch Bắc – Nam', rates: { north: .45, south: .45, east: .10, west: .10 } },
  { name: 'Lệch Đông – Tây', rates: { north: .10, south: .10, east: .45, west: .45 } },
  { name: 'Lưu lượng thấp', rates: { north: .10, south: .10, east: .10, west: .10 } },
  { name: 'Bất đối xứng', rates: { north: .50, south: .20, east: .35, west: .10 } },
  { name: 'Quá tải', rates: { north: .60, south: .60, east: .60, west: .60 } },
]
export const sumQueues = (q: ArrivalRates) => q.north + q.south + q.east + q.west
export const formatNumber = (n: number, digits = 1) =>
  n.toLocaleString('vi-VN', { maximumFractionDigits: digits })
export function waitChange(pct: number | null) {
  if (pct === null) return { label: 'N/A', color: 'neutral' }
  if (pct === 0) return { label: 'Không đổi', color: 'neutral' }
  const magnitude = Math.abs(pct)
  const value = magnitude < .1 ? '< 0,1' : formatNumber(magnitude)
  return { label: (pct > 0 ? 'Giảm chờ ' : 'Tăng chờ ') + value + '%', color: pct > 0 ? 'positive' : 'warning' }
}
export const errorMessage = (e: unknown) => e instanceof Error ? e.message : 'Đã xảy ra lỗi. Vui lòng thử lại.'
