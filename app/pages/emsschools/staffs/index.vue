<template>
    <layout-school-layout>
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white/90 mb-6">
        School Staff Directory (Total Staff: {{ staffData.length }})
      </h1>

      <div
        class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
      >
        <!-- Search and Filter Header -->
        <div class="p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            v-model="searchTerm"
            type="text"
            placeholder="Search by staff name or subject..."
            class="h-10 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 sm:max-w-xs"
          />

          <div class="flex items-center gap-3">
            <button
              @click="navigateTo('/schooldashboard/staff/enroll')"
              class="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-theme-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600"
            >
              + Enroll New Staff
            </button>
          </div>
        </div>

        <!-- Staff Table -->
        <div class="max-w-full overflow-x-auto custom-scrollbar">
          <table class="min-w-full">
            <thead>
              <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Staff Name / ID</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Subject / Role</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Phone</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Status</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Actions</p></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="staff in filteredStaff" :key="staff.staffId" class="border-t border-gray-100 dark:border-gray-800">
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                  <p class="font-medium text-gray-800 text-theme-sm dark:text-white/90">{{ staff.name }}</p>
                  <span class="block text-gray-500 text-theme-xs dark:text-gray-400">{{ staff.staffId }}</span>
                </td>
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                    <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ staff.role }}</p>
                    <p v-if="staff.subject" class="text-gray-500 text-theme-xs dark:text-gray-400">({{ staff.subject }})</p>
                </td>
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap"><p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ staff.phone }}</p></td>
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                  <span :class="getStatusClasses(staff.status)" class="rounded-full px-2 py-0.5 text-theme-xs font-medium">
                    {{ staff.status }}
                  </span>
                </td>
                <td class="px-5 py-4 sm:px-6">
                  <button class="text-gray-500 hover:text-brand-500 transition">View/Edit</button>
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
import { navigateTo } from '#app';

const staffData = ref([
    { staffId: 'MPS/T/001', name: 'Mrs. Adetola James', role: 'Teacher', subject: 'General Studies', status: 'Full-Time', phone: '0808000101' },
    { staffId: 'MPS/T/002', name: 'Mr. Femi Adekunle', role: 'Teacher', subject: 'Mathematics', status: 'Full-Time', phone: '0808000102' },
    { staffId: 'MPS/T/003', name: 'Ms. Ngozi Okafor', role: 'Teacher', subject: 'English Language', status: 'On Leave', phone: '0808000103' },
    { staffId: 'MPS/T/004', name: 'Mrs. Sola Musa', role: 'Bursar', subject: null, status: 'Full-Time', phone: '0808000104' },
    { staffId: 'MPS/T/005', name: 'Mr. Bayo Ojo', role: 'Teacher', subject: 'Literacy', status: 'Full-Time', phone: '0808000105' },
]);

const searchTerm = ref('');

const filteredStaff = computed(() => {
    if (!searchTerm.value) {
        return staffData.value;
    }
    const searchLower = searchTerm.value.toLowerCase();
    return staffData.value.filter(staff => 
        staff.name.toLowerCase().includes(searchLower) || 
        staff.staffId.toLowerCase().includes(searchLower) ||
        staff.subject?.toLowerCase().includes(searchLower) ||
        staff.role.toLowerCase().includes(searchLower)
    );
});

const getStatusClasses = (status) => {
    if (status === 'Full-Time') return 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'On Leave') return 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-orange-400';
    return 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400';
};
</script>