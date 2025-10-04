<script setup lang="ts">
import { useTabStore } from '@/stores/useTabStore'
import { useTodoStore } from '@/stores/useTodoStore'
import { RouterLink } from 'vue-router'

const todo = useTodoStore()
const tabStore = useTabStore()

const handleAddTab = (id: number, text: string) => {
  tabStore.add({ id, text })
}
</script>

<template>
  <RouterLink
    @click="handleAddTab(item.id, item.text)"
    :to="`/todo/${item.id}`"
    v-for="item in todo.todosWithColor"
    :key="item.id"
    :class="['p-2 rounded-xl cursor-pointer transition-colors', item.colorClass, item.hoverClass]"
  >
    <h1>{{ item.id }}. {{ item.text }}</h1>
  </RouterLink>
</template>
