<template>
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12 xl:col-span-12">
      <div
        class="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] sm:p-6"
      >
        <div class="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-6 pb-4 border-b border-gray-100 dark:border-gray-800">
          <h1 class="text-xl font-semibold text-gray-800 dark:text-white/90">
            System Notifications ({{ unreadCount }} Unread)
          </h1>
          
          <div class="flex gap-3">
            <!-- Filter Dropdown Placeholder (For Status/Type) -->
            <select
              v-model="filterStatus"
              class="h-10 rounded-lg border border-gray-300 bg-white px-4 text-sm text-gray-700 shadow-theme-xs focus:border-brand-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:focus:border-brand-800"
            >
              <option value="All">Show All</option>
              <option value="Unread">Unread Only</option>
              <option value="Alert">Alerts</option>
              <option value="Update">Updates</option>
            </select>

            <!-- Mark All Read Button -->
            <button
              @click="markAllAsRead"
              :disabled="unreadCount === 0"
              class="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-2.5 text-theme-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600 disabled:opacity-50"
            >
              Mark All Read
            </button>
          </div>
        </div>

        <!-- Notification List -->
        <div class="space-y-4">
          <div v-if="filteredNotifications.length === 0" class="p-8 text-center text-gray-500 dark:text-gray-400 border border-dashed rounded-lg">
            No notifications match the current filter.
          </div>
          
          <div
            v-for="notification in filteredNotifications"
            :key="notification.id"
            :class="{
              'bg-gray-50 dark:bg-white/[0.05]': !notification.read,
              'bg-white dark:bg-white/[0.03] opacity-80': notification.read,
            }"
            class="p-4 rounded-lg border border-gray-100 dark:border-gray-800 flex items-start gap-4 transition-all duration-200"
          >
            <!-- Icon/Status Indicator -->
            <div 
              :class="getIconClasses(notification.type)"
              class="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white"
            >
              <span class="text-lg">{{ getIconEmoji(notification.type) }}</span>
            </div>
            
            <!-- Content -->
            <div class="flex-grow">
              <div class="flex justify-between items-center mb-1">
                <p 
                  :class="{'font-semibold text-gray-900 dark:text-white': !notification.read}"
                  class="text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  {{ notification.title }}
                </p>
                <span class="text-xs text-gray-400 dark:text-gray-500 flex-shrink-0">
                  {{ notification.time }}
                </span>
              </div>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ notification.message }}
              </p>
            </div>
            
            <!-- Actions/Read Status -->
            <div class="flex-shrink-0 pt-1">
              <button 
                v-if="!notification.read"
                @click="markAsRead(notification.id)"
                title="Mark as Read"
                class="text-xs text-brand-500 hover:text-brand-600 font-medium"
              >
                Mark Read
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// --- Mock EMS Notifications Data ---
const notifications = ref([
  {
    id: 1,
    title: 'High Priority Alert: Enrollment Cap Reached',
    message: 'Govt. Secondary School Ado has reached 98% of its enrollment capacity. Review required.',
    type: 'Alert',
    read: false,
    time: '2 hours ago',
  },
  {
    id: 2,
    title: 'Report Approved: Q4 Facility Audit',
    message: 'The facility audit report for Model Primary School Ijero has been approved by the Director of Planning.',
    type: 'Update',
    read: false,
    time: '1 day ago',
  },
  {
    id: 3,
    title: 'New Staff Enrollment',
    message: 'A new full-time teacher, Mr. Bayo Ojo, has been successfully enrolled and assigned to St. Peter\'s Primary School.',
    type: 'Update',
    read: true,
    time: '3 days ago',
  },
  {
    id: 4,
    title: 'Scheduled Maintenance Notice',
    message: 'The EMS portal will undergo maintenance on Saturday from 10 PM - 2 AM. Expect downtime.',
    type: 'System',
    read: false,
    time: '5 days ago',
  },
  {
    id: 5,
    title: 'Needs Revision: Annual Budget Request',
    message: 'The budget request submitted by Technical College Ikere requires revision. See details in the reports section.',
    type: 'Alert',
    read: true,
    time: '1 week ago',
  },
]);

// --- Filtering State ---
const filterStatus = ref('All');

// --- Computed Properties ---

const unreadCount = computed(() => {
  return notifications.value.filter(n => !n.read).length;
});

const filteredNotifications = computed(() => {
  return notifications.value.filter(n => {
    // Filter by Read/Unread status
    if (filterStatus.value === 'Unread' && n.read) {
      return false;
    }
    
    // Filter by Type (Alert/Update)
    if (filterStatus.value === 'Alert' && n.type !== 'Alert') {
      return false;
    }
    if (filterStatus.value === 'Update' && n.type !== 'Update') {
      return false;
    }
    
    return true;
  }).sort((a, b) => {
    // Prioritize unread notifications at the top
    if (a.read === b.read) return b.id - a.id; // Secondary sort by ID (newest first)
    return a.read ? 1 : -1;
  });
});


// --- Methods ---

const markAsRead = (id) => {
  const notification = notifications.value.find(n => n.id === id);
  if (notification) {
    notification.read = true;
  }
};

const markAllAsRead = () => {
  notifications.value.forEach(n => {
    n.read = true;
  });
};

const getIconClasses = (type) => {
  if (type === 'Alert') return 'bg-error-500';
  if (type === 'Update') return 'bg-success-500';
  if (type === 'System') return 'bg-brand-500';
  return 'bg-gray-500';
};

const getIconEmoji = (type) => {
  if (type === 'Alert') return '🚨';
  if (type === 'Update') return '✅';
  if (type === 'System') return '⚙️';
  return '💬';
};
</script>