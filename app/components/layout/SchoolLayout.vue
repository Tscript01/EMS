<template>
  <div class="min-h-screen xl:flex dark:bg-gray-900 dark:border-gray-800">
 <LayoutSchoolSidebar/>
    <LayoutBackdrop />
    <div
      class="flex-1 transition-all duration-300 ease-in-out lg:ml-[290px]"
        :class="[isExpanded || isHovered ? '' : 'lg:ml-[90px]']"
   
    >
      <LayoutAppHeader />
      <div class="p-4 mx-auto max-w-7xl  md:p-6 dark:bg-gray-900 dark:border-gray-800">
   <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const isExpanded = ref(true)
const isHovered = ref(true)
</script>
