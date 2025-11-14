<template>
    <layout-school-layout>
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white/90 mb-6">
        Student Result Entry (Term Grades)
      </h1>

      <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] space-y-6">
        <h2 class="text-lg font-semibold text-brand-600 dark:text-brand-400">Selection Criteria</h2>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Term</label>
            <select v-model="entryCriteria.term" :class="selectClasses">
              <option value="1">1st Term</option>
              <option value="2">2nd Term</option>
              <option value="3">3rd Term</option>
            </select>
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Class</label>
            <select v-model="entryCriteria.classId" :class="selectClasses">
              <option v-for="cls in classes" :key="cls" :value="cls">{{ cls }}</option>
            </select>
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Subject</label>
            <select v-model="entryCriteria.subject" :class="selectClasses">
              <option v-for="sub in subjects" :key="sub" :value="sub">{{ sub }}</option>
            </select>
          </div>
          <div class="flex items-end">
            <button @click="loadStudents" class="w-full rounded-lg bg-brand-500 px-4 py-3 text-theme-sm font-medium text-white hover:bg-brand-600">
                Load Students ({{ studentsToGrade.length }})
            </button>
          </div>
        </div>

        <!-- Result Entry Table -->
        <div v-if="studentsToGrade.length > 0" class="pt-6 border-t border-gray-100 dark:border-gray-800">
            <h2 class="mb-4 text-lg font-semibold text-gray-800 dark:text-white/90">
                Enter Grades for {{ entryCriteria.classId }} - {{ entryCriteria.subject }}
            </h2>
            <div class="max-w-full overflow-x-auto custom-scrollbar">
                <table class="min-w-full">
                    <thead>
                        <tr class="border-b border-gray-200 dark:border-gray-700">
                            <th class="px-5 py-3 text-left"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Student Name</p></th>
                            <th class="px-5 py-3 text-left"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Student ID</p></th>
                            <th class="px-5 py-3 text-center w-32"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Score (Max 100)</p></th>
                            <th class="px-5 py-3 text-center w-32"><p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Grade</p></th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                        <tr v-for="student in studentsToGrade" :key="student.id">
                            <td class="px-5 py-3 text-sm font-medium">{{ student.name }}</td>
                            <td class="px-5 py-3 text-sm text-gray-500">{{ student.studentId }}</td>
                            <td class="px-5 py-3 text-center">
                                <input
                                    type="number"
                                    v-model.number="student.score"
                                    min="0"
                                    max="100"
                                    class="h-9 w-20 rounded-lg border border-gray-300 text-center text-sm dark:border-gray-700 dark:bg-gray-900"
                                />
                            </td>
                            <td class="px-5 py-3 text-center text-sm font-bold text-brand-500">
                                {{ getGrade(student.score) }}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div class="flex justify-end pt-6">
                <button class="rounded-lg bg-success-500 px-6 py-3 text-theme-sm font-medium text-white hover:bg-success-600">
                    Submit Grades for Review
                </button>
            </div>
        </div>
        <p v-else class="text-center text-gray-500 pt-8">Select criteria and click "Load Students" to begin grading.</p>
      </div>
    </div>
  </div>
  </layout-school-layout>
</template>

<script setup>
import { ref, reactive } from 'vue';

const selectClasses = "h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90";

const entryCriteria = reactive({
    term: '1',
    classId: 'Primary 5A',
    subject: 'Mathematics',
});

const classes = ['Primary 4A', 'Primary 5A', 'Primary 6C'];
const subjects = ['Mathematics', 'English Language', 'Science', 'Social Studies'];

const studentsToGrade = ref([]);

const mockStudents = [
    { id: 1, name: 'Tunde Adekunle', studentId: 'MPS/001/24', score: null },
    { id: 2, name: 'Ngozi Okafor', studentId: 'MPS/002/24', score: null },
    { id: 3, name: 'Chukwuma Eze', studentId: 'MPS/005/24', score: null },
    { id: 4, name: 'Fatima Lawal', studentId: 'MPS/012/24', score: null },
];

const loadStudents = () => {
    studentsToGrade.value = mockStudents.map(s => ({ ...s, score: null }));
    console.log(`Loading students for ${entryCriteria.classId}, ${entryCriteria.subject}`);
};

const getGrade = (score) => {
    if (score === null || score === undefined) return '-';
    if (score >= 70) return 'A';
    if (score >= 60) return 'B';
    if (score >= 50) return 'C';
    if (score >= 40) return 'D';
    return 'F';
};
</script>