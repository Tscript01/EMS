<template>
    <layout-school-layout>
  <div class="grid grid-cols-12 gap-4 md:gap-6">
    <div class="col-span-12">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white/90 mb-6">
        E-Library and Digital Resource Portal
      </h1>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Quick Access Card -->
        <div class="lg:col-span-2">
          <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] space-y-4">
            <div class="flex items-center gap-4">
                <span class="text-4xl text-brand-500">📚</span>
                <h2 class="text-xl font-semibold text-gray-800 dark:text-white/90">Access Digital Curriculum</h2>
            </div>
            <p class="text-gray-600 dark:text-gray-400">
                This portal connects your school directly to the state's centralized E-Library, providing access to approved digital textbooks, research materials, and teaching aids.
            </p>
            <div class="pt-4 flex justify-start">
                <button
                    class="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-theme-sm font-medium text-white shadow-theme-xs transition hover:bg-brand-600"
                >
                    Launch E-Library
                </button>
            </div>
          </div>
        </div>
        
        <!-- Status and Metrics Card -->
        <div class="lg:col-span-1">
          <div class="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-white/[0.03] space-y-4">
            <h2 class="text-lg font-semibold text-gray-800 dark:text-white/90">Usage Status</h2>
            <div class="space-y-3">
                <div>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Last Sync</p>
                    <p class="font-medium text-gray-800 dark:text-white/90">Today, 10:00 AM</p>
                </div>
                <div>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Total Available Titles</p>
                    <p class="font-medium text-gray-800 dark:text-white/90">1,540</p>
                </div>
                <div>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Local Cache Health</p>
                    <p class="font-medium text-success-500">Optimal</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  </layout-school-layout>
</template>

<script setup>
// No script logic needed for this static placeholder UI
</script>