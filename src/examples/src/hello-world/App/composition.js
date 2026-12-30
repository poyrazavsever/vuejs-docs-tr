import { ref } from 'vue'

export default {
  setup() {
    // "ref", bir değer saklayan tepkisel bir veri kaynağıdır.
    // Teknik olarak dizeyi görüntülemek için ref() ile
    // sarmalamamız gerekmez, ancak değeri değiştirmek
    // istediğimizde bunun neden gerekli olduğunu
    // bir sonraki örnekte göreceğiz.
    const message = ref('Merhaba Dünya!')

    return {
      message
    }
  }
}
