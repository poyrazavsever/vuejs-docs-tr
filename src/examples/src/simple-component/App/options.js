import TodoItem from './TodoItem.vue'

export default {
  components: {
    TodoItem
  },
  data() {
    return {
      groceryList: [
        { id: 0, text: 'Sebze' },
        { id: 1, text: 'Peynir' },
        { id: 2, text: 'İnsanların yemesi gereken başka ne varsa' }
      ]
    }
  }
}
