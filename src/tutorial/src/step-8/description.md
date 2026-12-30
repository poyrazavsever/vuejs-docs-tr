# Hesaplanan Özellikler {#computed-property}

Önceki adımda oluşturduğumuz görev listesini geliştirmeye devam edelim. Artık her görevi tamamlandı olarak işaretleyebilir ve bu işareti kaldırabilirsiniz. Bunun için her görev nesnesine bir `done` özelliği ekledik ve bu özelliği `v-model` ile bir onay kutusuna (checkbox) bağladık:

```vue-html{2}
<li v-for="todo in todos">
  <input type="checkbox" v-model="todo.done">
  ...
</li>
```

Şimdi listeye tamamlanmış görevleri gizleme özelliği ekleyebiliriz. `hideCompleted` durumunu (state) açıp kapatan bir düğmemiz zaten var. Peki bu duruma göre farklı liste elementlerini nasıl render ederiz?

<div class="options-api">

Sırada <a target="_blank" href="/guide/essentials/computed.html">Hesaplanan Özellikler</a> var. `computed` seçeneğiyle değeri diğer özelliklere göre tepkisel olarak hesaplanan bir özellik tanımlayabiliriz:

<div class="sfc">

```js
export default {
  // ...
  computed: {
    filteredTodos() {
      // `this.hideCompleted` değerine göre filtrelenen görevleri döndürün
    }
  }
}
```

</div>
<div class="html">

```js
createApp({
  // ...
  computed: {
    filteredTodos() {
      // `this.hideCompleted` değerine göre filtrelenen görevleri döndürün
    }
  }
})
```

</div>

</div>
<div class="composition-api">

Sırada <a target="_blank" href="/guide/essentials/computed.html">`computed()`</a> var. Bu fonksiyonla bir hesaplanan ref (computed ref) oluşturabiliriz. Ref, `.value` değerini diğer tepkisel veri kaynaklarına göre hesaplar:

<div class="sfc">

```js{8-11}
import { ref, computed } from 'vue'

const hideCompleted = ref(false)
const todos = ref([
  /* ... */
])

const filteredTodos = computed(() => {
  // `todos.value` ve `hideCompleted.value` değerlerine göre
  // filtrelenen görevleri döndürün
})
```

</div>
<div class="html">

```js{10-13}
import { createApp, ref, computed } from 'vue'

createApp({
  setup() {
    const hideCompleted = ref(false)
    const todos = ref([
      /* ... */
    ])

    const filteredTodos = computed(() => {
      // `todos.value` ve `hideCompleted.value` değerlerine göre
      // filtrelenen görevleri döndürün
    })

    return {
      // ...
    }
  }
})
```

</div>

</div>

```diff
- <li v-for="todo in todos">
+ <li v-for="todo in filteredTodos">
```

Hesaplanan özellik (computed property), değerini hesaplarken kullandığı diğer tepkisel durumları bağımlılık olarak izler. Sonucu önbelleğe alır ve bağımlılıkları değiştiğinde otomatik olarak günceller.

Şimdi `filteredTodos` adlı hesaplanan özelliği ekleyip değerini hesaplayan kodu yazmayı deneyin! Kodunuz doğruysa ve tamamlanan görevleri gizleme seçeneği açıksa bir görevi tamamlandı olarak işaretlediğiniz anda o görev de gizlenmelidir.
