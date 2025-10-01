<script setup lang="ts">
import Sidebar from './components/Sidebar/Sidebar.vue'
</script>

<template>
  <div class="h-screen w-screen flex items-center justify-center bg-red-100">
    <div class="h-4/5 w-4/5 rounded-2xl p-5 bg-white shadow-2xl backdrop:blur-sm flex gap-10">
      <Sidebar />
      <RouterView />
    </div>
  </div>
</template>

<style scoped></style>
