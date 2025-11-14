<template>
  <aside
    :class="[
      ' fixed  mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-99999 border-r border-gray-200',
      {
        'lg:w-[290px]': isExpanded || isMobileOpen || isHovered,
        'lg:w-[90px]': !isExpanded && !isHovered,
        'translate-x-0 w-[290px]': isMobileOpen,
        '-translate-x-full': !isMobileOpen,
        'lg:translate-x-0': true,
      },
    ]"
    @mouseenter="!isExpanded && (isHovered = true)"
    @mouseleave="isHovered = false"
  >
    <div
      :class="[
        'py-8 flex',
        !isExpanded && !isHovered ? 'lg:justify-start' : 'justify-start',
      ]"
    >
      <NuxtLink to="/schooldashboard" class="flex items-center gap-2">
        <img
          class=""
          src="/images/logo/ekitilogo1.png"
          alt="Logo"
          width="60"
          height="40"
        />
        <p class="text-brand-500 dark:text-white text-2xl tracking-widest font-extrabold">EDMS</p>
      </NuxtLink>
    </div>
    <div
      class="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar"
    >
      <nav class="mb-6">
        <div class="flex flex-col gap-8">
          <div v-for="(menuGroup, groupIndex) in menuGroups" :key="groupIndex">
            <h2
              :class="[
                'mb-4 text-xs uppercase flex leading-[20px] text-gray-400',
                !isExpanded && !isHovered
                  ? 'lg:justify-center'
                  : 'justify-start',
              ]"
            >
              <!-- Group Title Hidden when collapsed -->
            </h2>
            <ul class="flex flex-col gap-4">
              <li v-for="(item, index) in menuGroup.items" :key="item.name">
                <button
                  v-if="item.subItems"
                  @click="toggleSubmenu(groupIndex, index)"
                  :class="[
                    'menu-item group w-full',
                    {
                      'menu-item-active': isSubmenuOpen(groupIndex, index),
                      'menu-item-inactive': !isSubmenuOpen(groupIndex, index),
                    },
                    !isExpanded && !isHovered
                      ? 'lg:justify-center'
                      : 'lg:justify-start',
                  ]"
                >
                  <span
                    :class="[
                      isSubmenuOpen(groupIndex, index)
                        ? 'menu-item-icon-active'
                        : 'menu-item-icon-inactive',
                    ]"
                  >
                    <component :is="item.icon" />
                  </span>
                  <span
                    v-if="isExpanded || isHovered || isMobileOpen"
                    class="menu-item-text"
                    >{{ item.name }}</span
                  >
                  <ChevronDownIcon
                    v-if="isExpanded || isHovered || isMobileOpen"
                    :class="[
                      'ml-auto w-5 h-5 transition-transform duration-200',
                      {
                        'rotate-180 text-brand-500': isSubmenuOpen(
                          groupIndex,
                          index
                        ),
                      },
                    ]"
                  />
                </button>
                <NuxtLink
                  v-else-if="item.path"
                  :to="item.path"
                  :class="[
                    'menu-item group',
                    {
                      'menu-item-active': isActive(item.path),
                      'menu-item-inactive': !isActive(item.path),
                    },
                  ]"
                >
                  <span
                    :class="[
                      isActive(item.path)
                        ? 'menu-item-icon-active'
                        : 'menu-item-icon-inactive',
                    ]"
                  >
                    <component :is="item.icon" />
                  </span>
                  <span
                    v-if="isExpanded || isHovered || isMobileOpen"
                    class="menu-item-text"
                    >{{ item.name }}</span
                  >
                </NuxtLink>
                <transition
                  @enter="startTransition"
                  @after-enter="endTransition"
                  @before-leave="startTransition"
                  @after-leave="endTransition"
                >
                  <div
                    v-show="
                      isSubmenuOpen(groupIndex, index) &&
                      (isExpanded || isHovered || isMobileOpen)
                    "
                  >
                    <ul class="mt-2 space-y-1 ml-9">
                      <li v-for="subItem in item.subItems" :key="subItem.name">
                        <NuxtLink
                          :to="subItem.path"
                          :class="[
                            'menu-dropdown-item',
                            {
                              'menu-dropdown-item-active': isActive(
                                subItem.path
                              ),
                              'menu-dropdown-item-inactive': !isActive(
                                subItem.path
                              ),
                            },
                          ]"
                        >
                          {{ subItem.name }}
                          <span class="flex items-center gap-1 ml-auto">
                            </span>
                        </NuxtLink>
                      </li>
                    </ul>
                  </div>
                </transition>
              </li>
            </ul>
          </div>

          <button class=" mt-8  text-center items-center" @click="handleLogout">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-log-out">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Logout
          </button>
        </div>
      </nav>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed } from "vue";
import { useCookie, navigateTo } from '#app';
const route = useRoute();


// --- Local State (Simulating Composables) ---
const isExpanded = ref(true);
const isMobileOpen = ref(false);
const isHovered = ref(false);
const openSubmenu = ref(null); 

// --- Icon Imports (Assuming these are auto-imported or defined in @/icons) ---
import {
  GridIcon,
  CalenderIcon,
  UserCircleIcon,
  TableIcon,
  ListIcon,
  ChevronDownIcon,
  PageIcon,
} from "@/icons";

// --- School Administrator Menu ---
const menuGroups = [
  {
    title: "School Operations",
    items: [
      {
        icon: GridIcon,
        name: "Dashboard",
        path: "/emsschools", // School Dashboard Entry Point
      },
      {
        icon: UserCircleIcon,
        name: "Students",
        subItems: [
          { name: "Student List", path: "/emsschools/students/studentslist", pro: false }, 
          { name: "Enroll Student", path: "/emsschools/students/enrollstudent", pro: false }
        ],
      },
      {
        icon: CalenderIcon,
        name: "Staff Management",
        subItems: [
          { name: "Staff Directory", path: "/emsschools/staffs", pro: false },
          { name: "Attendance/Leave", path: "/emsschools/staffs/attendance", pro: false }
        ],
      },
      {
        name: "Academic Records",
        icon: ListIcon,
        subItems: [
          { name: "Results Entry", path: "/emsschools/academics/result", pro: false },
          { name: "Report Cards", path: "/schooldashboard/academics/reports", pro: false }
        ],
      },
      {
        name: "Resources & Assets",
        icon: TableIcon,
        path:'/emsschools/resources'
      },
      {
        name: "E-Library Access",
        icon: PageIcon,
        path:'/emsschools/elibrary'
      },
      {
        name: "Notifications",
        icon: TableIcon,
        path:'/emsschools/notifications'
      },
    ],
  },
];

const isActive = (path) => route.path === path;

const toggleSubmenu = (groupIndex, itemIndex) => {
  const key = `${groupIndex}-${itemIndex}`;
  openSubmenu.value = openSubmenu.value === key ? null : key;
};

const isAnySubmenuRouteActive = computed(() => {
  return menuGroups.some((group) =>
    group.items.some(
      (item) =>
        item.subItems && item.subItems.some((subItem) => isActive(subItem.path))
    )
  );
});

const isSubmenuOpen = (groupIndex, itemIndex) => {
  const key = `${groupIndex}-${itemIndex}`;
  return (
    openSubmenu.value === key ||
    (isAnySubmenuRouteActive.value &&
      menuGroups[groupIndex].items[itemIndex].subItems?.some((subItem) =>
        isActive(subItem.path)
      ))
  );
};

const startTransition = (el) => {
  el.style.height = "auto";
  const height = el.scrollHeight;
  el.style.height = "0px";
  el.offsetHeight; 
  el.style.height = height + "px";
};

const endTransition = (el) => {
  el.style.height = "";
};

const handleLogout = async () => {
  const tokenCookie = useCookie('auth_token');
  tokenCookie.value = null;
  // Redirect to signin page after clearing the token
  await navigateTo('/signin', { replace: true });
};
</script>