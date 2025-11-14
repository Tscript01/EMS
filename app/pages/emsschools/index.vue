<template>
    <layout-school-layout>
  <!-- Assuming layout-admin-layout provides the overall structural shell -->
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12 space-y-6">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white/90 mb-4">
        Welcome, Principal Oladeji (Model Primary School Ijero)
      </h1>

      <!-- === 1. SUMMARY CARDS: School Performance Metrics === -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
        <div v-for="card in summaryCards" :key="card.title" 
             class="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
          
          <div class="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
            <span class="text-2xl">{{ card.icon }}</span>
          </div>

          <div class="flex items-end justify-between mt-5">
            <div>
              <span class="text-sm text-gray-500 dark:text-gray-400">{{ card.title }}</span>
              <h4 class="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
                {{ card.value }}
              </h4>
            </div>

            <span
              :class="[card.statusClasses]"
              class="flex items-center gap-1 rounded-full py-0.5 pl-2 pr-2.5 text-sm font-medium"
            >
              <svg
                v-if="card.isPositive !== null"
                class="fill-current"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <!-- Arrow Icon Logic -->
                <path
                  v-if="card.isPositive"
                  fill-rule="evenodd" clip-rule="evenodd"
                  d="M5.56462 1.62393C5.70193 1.47072 5.90135 1.37432 6.12329 1.37432C6.1236 1.37432 6.12391 1.37432 6.12422 1.37432C6.31631 1.37415 6.50845 1.44731 6.65505 1.59381L9.65514 4.5918C9.94814 4.88459 9.94831 5.35947 9.65552 5.65246C9.36273 5.94546 8.88785 5.94562 8.59486 5.65283L6.87329 3.93247L6.87329 10.125C6.87329 10.5392 6.53751 10.875 6.12329 10.875C5.70908 10.875 5.37329 10.5392 5.37329 10.125L5.37329 3.93578L3.65516 5.65282C3.36218 5.94562 2.8873 5.94547 2.5945 5.65248C2.3017 5.35949 2.30185 4.88462 2.59484 4.59182L5.56462 1.62393Z"
                  fill="currentColor"
                />
                <path
                  v-else
                  fill-rule="evenodd" clip-rule="evenodd"
                  d="M5.31462 10.3761C5.45194 10.5293 5.65136 10.6257 5.87329 10.6257C5.8736 10.6257 5.8739 10.6257 5.87421 10.6257C6.0663 10.6259 6.25845 10.5527 6.40505 10.4062L9.40514 7.4082C9.69814 7.11541 9.69831 6.64054 9.40552 6.34754C9.11273 6.05454 8.63785 6.05438 8.34486 6.34717L6.62329 8.06753L6.62329 1.875C6.62329 1.46079 6.28751 1.125 5.87329 1.125C5.45908 1.125 5.12329 1.46079 5.12329 1.875L5.12329 8.06422L3.40516 6.34719C3.11218 6.05439 2.6373 6.05454 2.3445 6.34752C2.0517 6.64051 2.05185 7.11538 2.34484 7.40818L5.31462 10.3761Z"
                  fill="currentColor"
                />
              </svg>
              {{ card.percentage }}%
            </span>
          </div>
        </div>
      </div>
      
      <!-- === 2. OPERATIONAL CHART: Weekly Attendance === -->
      <div class="col-span-12">
        <div
          class="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6"
        >
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-800 dark:text-white/90">
              Weekly Student Attendance vs. Target
            </h3>
            <!-- Placeholder for DropdownMenu component -->
            <div class="relative h-fit text-sm text-gray-500 dark:text-gray-400">
              Last 4 Weeks
            </div>
          </div>
          <div class="max-w-full overflow-x-auto custom-scrollbar">
            <div id="schoolChartOne" class="-ml-5 min-w-[650px] xl:min-w-full pl-2">
              <ClientOnly>
                <VueApexCharts
                  type="area"
                  height="250"
                  :options="chartOptions"
                  :series="series"
                />
              </ClientOnly>
            </div>
          </div>
        </div>
      </div>

      <!-- === 3. RECENT ACTIVITY TABLE: Student/Staff Issues === -->
      <div class="col-span-12">
        <h2 class="text-xl font-semibold text-gray-800 dark:text-white/90 mb-4">
          Recent School Activity
        </h2>
        <div
          class="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
        >
          <div class="max-w-full overflow-x-auto custom-scrollbar">
            <table class="min-w-full">
              <thead>
                <tr class="border-b border-gray-200 dark:border-gray-700">
                  <th class="px-5 py-3 text-left sm:px-6">
                    <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Activity Type</p>
                  </th>
                  <th class="px-5 py-3 text-left sm:px-6">
                    <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Details</p>
                  </th>
                  <th class="px-5 py-3 text-left sm:px-6">
                    <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Date/Time</p>
                  </th>
                  <th class="px-5 py-3 text-left sm:px-6">
                    <p class="font-medium text-gray-500 text-theme-xs dark:text-gray-400">Priority</p>
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
                <tr
                  v-for="(activity, index) in recentActivities"
                  :key="index"
                  class="border-t border-gray-100 dark:border-gray-800"
                >
                  <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                    <p class="font-medium text-gray-800 text-theme-sm dark:text-white/90">
                      {{ activity.type }}
                    </p>
                  </td>
                  <td class="px-5 py-4 sm:px-6">
                    <p class="text-gray-500 text-theme-sm dark:text-gray-400 max-w-xs truncate">{{ activity.details }}</p>
                  </td>
                  <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                    <p class="text-gray-500 text-theme-sm dark:text-gray-400">{{ activity.dateTime }}</p>
                  </td>
                  <td class="px-5 py-4 sm:px-6 whitespace-nowrap">
                    <span
                      :class="getActivityClasses(activity.priority)"
                      class="rounded-full px-2 py-0.5 text-theme-xs font-medium"
                    >
                      {{ activity.priority }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
    </div>
  </div>
    </layout-school-layout>
</template>

<script setup>
import { ref, computed } from 'vue';
// Assuming VueApexCharts is installed and registered globally or via a plugin
import VueApexCharts from 'vue3-apexcharts'; 

// --- 1. SUMMARY CARD DATA ---
const rawMetrics = {
  enrollment: 890,
  capacity: 1000,
  attendance: 0.94, // 94%
  attendanceChange: 0.015, // +1.5%
  absenceRate: 0.04, // 4%
  absenceChange: -0.005, // -0.5% (improvement)
  alerts: 2,
};

const summaryCards = computed(() => {
  const raw = rawMetrics;
  
  const cards = [
    {
      title: 'Total Enrollment',
      icon: '🎓',
      value: `${raw.enrollment}/${raw.capacity}`,
      percentage: Math.round((raw.enrollment / raw.capacity) * 100),
      isPositive: null, // No change metric, just capacity
      statusClasses: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
    },
    {
      title: 'Daily Attendance',
      icon: '🚶',
      value: `${(raw.attendance * 100).toFixed(1)}%`,
      change: raw.attendanceChange,
    },
    {
      title: 'Staff Absence Rate',
      icon: '🤒',
      value: `${(raw.absenceRate * 100).toFixed(1)}%`,
      change: raw.absenceChange * -1, // Absence rate change is inverse (negative change is good)
    },
    {
      title: 'Facility Alerts',
      icon: '⚠️',
      value: `${raw.alerts} Open`,
      percentage: 'View',
      isPositive: null,
      statusClasses: raw.alerts > 0 ? 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' : 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500',
    },
  ];

  return cards.map((card) => {
    // Only process change metrics for cards that track it
    if (card.change !== undefined) {
        const isPositive = card.change >= 0;
        card.isPositive = isPositive;
        card.percentage = Math.abs(card.change * 100).toFixed(1);
        card.statusClasses = isPositive
            ? 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-500'
            : 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500';
    }
    return card;
  });
});

// --- 2. CHART DATA (Weekly Attendance) ---
const series = ref([
  {
    name: 'Actual Attendance',
    data: [780, 810, 850, 820], // Actual count over 4 weeks
  },
  {
    name: 'Target Attendance',
    data: [840, 840, 840, 840], // Consistent target
  },
]);

const chartOptions = ref({
  colors: ['#465fff', '#9CB9FF'], // Brand blue for actual, lighter blue for target
  chart: {
    fontFamily: 'Outfit, sans-serif',
    type: 'area',
    toolbar: { show: false },
  },
  dataLabels: { enabled: false },
  stroke: { curve: 'smooth', width: 2 },
  xaxis: {
    categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    axisBorder: { show: false },
    axisTicks: { show: false },
  },
  yaxis: { title: { text: 'Students Present' } },
  tooltip: {
    y: {
      formatter: function (val) {
        return Math.round(val).toLocaleString() + ' Students';
      },
    },
  },
  legend: {
    show: true,
    position: 'top',
    horizontalAlign: 'right',
  },
});

// --- 3. RECENT ACTIVITY DATA ---
const recentActivities = ref([
    {
        type: 'Student Absence',
        details: 'Class 5A: Student O. Tunde absent without notification (Action Required)',
        dateTime: 'Today, 9:15 AM',
        priority: 'High',
    },
    {
        type: 'Resource Request',
        details: 'Science lab requested restock of Bunsen burner fuel.',
        dateTime: 'Today, 11:30 AM',
        priority: 'Medium',
    },
    {
        type: 'Teacher Leave',
        details: 'Mr. Femi Adekunle submitted sick leave for 3 days.',
        dateTime: 'Yesterday, 3:00 PM',
        priority: 'Low',
    },
    {
        type: 'Facility Issue',
        details: 'Block C roof leak detected after last rain.',
        dateTime: 'Yesterday, 9:00 AM',
        priority: 'High',
    },
]);

const getActivityClasses = (priority) => {
    let base = 'inline-block rounded-full px-2 py-0.5 text-xs font-medium ';
    if (priority === 'High') return base + 'bg-error-50 text-error-700 dark:bg-error-500/15 dark:text-error-500';
    if (priority === 'Medium') return base + 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-400';
    if (priority === 'Low') return base + 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500';
    return base + 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300';
};
</script>