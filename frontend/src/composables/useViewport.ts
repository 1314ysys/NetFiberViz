import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * 视口宽度监听：用于按屏宽动态裁剪表格列等「按宽度取信息」的场景。
 *
 * 与纯 CSS 媒体查询互补——CSS 无法移除 naive-ui DataTable 的列，
 * 因此列级裁剪需在 JS 侧判断。
 */
export function useViewport(mobileMax = 767, tabletMax = 1024) {
  const width = ref(typeof window !== 'undefined' ? window.innerWidth : 1440)

  function onResize() {
    width.value = window.innerWidth
  }

  onMounted(() => {
    onResize()
    window.addEventListener('resize', onResize, { passive: true })
  })
  onBeforeUnmount(() => window.removeEventListener('resize', onResize))

  const isMobile = computed(() => width.value <= mobileMax)
  const isTablet = computed(() => width.value > mobileMax && width.value <= tabletMax)
  return { width, isMobile, isTablet }
}
