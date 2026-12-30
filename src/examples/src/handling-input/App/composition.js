import { ref } from 'vue'

export default {
  setup() {
    const message = ref('Merhaba Dünya!')

    function reverseMessage() {
      // Bir ref'in değerine .value özelliği
      // üzerinden erişilir ve değer yine buradan değiştirilir.
      message.value = message.value.split('').reverse().join('')
    }

    function notify() {
      alert('sayfa geçişi engellendi.')
    }

    return {
      message,
      reverseMessage,
      notify
    }
  }
}
