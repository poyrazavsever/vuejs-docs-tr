import { ref } from 'vue'
import ChildComp from './ChildComp.vue'

export default {
  components: {
    ChildComp
  },
  setup() {
    const childMsg = ref('Alt bileşenden henüz mesaj yok')

    return {
      childMsg
    }
  }
}
