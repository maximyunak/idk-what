import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { colors } from '@/constants/colors'

interface ITodo {
  id: number
  text: string
  done: boolean
  color_id: number
}

export const useTodoStore = defineStore(
  'todos',
  () => {
    const todos = ref<ITodo[]>([
      {
        id: 1,
        text: 'watch anime',
        done: false,
        color_id: 0,
      },
      {
        id: 2,
        text: 'watch multiki',
        done: false,
        color_id: 1,
      },
      {
        id: 3,
        text: 'watch hentai',
        done: false,
        color_id: 2,
      },
      {
        id: 4,
        text: 'watch gym',
        done: false,
        color_id: 3,
      },
    ])
    const todosWithColor = computed(() =>
      todos.value.map((item) => {
        const colorObj = colors[item.color_id] || { color: '', hover: '' }
        return { ...item, colorClass: colorObj.color, hoverClass: colorObj.hover }
      }),
    )

    return { todos, todosWithColor }
  },
  {
    persist: true,
  },
)
