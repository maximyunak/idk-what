<script setup lang="ts">
import { colors } from '@/assets/consts'
import TodoList from '../TodoList/TodoList.vue'
</script>

<template>
  <div class="flex h-full gap-7">
    <div class="w-60 flex flex-col">
      <RouterLink to="/" class="text-3xl font-bold">MyApp</RouterLink>

      <div class="flex gap-3">
        <div
          v-for="color in colors"
          :class="['p-2 rounded-full w-2 h-2 cursor-pointer', color.color, color.hover]"
        ></div>
      </div>

      <h2>some text</h2>
      <div class="w-full my-4 h-px bg-black opacity-20"></div>

      <div class="flex gap-3 flex-col"><TodoList /></div>
    </div>
    <div class="w-px h-full bg-black opacity-20"></div>
  </div>
</template>
