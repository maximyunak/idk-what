<script setup lang="ts">
import { useTabStore } from '@/stores/useTabStore'
import { ref, computed, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const tabStore = useTabStore()

const route = useRoute()

const paramsId = computed(() => {
  return Number(route.params.id)
})
const activeTab = ref<number>(0)
// console.log('🚀 ~ activeTab:', activeTab.value)

const underlineStyle = computed(() => ({
  left: `${activeTab.value * 5}rem`,
}))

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

const change = (id: number, index: number) => {
  // activeTab.value = id
  activeTab.value = index
}
</script>

<template>
  <div class="w-full">
    <div class="relative flex border-b border-gray-300">
      <RouterLink
        :to="`/todo/${tab.id}`"
        v-for="(tab, index) in tabStore.tabs"
        :key="tab.id"
        class="w-20 py-2 text-center cursor-pointer transition"
        @click="change(tab.id, index)"
      >
        {{ tab.id }} {{ tab.text }}
      </RouterLink>

      <div
        class="absolute bottom-0 h-1 bg-blue-500 transition-all duration-300"
        :style="underlineStyle"
      ></div>
    </div>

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
