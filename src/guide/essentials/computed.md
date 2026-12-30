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
          'Vue 2 - İleri Düzey Rehber',
          'Vue 3 - Temel Rehber',
          'Vue 4 - Gizem'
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
    'Vue 2 - İleri Düzey Rehber',
    'Vue 3 - Temel Rehber',
    'Vue 4 - Gizem'
  ]
})
```

</div>

`author` nesnesindeki yazarın daha önce kitap yayımlayıp yayımlamadığına göre farklı mesajlar göstermek istiyoruz:

```vue-html
<p>Yayımlanmış kitabı var mı:</p>
<span>{{ author.books.length > 0 ? 'Evet' : 'Hayır' }}</span>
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
          'Vue 2 - İleri Düzey Rehber',
          'Vue 3 - Temel Rehber',
          'Vue 4 - Gizem'
        ]
      }
    }
  },
  computed: {
    // hesaplanan özelliğin getter'ı
    publishedBooksMessage() {
      // `this`, bileşen örneğini ifade eder
      return this.author.books.length > 0 ? 'Evet' : 'Hayır'
    }
  }
}
```

```vue-html
<p>Yayımlanmış kitabı var mı:</p>
<span>{{ publishedBooksMessage }}</span>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqVUEFKxEAQ/EqRyyi4iainECLKiiJ4ERHEeJhs2k3YzGSYmSzuhrzFL5i7N+O/JImb7MWDp67urqKrq3IulHLXJTm+E5iFzpQNI0lvqtAWCb3yMreoIgkk3PKDwwEDmmyp5a4DeGnTQvvTAJBckA92W6QS84LY0bSKi2JlfDxPE4A9loQTzNB+5KQzzL8+t7TBPaUx6X3xL/UUMzyQoPxvyhlmuM62JNi0etnBegB9qXvtohCqtJSMX6gyzjOTUnLZ+b0jY/iSpgzGFGyaGXdIwO1fc3OSS5sixDHOwa7WZBl8sBu+aRvN9i9Hso5k4I3RRzKwJFTOLYUdIVDhU6cSOZeibb7fscosj9sGa64h2sYPPDUwjeIyrCr8wwnqOvB6XWdiPOzUP/BBqrs=)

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
    'Vue 2 - İleri Düzey Rehber',
    'Vue 3 - Temel Rehber',
    'Vue 4 - Gizem'
  ]
})

// hesaplanan ref
const publishedBooksMessage = computed(() => {
  return author.books.length > 0 ? 'Evet' : 'Hayır'
})
</script>

<template>
  <p>Yayımlanmış kitabı var mı:</p>
  <span>{{ publishedBooksMessage }}</span>
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp1kM9Kw0AQxl/lI5dtwTainkIaUSqK4EVEEONh006b0OwfdjeBNuRZfAVz92Z8L9mm9qS34ZtvZn7fNMGV1tO6oiAKYrswhXaw5CqdpLIQWhmHBob4whU1nWChhK4cLdFiZZQAqytiqUzlQknrwCuXK4PZcWLUpBKQXFAEdq9yibkiduLFTKmNjfDqa4A9V4QzTNB/lGQKzL8+d7TFI+UZmWHgYDrHBE8kqPyreYEJbosdCebFt1S2Y08XhsjJcl1yySWywsDQ6hdaV1lZ2JyW157ogazla8LsmHU0GmOWYJ/EkKuMPOSc7iNMS5JrlyPBKS7BbmpyDBHYHd/2nWEDQhwOv008TexI6JI7SvzKWCcv3ipKLkXffb9jUzie9R1qbiD6LopDPTit5jJpmn+I2zYO9w5/7ngiaH8AQ5qpMA==)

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
    return this.author.books.length > 0 ? 'Evet' : 'Hayır'
  }
}
```

</div>

<div class="composition-api">

```js
// bileşen içinde
function calculateBooksMessage() {
  return author.books.length > 0 ? 'Evet' : 'Hayır'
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
