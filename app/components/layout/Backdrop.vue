<template>
  <div
    v-if="isMobileOpen"
    class="fixed inset-0 bg-gray-900/50 z-9999 lg:hidden"
    @click="toggleMobileSidebar"
  ></div>
</template>

<script setup>
// import { useSidebar } from '@/composables/useSidebar'
// const { toggleMobileSidebar, isMobileOpen } = useSidebar()
const isMobileOpen = ref(false);
function toggleMobileSidebar() {
  isMobileOpen.value = !isMobileOpen.value;
}
</script>
