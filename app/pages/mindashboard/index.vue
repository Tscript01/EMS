<template>
  <layout-admin-layout>
    <div class="grid grid-cols-12 gap-4 md:gap-6">
      <div class="col-span-12 space-y-6 xl:col-span-7">
        <dashboard-metrics />
         
      </div>
      <div class="col-span-12 xl:col-span-5">
        <dashboard-monthly-report />
      </div>

      <div class="col-span-12">
        <dashboard-recent-updates />

      </div>
      
      <!-- <div class="col-span-12 xl:col-span-5">
        <dashboard-customer-demographic />
      </div>
       -->
      <div class="col-span-12 xl:col-span-12">
        <dashboard-statistics-chart />
      </div>
    </div>
  </layout-admin-layout>
</template>

<script setup>

import { useRuntimeConfig } from '#app'
const config = useRuntimeConfig()
const baseURL = config.public.apiBaseUrl  

definePageMeta({
    middleware: 'auth'
})


</script>
