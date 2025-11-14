<template>
    <layout-school-layout>
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white/90 mb-6">
        Student Directory (School Enrollment: {{ totalStudents }})
      </h1>

      <div
        class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
      >
        <!-- Search and Filter Header -->
        <div class="p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            v-model="searchTerm"
            type="text"
            placeholder="Search by student name or ID..."
            class="h-10 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 sm:max-w-xs"
          />

          <div class="flex items-center gap-3">
            <select
              v-model="filterClass"
              class="h-10 rounded-lg border border-gray-300 bg-white px-4 text-sm text-gray-700 shadow-theme-xs dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
            >
              <option value="All">All Classes</option>
              <option v-for="cls in classOptions" :key="cls" :value="cls">{{ cls }}</option>
            </select>
            <button
              @click="navigateTo('/schooldashboard/students/enroll')"
              class="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-theme-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600"
            >
              + Enroll New Student
            </button>
          </div>
        </div>

        <!-- Student Table -->
        <div class="max-w-full overflow-x-auto custom-scrollbar">
          <table class="min-w-full">
            <thead>
              <tr class="border-b border-gray-200 dark:border-gray-700">
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Student Name / ID</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Class</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Attendance % (Last Month)</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Status</p></th>
                <th class="px-5 py-3 text-left sm:px-6"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Actions</p></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
              <tr v-for="student in filteredStudents" :key="student.id" class="border-t border-gray-100 dark:border-gray-800">
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                  <p class="font-medium text-gray-800 text-theme-sm dark:text-white/90">{{ student.name }}</p>
                  <span class="block text-gray-500 text-theme-xs dark:text-gray-400">{{ student.studentId }}</span>
                </td>
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap"><p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ student.class }}</p></td>
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap"><p class="font-medium text-brand-500 text-theme-sm">{{ student.attendance }}%</p></td>
                <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                  <span :class="getStatusClasses(student.status)" class="rounded-full px-2 py-0.5 text-theme-xs font-medium">
                    {{ student.status }}
                  </span>
                </td>
                <td class="px-5 py-4 sm:px-6">
                  <button class="text-gray-500 hover:text-brand-500 transition">View Profile</button>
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

// Mock Data
const allStudents = ref([
    { id: 1, name: 'Tunde Adekunle', studentId: 'MPS/001/24', class: 'Primary 5A', attendance: 92.5, status: 'Active' },
    { id: 2, name: 'Ngozi Okafor', studentId: 'MPS/002/24', class: 'Primary 5A', attendance: 88.0, status: 'Active' },
    { id: 3, name: 'Bayo Ojo', studentId: 'MPS/003/24', class: 'Primary 4B', attendance: 99.0, status: 'Active' },
    { id: 4, name: 'Aisha Bello', studentId: 'MPS/004/24', class: 'Primary 6C', attendance: 75.2, status: 'Warning' },
    { id: 5, name: 'Chukwuma Eze', studentId: 'MPS/005/24', class: 'Primary 6C', attendance: 95.0, status: 'Active' },
]);
const totalStudents = computed(() => allStudents.value.length);
const classOptions = ['Primary 1A', 'Primary 2B', 'Primary 4B', 'Primary 5A', 'Primary 6C'];

// State
const searchTerm = ref('');
const filterClass = ref('All');

// Computed Filtering
const filteredStudents = computed(() => {
    return allStudents.value.filter(student => {
        const matchesClass = filterClass.value === 'All' || student.class === filterClass.value;
        const searchLower = searchTerm.value.toLowerCase();
        const matchesSearch = student.name.toLowerCase().includes(searchLower) || 
                              student.studentId.toLowerCase().includes(searchLower);
        return matchesClass && matchesSearch;
    });
});

// Utility
const getStatusClasses = (status) => {
    if (status === 'Active') return 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500';
    if (status === 'Warning') return 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-orange-400';
    if (status === 'Suspended') return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
    return 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400';
};
</script>