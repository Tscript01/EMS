<template>
  <div
    class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6"
  >
    <div class="flex justify-between">
      <div>
        <h3 class="text-lg font-semibold text-gray-800 dark:text-white/90">
          Customers Demographic
        </h3>
        <p class="mt-1 text-gray-500 text-theme-sm dark:text-gray-400">
          Number of customer based on country
        </p>
      </div>
    </div>
    <div
      class="px-4 py-6 my-6 overflow-hidden border border-gary-200 rounded-2xl bg-gray-50 dark:border-gray-800 dark:bg-gray-900 sm:px-6"
    >
      <div
        class="flex items-center justify-center map-chart h-[212px] w-[252px] 2xsm:w-[307px] xsm:w-[358px] sm:-mx-6 md:w-[668px] lg:w-[634px] xl:w-[393px] 2xl:w-[554px] text-gray-500 text-center text-sm"
      >
        <span class="p-4 border border-dashed rounded-lg">Map Component Placeholder</span>
      </div>
    </div>
    <div class="space-y-5">
      <div
        v-for="country in demographicData"
        :key="country.name"
        class="flex items-center justify-between"
      >
        <div class="flex items-center gap-3">
          <div class="items-center w-full rounded-full max-w-8">
            <img :src="country.flagPath" :alt="country.name" />
          </div>
          <div>
            <p class="font-semibold text-gray-800 text-theme-sm dark:text-white/90">{{ country.name }}</p>
            <span class="block text-gray-500 text-theme-xs dark:text-gray-400">
              {{ country.customers.toLocaleString() }} Customers
            </span>
          </div>
        </div>

        <div class="flex w-full max-w-[140px] items-center gap-3">
          <div class="relative block h-2 w-full max-w-[100px] rounded-sm bg-gray-200 dark:bg-gray-800">
            <div
              class="absolute left-0 top-0 flex h-full items-center justify-center rounded-sm bg-brand-500 text-xs font-medium text-white"
              :style="{ width: `${country.percentage}%` }"
            ></div>
          </div>
          <p class="font-medium text-gray-800 text-theme-sm dark:text-white/90">{{ country.percentage }}%</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// --- Data based on original context ---

const rawCustomerData = [
  { name: 'USA', customers: 2379, flagPath: '/images/country/country-01.svg' },
  { name: 'France', customers: 589, flagPath: '/images/country/country-02.svg' },
  { name: 'Egypt', customers: 100, flagPath: '/images/country/country-03.svg' }, // Hypothetical flag path
];

// Calculate total customers for percentage calculation
const totalCustomers = computed(() => {
    return rawCustomerData.reduce((sum, country) => sum + country.customers, 0);
});

// Create reactive data with calculated percentages for the UI
const demographicData = computed(() => {
    return rawCustomerData.map(country => ({
        ...country,
        // Calculate percentage, using Math.round for clean integer percentage
        percentage: Math.round((country.customers / totalCustomers.value) * 100)
    }));
});
</script>

<style scoped>
.map-chart {
  /* This class ensures the placeholder retains the size specified for the map */
  width: 100%;
}
</style>