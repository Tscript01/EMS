<template>
  <div
    class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
  >
    <!-- Header with Search and Filters -->
    <div class="p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h3 class="text-lg font-semibold text-gray-800 dark:text-white/90 hidden sm:block">
        State School Directory ({{ totalFilteredSchools.toLocaleString() }})
      </h3>
      
      <!-- Search Input -->
      <input
        v-model="searchTerm"
        type="text"
        placeholder="Search by school name..."
        class="h-10 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 sm:max-w-xs"
      />
      
      <!-- Filter Buttons -->
      <div class="flex items-center gap-3">
        <button
          @click="setActiveCategory('All')"
          :class="[
            'px-4 py-2.5 text-theme-sm font-medium rounded-lg shadow-theme-xs transition',
            activeCategory === 'All'
              ? 'bg-brand-500 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]',
          ]"
        >
          All ({{ allSchools.length }})
        </button>
        <button
          @click="setActiveCategory('Primary')"
          :class="[
            'px-4 py-2.5 text-theme-sm font-medium rounded-lg shadow-theme-xs transition',
            activeCategory === 'Primary'
              ? 'bg-brand-500 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]',
          ]"
        >
          Primary
        </button>
        <button
          @click="setActiveCategory('Secondary')"
          :class="[
            'px-4 py-2.5 text-theme-sm font-medium rounded-lg shadow-theme-xs transition',
            activeCategory === 'Secondary'
              ? 'bg-brand-500 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]',
          ]"
        >
          Secondary
        </button>
      </div>
    </div>
    
    <!-- Table Content -->
    <div class="max-w-full overflow-x-auto custom-scrollbar">
      <table class="min-w-full">
        <thead>
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <th class="px-5 py-3 text-left w-3/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">School & Head</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Category</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Enrollment</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Status</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Budget (K)</p>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
          <tr
            v-for="(school, index) in paginatedSchools"
            :key="index"
            class="border-t border-gray-100 dark:border-gray-800"
          >
            <!-- School & Head -->
            <td class="px-5 py-4 sm:px-6">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 overflow-hidden rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                  <span class="text-xl text-brand-500">🏢</span>
                </div>
                <div>
                  <span class="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {{ school.name }}
                  </span>
                  <span class="block text-gray-500 text-theme-xs dark:text-gray-400">
                    {{ school.head }}
                  </span>
                </div>
              </div>
            </td>
            <!-- Category -->
            <td class="px-5 py-4 sm:px-6">
              <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ school.category }}</p>
            </td>
            <!-- Enrollment -->
            <td class="px-5 py-4 sm:px-6">
              <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ school.enrollment.toLocaleString() }}</p>
            </td>
            <!-- Status -->
            <td class="px-5 py-4 sm:px-6">
              <span
                :class="[
                  'rounded-full px-2 py-0.5 text-theme-xs font-medium',
                  {
                    'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500':
                      school.status === 'Operational',
                    'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400':
                      school.status === 'Under Review',
                    'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-500':
                      school.status === 'Facility Alert',
                  },
                ]"
              >
                {{ school.status }}
              </span>
            </td>
            <!-- Budget -->
            <td class="px-5 py-4 sm:px-6">
              <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ school.budget }}</p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <!-- Pagination Footer -->
    <div class="flex items-center justify-between p-5 border-t border-gray-100 dark:border-gray-800 sm:px-6">
      <span class="text-sm text-gray-500 dark:text-gray-400">
        Showing {{ firstItemIndex }} - {{ lastItemIndex }} of {{ totalFilteredSchools }} schools
      </span>
      <div class="flex gap-2">
        <button
          @click="currentPage > 1 && currentPage--"
          :disabled="currentPage === 1"
          class="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-300 shadow-theme-xs disabled:opacity-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
        >
          Previous
        </button>
        <button
          @click="currentPage < totalPages && currentPage++"
          :disabled="currentPage === totalPages"
          class="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-300 shadow-theme-xs disabled:opacity-50 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// --- Static School Data (Replaced old user data) ---
const allSchools = ref([
  {
    name: 'Govt. Secondary School Ado-Ekiti',
    head: 'Dr. Tunde Olaniyi',
    category: 'Secondary',
    enrollment: 1450,
    status: 'Operational',
    budget: '125.5K',
  },
  {
    name: 'Model Primary School Ijero',
    head: 'Mrs. Funke Oladeji',
    category: 'Primary',
    enrollment: 890,
    status: 'Operational',
    budget: '45.0K',
  },
  {
    name: 'Ekiti State High School',
    head: 'Mr. Bamidele Adekunle',
    category: 'Secondary',
    enrollment: 1120,
    status: 'Under Review',
    budget: '98.2K',
  },
  {
    name: 'Technical College Ikere',
    head: 'Engr. Michael Idowu',
    category: 'Secondary',
    enrollment: 650,
    status: 'Facility Alert',
    budget: '150.0K',
  },
  {
    name: 'St. Peter\'s Primary School',
    head: 'Ms. Janet Obasanjo',
    category: 'Primary',
    enrollment: 420,
    status: 'Operational',
    budget: '22.5K',
  },
  {
    name: 'Community Secondary Oye',
    head: 'Mr. John Dada',
    category: 'Secondary',
    enrollment: 980,
    status: 'Operational',
    budget: '77.8K',
  },
  {
    name: 'Akinola Memorial Primary',
    head: 'Mrs. Kemi Aluko',
    category: 'Primary',
    enrollment: 550,
    status: 'Under Review',
    budget: '30.1K',
  },
  {
    name: 'Central Secondary School',
    head: 'Mr. Emeka Obi',
    category: 'Secondary',
    enrollment: 1600,
    status: 'Operational',
    budget: '140.5K',
  },
]);

// --- Filtering & Searching State ---
const activeCategory = ref('All');
const searchTerm = ref('');

const setActiveCategory = (category) => {
  activeCategory.value = category;
  currentPage.value = 1; // Reset pagination when filter changes
};

// --- Pagination State ---
const currentPage = ref(1);
const itemsPerPage = 5; // Display 5 schools per page

// --- Computed Filters ---

// 1. Filter schools by Category and Search Term
const filteredSchools = computed(() => {
  const categoryFiltered = allSchools.value.filter(school => {
    if (activeCategory.value === 'All') return true;
    return school.category === activeCategory.value;
  });

  if (!searchTerm.value) {
    return categoryFiltered;
  }

  const searchLower = searchTerm.value.toLowerCase();
  return categoryFiltered.filter(school => 
    school.name.toLowerCase().includes(searchLower) ||
    school.head.toLowerCase().includes(searchLower)
  );
});

const totalFilteredSchools = computed(() => filteredSchools.value.length);

// 2. Apply Pagination to the filtered list
const totalPages = computed(() => Math.ceil(totalFilteredSchools.value / itemsPerPage));

const paginatedSchools = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredSchools.value.slice(start, end);
});

// 3. Pagination Footer Text Helpers
const firstItemIndex = computed(() => (currentPage.value - 1) * itemsPerPage + 1);
const lastItemIndex = computed(() => Math.min(currentPage.value * itemsPerPage, totalFilteredSchools.value));

</script>