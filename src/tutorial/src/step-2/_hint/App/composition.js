import { reactive, ref } from 'vue'

export default {
  setup() {
    const counter = reactive({ count: 0 })
    const message = ref('Merhaba Dünya!')

    return {
      counter,
      message
    }
  }
}
