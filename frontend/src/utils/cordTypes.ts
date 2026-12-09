/**
 * 跳纤型号常用值（按「接口/研磨面-接口/研磨面」命名）。
 *
 * 型号在前端是自由文本（后端 String(64)），下拉只负责给出高频选项，
 * 配合 n-select 的 `tag` 允许现场直接输入未预置的型号。
 */
export const CORD_TYPE_PRESETS: string[] = [
  // 光纤跳线：两端接口 + 研磨面（UPC 蓝色 / APC 绿色）
  'LC/UPC-LC/UPC',
  'LC/UPC-LC/APC',
  'LC/UPC-FC/APC',
  'LC/UPC-SC/UPC',
  'LC/UPC-SC/APC',
  'FC/APC-FC/APC',
  'FC/APC-SC/UPC',
  'SC/UPC-SC/UPC',
  'SC/UPC-SC/APC',
  // MPO 主干
  'MPO/APC-MPO/APC',
  'MPO/APC-LC/UPC',
  // 铜缆跳线
  'RJ45-RJ45',
]

/** 下拉选项 */
export function cordTypeOptions(): { label: string; value: string }[] {
  return CORD_TYPE_PRESETS.map(v => ({ label: v, value: v }))
}

/** 默认型号 */
export const DEFAULT_CORD_TYPE = 'LC/UPC-LC/UPC'
