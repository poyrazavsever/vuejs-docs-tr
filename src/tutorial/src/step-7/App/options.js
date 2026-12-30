// her göreve benzersiz bir id verin
let id = 0

export default {
  data() {
    return {
      newTodo: '',
      todos: [
        { id: id++, text: 'HTML öğren' },
        { id: id++, text: 'JavaScript öğren' },
        { id: id++, text: 'Vue öğren' }
      ]
    }
  },
  methods: {
    addTodo() {
      // ...
      this.newTodo = ''
    },
    removeTodo(todo) {
      // ...
    }
  }
}
