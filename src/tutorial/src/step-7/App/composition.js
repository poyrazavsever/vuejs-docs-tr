import { ref } from 'vue'

export default {
  setup() {
    // her göreve benzersiz bir id verin
    let id = 0

    const newTodo = ref('')
    const todos = ref([
      { id: id++, text: 'HTML öğren' },
      { id: id++, text: 'JavaScript öğren' },
      { id: id++, text: 'Vue öğren' }
    ])

    function addTodo() {
      // ...
      newTodo.value = ''
    }

    function removeTodo(todo) {
      // ...
    }

    return {
      newTodo,
      todos,
      addTodo,
      removeTodo
    }
  }
}
