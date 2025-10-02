<script setup lang="ts">
import Sidebar from './components/Sidebar/Sidebar.vue'
import Tabs from './components/Tabs/Tabs.vue'
</script>

<template>
  <div class="h-screen w-screen flex items-center justify-center bg-red-100">
    <div class="h-4/5 w-4/5 rounded-2xl p-5 bg-amber-50 shadow-2xl backdrop:blur-sm flex gap-10">
      <Sidebar />
      <div class="flex flex-col gap-2 w-full h-full">
        <Tabs />
        <RouterView />
      </div>
    </div>
  </div>
</template>

<style scoped></style>
