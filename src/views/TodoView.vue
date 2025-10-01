<script setup lang="ts">
import { useTodoStore } from '@/stores/useTodoStore'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const todos = useTodoStore()

const todo = computed(() => {
  const todoId = Number(route.params.id)

  return todos.todosWithColor.find((t) => t.id === todoId)
})
</script>

<template>
  <h1>{{ todo?.text }}</h1>
</template>
