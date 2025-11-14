<template>
    <layout-school-layout>
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white/90 mb-6">
        School Resource & Asset Inventory
      </h1>

      <div
        class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
      >
        <!-- Search and Actions Header -->
        <div class="p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            v-model="searchTerm"
            type="text"
            placeholder="Search by asset name or tag..."
            class="h-10 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 sm:max-w-xs"
          />

          <div class="flex items-center gap-3">
            <button
              class="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-theme-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]"
            >
              Request Restock
            </button>
            <button
              class="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-theme-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600"
            >
              + New Asset Record
            </button>
          </div>
        </div>

        <!-- Asset Table -->
        <div class="max-w-full overflow-x-auto custom-scrollbar">
          <table class="min-w-full">
            <thead>
              <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Asset Name & Tag</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Location</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Quantity / Condition</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Acquisition Date</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Status</p></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="asset in filteredAssets" :key="asset.tag" class="border-t border-gray-100 dark:border-gray-800">
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                  <p class="font-medium text-gray-800 text-theme-sm dark:text-white/90">{{ asset.name }}</p>
                  <span class="block text-gray-500 text-theme-xs dark:text-gray-400">{{ asset.tag }}</span>
                </td>
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap"><p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ asset.location }}</p></td>
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                    <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ asset.quantity }} units</p>
                    <span class="text-theme-xs" :class="asset.condition === 'Excellent' ? 'text-success-500' : 'text-warning-500'">Condition: {{ asset.condition }}</span>
                </td>
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap"><p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ asset.date }}</p></td>
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                  <span :class="getStatusClasses(asset.status)" class="rounded-full px-2 py-0.5 text-theme-xs font-medium">
                    {{ asset.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
  </layout-school-layout>
</template>

<script setup>
import { ref, computed } from 'vue';

const assetData = ref([
    { name: 'Desktop Computer', tag: 'MPS/IT/005', location: 'Lab 1', quantity: 15, condition: 'Good', date: '2022-01-15', status: 'In Use' },
    { name: 'Teacher Desk', tag: 'MPS/FURN/020', location: 'Staff Room', quantity: 5, condition: 'Excellent', date: '2023-08-01', status: 'In Use' },
    { name: 'Science Kit', tag: 'MPS/LAB/010', location: 'Science Store', quantity: 2, condition: 'Poor', date: '2021-05-20', status: 'Needs Repair' },
    { name: 'Whiteboard', tag: 'MPS/CLAS/040', location: 'P5A', quantity: 1, condition: 'Good', date: '2020-03-10', status: 'In Use' },
]);

// State
const searchTerm = ref('');

// Computed Filtering
const filteredAssets = computed(() => {
    if (!searchTerm.value) {
        return assetData.value;
    }
    const searchLower = searchTerm.value.toLowerCase();
    return assetData.value.filter(asset => 
        asset.name.toLowerCase().includes(searchLower) || 
        asset.tag.toLowerCase().includes(searchLower) ||
        asset.location.toLowerCase().includes(searchLower)
    );
});

// Utility
const getStatusClasses = (status) => {
    if (status === 'In Use') return 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Needs Repair') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
    return 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400';
};
</script>