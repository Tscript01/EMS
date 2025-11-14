<template>
  <layout-admin-layout>
    <div class="grid grid-cols-12 gap-4 md:gap-6">
        <div>
            
        </div>
      <div class="col-span-12 space-y-6 xl:col-span-12">
<schools-table/>   
      </div>
      
    </div>
  </layout-admin-layout>
</template>

<script>
definePageMeta({
    middleware: 'auth'
})


</script>
