import { defineStore } from 'pinia'
import { ref } from 'vue'

interface ITab {
  id: number
  text: string
}

export const useTabStore = defineStore(
  'tabs',
  () => {
    const tabs = ref<ITab[]>([])

    const add = (tab: ITab) => {
      if (!tabs.value.find((item) => item.id === tab.id)) {
        tabs.value?.push(tab)
      }
    }

    const remove = (id: number) => {
      tabs.value = tabs.value.filter((item) => item.id !== id)

      // tabs.value.find((_, index) => index === id)
    }

    return { tabs, add, remove }
  },
  {
    persist: true,
  },
)
