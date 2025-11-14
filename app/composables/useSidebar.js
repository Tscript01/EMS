// import { ref, computed, onMounted, onUnmounted } from 'vue'

// // Global reactive sidebar state (shared across all components)
// const isExpanded = ref(true)
// const isMobileOpen = ref(false)
// const isMobile = ref(false)
// const isHovered = ref(false)
// const activeItem = ref(null)
// const openSubmenu = ref(null)

// // --- Resize Logic ---
// function handleResize() {
//   if (!process.client) return
//   const mobile = window.innerWidth < 768
//   isMobile.value = mobile
//   if (!mobile) isMobileOpen.value = false
// }

// // --- Lifecycle Setup ---
// onMounted(() => {
//   if (process.client) {
//     handleResize()
//     window.addEventListener('resize', handleResize)
//   }
// })

// onUnmounted(() => {
//   if (process.client) {
//     window.removeEventListener('resize', handleResize)
//   }
// })

// // --- Sidebar Actions ---
// function toggleSidebar() {
//   if (isMobile.value) {
//     isMobileOpen.value = !isMobileOpen.value
//   } else {
//     isExpanded.value = !isExpanded.value
//   }
// }

// function toggleMobileSidebar() {
//   isMobileOpen.value = !isMobileOpen.value
// }

// function setIsHovered(value) {
//   isHovered.value = value
// }

// function setActiveItem(item) {
//   activeItem.value = item
// }

// function toggleSubmenu(item) {
//   openSubmenu.value = openSubmenu.value === item ? null : item
// }

// // --- Computed States ---
// const computedExpanded = computed(() => (isMobile.value ? false : isExpanded.value))

// // --- Exported API ---
// export function useSidebar() {
//   return {
//     // state
//     isExpanded: computedExpanded,
//     isMobileOpen,
//     isHovered,
//     activeItem,
//     openSubmenu,

//     // actions
//     toggleSidebar,
//     toggleMobileSidebar,
//     setIsHovered,
//     setActiveItem,
//     toggleSubmenu,
//   }
// }
