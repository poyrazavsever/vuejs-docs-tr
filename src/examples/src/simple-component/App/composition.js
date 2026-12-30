import { ref } from 'vue'
import TodoItem from './TodoItem.vue'

export default {
  components: {
    TodoItem
  },
  setup() {
    const groceryList = ref([
      { id: 0, text: 'Sebze' },
      { id: 1, text: 'Peynir' },
      { id: 2, text: 'İnsanların yemesi gereken başka ne varsa' }
    ])

    return {
      groceryList
    }
  }
}
