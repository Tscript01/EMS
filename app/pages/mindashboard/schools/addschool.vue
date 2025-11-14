<template>
  <!-- Layout Wrapper (Assuming layout-admin-layout is used by the parent view) -->
   <layout-admin-layout>
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12 xl:col-span-12">
      <div
        class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]"
      >
        <h1 class="mb-6 text-xl font-semibold text-gray-800 dark:text-white/90">
          Enroll New Teaching Staff
        </h1>
        <form @submit.prevent="handleSubmit" class="space-y-6">
          
          <!-- API Message Display -->
          <div v-if="apiError" 
               :class="apiError.includes('Success') ? 'text-success-700 bg-success-50 border-success-300 dark:bg-success-900/20 dark:text-success-400' : 'text-error-700 bg-error-50 border-error-300 dark:bg-error-900/20 dark:text-error-400'"
               class="p-3 text-sm font-medium border rounded-lg">
              {{ apiError }}
          </div>

          <!-- === 1. Assignment Details === -->
          <h2 class="text-lg font-semibold text-brand-600 dark:text-brand-400 pt-4 border-t border-gray-100 dark:border-gray-800">
            Assignment Details
          </h2>
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            <!-- Staff ID -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Official Staff ID<span class="text-error-500">*</span>
              </label>
              <input
                type="text"
                v-model="formData.staffId"
                placeholder="e.g., EK/S/305"
                required
                :disabled="isSubmitting"
                class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
              />
            </div>

            <!-- School Assignment -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Assigned School<span class="text-error-500">*</span>
              </label>
              <div class="relative z-20 bg-transparent">
                <select
                  v-model="formData.assignedSchool"
                  required
                  :disabled="isSubmitting"
                  class="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
                >
                  <option value="" disabled selected>Select School</option>
                  <option v-for="school in schoolOptions" :key="school.id" :value="school.name">{{ school.name }} ({{ school.category }})</option>
                </select>
                <span class="absolute z-30 text-gray-500 -translate-y-1/2 pointer-events-none right-4 top-1/2 dark:text-gray-400">
                  <svg class="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396" stroke="" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
              </div>
            </div>

            <!-- Subject Area -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Subject Area / Specialization<span class="text-error-500">*</span>
              </label>
              <input
                type="text"
                v-model="formData.subjectArea"
                placeholder="e.g., Physics, Numeracy, Yoruba"
                required
                :disabled="isSubmitting"
                class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
              />
            </div>
            
            <!-- Employment Status -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Employment Status<span class="text-error-500">*</span>
              </label>
              <div class="relative z-20 bg-transparent">
                <select
                  v-model="formData.status"
                  required
                  :disabled="isSubmitting"
                  class="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
                >
                  <option value="" disabled selected>Select Status</option>
                  <option v-for="statusOpt in statusOptions" :key="statusOpt" :value="statusOpt">{{ statusOpt }}</option>
                </select>
                <span class="absolute z-30 text-gray-500 -translate-y-1/2 pointer-events-none right-4 top-1/2 dark:text-gray-400">
                  <svg class="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396" stroke="" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
              </div>
            </div>
          </div>
          
          <!-- === 2. Personal & Contact Details === -->
          <h2 class="text-lg font-semibold text-gray-700 dark:text-gray-300 pt-6 border-t border-gray-100 dark:border-gray-800">
            Personal & Contact Details
          </h2>
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            <!-- Full Name -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Full Name<span class="text-error-500">*</span>
              </label>
              <input
                type="text"
                v-model="formData.fullName"
                placeholder="e.g., Mrs. Adetola James"
                required
                :disabled="isSubmitting"
                class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
              />
            </div>

            <!-- Date of Birth -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Date of Birth<span class="text-error-500">*</span>
              </label>
              <div class="relative">
                <flat-pickr
                  v-model="formData.dateOfBirth"
                  :config="flatpickrConfig"
                  placeholder="Select date"
                  required
                  :disabled="isSubmitting"
                  class="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pl-4 pr-11 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
                />
                <span class="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
                  <svg class="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M6.66659 1.5415C7.0808 1.5415 7.41658 1.87729 7.41658 2.2915V2.99984H12.5833V2.2915C12.5833 1.87729 12.919 1.5415 13.3333 1.5415C13.7475 1.5415 14.0833 1.87729 14.0833 2.2915V2.99984L15.4166 2.99984C16.5212 2.99984 17.4166 3.89527 17.4166 4.99984V7.49984V15.8332C17.4166 16.9377 16.5212 17.8332 15.4166 17.8332H4.58325C3.47868 17.8332 2.58325 16.9377 2.58325 15.8332V7.49984V4.99984C2.58325 3.89527 3.47868 2.99984 4.58325 2.99984L5.91659 2.99984V2.2915C5.91659 1.87729 6.25237 1.5415 6.66659 1.5415ZM6.66659 4.49984H4.58325C4.30711 4.49984 4.08325 4.7237 4.08325 4.99984V6.74984H15.9166V4.99984C15.9166 4.7237 15.6927 4.49984 15.4166 4.49984H13.3333H6.66659ZM15.9166 8.24984H4.08325V15.8332C4.08325 16.1093 4.30711 16.3332 4.58325 16.3332H15.4166C15.6927 16.3332 15.9166 16.1093 15.9166 15.8332V8.24984Z"/></svg>
                </span>
              </div>
            </div>

            <!-- Phone Number -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Phone Number<span class="text-error-500">*</span>
              </label>
              <input
                type="tel"
                v-model="formData.contactPhone"
                placeholder="+234 800 123 4567"
                required
                :disabled="isSubmitting"
                class="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
              />
            </div>
            
            <!-- Email Address -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Official Email<span class="text-error-500">*</span>
              </label>
              <input
                type="email"
                v-model="formData.email"
                placeholder="teacher.name@ekitiedu.gov.ng"
                required
                :disabled="isSubmitting"
                class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
              />
            </div>
            
            <!-- Highest Qualification -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Highest Qualification
              </label>
              <input
                type="text"
                v-model="formData.qualification"
                placeholder="e.g., M.Sc. Biology"
                :disabled="isSubmitting"
                class="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:focus:border-brand-800"
              />
            </div>
          </div>

          <!-- Address -->
          <div>
            <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
              Residential Address<span class="text-error-500">*</span>
            </label>
            <textarea
              v-model="formData.address"
              required
              :disabled="isSubmitting"
              rows="2"
              placeholder="Full residential address"
              class="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800"
            ></textarea>
          </div>
          
          <!-- Submission Button -->
          <div class="pt-4 flex justify-end">
            <button
              type="submit"
              class="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-theme-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 disabled:opacity-50"
              :disabled="isSubmitting"
            >
              <svg v-if="isSubmitting" class="w-5 h-5 mr-1 animate-spin" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ isSubmitting ? 'Processing...' : 'Enroll Teacher' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
   </layout-admin-layout>
</template>

<script setup >
import { ref, reactive } from 'vue'
import axios from 'axios'
import flatPickr from 'vue-flatpickr-component'
import 'flatpickr/dist/flatpickr.css'
import { navigateTo, useRuntimeConfig, useCookie } from '#app'

definePageMeta({
  middleware: 'auth'
})

const isSubmitting = ref(false)
const apiError = ref(null); // Added state for API error display

// --- MOCK Data for Select Inputs (In a real app, this would be fetched) ---
const schoolOptions = [
    { id: '101', name: 'Govt. Secondary School Ado-Ekiti', category: 'Secondary' },
    { id: '102', name: 'Model Primary School Ijero', category: 'Primary' },
    { id: '103', name: 'Technical College Ikere', category: 'Technical' },
];
const statusOptions = ['Full-Time', 'Part-Time', 'Temporary'];


// --- Form Data Model for Teacher Enrollment ---
const formData = reactive({
  staffId: '',
  assignedSchool: '',
  subjectArea: '', 
  status: '', 
  fullName: '',
  dateOfBirth: null, 
  contactPhone: '',
  email: '',
  qualification: '',
  address: '',
})

// --- Flatpickr Configuration (for Date of Birth) ---
const flatpickrConfig = {
  dateFormat: 'Y-m-d', // Essential for the API payload format
  altInput: true,
  altFormat: 'F j, Y',
  wrap: false,
}

// Get the runtime configuration for the API URL
const config = useRuntimeConfig();
const baseURL = config.public.apiBase || 'https://eedms.onrender.com/api'; 
const API_ENDPOINT = `${baseURL}/teachers`; 

// --- Form Submission Handler (Axios Implementation) ---
const handleSubmit = async () => {
    isSubmitting.value = true;
    apiError.value = null; 

    // 1. Get Authentication Token
    const authToken = useCookie('auth_token').value;

    // 2. Prepare Payload (Date formatting needed)
    const payload = {
        ...formData,
        // Format date of birth to YYYY-MM-DD string
        dateOfBirth: formData.dateOfBirth ? new Date(formData.dateOfBirth).toISOString().slice(0, 10) : null,
        // Ensure phone number is sent as a string
        contactPhone: String(formData.contactPhone),
        // Note: API payload names should match backend expectations. Assuming current names are correct.
    };

    try {
        const response = await axios.post(API_ENDPOINT, payload, {
            headers: {
                'Content-Type': 'application/json',
                ...(authToken && { Authorization: `Bearer ${authToken}` }),
            },
        });

        // 3. Handle Success
        console.log('Teacher Enrolled:', response.data);
        apiError.value = `Success: Teacher ${formData.fullName} enrolled! ID: ${payload.staffId}`;
        
        // Clear form after success (except date picker, which requires careful resetting)
        Object.keys(formData).forEach(key => {
            if (key !== 'dateOfBirth') {
                formData[key] = '';
            } else {
                formData[key] = null;
            }
        });
        
    } catch (error) {
        // 4. Handle Errors (including 401 logic if token is invalid)
        const axiosError = error;
        
        if (axiosError.response?.status === 401) {
            // Token is invalid/expired. Clear cookie and redirect securely.
            const tokenCookie = useCookie('auth_token');
            tokenCookie.value = null;
            if (process.client) {
                await navigateTo('/signin', { replace: true });
            }
            apiError.value = 'Session expired. Redirecting to sign in.';
            return;
        }

        // Generic error handling
        const errorMessage = axiosError.response?.data?.message || axiosError.message || 'Enrollment failed due to an unknown issue.';
        apiError.value = errorMessage;
        console.error('Enrollment failed:', axiosError.response?.data || axiosError.message);

    } finally {
        isSubmitting.value = false;
    }
}
</script>