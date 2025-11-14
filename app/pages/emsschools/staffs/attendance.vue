<template>
    <layout-school-layout>
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white/90 mb-6">
        Staff Attendance & Leave Management
      </h1>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- 1. Daily Attendance Entry Card -->
        <div class="lg:col-span-1">
          <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] space-y-5">
            <h2 class="text-lg font-semibold text-gray-800 dark:text-white/90">Record Daily Presence</h2>
            
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Date</label>
              <input type="date" :value="todayDate" disabled :class="inputClasses"/>
            </div>
            
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Staff Member</label>
              <select v-model="attendanceForm.staffId" :class="selectClasses">
                <option value="" disabled>Select Staff</option>
                <option v-for="staff in staffOptions" :key="staff.id" :value="staff.id">{{ staff.name }}</option>
              </select>
            </div>
            
            <div>
              <label class="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Status</label>
              <select v-model="attendanceForm.status" :class="selectClasses">
                <option value="Present">Present</option>
                <option value="Absent (Sick)">Absent (Sick)</option>
                <option value="Absent (Unapproved)">Absent (Unapproved)</option>
                <option value="Late">Late</option>
              </select>
            </div>

            <button class="w-full rounded-lg bg-brand-500 px-4 py-3 text-theme-sm font-medium text-white hover:bg-brand-600">
                Submit Attendance
            </button>
          </div>
        </div>

        <!-- 2. Recent Leave Requests & Summary -->
        <div class="lg:col-span-2">
          <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] space-y-4">
            <h2 class="text-lg font-semibold text-gray-800 dark:text-white/90">Recent Leave Requests</h2>
            
            <!-- Quick Summary -->
            <div class="grid grid-cols-2 gap-4 pb-4">
                <div class="p-3 bg-gray-50 rounded-lg dark:bg-gray-800">
                    <p class="text-xs text-gray-500 dark:text-gray-400">Total Staff on Leave This Month</p>
                    <p class="text-2xl font-bold text-error-500 dark:text-error-400">3</p>
                </div>
                <div class="p-3 bg-gray-50 rounded-lg dark:bg-gray-800">
                    <p class="text-xs text-gray-500 dark:text-gray-400">Pending Approvals</p>
                    <p class="text-2xl font-bold text-warning-500 dark:text-warning-400">1</p>
                </div>
            </div>

            <!-- Requests Table -->
            <div class="max-w-full overflow-x-auto custom-scrollbar">
                <table class="min-w-full">
                    <thead>
                    <tr class="border-b border-gray-200 dark:border-gray-700">
                        <th class="py-2 text-left"><p class="font-medium text-gray-500 text-theme-xs">Staff</p></th>
                        <th class="py-2 text-left"><p class="font-medium text-gray-500 text-theme-xs">Type / Dates</p></th>
                        <th class="py-2 text-left"><p class="font-medium text-gray-500 text-theme-xs">Status</p></th>
                        <th class="py-2 text-left"><p class="font-medium text-gray-500 text-theme-xs">Action</p></th>
                    </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                        <tr v-for="req in leaveRequests" :key="req.id">
                            <td class="py-2 text-sm">{{ req.staffName }}</td>
                            <td class="py-2 text-sm text-gray-500">{{ req.type }} ({{ req.dates }})</td>
                            <td class="py-2"><span :class="getStatusClasses(req.status)">{{ req.status }}</span></td>
                            <td class="py-2">
                                <button v-if="req.status === 'Pending'" class="text-brand-500 hover:text-brand-600 text-xs font-medium">Approve</button>
                                <span v-else class="text-gray-400 text-xs">View</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  </layout-school-layout>
</template>

<script setup>
import { ref } from 'vue';

const todayDate = new Date().toISOString().slice(0, 10);
const inputClasses = "h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90";
const selectClasses = "h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm text-gray-800 shadow-theme-xs focus:border-brand-300 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90";

const staffOptions = ref([
    { id: 1, name: 'Mrs. Adetola James' },
    { id: 2, name: 'Mr. Femi Adekunle' },
    { id: 3, name: 'Mrs. Sola Musa' },
]);

const attendanceForm = ref({
    staffId: '',
    status: 'Present',
});

const leaveRequests = ref([
    { id: 1, staffName: 'Ms. Ngozi Okafor', type: 'Sick Leave', dates: '10/11 - 12/11', status: 'Approved' },
    { id: 2, staffName: 'Mr. Bayo Ojo', type: 'Personal Leave', dates: '15/12 - 20/12', status: 'Pending' },
    { id: 3, staffName: 'Mrs. Sola Musa', type: 'Maternity', dates: 'Jan - Mar', status: 'Approved' },
]);

const getStatusClasses = (status) => {
    if (status === 'Approved') return 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500 rounded-full px-2 py-0.5 text-xs';
    if (status === 'Pending') return 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-orange-400 rounded-full px-2 py-0.5 text-xs';
    return 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400 rounded-full px-2 py-0.5 text-xs';
};
</script>