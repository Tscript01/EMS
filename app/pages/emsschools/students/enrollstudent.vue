<template>
    <layout-school-layout>
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12 xl:col-span-12">
      <div
        class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03]"
      >
        <h1 class="mb-6 text-xl font-semibold text-gray-800 dark:text-white/90">
          Enroll New Student
        </h1>
        <form @submit.prevent="handleSubmit" class="space-y-6">
          
          <!-- API Message Display -->
          <div v-if="apiMessage" :class="messageClasses" class="p-3 text-sm font-medium border rounded-lg">
              {{ apiMessage }}
          </div>

          <!-- === 1. Personal Data === -->
          <h2 class="text-lg font-semibold text-brand-600 dark:text-brand-400 pt-4 border-t border-gray-100 dark:border-gray-800">
            Student Personal Details
          </h2>
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            <!-- Full Name -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Full Name<span class="text-error-500">*</span></label>
              <input type="text" v-model="formData.fullName" required placeholder="Tunde Adekunle" :disabled="isSubmitting" :class="inputClasses"/>
            </div>

            <!-- Date of Birth -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Date of Birth<span class="text-error-500">*</span></label>
              <input type="date" v-model="formData.dob" required :disabled="isSubmitting" :class="inputClasses"/>
            </div>

            <!-- Gender -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Gender<span class="text-error-500">*</span></label>
              <select v-model="formData.gender" required :disabled="isSubmitting" :class="selectClasses">
                <option value="" disabled>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            
            <!-- Student ID (Mock Generation) -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Student ID (Auto-Generated)</label>
              <input type="text" :value="formData.studentId" disabled :class="inputClasses + ' opacity-70 cursor-not-allowed'"/>
            </div>
          </div>
          
          <!-- === 2. Academic & Enrollment Details === -->
          <h2 class="text-lg font-semibold text-gray-700 dark:text-gray-300 pt-6 border-t border-gray-100 dark:border-gray-800">
            Enrollment Details
          </h2>
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            <!-- Current Class -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Assign Class<span class="text-error-500">*</span></label>
              <select v-model="formData.currentClass" required :disabled="isSubmitting" :class="selectClasses">
                <option value="" disabled>Select Class</option>
                <option v-for="cls in classOptions" :key="cls" :value="cls">{{ cls }}</option>
              </select>
            </div>

            <!-- Enrollment Date -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Enrollment Date<span class="text-error-500">*</span></label>
              <input type="date" v-model="formData.enrollmentDate" required :disabled="isSubmitting" :class="inputClasses"/>
            </div>
          </div>

          <!-- === 3. Parent/Guardian Contact === -->
          <h2 class="text-lg font-semibold text-gray-700 dark:text-gray-300 pt-6 border-t border-gray-100 dark:border-gray-800">
            Parent/Guardian Contact
          </h2>
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
            
            <!-- Guardian Name -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Guardian Name<span class="text-error-500">*</span></label>
              <input type="text" v-model="formData.guardianName" required placeholder="Mr. Adekunle" :disabled="isSubmitting" :class="inputClasses"/>
            </div>

            <!-- Guardian Phone -->
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Guardian Phone<span class="text-error-500">*</span></label>
              <input type="tel" v-model="formData.guardianPhone" required placeholder="08012345678" :disabled="isSubmitting" :class="inputClasses"/>
            </div>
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
              {{ isSubmitting ? 'Enrolling...' : 'Enroll Student' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
  </layout-school-layout>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { navigateTo } from '#app'; 

const isSubmitting = ref(false);
const apiMessage = ref(null);

const inputClasses = "h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800";
const selectClasses = "h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800";
const classOptions = ['Primary 1A', 'Primary 2B', 'Primary 3C', 'Primary 4A', 'Primary 5B', 'Primary 6C'];

const formData = reactive({
  fullName: '',
  dob: null,
  gender: '',
  studentId: 'MPS/' + Math.floor(Math.random() * 900 + 100) + '/24', // Mock ID
  currentClass: '',
  enrollmentDate: new Date().toISOString().slice(0, 10),
  guardianName: '',
  guardianPhone: '',
});

const messageClasses = computed(() => {
    return apiMessage.value && apiMessage.value.includes('successfully') 
        ? 'text-success-700 bg-success-50 border-success-300 dark:bg-success-900/20 dark:text-success-400' 
        : 'text-error-700 bg-error-50 border-error-300 dark:bg-error-900/20 dark:text-error-400';
});


const handleSubmit = async () => {
    isSubmitting.value = true;
    apiMessage.value = null;

    // MOCK API LOGIC
    console.log('MOCK SUBMITTING STUDENT DATA:', formData);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate Success
    apiMessage.value = `Success: Student ${formData.fullName} successfully enrolled!`;
    
    // Reset fields for fresh entry (except auto-generated ID)
    const newId = 'MPS/' + Math.floor(Math.random() * 900 + 100) + '/24';
    Object.keys(formData).forEach(key => {
        if (key !== 'studentId') formData[key] = key === 'enrollmentDate' ? new Date().toISOString().slice(0, 10) : '';
    });
    formData.studentId = newId;

    isSubmitting.value = false;
};
</script>