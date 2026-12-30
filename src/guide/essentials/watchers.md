# İzleyiciler {#watchers}

## Temel Örnek {#basic-example}

Hesaplanan özellikler (computed property), türetilmiş değerleri bildirimsel (declarative) olarak hesaplamamızı sağlar. Ancak bazen durum (state) değiştiğinde bir yan etki (side effect) oluşturmamız gerekir. Örneğin DOM'u değiştirmemiz veya asenkron bir işlemin sonucuna göre durumun başka bir kısmını değiştirmemiz gerekebilir.

<div class="options-api">

Options API'de, tepkisel bir özellik her değiştiğinde bir fonksiyon çalıştırmak için [`watch` seçeneğini](/api/options-state#watch) kullanabiliriz:

```js
export default {
  data() {
    return {
      question: '',
      answer: 'Questions usually contain a question mark. ;-)',
      loading: false
    }
  },
  watch: {
    // question her değiştiğinde bu fonksiyon çalışır
    question(newQuestion, oldQuestion) {
      if (newQuestion.includes('?')) {
        this.getAnswer()
      }
    }
  },
  methods: {
    async getAnswer() {
      this.loading = true
      this.answer = 'Thinking...'
      try {
        const res = await fetch('https://yesno.wtf/api')
        this.answer = (await res.json()).answer
      } catch (error) {
        this.answer = 'Error! Could not reach the API. ' + error
      } finally {
        this.loading = false
      }
    }
  }
}
```

```vue-html
<p>
  Ask a yes/no question:
  <input v-model="question" :disabled="loading" />
</p>
<p>{{ answer }}</p>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp9VE1v2zAM/SucLnaw1D70lqUbsiKH7rB1W4++aDYdq5ElTx9xgiD/fbT8lXZFAQO2+Mgn8pH0mW2aJjl4ZCu2trkRjfucKTw22jgosOReOjhnCqDgjseL/hvAoPNGjSeAvx6tE1qtIIqWo5Er26Ih088BteCt51KeINfKcaGAT5FQc7NP4NPNYiaQmhdC7VZQcmlxMF+61yUcWu7yajVmkabQVqjwgGZmzSuudmiX4CphofQqD+ZWSAnGqz5y9I4VtmOuS9CyGA9T3QCihGu3RKhc+gJtHH2JFld+EG5Mdug2QYZ4MSKhgBd11OgqXdipEm5PKoer0Jk2kA66wB044/EF1GtOSPRUCbUnryRJosnFnK4zpC5YR7205M9bLhyUSIrGUeVcY1dpekKrdNK6MuWNiKYKXt8V98FElDxbknGxGLCpZMi7VkGMxmjzv0pz1tvO4QPcay8LULoj5RToKoTN40MCEXyEQDJTl0KFmXpNOqsUxudN+TNFzzqdJp8ODutGcod0Alg34QWwsXsaVtIjVXqe9h5bC9V4B4ebWhco7zI24hmDVSEs/yOxIPOQEFnTnjzt2emS83nYFrhcevM6nRJhS+Ys9aoUu6Av7WqoNWO5rhsh0fxownplbBqhjJEmuv0WbN2UDNtDMRXm+zfsz/bY2TL2SH1Ec8CMTZjjhqaxh7e/v+ORvieQqvaSvN8Bf6HV0veSdG5fvSoo7Su/kO1D3f13SKInuz06VHYsahzzfl0yRj+s+3dKn9O9TW7HPrPLP624lFU=)

`watch` seçeneğinde anahtar olarak parçaları noktalarla ayrılmış bir yol da kullanabilirsiniz:

```js
export default {
  watch: {
    // Not: Yalnızca basit yollar desteklenir. İfade kullanamazsınız.
    'some.nested.key'(newValue) {
      // ...
    }
  }
}
```

</div>

<div class="composition-api">

Composition API'de, tepkisel durumun bir kısmı her değiştiğinde bir callback çalıştırmak için [`watch` fonksiyonunu](/api/reactivity-core#watch) kullanabiliriz:

```vue
<script setup>
import { ref, watch } from 'vue'

const question = ref('')
const answer = ref('Questions usually contain a question mark. ;-)')
const loading = ref(false)

// watch doğrudan bir ref üzerinde çalışır
watch(question, async (newQuestion, oldQuestion) => {
  if (newQuestion.includes('?')) {
    loading.value = true
    answer.value = 'Thinking...'
    try {
      const res = await fetch('https://yesno.wtf/api')
      answer.value = (await res.json()).answer
    } catch (error) {
      answer.value = 'Error! Could not reach the API. ' + error
    } finally {
      loading.value = false
    }
  }
})
</script>

<template>
  <p>
    Ask a yes/no question:
    <input v-model="question" :disabled="loading" />
  </p>
  <p>{{ answer }}</p>
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp9U8Fy0zAQ/ZVFF9tDah96C2mZ0umhHKBAj7oIe52oUSQjyXEyGf87KytyoDC9JPa+p+e3b1cndtd15b5HtmQrV1vZeXDo++6Wa7nrjPVwAovtAgbh6w2M0Fqzg4xOZFxzXRvtPPzq0XlpNNwEbp5lRUKEdgPaVP925jnoXS+UOgKxvJAaxEVjJ+y2hA9XxUVFGdFIvT7LtEI5JIzrqjrbGozdOmikxdqTKqmIQOV6gvOkvQDhjrqGXOOQvCzAqCa9FHBzCyeuAWT7F6uUulZ9gy7PPmZFETmQjJV7oXoke972GJHY+Axkzxupt4FalhRcYHh7TDIQcqA+LTriikFIDy0G59nG+84tq+qITpty8G0lOhmSiedefSaPZ0mnfHFG50VRRkbkj1BPceVorbFzF/+6fQj4O7g3vWpAm6Ao6JzfINw9PZaQwXuYNJJuK/U0z1nxdTLT0M7s8Ec/I3WxquLS0brRi8ddp4RHegNYhR0M/Du3pXFSAJU285osI7aSuus97K92pkF1w1nCOYNlI534qbCh8tkOVasoXkV1+sjplLZ0HGN5Vc1G2IJ5R8Np5XpKlK7J1CJntdl1UqH92k0bzdkyNc8ZRWGGz1MtbMQi1esN1tv/1F/cIdQ4e6LJod0jZzPmhV2jj/DDjy94oOcZpK57Rew3wO/ojOpjJIH2qdcN2f6DN7l9nC47RfTsHg4etUtNpZUeJz5ndPPv32j9Yve6vE6DZuNvu1R2Tg==)

### İzleme Kaynağı Türleri {#watch-source-types}

`watch` fonksiyonunun ilk argümanı olarak farklı türlerde tepkisel izleme kaynakları (watch source) kullanabilirsiniz. Bunlar hesaplanan ref'ler (computed ref) de dahil olmak üzere herhangi bir ref, tepkisel bir nesne, bir [getter fonksiyonu](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get#description) veya birden çok kaynak içeren bir dizi olabilir:

```js
const x = ref(0)
const y = ref(0)

// tek bir ref
watch(x, (newX) => {
  console.log(`x is ${newX}`)
})

// getter
watch(
  () => x.value + y.value,
  (sum) => {
    console.log(`sum of x + y is: ${sum}`)
  }
)

// birden çok kaynak içeren dizi
watch([x, () => y.value], ([newX, newY]) => {
  console.log(`x is ${newX} and y is ${newY}`)
})
```

Tepkisel bir nesnenin özelliğini aşağıdaki gibi izleyemeyeceğinizi unutmayın:

```js
const obj = reactive({ count: 0 })

// Bu örnek çalışmaz çünkü watch() fonksiyonuna bir sayı veriyoruz
watch(obj.count, (count) => {
  console.log(`Count is: ${count}`)
})
```

Bunun yerine bir getter kullanın:

```js
// bunun yerine bir getter kullanın:
watch(
  () => obj.count,
  (count) => {
    console.log(`Count is: ${count}`)
  }
)
```

</div>

## Derin İzleyiciler {#deep-watchers}

<div class="options-api">

`watch` varsayılan olarak yüzeysel izleme (shallow watch) yapar. Callback yalnızca izlenen özelliğe yeni bir değer atandığında çalışır, iç içe özellikler değiştiğinde çalışmaz. Callback'in iç içe özelliklerdeki her değişiklikte çalışmasını istiyorsanız izleyiciyi (watcher) derin izleme yapacak şekilde ayarlamanız gerekir:

```js
export default {
  watch: {
    someObject: {
      handler(newValue, oldValue) {
        // Not: Nesnenin kendisi başka bir nesneyle değiştirilmediği sürece
        // iç içe özellikler değiştiğinde `newValue` ile `oldValue`
        // burada birbirine eşit olur.
      },
      deep: true
    }
  }
}
```

</div>

<div class="composition-api">

`watch()` fonksiyonuna doğrudan tepkisel bir nesne verdiğinizde fonksiyon kendiliğinden bir derin izleyici (deep watcher) oluşturur. İç içe özelliklerdeki her değişiklik callback'i tetikler:

```js
const obj = reactive({ count: 0 })

watch(obj, (newValue, oldValue) => {
  // iç içe özellikler değiştiğinde çalışır
  // Not: `newValue` ile `oldValue` burada eşit olur
  // çünkü ikisi de aynı nesneyi gösterir!
})

obj.count++
```

Tepkisel bir nesne döndüren getter'ın davranışı farklıdır. Bu durumda callback yalnızca getter farklı bir nesne döndürdüğünde çalışır:

```js
watch(
  () => state.someObject,
  () => {
    // yalnızca state.someObject başka bir nesneyle değiştirildiğinde çalışır
  }
)
```

İkinci durumda da `deep` seçeneğini açıkça belirterek derin izleme yapabilirsiniz:

```js
watch(
  () => state.someObject,
  (newValue, oldValue) => {
    // Not: state.someObject başka bir nesneyle *değiştirilmediyse*
    // `newValue` ile `oldValue` burada eşit olur
  },
  { deep: true }
)
```

</div>

Vue 3.5+ sürümlerinde `deep` seçeneğine bir sayı da verebilirsiniz. Bu sayı, Vue'nun bir nesnenin iç içe özelliklerini gezerken en fazla kaç düzey derine ineceğini belirtir.

:::warning Dikkatli Kullanın
Derin izleme, izlenen nesnedeki tüm iç içe özelliklerin gezilmesini gerektirir ve büyük veri yapılarında maliyetli olabilir. Bu özelliği yalnızca gerektiğinde kullanın ve performansa etkisini göz önünde bulundurun.
:::

## Hemen Çalışan İzleyiciler {#eager-watchers}

`watch` varsayılan olarak tembel (lazy) çalışır. İzlenen kaynak değişene kadar callback çağrılmaz. Ancak bazı durumlarda aynı callback'in hemen (eager) çalışmasını isteyebiliriz. Örneğin verileri başlangıçta almak, ardından ilgili durum her değiştiğinde yeniden almak isteyebiliriz.

<div class="options-api">

İzleyiciyi bir `handler` fonksiyonu ve `immediate: true` seçeneği içeren bir nesneyle tanımlayarak callback'inin hemen çalışmasını sağlayabiliriz:

```js
export default {
  // ...
  watch: {
    question: {
      handler(newQuestion) {
        // Bileşen oluşturulur oluşturulmaz bu fonksiyon çalışır.
      },
      // callback'in hemen çalışmasını sağla
      immediate: true
    }
  }
  // ...
}
```

İşleyici fonksiyonu ilk kez `created` yaşam döngüsü kancasının (lifecycle hook) hemen öncesinde çalışır. Vue o ana kadar `data`, `computed` ve `methods` seçeneklerini işlemiş olur, dolayısıyla ilk çağrıda bu özelliklere erişebilirsiniz.

</div>

<div class="composition-api">

`immediate: true` seçeneğini vererek bir izleyicinin callback'inin hemen çalışmasını sağlayabiliriz:

```js
watch(
  source,
  (newValue, oldValue) => {
    // hemen çalışır, ardından `source` değiştiğinde yeniden çalışır
  },
  { immediate: true }
)
```

</div>

## Tek Seferlik İzleyiciler {#once-watchers}

- Yalnızca 3.4+ sürümlerinde desteklenir

İzleyicinin callback'i izlenen kaynak her değiştiğinde çalışır. Kaynak değiştiğinde callback'in yalnızca bir kez çalışmasını istiyorsanız `once: true` seçeneğini kullanın.

<div class="options-api">

```js
export default {
  watch: {
    source: {
      handler(newValue, oldValue) {
        // `source` değiştiğinde yalnızca bir kez çalışır
      },
      once: true
    }
  }
}
```

</div>

<div class="composition-api">

```js
watch(
  source,
  (newValue, oldValue) => {
    // `source` değiştiğinde yalnızca bir kez çalışır
  },
  { once: true }
)
```

</div>

<div class="composition-api">

## `watchEffect()` \*\* {#watcheffect}

İzleyicinin callback'i çoğu zaman izleme kaynağı olarak belirtilen tepkisel durumu kullanır. Örneğin aşağıdaki kod, `todoId` ref'i her değiştiğinde uzaktaki bir kaynağı yüklemek için bir izleyici kullanır:

```js
const todoId = ref(1)
const data = ref(null)

watch(
  todoId,
  async () => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${todoId.value}`
    )
    data.value = await response.json()
  },
  { immediate: true }
)
```

İzleyicinin `todoId`'yi iki kez kullandığına dikkat edin. Önce izleme kaynağı olarak, ardından da callback'in içinde kullanır.

Bu kodu [`watchEffect()`](/api/reactivity-core#watcheffect) ile sadeleştirebiliriz. `watchEffect()`, callback'in tepkisel bağımlılıklarını otomatik olarak takip etmemizi sağlar. Yukarıdaki izleyiciyi şöyle yeniden yazabiliriz:

```js
watchEffect(async () => {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/todos/${todoId.value}`
  )
  data.value = await response.json()
})
```

Burada callback hemen çalışır ve `immediate: true` belirtmemiz gerekmez. Callback çalışırken Vue, hesaplanan özelliklerde olduğu gibi `todoId.value` bağımlılığını otomatik olarak takip eder. `todoId.value` her değiştiğinde callback yeniden çalışır. `watchEffect()` ile `todoId`'yi kaynak değeri olarak açıkça vermemiz artık gerekmez.

`watchEffect()` ile tepkisel veri almanın nasıl çalıştığını [bu örnekte](/examples/#fetching-data) görebilirsiniz.

Bu örneklerdeki gibi yalnızca bir bağımlılık olduğunda `watchEffect()` kullanmanın yararı görece azdır. Ancak birden fazla bağımlılığı olan izleyicilerde `watchEffect()` kullanmak, bağımlılık listesini elle güncel tutma gereğini ortadan kaldırır. Ayrıca iç içe bir veri yapısında birkaç özelliği izlemeniz gerekiyorsa `watchEffect()` derin izleyiciden daha verimli olabilir. Çünkü tüm özellikleri özyinelemeli olarak takip etmek yerine yalnızca callback'te kullanılan özellikleri takip eder.

:::tip
`watchEffect` bağımlılıkları yalnızca **senkron** çalışırken takip eder. Asenkron bir callback ile kullandığınızda yalnızca ilk `await` adımından önce erişilen özellikleri takip eder.
:::

### `watch` ve `watchEffect` Karşılaştırması {#watch-vs-watcheffect}

Hem `watch` hem de `watchEffect` tepkisel olarak yan etki oluşturmamızı sağlar. Aralarındaki temel fark, tepkisel bağımlılıkları nasıl takip ettikleridir:

- `watch` yalnızca açıkça izlemeye aldığımız kaynağı takip eder. Callback içinde erişilen değerleri takip etmez. Ayrıca callback yalnızca kaynak gerçekten değiştiğinde çalışır. `watch`, bağımlılık takibini (dependency tracking) yan etkiden ayırır. Böylece callback'in ne zaman çalışacağını daha ayrıntılı biçimde belirleyebiliriz.

- `watchEffect` ise bağımlılık takibini ve yan etkiyi aynı aşamada birleştirir. Senkron çalışması sırasında erişilen her tepkisel özelliği otomatik olarak takip eder. Bu yaklaşım daha pratiktir ve genellikle daha kısa kod yazmamızı sağlar, ancak tepkisel bağımlılıklar daha az belirgin olur.

</div>

## Yan Etkileri Temizleme {#side-effect-cleanup}

Bazen bir izleyicide asenkron istek göndermek gibi yan etkiler oluşturabiliriz:

<div class="composition-api">

```js
watch(id, (newId) => {
  fetch(`/api/${newId}`).then(() => {
    // callback mantığı
  })
})
```

</div>
<div class="options-api">

```js
export default {
  watch: {
    id(newId) {
      fetch(`/api/${newId}`).then(() => {
        // callback mantığı
      })
    }
  }
}
```

</div>

Peki `id` istek tamamlanmadan önce değişirse ne olur? Önceki istek tamamlandığında kimlik değeri artık güncel olmasa da callback bu değerle çalışır. İdeal olarak `id` yeni bir değer aldığında güncelliğini yitiren isteği iptal edebilmek isteriz.

[`onWatcherCleanup()`](/api/reactivity-core#onwatchercleanup) <sup class="vt-badge" data-text="3.5+" /> API'siyle bir temizleme fonksiyonu (cleanup function) kaydedebiliriz. Vue bu fonksiyonu izleyici geçersiz kılındığında, izleyici yeniden çalışmadan hemen önce çağırır:

<div class="composition-api">

```js {10-13}
import { watch, onWatcherCleanup } from 'vue'

watch(id, (newId) => {
  const controller = new AbortController()

  fetch(`/api/${newId}`, { signal: controller.signal }).then(() => {
    // callback mantığı
  })

  onWatcherCleanup(() => {
    // güncelliğini yitiren isteği iptal et
    controller.abort()
  })
})
```

</div>
<div class="options-api">

```js {12-15}
import { onWatcherCleanup } from 'vue'

export default {
  watch: {
    id(newId) {
      const controller = new AbortController()

      fetch(`/api/${newId}`, { signal: controller.signal }).then(() => {
        // callback mantığı
      })

      onWatcherCleanup(() => {
        // güncelliğini yitiren isteği iptal et
        controller.abort()
      })
    }
  }
}
```

</div>

`onWatcherCleanup` yalnızca Vue 3.5+ sürümlerinde desteklenir. Bu API'yi, `watchEffect` etki fonksiyonunun (effect function) veya `watch` callback'inin senkron çalışması sırasında çağırmanız gerekir. Asenkron bir fonksiyonda `await` deyiminden sonra çağıramazsınız.

Alternatif olarak, `onCleanup` fonksiyonu izleyici callback'lerine üçüncü argüman olarak<span class="composition-api"> ve `watchEffect` etki fonksiyonuna ilk argüman olarak</span> verilir:

<div class="composition-api">

```js
watch(id, (newId, oldId, onCleanup) => {
  // ...
  onCleanup(() => {
    // temizleme mantığı
  })
})

watchEffect((onCleanup) => {
  // ...
  onCleanup(() => {
    // temizleme mantığı
  })
})
```

</div>
<div class="options-api">

```js
export default {
  watch: {
    id(newId, oldId, onCleanup) {
      // ...
      onCleanup(() => {
        // temizleme mantığı
      })
    }
  }
}
```

</div>

Argüman olarak verilen `onCleanup`, izleyici örneğine (instance) bağlıdır. Bu nedenle `onWatcherCleanup` için geçerli olan senkron çağrı kısıtlaması `onCleanup` için geçerli değildir.

## Callback'lerin Çalışma Zamanlaması {#callback-flush-timing}

Tepkisel durumu değiştirdiğinizde hem Vue bileşenlerinin güncellenmesini hem de oluşturduğunuz izleyicilerin callback'lerini tetikleyebilirsiniz.

Bileşen güncellemelerinde olduğu gibi Vue, yinelenen çağrıları önlemek için oluşturduğunuz izleyicilerin callback'lerini toplu olarak işler (batching). Örneğin izlediğimiz bir dizinin sonuna senkron olarak bin öğe eklersek izleyicinin bin kez çalışmasını muhtemelen istemeyiz.

Varsayılan olarak bir izleyicinin callback'i, varsa üst bileşen güncellemelerinden **sonra** ve izleyicinin bağlı olduğu bileşenin DOM'u güncellenmeden **önce** çağrılır. Dolayısıyla callback içinden bu bileşenin DOM'una erişirseniz DOM'u güncelleme öncesindeki hâliyle görürsünüz.

### Güncelleme Sonrası İzleyiciler {#post-watchers}

Vue, izleyicinin bağlı olduğu bileşenin DOM'unu güncelledikten **sonra** izleyicinin callback'i içinden bu DOM'a erişmek istiyorsanız `flush: 'post'` seçeneğini belirtmeniz gerekir:

<div class="options-api">

```js{6}
export default {
  // ...
  watch: {
    key: {
      handler() {},
      flush: 'post'
    }
  }
}
```

</div>

<div class="composition-api">

```js{2,6}
watch(source, callback, {
  flush: 'post'
})

watchEffect(callback, {
  flush: 'post'
})
```

Güncelleme sonrasında çalışan `watchEffect()` için kullanımı kolaylaştıran `watchPostEffect()` takma adı da vardır:

```js
import { watchPostEffect } from 'vue'

watchPostEffect(() => {
  /* Vue güncellemelerinden sonra çalışır */
})
```

</div>

### Senkron İzleyiciler {#sync-watchers}

Vue'nun yönettiği güncellemelerden önce senkron olarak çalışan bir izleyici de oluşturabilirsiniz:

<div class="options-api">

```js{6}
export default {
  // ...
  watch: {
    key: {
      handler() {},
      flush: 'sync'
    }
  }
}
```

</div>

<div class="composition-api">

```js{2,6}
watch(source, callback, {
  flush: 'sync'
})

watchEffect(callback, {
  flush: 'sync'
})
```

Senkron çalışan `watchEffect()` için kullanımı kolaylaştıran `watchSyncEffect()` takma adı da vardır:

```js
import { watchSyncEffect } from 'vue'

watchSyncEffect(() => {
  /* tepkisel veri değiştiğinde senkron olarak çalışır */
})
```

</div>

:::warning Dikkatli Kullanın
Vue, senkron izleyicileri toplu olarak işlemez. Tepkisel bir değişiklik algıladığı her seferde bu izleyicileri çalıştırır. Basit boolean değerleri izlemek için bunları kullanabilirsiniz, ancak diziler gibi senkron olarak defalarca değişebilecek veri kaynaklarında kullanmaktan kaçının.
:::

<div class="options-api">

## `this.$watch()` \* {#this-watch}

[`$watch()` örnek metodunu](/api/component-instance#watch) kullanarak buyurgan (imperative) biçimde de izleyici oluşturabilirsiniz:

```js
export default {
  created() {
    this.$watch('question', (newQuestion) => {
      // ...
    })
  }
}
```

Bu metot, bir izleyiciyi koşula bağlı olarak kurmanız veya bir değeri yalnızca kullanıcı etkileşimine yanıt olarak izlemeniz gerektiğinde işe yarar. İzleyiciyi erkenden durdurmanızı da sağlar.

</div>

## İzleyiciyi Durdurma {#stopping-a-watcher}

<div class="options-api">

Vue, `watch` seçeneğiyle veya `$watch()` örnek metoduyla tanımladığınız izleyicileri, bağlı oldukları bileşeni unmount ettiğinde otomatik olarak durdurur. Bu yüzden çoğu durumda izleyiciyi kendiniz durdurmanız gerekmez.

Nadiren de olsa bir izleyiciyi, bağlı olduğu bileşen unmount edilmeden önce durdurmanız gerekebilir. `$watch()` API'si bunun için bir fonksiyon döndürür:

```js
const unwatch = this.$watch('foo', callback)

// ...izleyiciye artık gerek kalmadığında:
unwatch()
```

</div>

<div class="composition-api">

`setup()` veya `<script setup>` içinde senkron olarak tanımladığınız izleyiciler, onları oluşturan bileşenin örneğine bağlanır. Vue bu bileşeni unmount ettiğinde izleyicileri otomatik olarak durdurur. Çoğu durumda izleyiciyi kendiniz durdurmanız gerekmez.

Burada izleyiciyi **senkron olarak** oluşturmanız gerekir. İzleyiciyi asenkron bir callback içinde oluşturursanız izleyici, onu oluşturan bileşene bağlanmaz. Bellek sızıntılarını (memory leak) önlemek için izleyiciyi elle durdurmanız gerekir. Aşağıdaki örnekte bu iki durum gösterilir:

```vue
<script setup>
import { watchEffect } from 'vue'

// Vue bu izleyiciyi otomatik olarak durdurur
watchEffect(() => {})

// ...bu izleyiciyi ise durdurmaz!
setTimeout(() => {
  watchEffect(() => {})
}, 100)
</script>
```

Bir izleyiciyi elle durdurmak için döndürülen fonksiyonu kullanın. Bunu hem `watch` hem de `watchEffect` ile yapabilirsiniz:

```js
const unwatch = watchEffect(() => {})

// ...daha sonra, izleyiciye artık gerek kalmadığında
unwatch()
```

İzleyicileri asenkron olarak oluşturmanız nadiren gerekir. Mümkün olduğunda izleyiciyi senkron olarak oluşturmayı tercih edin. Asenkron olarak alınacak verileri beklemeniz gerekiyorsa bunun yerine izleme mantığını bir koşula bağlayabilirsiniz:

```js
// asenkron olarak yüklenecek veri
const data = ref(null)

watchEffect(() => {
  if (data.value) {
    // veri yüklendiğinde bir işlem yap
  }
})
```

</div>
