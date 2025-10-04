<script setup lang="ts">
import { colors } from '@/constants/colors'
import { useTabStore } from '@/stores/useTabStore'
import { useTodoStore } from '@/stores/useTodoStore'
import { displayPartsToString } from 'typescript'
import { ref, computed, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

const tabStore = useTabStore()
const todoStore = useTodoStore()

const route = useRoute()
const router = useRouter()

const paramsId = computed(() => {
  return Number(route.params.id)
})
const activeTab = ref<number>(0)

const activeTodoColor = computed(() => {
  const id = tabStore.tabs.find((item) => item.id === activeTab.value)?.id
  // if (id == null)
  // return ''

  const todo = todoStore.todos.find((item) => item.id === id)
  if (!todo) return ''

  // return colors[todo.color_id]?.color || '' // если нужен фон
  console.log(colors[todo.color_id]?.hover)
  return colors[todo.color_id]?.active || '' // если нужен hover
})


const underlineStyle = computed(() => ({
  left: `${activeTab.value * 5}rem`,
  display: `${route.params.id ? 'block' : 'none'}`,
  tabsLength: tabStore.tabs.length,
}))

watch(
  () => tabStore.tabs,
  (newTabs, oldTabs) => {
    if (newTabs.length < oldTabs.length) {
      if (!newTabs[activeTab.value]) {
        activeTab.value = Math.max(0, newTabs.length - 1)
        router.push(`/todo/${newTabs[newTabs.length - 1]?.id}`)
      }
    }
  },
  { deep: true },
)

watch(
  paramsId,
  (newId) => {
    const index = tabStore.tabs.findIndex((tab) => tab.id === newId)
    if (index !== -1) {
      activeTab.value = index
    }
  },
  { immediate: true },
)

const hoveredId = ref<number | null>(null)
</script>

<template>
  <div class="w-full">
    <div class="relative flex border-b border-gray-300">
      <RouterLink
        :to="`/todo/${tab.id}`"
        v-for="tab in tabStore.tabs"
        :key="tab.id"
        :class="[
          'w-20 py-1 px-3 text-center cursor-pointer transition flex gap-3 justify-center rounded-t-xl items-center truncate',
          hoveredId === tab.id ? 'bg-red-100' : 'hover:bg-blue-50'
        ]"
      >
        <span>{{ tab.id }}</span>

        <button @mouseenter="hoveredId = tab.id" @mouseleave="hoveredId = null" @click.stop.prevent="tabStore.remove(tab.id)" class="cursor-pointer">x</button>
      </RouterLink>

      <div
        :class="['absolute bottom-0 h-1 transition-all duration-300', activeTodoColor]"
        :style="underlineStyle"
        ></div>
      </div>
      <p>{{ activeTodoColor }}</p>
      class="absolute bottom-0 h-1 bg-blue-500 transition-all duration-300"

    <div class="mt-4">
      <h1>{{}}</h1>
    </div>
  </div>
</template>

<style scoped>
.absolute {
  width: 5rem;
}
</style>
