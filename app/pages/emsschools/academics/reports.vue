<template>
    <layout-school-layout>
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white/90 mb-6">
        Generate & Finalize Report Cards
      </h1>

      <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] space-y-6">
        <h2 class="text-lg font-semibold text-brand-600 dark:text-brand-400">Report Generation Console</h2>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Term</label>
            <select v-model="reportCriteria.term" :class="selectClasses">
              <option value="1">1st Term</option>
              <option value="2">2nd Term</option>
              <option value="3">3rd Term</option>
            </select>
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Class</label>
            <select v-model="reportCriteria.classId" :class="selectClasses">
              <option v-for="cls in classes" :key="cls" :value="cls">{{ cls }}</option>
            </select>
          </div>
          <div class="flex items-end">
            <button @click="checkReadiness" class="w-full rounded-lg bg-brand-500 px-4 py-3 text-theme-sm font-medium text-white hover:bg-brand-600">
                Check Readiness
            </button>
          </div>
        </div>

        <div v-if="readinessStatus.checked" class="pt-6 border-t border-gray-100 dark:border-gray-800 space-y-4">
            <h3 class="text-lg font-semibold text-gray-800 dark:text-white/90">Readiness Check Results</h3>
            
            <div :class="readinessStatus.ready ? 'bg-success-50 border-success-300' : 'bg-warning-50 border-warning-300'" class="p-4 border rounded-lg">
                <p class="font-bold" :class="readinessStatus.ready ? 'text-success-700' : 'text-warning-700'">
                    {{ readinessStatus.ready ? '✅ Ready for Generation' : '❌ Action Required' }}
                </p>
                <ul class="text-sm list-disc pl-5 mt-2 text-gray-700 dark:text-gray-400">
                    <li>Required Subjects Graded: {{ readinessStatus.gradedCount }}/8</li>
                    <li>Head of School Comments Input: <span :class="readinessStatus.commentsComplete ? 'text-success-500' : 'text-warning-500'">{{ readinessStatus.commentsComplete ? 'Complete' : 'Pending' }}</span></li>
                    <li>Fees Clearance Verified: <span :class="readinessStatus.feesCleared ? 'text-success-500' : 'text-warning-500'">{{ readinessStatus.feesCleared ? 'Cleared' : 'Not Cleared' }}</span></li>
                </ul>
            </div>

            <div v-if="readinessStatus.ready" class="flex justify-end">
                <button class="rounded-lg bg-success-600 px-6 py-3 text-theme-sm font-medium text-white hover:bg-success-700">
                    Generate Report Cards (PDF)
                </button>
            </div>
        </div>
      </div>
    </div>
  </div>
  </layout-school-layout>
</template>

<script setup>
import { ref, reactive } from 'vue';

const selectClasses = "h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90";

const reportCriteria = reactive({
    term: '1',
    classId: 'Primary 5A',
});

const classes = ['Primary 4A', 'Primary 5A', 'Primary 6C'];

const readinessStatus = reactive({
    checked: false,
    ready: false,
    gradedCount: 0,
    commentsComplete: false,
    feesCleared: false,
});

const checkReadiness = () => {
    readinessStatus.checked = true;
    
    readinessStatus.gradedCount = Math.floor(Math.random() * 9); // 0-8
    readinessStatus.commentsComplete = Math.random() > 0.5;
    readinessStatus.feesCleared = Math.random() > 0.3;

    readinessStatus.ready = readinessStatus.gradedCount === 8 && 
                            readinessStatus.commentsComplete && 
                            readinessStatus.feesCleared;

    console.log('Readiness Check Complete:', readinessStatus);
};
</script>