/**
 * 跳纤型号常用值。
 *
 * 型号在前端是自由文本（后端 String(64)），下拉只负责给出高频选项，
 * 配合 n-select 的 `tag` 允许现场直接输入新型号。
 */
export const CORD_TYPE_PRESETS: string[] = [
  // 光纤跳线：接口组合 + 单/多模
  'LC-LC 单模',
  'LC-LC 多模',
  'LC-SC 单模',
  'LC-SC 多模',
  'LC-FC 单模',
  'LC-ST 单模',
  'SC-SC 单模',
  'SC-SC 多模',
  'SC-FC 单模',
  'FC-FC 单模',
  'MPO-MPO 单模',
  'MPO-LC 单模',
  // 铜缆跳线
  'RJ45-RJ45 超五类',
  'RJ45-RJ45 六类',
]

/** 下拉选项 */
export function cordTypeOptions(): { label: string; value: string }[] {
  return CORD_TYPE_PRESETS.map(v => ({ label: v, value: v }))
}

/** 默认型号 */
export const DEFAULT_CORD_TYPE = 'LC-LC 单模'
