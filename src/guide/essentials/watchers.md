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
      answer: 'Sorular genellikle soru işareti içerir. ;-)',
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
        this.answer = 'Hata! API yanıt vermedi. ' + error
      } finally {
        this.loading = false
      }
    }
  }
}
```

```vue-html
<p>
  Evet/hayır sorusu sorun:
  <input v-model="question" :disabled="loading" />
</p>
<p>{{ answer }}</p>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp9VE1zmzAQ/StbXYCpA4fcqJ1O2slM00ObNjnqosBiFMsSlVb+GI9/i485+zfE/l8dwIDbZHKStG939d7TwoZdV1W88MhSNnaZlRVdcY2ryliCHAvhFcGGa4BckAijdg9gkbzV3Qngj0dH0ugUgmDUBYV2S7QpBPfGeiUsTFGjUnKmEJyxHuRxJyySBPnyjFbaGD5dREO9MiKXeppCIZTDU3hbL9vmsBSUlWlHIkl6FlCihRwPO3nckTzspM4RHj0URs+cXBsNL89CHfbH3WFv2+quNNS4/HXaj8CovDtEg1hZwHlaLHWmfI4uDD4H0VkeAJXSxVOk68aJMOqQ7Sstc6TS5K5XI9xaZ3BWOrRtmp68gQmQ9fgP1NoOEwgeSqlnUk/jOA76FLs+Z5gZ7QgsOpiAWApJUCBlZRiURJVLk2SNTpt4SUUiKhlE/2nr7wrbYosufnJGh1F0wnrJkNXPBSFaa+xrlwbW3wSJD3B9dwtroQ97ggXaOeYyhgA+QlM+NC2kFkqtX7Ub/GmG503jud5yPU76sed6TDivlCC8qhPG1VWbfrNASkqxPuxtM7jON4tOW3gsdeUJFhdzk6OacNYNE2eQ5tKJR4X5hLMTJ84gafsnVXfPZnP6WmC7bcPjpOfCRoxcZnQhp425LGWNXM4yM6+kQvuzqq9znPXzw5lQyiy/N7F6REZdPCsxm70Rf3KrOsbZnUWHdoGc9RgJO0Vq4Zv7H7iiM3Bucq/wXfA3OqN8a0md9sXrXKE9y2vY3s7r/47U0wd3syLUrhPVzXj7rXC28Pj1HekD3cv4sntqtv0Lo8qcVQ==)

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
const answer = ref('Sorular genellikle soru işareti içerir. ;-)')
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
      answer.value = 'Hata! API yanıt vermedi. ' + error
    } finally {
      loading.value = false
    }
  }
})
</script>

<template>
  <p>
    Evet/hayır sorusu sorun:
    <input v-model="question" :disabled="loading" />
  </p>
  <p>{{ answer }}</p>
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp9Uz1v2zAQ/StXLpJQRxqyubaLtAjQdGjTJiMXRjrZTGhSPZJyXEO/JWNm793s/K9CoumkQZGJ0Hvv7t59aMPOmiZvPbIxm9iSZOPAovPNjGu5bAw52ABhPYKVcOUCOqjJLCFpPSZcc10abR388midNBqmvTZNkiwyQtsVUsSvDHklCOaoUSl5pxCsIQ/y6UEQOgly94gkKYcPJ9lzEmVEJfX8kKUWymLWFy+Kg6vK7B/IV0LDjaReBLs/v5GkrhB2j0Ltt08P+y1xPcjTaHcEwq51CanG1Y8jZlQVPzKYzmDDNYCs/1HlUpfKV2jT5GOSZUED0WjeCuURpuDIY2DCHI5Ecr2Q+q6X5nkSFI7WMQ1A6JvQwhTESkgHNfbOk4VzjR0XxRqtNvnK1YVoZD+pEPeqTBpiCW1+a41OsywPiqDvoBzGlyKRoey5/Gu3X4QT7+Ds8gLWQu+3DlqkJVYyhwTewxAdM9ZSC6VetPJ6JsP6Dur+6bjuMq4nRbi+Wb/YicNlo4TDWa+YNLOgP2/RFQux3m9puBvrh0ePAz2RuvEO2pOlqVBNOYt75gzGlbTiRmE15ezgiDMoQv6iiXU2m3ixXRfgSXH0wkbM2dLoWs6HcbIxG7rkrDTLRiqk701fznI2jv1zJpQyq68D1p/DKOLlAsu7/+C39r7HOLsktEgtcnbknKA5ukCfX33De/eCXJrKK3yT/InWKB9G0ss+eV0ppBe6we3F8ONLPb+25/cOtY1NxXvuRqHv1uPnN1p/tnuan8Zds+4vQGWCXA==)

### İzleme Kaynağı Türleri {#watch-source-types}

`watch` fonksiyonunun ilk argümanı olarak farklı türlerde tepkisel izleme kaynakları (watch source) kullanabilirsiniz. Bunlar hesaplanan ref'ler (computed ref) de dahil olmak üzere herhangi bir ref, tepkisel bir nesne, bir [getter fonksiyonu](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get#description) veya birden çok kaynak içeren bir dizi olabilir:

```js
const x = ref(0)
const y = ref(0)

// tek bir ref
watch(x, (newX) => {
  console.log(`x: ${newX}`)
})

// getter
watch(
  () => x.value + y.value,
  (sum) => {
    console.log(`x + y toplamı: ${sum}`)
  }
)

// birden çok kaynak içeren dizi
watch([x, () => y.value], ([newX, newY]) => {
  console.log(`x: ${newX}, y: ${newY}`)
})
```

Tepkisel bir nesnenin özelliğini aşağıdaki gibi izleyemeyeceğinizi unutmayın:

```js
const obj = reactive({ count: 0 })

// Bu örnek çalışmaz çünkü watch() fonksiyonuna bir sayı veriyoruz
watch(obj.count, (count) => {
  console.log(`Sayaç: ${count}`)
})
```

Bunun yerine bir getter kullanın:

```js
// bunun yerine bir getter kullanın:
watch(
  () => obj.count,
  (count) => {
    console.log(`Sayaç: ${count}`)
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

Tepkisel durumda yaptığınız bir değişiklik, hem Vue bileşenlerinin güncellenmesini hem de oluşturduğunuz izleyicilerin callback'lerini tetikleyebilir.

Bileşen güncellemelerinde olduğu gibi Vue, yinelenen çağrıları önlemek için oluşturduğunuz izleyicilerin callback'lerini toplu olarak işler (batching). Örneğin izlediğimiz bir dizinin sonuna senkron olarak bin öğe eklersek izleyicinin bin kez çalışmasını muhtemelen istemeyiz.

Varsayılan olarak bir izleyicinin callback'i, varsa üst bileşen güncellemelerinden **sonra** ve izleyicinin bağlı olduğu bileşenin DOM'u güncellenmeden **önce** çağrılır. Dolayısıyla callback içinden bu bileşenin DOM'una erişirseniz DOM'u güncelleme öncesindeki hâliyle görürsünüz.

### Güncelleme Sonrası İzleyiciler {#post-watchers}

İzleyicinin callback'inde, bağlı olduğu bileşenin DOM'una Vue bu DOM'u güncelledikten **sonra** erişmek istiyorsanız `flush: 'post'` seçeneğini belirtmeniz gerekir:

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
