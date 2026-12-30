# Hesaplanan Özellikler {#computed-properties}

<div class="options-api">
  <VueSchoolLink href="https://vueschool.io/lessons/computed-properties-in-vue-3" title="Ücretsiz Vue.js Hesaplanan Özellikler Dersi"/>
</div>

<div class="composition-api">
  <VueSchoolLink href="https://vueschool.io/lessons/vue-fundamentals-capi-computed-properties-in-vue-with-the-composition-api" title="Ücretsiz Vue.js Hesaplanan Özellikler Dersi"/>
</div>

## Temel Örnek {#basic-example}

Şablon içindeki ifadeler çok kullanışlıdır, ancak basit işlemler için tasarlanmıştır. Şablonlarda çok fazla işlem yaparsanız şablonlar kalabalıklaşabilir ve bakımları zorlaşabilir. Örneğin, içinde bir dizi bulunan bir nesnemiz olsun:

<div class="options-api">

```js
export default {
  data() {
    return {
      author: {
        name: 'John Doe',
        books: [
          'Vue 2 - Advanced Guide',
          'Vue 3 - Basic Guide',
          'Vue 4 - The Mystery'
        ]
      }
    }
  }
}
```

</div>
<div class="composition-api">

```js
const author = reactive({
  name: 'John Doe',
  books: [
    'Vue 2 - Advanced Guide',
    'Vue 3 - Basic Guide',
    'Vue 4 - The Mystery'
  ]
})
```

</div>

`author` nesnesindeki yazarın daha önce kitap yayımlayıp yayımlamadığına göre farklı mesajlar göstermek istiyoruz:

```vue-html
<p>Has published books:</p>
<span>{{ author.books.length > 0 ? 'Yes' : 'No' }}</span>
```

Şablon bu hâliyle biraz kalabalıklaşmaya başlar. `author.books` değerine bağlı bir hesaplama yaptığını anlamak için bir an durup bakmamız gerekir. Daha da önemlisi, bu hesaplamaya şablonda birden fazla yerde ihtiyaç duyarsak muhtemelen aynı ifadeyi tekrar yazmak istemeyiz.

Bu yüzden tepkisel veri kullanan karmaşık işlemlerde **hesaplanan özellik** (computed property) kullanmanızı öneririz. Aşağıda aynı örneği bu yaklaşımla yeniden düzenledik:

<div class="options-api">

```js
export default {
  data() {
    return {
      author: {
        name: 'John Doe',
        books: [
          'Vue 2 - Advanced Guide',
          'Vue 3 - Basic Guide',
          'Vue 4 - The Mystery'
        ]
      }
    }
  },
  computed: {
    // hesaplanan özelliğin getter'ı
    publishedBooksMessage() {
      // `this`, bileşen örneğini ifade eder
      return this.author.books.length > 0 ? 'Yes' : 'No'
    }
  }
}
```

```vue-html
<p>Has published books:</p>
<span>{{ publishedBooksMessage }}</span>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqFkN1KxDAQhV/l0JsqaFfUq1IquwiKsF6JINaLbDNui20S8rO4lL676c82eCFCIDOZMzkzXxetlUoOjqI0ykypa2XzQtC3ktqC0ydzjUVXCIAzy87OpxjQZJ0WpwxgzlZSp+EBEKylFPGTrATuJcUXobST8sukeA8vQPzqCNe4xJofmCiJ48HV/FfbLLrxog0zdfmn4tYrXirC9mgs6WMcBB+nsJ+C8erHH0rZKmeJL0sot2tqUxHfDONuyRi2p4BggWCr2iQTgGTcLGlI7G2FHFe4Q/xGJoYn8SznQSbTQviTrRboPrHUqoZZ8hmQqfyRmTDFTC1bqalsFBN5183o/3NG33uvoWUwXYyi/gdTEpwK)

Burada `publishedBooksMessage` adlı bir hesaplanan özellik tanımladık.

Uygulamanın `data` seçeneğindeki `books` dizisinin değerini değiştirmeyi deneyin. `publishedBooksMessage` değerinin de buna göre değiştiğini göreceksiniz.

Hesaplanan özellikleri de şablonlardaki veri bağlamalarında normal özellikler gibi kullanabilirsiniz. Vue, `this.publishedBooksMessage` özelliğinin `this.author.books` değerine bağlı olduğunu bilir. Bu yüzden `this.author.books` değiştiğinde `this.publishedBooksMessage` özelliğine bağlı tüm bağlamaları günceller.

Ayrıca [Hesaplanan Özelliklere Tür Verme](/guide/typescript/options-api#typing-computed-properties) <sup class="vt-badge ts" /> bölümüne bakın.

</div>

<div class="composition-api">

```vue
<script setup>
import { reactive, computed } from 'vue'

const author = reactive({
  name: 'John Doe',
  books: [
    'Vue 2 - Advanced Guide',
    'Vue 3 - Basic Guide',
    'Vue 4 - The Mystery'
  ]
})

// hesaplanan ref
const publishedBooksMessage = computed(() => {
  return author.books.length > 0 ? 'Yes' : 'No'
})
</script>

<template>
  <p>Has published books:</p>
  <span>{{ publishedBooksMessage }}</span>
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp1kE9Lw0AQxb/KI5dtoTainkoaaREUoZ5EEONhm0ybYLO77J9CCfnuzta0vdjbzr6Zeb95XbIwZroPlMySzJW2MR6OfDB5oZrWaOvRwZIsfbOnCUrdmuCpQo+N1S0ET4pCFarUynnI4GttMT9PjLpCAUq2NIN41bXCkyYxiZ9rrX/cDF/xDYiPQLjDDRbVXqqSHZ5DUw2tg3zP8lK6pvxHe2DtvSasDs6TPTAT8F2ofhzh0hTygm5pc+I1Yb1rXE3VMsKsyDm5JcY/9Y5GY8xzHI+wnIpVw4nTI/10R2rra+S4xSPEJzkBvvNNs310ztK/RDlLLjy1Zic9cQVkJn+R7gIwxJGlMXiWnZEq77orhH3Pq2NH9DjvTfpfSBSbmA==)

Burada `publishedBooksMessage` adlı bir hesaplanan özellik tanımladık. `computed()` fonksiyonu argüman olarak bir [getter fonksiyonu](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get#description) bekler ve bir **hesaplanan ref** (computed ref) döndürür. Normal ref'lerde olduğu gibi hesaplanan sonuca `publishedBooksMessage.value` ile erişebilirsiniz. Hesaplanan ref'ler de şablonlarda otomatik olarak açılır. Böylece şablon ifadelerinde bu ref'lere `.value` eklemeden erişebilirsiniz.

Hesaplanan bir özellik, tepkisel bağımlılıklarını otomatik olarak izler. Vue, `publishedBooksMessage` değerinin `author.books` değerine bağlı olduğunu bilir. Bu yüzden `author.books` değiştiğinde `publishedBooksMessage` özelliğine bağlı tüm bağlamaları günceller.

Ayrıca [`computed()`'a Tür Verme](/guide/typescript/composition-api#typing-computed) <sup class="vt-badge ts" /> bölümüne bakın.

</div>

## Hesaplanan Özelliklerde Önbelleğe Alma ve Metotlar {#computed-caching-vs-methods}

İfade içinde bir metot çağırarak da aynı sonucu elde edebileceğimizi fark etmiş olabilirsiniz:

```vue-html
<p>{{ calculateBooksMessage() }}</p>
```

<div class="options-api">

```js
// bileşen içinde
methods: {
  calculateBooksMessage() {
    return this.author.books.length > 0 ? 'Yes' : 'No'
  }
}
```

</div>

<div class="composition-api">

```js
// bileşen içinde
function calculateBooksMessage() {
  return author.books.length > 0 ? 'Yes' : 'No'
}
```

</div>

Aynı fonksiyonu hesaplanan özellik yerine metot olarak da tanımlayabiliriz. İki yaklaşım da tam olarak aynı sonucu verir. Ancak **Vue, hesaplanan özelliklerin değerlerini tepkisel bağımlılıklarına göre önbelleğe alır (caching).** Hesaplanan bir özellik, yalnızca tepkisel bağımlılıklarından en az biri değiştiğinde yeniden hesaplanır. Yani `author.books` değişmediği sürece `publishedBooksMessage` değerine her eriştiğimizde getter fonksiyonunu tekrar çalıştırmaya gerek kalmadan önceki hesaplamanın sonucunu hemen alırız.

`Date.now()` tepkisel bir bağımlılık değildir. Bu nedenle aşağıdaki hesaplanan özellik hiçbir zaman güncellenmez:

<div class="options-api">

```js
computed: {
  now() {
    return Date.now()
  }
}
```

</div>

<div class="composition-api">

```js
const now = computed(() => Date.now())
```

</div>

İfadede bir metot çağırırsanız bileşen her yeniden render edildiğinde fonksiyon **mutlaka** çalışır.

Önbelleğe almaya neden ihtiyaç duyarız? `list` adlı bir hesaplanan özelliğimiz olduğunu ve bu özelliği hesaplamanın maliyetli olduğunu düşünün. Değerini bulmak için çok büyük bir dizinin tüm öğelerini dolaşmamız ve çok sayıda hesaplama yapmamız gerekir. `list` özelliğine bağlı başka hesaplanan özelliklerimiz de olabilir. Önbelleğe alma olmasaydı `list` özelliğinin getter'ını gerekenden çok daha fazla çalıştırırdık! Sonucu önbelleğe almak istemiyorsanız bir metot çağırın.

## Yazılabilir Hesaplanan Özellikler {#writable-computed}

Varsayılan olarak hesaplanan özelliklerin yalnızca getter'ı vardır. Bir hesaplanan özelliğe yeni bir değer atamaya çalışırsanız çalışma zamanında bir uyarı alırsınız. Yazılabilir hesaplanan özelliğe (writable computed) ihtiyaç duyduğunuz nadir durumlarda hem getter hem de setter sağlayarak böyle bir özellik oluşturabilirsiniz:

<div class="options-api">

```js
export default {
  data() {
    return {
      firstName: 'John',
      lastName: 'Doe'
    }
  },
  computed: {
    fullName: {
      // getter
      get() {
        return this.firstName + ' ' + this.lastName
      },
      // setter
      set(newValue) {
        // Burada yapı bozumu atamasının söz dizimini kullandığımıza dikkat edin.
        [this.firstName, this.lastName] = newValue.split(' ')
      }
    }
  }
}
```

Artık `this.fullName = 'John Doe'` satırını çalıştırdığınızda setter çağrılır ve `this.firstName` ile `this.lastName` buna göre güncellenir.

</div>

<div class="composition-api">

```vue
<script setup>
import { ref, computed } from 'vue'

const firstName = ref('John')
const lastName = ref('Doe')

const fullName = computed({
  // getter
  get() {
    return firstName.value + ' ' + lastName.value
  },
  // setter
  set(newValue) {
    // Burada yapı bozumu atamasının söz dizimini kullandığımıza dikkat edin.
    [firstName.value, lastName.value] = newValue.split(' ')
  }
})
</script>
```

Artık `fullName.value = 'John Doe'` satırını çalıştırdığınızda setter çağrılır ve `firstName` ile `lastName` buna göre güncellenir.

</div>

## Önceki Değeri Alma {#previous}

- Yalnızca 3.4+ sürümlerinde desteklenir

<p class="options-api">
Gerekirse hesaplanan özelliğin döndürdüğü önceki değeri
getter'ın ikinci argümanından alabilirsiniz:
</p>

<p class="composition-api">
Gerekirse hesaplanan özelliğin döndürdüğü önceki değeri
getter'ın ilk argümanından alabilirsiniz:
</p>

<div class="options-api">

```js
export default {
  data() {
    return {
      count: 2
    }
  },
  computed: {
    // Bu hesaplanan özellik, count 3 veya daha küçükse count değerini döndürür.
    // count >=4 olduğunda ise count yeniden 3 veya daha küçük olana kadar
    // koşulu sağlayan son değeri döndürür.
    alwaysSmall(_, previous) {
      if (this.count <= 3) {
        return this.count
      }

      return previous
    }
  }
}
```
</div>

<div class="composition-api">

```vue
<script setup>
import { ref, computed } from 'vue'

const count = ref(2)

// Bu hesaplanan özellik, count 3 veya daha küçükse count değerini döndürür.
// count >=4 olduğunda ise count yeniden 3 veya daha küçük olana kadar
// koşulu sağlayan son değeri döndürür.
const alwaysSmall = computed((previous) => {
  if (count.value <= 3) {
    return count.value
  }

  return previous
})
</script>
```
</div>

Yazılabilir bir hesaplanan özellik kullanıyorsanız önceki değeri şöyle alabilirsiniz:

<div class="options-api">

```js
export default {
  data() {
    return {
      count: 2
    }
  },
  computed: {
    alwaysSmall: {
      get(_, previous) {
        if (this.count <= 3) {
          return this.count
        }

        return previous;
      },
      set(newValue) {
        this.count = newValue * 2
      }
    }
  }
}
```

</div>
<div class="composition-api">

```vue
<script setup>
import { ref, computed } from 'vue'

const count = ref(2)

const alwaysSmall = computed({
  get(previous) {
    if (count.value <= 3) {
      return count.value
    }

    return previous
  },
  set(newValue) {
    count.value = newValue * 2
  }
})
</script>
```

</div>


## En İyi Uygulamalar {#best-practices}

### Getter'lar yan etki oluşturmamalı {#getters-should-be-side-effect-free}

Hesaplanan özelliklerin getter fonksiyonlarının yalnızca saf hesaplama (pure computation) yapması ve yan etki (side effect) oluşturmaması gerektiğini unutmayın. Örneğin, **bir hesaplanan özelliğin getter'ı içinde başka bir durumu (state) değiştirmeyin, asenkron istek göndermeyin ve DOM'u değiştirmeyin!** Hesaplanan özelliği, bir değerin başka değerlerden nasıl türetileceğini bildirimsel (declarative) biçimde tarif etmenin bir yolu olarak düşünün. Tek sorumluluğu, o değeri hesaplayıp döndürmek olmalıdır. Rehberin [İzleyiciler](./watchers) bölümünde, durum değiştiğinde izleyicilerle (watcher) nasıl yan etki oluşturabileceğimizi göreceğiz.

### Hesaplanan değeri değiştirmekten kaçının {#avoid-mutating-computed-value}

Hesaplanan özelliğin döndürdüğü değer, türetilmiş durumdur (derived state). Bunu geçici bir anlık görüntü (snapshot) gibi düşünün. Kaynak durum her değiştiğinde yeni bir anlık görüntü oluşur. Anlık görüntüyü değiştirmek anlamlı değildir. Bu yüzden hesaplanan özelliğin döndürdüğü değeri salt okunur kabul edin ve hiçbir zaman değiştirmeyin. Değerin yeniden hesaplanması için özelliğin bağlı olduğu kaynak durumu güncelleyin.
