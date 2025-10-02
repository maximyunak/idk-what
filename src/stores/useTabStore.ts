import { defineStore } from 'pinia'
import { ref } from 'vue'

interface ITab {
  id: number
  text: string
  is_active: boolean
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

    return { tabs, add }
  },
  {
    persist: true,
  },
)
