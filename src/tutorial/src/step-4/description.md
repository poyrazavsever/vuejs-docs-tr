# Olay Dinleyicileri {#event-listeners}

DOM olaylarını `v-on` yönergesiyle (directive) dinleyebiliriz.

```vue-html
<button v-on:click="increment">{{ count }}</button>
```

Sık kullanıldığı için `v-on`'un kısa yazımı da vardır.

```vue-html
<button @click="increment">{{ count }}</button>
```

<div class="options-api">

Burada `increment`, `methods` seçeneğiyle tanımlanan bir fonksiyonu gösterir.

<div class="sfc">

```js{7-12}
export default {
  data() {
    return {
      count: 0
    }
  },
  methods: {
    increment() {
      // bileşenin durumunu güncelle
      this.count++
    }
  }
}
```

</div>
<div class="html">

```js{7-12}
createApp({
  data() {
    return {
      count: 0
    }
  },
  methods: {
    increment() {
      // bileşenin durumunu güncelle
      this.count++
    }
  }
})
```

</div>

Bir metodun içinden `this` ile bileşen örneğine (instance) erişebiliriz. Bileşen örneği, `data` ile tanımlanan veri özelliklerini dışa açar. Bu özellikleri değiştirerek bileşenin durumunu (state) güncelleyebiliriz.

</div>

<div class="composition-api">

<div class="sfc">

Burada `increment`, `<script setup>` içinde tanımlanan bir fonksiyonu gösterir.

```vue{6-9}
<script setup>
import { ref } from 'vue'

const count = ref(0)

function increment() {
  // bileşenin durumunu güncelle
  count.value++
}
</script>
```

</div>

<div class="html">

Burada `increment`, `setup()`'ın döndürdüğü nesnedeki bir metodu gösterir.

```js{$}
setup() {
  const count = ref(0)

  function increment(e) {
    // bileşenin durumunu güncelle
    count.value++
  }

  return {
    count,
    increment
  }
}
```

</div>

Fonksiyonun içinde ref'leri değiştirerek bileşenin durumunu güncelleyebiliriz.

</div>

Olay işleyicilerinde satır içi ifadeler (inline expression) de kullanabilir, değiştiricilerle (modifier) sık yapılan işlemleri sadeleştirebiliriz. Bu ayrıntıları rehberdeki <a target="_blank" href="/guide/essentials/event-handling.html">Olay İşleme</a> sayfasında ele alıyoruz.

Şimdi `increment` <span class="options-api">metodunu</span><span class="composition-api">fonksiyonunu</span> kendiniz yazmayı ve `v-on` ile düğmeye bağlamayı deneyin.
