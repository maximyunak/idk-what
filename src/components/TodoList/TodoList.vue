<script setup lang="ts">
import { useTodoStore } from '@/stores/useTodoStore'
import { RouterLink } from 'vue-router'

const todo = useTodoStore()
</script>

<template>
  <RouterLink
    :to="`/todo/${item.id}`"
    v-for="item in todo.todosWithColor"
    :key="item.id"
    :class="['p-2 rounded-xl cursor-pointer transition-colors', item.colorClass, item.hoverClass]"
  >
    <h1>{{ item.text }}</h1>
  </RouterLink>
</template>
