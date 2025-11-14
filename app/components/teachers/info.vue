<template>
  <div class="space-y-6">
    <!-- Breadcrumbs/Navigation Header (Optional but good practice) -->
    <div class="text-sm text-gray-500 dark:text-gray-400">
      <NuxtLink to="/mindashboard/teachers/" class="hover:text-brand-500">Teacher Directory</NuxtLink>
      / <span class="font-medium text-gray-800 dark:text-white/90">{{ teacherData.name }}</span>
    </div>

    <div
      class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-8"
    >
      <!-- Header and Action Button -->
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8 pb-4 border-b border-gray-100 dark:border-gray-800">
        <div class="flex items-center gap-4">
          <span class="text-3xl text-brand-500">🧑‍🏫</span>
          <div>
            <h1 class="text-xl font-semibold text-gray-800 dark:text-white/90">
              {{ formData.name }} ({{ formData.staffId }})
            </h1>
            <p class="text-sm text-gray-500 dark:text-gray-400">
              {{ formData.subject }} Teacher at {{ formData.school }}
            </p>
          </div>
        </div>
        
        <!-- Edit/Save Button -->
        <button
          @click="isEditing ? handleSave() : toggleEdit(true)"
          :disabled="isSaving"
          :class="[
            'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-theme-sm font-medium transition',
            isEditing
              ? 'bg-success-500 text-white hover:bg-success-600'
              : 'bg-brand-500 text-white hover:bg-brand-600',
          ]"
        >
          <svg v-if="isSaving" class="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span v-else>
            {{ isEditing ? 'Save Changes' : 'Edit Details' }}
          </span>
        </button>
      </div>

      <!-- General Details Section -->
      <h2 class="mb-4 text-lg font-semibold text-gray-700 dark:text-gray-300">Personal Information</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
        
        <div v-for="(value, key) in editableFields" :key="key">
          <label class="block mb-1 text-sm font-medium text-gray-600 dark:text-gray-400">{{ value.label }}</label>
          
          <template v-if="isEditing">
            <!-- Edit Mode: Input Fields -->
            <input
              v-if="value.type === 'text' || value.type === 'email' || value.type === 'date'"
              v-model="formData[key]"
              :type="value.type"
              :placeholder="value.label"
              class="h-10 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            />
            
            <!-- Edit Mode: Select for Status -->
            <select
              v-else-if="value.type === 'select' && key === 'status'"
              v-model="formData.status"
              class="h-10 w-full rounded-lg border border-gray-300 bg-white px-4 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            >
              <option v-for="statusOpt in statusOptions" :key="statusOpt" :value="statusOpt">
                {{ statusOpt }}
              </option>
            </select>
          </template>
          
          <template v-else>
            <!-- View Mode: Read-only display -->
            <p 
              :class="[
                'text-sm font-medium text-gray-800 dark:text-white/90 py-2 px-0',
                key === 'status' ? getStatusClasses(formData.status) : ''
              ]"
            >
              {{ formData[key] }}
            </p>
          </template>
        </div>
      </div>
      
      <div v-if="apiError" class="mt-6 p-4 text-sm text-error-700 bg-error-50 rounded-lg dark:bg-error-900/20 dark:text-error-400">
        {{ apiError }}
      </div>
      
      <!-- Footer Buttons in Edit Mode -->
      <div v-if="isEditing" class="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-end gap-3">
        <button 
          @click="toggleEdit(false)"
          class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
          :disabled="isSaving"
        >
          Cancel
        </button>
        <button
          @click="handleSave"
          :disabled="isSaving"
          class="px-4 py-2 text-sm font-medium text-white rounded-lg bg-brand-500 hover:bg-brand-600 disabled:opacity-50"
        >
          {{ isSaving ? 'Saving...' : 'Save Changes' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const teacherData = reactive({
  name: 'Mr. Femi Adekunle',
  staffId: 'EK/S/105',
  school: 'Govt. Secondary School Ado-Ekiti',
  category: 'Secondary',
  subject: 'Mathematics',
  status: 'Full-Time',
  qualifications: 'B.Sc. Mathematics, PGD Education',
  dateOfBirth: '1985-04-12',
  phone: '0801 123 4567',
  email: 'femi.a@ekitiedu.gov.ng',
  address: '12, Ayodele St, Ado-Ekiti',
});

// --- UI State Management ---
const isEditing = ref(false);
const isSaving = ref(false);
const apiError = ref(null);

// Create a deep copy of the data for editing purposes
// This ensures changes are only applied on save
const formData = ref({ ...teacherData });

// Define the fields, types, and labels for easy iteration in the template
const editableFields = {
    name: { label: 'Full Name', type: 'text' },
    staffId: { label: 'Staff ID', type: 'text', readOnly: true },
    school: { label: 'Assigned School', type: 'text' },
    category: { label: 'School Category', type: 'text', readOnly: true },
    subject: { label: 'Subject Area', type: 'text' },
    status: { label: 'Employment Status', type: 'select' },
    qualifications: { label: 'Highest Qualification', type: 'text' },
    dateOfBirth: { label: 'Date of Birth', type: 'date' },
    phone: { label: 'Phone Number', type: 'text' },
    email: { label: 'Email Address', type: 'email' },
    address: { label: 'Residential Address', type: 'text' },
};

const statusOptions = ['Full-Time', 'Part-Time', 'On Leave', 'Contract Ended', 'Transferred'];

// --- Utility Functions ---

const getStatusClasses = (status) => {
    let base = 'inline-block rounded-full px-3 py-1 text-xs font-medium ';
    if (status === 'Full-Time' || status === 'Part-Time') {
        return base + 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    } else if (status === 'On Leave' || status === 'Transferred') {
        return base + 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400';
    } else if (status === 'Contract Ended') {
        return base + 'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-500';
    }
    return base + 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300';
};

const toggleEdit = (startEditing) => {
    isEditing.value = startEditing;
    apiError.value = null;
    if (startEditing) {
        // Deep copy data only when entering edit mode
        formData.value = { ...teacherData };
    } else {
        // If canceling, revert form data to original teacher data
        formData.value = { ...teacherData };
    }
};

const handleSave = async () => {
    isSaving.value = true;
    apiError.value = null;

    
    
    // --- MOCK SAVE LOGIC (Remove for real API) ---
    console.log('MOCK: Submitting changes for:', formData.value);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

    // Simulate Success:
    Object.assign(teacherData, formData.value);
    isEditing.value = false;
    // --- END: MOCK SAVE LOGIC ---


    isSaving.value = false;
};
</script>