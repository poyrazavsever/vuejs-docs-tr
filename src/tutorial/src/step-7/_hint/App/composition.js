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
      todos.value.push({ id: id++, text: newTodo.value })
      newTodo.value = ''
    }

    function removeTodo(todo) {
      todos.value = todos.value.filter((t) => t !== todo)
    }

    return {
      newTodo,
      todos,
      addTodo,
      removeTodo
    }
  }
}
