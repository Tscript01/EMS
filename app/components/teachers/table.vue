<template>
  <div
    class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
  >
    <!-- Header with Search and Filters -->
    <div class="p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <h3 class="text-lg font-semibold text-gray-800 dark:text-white/90 hidden sm:block">
        State Teacher Directory ({{ totalFilteredTeachers.toLocaleString() }})
      </h3>
      
      <!-- Search Input -->
      <input
        v-model="searchTerm"
        type="text"
        placeholder="Search by teacher name or ID..."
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
          All ({{ allTeachers.length }})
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
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Teacher & ID</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">School & Category</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Subject Area</p>
            </th>
            <th class="px-5 py-3 text-left w-2/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Employment Status</p>
            </th>
            <th class="px-5 py-3 text-left w-1/11 sm:px-6">
              <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Actions</p>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
          <tr
            v-for="(teacher, index) in paginatedTeachers"
            :key="index"
            class="border-t border-gray-100 dark:border-gray-800"
          >
            <!-- Teacher & ID -->
            <td class="px-5 py-4 sm:px-6">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 overflow-hidden rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                  <span class="text-xl text-brand-500">🧑‍🏫</span>
                </div>
                <div>
                  <span class="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                    {{ teacher.name }}
                  </span>
                  <span class="block text-gray-500 text-theme-xs dark:text-gray-400">
                    ID: {{ teacher.staffId }}
                  </span>
                </div>
              </div>
            </td>
            <!-- School & Category -->
            <td class="px-5 py-4 sm:px-6">
              <p class="font-medium text-gray-800 text-theme-sm dark:text-white/90">{{ teacher.school }}</p>
              <span class="block text-gray-500 text-theme-xs dark:text-gray-400">({{ teacher.category }})</span>
            </td>
            <!-- Subject Area -->
            <td class="px-5 py-4 sm:px-6">
              <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ teacher.subject }}</p>
            </td>
            <!-- Employment Status -->
            <td class="px-5 py-4 sm:px-6">
              <span
                :class="[
                  'rounded-full px-2 py-0.5 text-theme-xs font-medium',
                  {
                    'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500':
                      teacher.status === 'Full-Time',
                    'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400':
                      teacher.status === 'On Leave',
                    'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-500':
                      teacher.status === 'Contract Ended',
                  },
                ]"
              >
                {{ teacher.status }}
              </span>
            </td>
            <!-- Actions (Edit Icon) -->
            <td class="px-5 py-4 sm:px-6">
              <button
                @click="$router.push(`/mindashboard/teachers/${encodeURIComponent(teacher.staffId)}`)"
                title="Edit Teacher Details"
                class="text-gray-500 hover:text-brand-500 transition"
              >
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
</svg>

              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <!-- Pagination Footer -->
    <div class="flex items-center justify-between p-5 border-t border-gray-100 dark:border-gray-800 sm:px-6">
      <span class="text-sm text-gray-500 dark:text-gray-400">
        Showing {{ firstItemIndex }} - {{ lastItemIndex }} of {{ totalFilteredTeachers }} teachers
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
import { navigateTo } from '#app'

// --- Static Teacher Data (EMS Context) ---
const allTeachers = ref([
  {
    name: 'Mrs. Adetola James',
    staffId: 'EK/P/001',
    school: 'Model Primary School Ijero',
    category: 'Primary',
    subject: 'General Studies',
    status: 'Full-Time',
  },
  {
    name: 'Mr. Femi Adekunle',
    staffId: 'EK/S/105',
    school: 'Govt. Secondary School Ado-Ekiti',
    category: 'Secondary',
    subject: 'Mathematics',
    status: 'Full-Time',
  },
  {
    name: 'Ms. Ngozi Okafor',
    staffId: 'EK/S/112',
    school: 'Ekiti State High School',
    category: 'Secondary',
    subject: 'English Language',
    status: 'On Leave',
  },
  {
    name: 'Mr. Bayo Ojo',
    staffId: 'EK/P/045',
    school: 'St. Peter\'s Primary School',
    category: 'Primary',
    subject: 'Literacy',
    status: 'Full-Time',
  },
  {
    name: 'Dr. Chike Nwafor',
    staffId: 'EK/S/133',
    school: 'Technical College Ikere',
    category: 'Secondary',
    subject: 'Technical Drawing',
    status: 'Contract Ended',
  },
  {
    name: 'Mrs. Sarah Danladi',
    staffId: 'EK/S/150',
    school: 'Community Secondary Oye',
    category: 'Secondary',
    subject: 'Biology',
    status: 'Full-Time',
  },
  {
    name: 'Mr. Ibrahim Bello',
    staffId: 'EK/P/078',
    school: 'Akinola Memorial Primary',
    category: 'Primary',
    subject: 'Numeracy',
    status: 'Full-Time',
  },
]);

// --- Filtering & Searching State ---
const activeCategory = ref('All');
const searchTerm = ref('');

const setActiveCategory = (category) => {
  activeCategory.value = category;
  currentPage.value = 1; // Reset pagination when filter changes
};

// --- API/Action Handler ---
const editTeacher = (staffId) => {
  // In a real application, you would navigate to an edit page or open a modal
  console.log(`Action: Opening edit form for Staff ID: ${staffId}`);
  // Example redirection: navigateTo(`/teachers/edit/${staffId}`);
  alert(`Edit button clicked for teacher ID: ${staffId}. (Replace with modal/router logic)`);
};


// --- Pagination State ---
const currentPage = ref(1);
const itemsPerPage = 5; // Display 5 teachers per page

// --- Computed Filters ---

// 1. Filter teachers by Category and Search Term
const filteredTeachers = computed(() => {
  const categoryFiltered = allTeachers.value.filter(teacher => {
    if (activeCategory.value === 'All') return true;
    return teacher.category === activeCategory.value;
  });

  if (!searchTerm.value) {
    return categoryFiltered;
  }

  const searchLower = searchTerm.value.toLowerCase();
  return categoryFiltered.filter(teacher => 
    teacher.name.toLowerCase().includes(searchLower) ||
    teacher.staffId.toLowerCase().includes(searchLower) ||
    teacher.school.toLowerCase().includes(searchLower)
  );
});

const totalFilteredTeachers = computed(() => filteredTeachers.value.length);

// 2. Apply Pagination to the filtered list
const totalPages = computed(() => Math.ceil(totalFilteredTeachers.value / itemsPerPage));

const paginatedTeachers = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredTeachers.value.slice(start, end);
});

// 3. Pagination Footer Text Helpers
const firstItemIndex = computed(() => (currentPage.value - 1) * itemsPerPage + 1);
const lastItemIndex = computed(() => Math.min(currentPage.value * itemsPerPage, totalFilteredTeachers.value));

</script>