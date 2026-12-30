# Options API ile TS {#typescript-with-options-api}

> Bu sayfa, Vue'yu TypeScript ile kullanmayı anlatan [Genel Bakış](./overview) sayfasını okuduğunuzu varsayar.

:::tip
Vue, Options API ile TypeScript kullanımını desteklese de daha sade, daha verimli ve daha sağlam tür çıkarımı (type inference) sunduğu için Vue'yu TypeScript ile kullanırken Composition API'yi öneririz.
:::

## Bileşen Prop'larına Tür Verme {#typing-component-props}

Options API'de Vue'nun prop türlerini çıkarabilmesi için bileşeni `defineComponent()` ile sarmalamak gerekir. Böylece Vue, prop türlerini `props` seçeneğine göre çıkarırken `required: true` ve `default` gibi ek seçenekleri de hesaba katar:

```ts
import { defineComponent } from 'vue'

export default defineComponent({
  // tür çıkarımı etkin
  props: {
    name: String,
    id: [Number, String],
    msg: { type: String, required: true },
    metadata: null
  },
  mounted() {
    this.name // tür: string | undefined
    this.id // tür: number | string | undefined
    this.msg // tür: string
    this.metadata // tür: any
  }
})
```

Ancak çalışma zamanında `props` seçeneğindeki tanımlar, prop türü olarak yalnızca yapıcı fonksiyonları destekler. İç içe özellikleri olan nesneler veya fonksiyon çağrı imzaları (call signature) gibi karmaşık türleri bu tanımlarla belirtemezsiniz.

Karmaşık prop türlerini belirtmek için `PropType` yardımcı türünü kullanabiliriz:

```ts
import { defineComponent } from 'vue'
import type { PropType } from 'vue'

interface Book {
  title: string
  author: string
  year: number
}

export default defineComponent({
  props: {
    book: {
      // `Object` için daha kesin bir tür belirtin
      type: Object as PropType<Book>,
      required: true
    },
    // fonksiyonların türünü de belirtebilirsiniz
    callback: Function as PropType<(id: number) => void>
  },
  mounted() {
    this.book.title // string
    this.book.year // number

    // TS hatası: 'string' türündeki argüman,
    // 'number' türündeki parametreye atanamaz
    this.callback?.('123')
  }
})
```

### Dikkat Edilmesi Gereken Noktalar {#caveats}

`4.7` öncesi bir TypeScript sürümü kullanıyorsanız `validator` ve `default` prop seçeneklerine fonksiyon değeri verirken dikkat etmeniz gerekir. Ok fonksiyonları kullandığınızdan emin olun:

```ts
import { defineComponent } from 'vue'
import type { PropType } from 'vue'

interface Book {
  title: string
  year?: number
}

export default defineComponent({
  props: {
    bookA: {
      type: Object as PropType<Book>,
      // TypeScript sürümünüz 4.7'den eskiyse ok fonksiyonları kullandığınızdan emin olun
      default: () => ({
        title: 'Arrow Function Expression'
      }),
      validator: (book: Book) => !!book.title
    }
  }
})
```

Böylece TypeScript'in bu fonksiyonlar içinde `this` türünü çıkarması gerekmez. Ne yazık ki `this` türünü çıkarmaya çalışması, tür çıkarımının başarısız olmasına yol açabilir. Önceki sürümlerdeki bu [tasarım kısıtlaması](https://github.com/microsoft/TypeScript/issues/38845), [TypeScript 4.7](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-7.html#improved-function-inference-in-objects-and-methods) ile hafifletildi.

## Bileşen Emit'lerine Tür Verme {#typing-component-emits}

`emits` seçeneğinin nesne söz dizimini kullanarak emit edilen bir olayın taşıdığı verinin (payload) beklenen türünü tanımlayabiliriz. Ayrıca tanımlanmamış bir olayı emit etmeye çalıştığınızda tür hatası alırsınız:

```ts
import { defineComponent } from 'vue'

export default defineComponent({
  emits: {
    addBook(payload: { bookName: string }) {
      // çalışma zamanında doğrulayın
      return payload.bookName.length > 0
    }
  },
  methods: {
    onSubmit() {
      this.$emit('addBook', {
        bookName: 123 // Tür hatası!
      })

      this.$emit('non-declared-event') // Tür hatası!
    }
  }
})
```

## Hesaplanan Özelliklere Tür Verme {#typing-computed-properties}

Hesaplanan özelliğin (computed property) türü, dönüş değerinden çıkarılır:

```ts
import { defineComponent } from 'vue'

export default defineComponent({
  data() {
    return {
      message: 'Hello!'
    }
  },
  computed: {
    greeting() {
      return this.message + '!'
    }
  },
  mounted() {
    this.greeting // tür: string
  }
})
```

Bazı durumlarda hesaplanan özelliği doğru tanımladığınızdan emin olmak için türünü açıkça belirtmek isteyebilirsiniz:

```ts
import { defineComponent } from 'vue'

export default defineComponent({
  data() {
    return {
      message: 'Hello!'
    }
  },
  computed: {
    // dönüş türünü açıkça belirtin
    greeting(): string {
      return this.message + '!'
    },

    // yazılabilir bir hesaplanan özelliğin türünü belirtme
    greetingUppercased: {
      get(): string {
        return this.greeting.toUpperCase()
      },
      set(newValue: string) {
        this.message = newValue.toUpperCase()
      }
    }
  }
})
```

Tür çıkarımı bir döngüye girdiğinde TypeScript, hesaplanan özelliğin türünü çıkaramayabilir. Böyle uç durumlarda türü açıkça belirtmek de gerekebilir.

## Olay İşleyicilerine Tür Verme {#typing-event-handlers}

Yerleşik DOM olaylarıyla çalışırken olay işleyicisine verdiğimiz argümanın türünü doğru belirtmek yararlı olabilir. Şu örneğe bakalım:

```vue
<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  methods: {
    handleChange(event) {
      // `event` örtük olarak `any` türündedir
      console.log(event.target.value)
    }
  }
})
</script>

<template>
  <input type="text" @change="handleChange" />
</template>
```

Tür anotasyonu olmadan `event` argümanı örtük olarak `any` türünde olur. `tsconfig.json` dosyasında `"strict": true` veya `"noImplicitAny": true` kullanırsanız bu durum bir TS hatasına da yol açar. Bu nedenle olay işleyicilerinin argüman türünü açıkça belirtmenizi öneririz. Ayrıca `event` özelliklerine erişirken tür iddiası (type assertion) kullanmanız gerekebilir:

```ts
import { defineComponent } from 'vue'

export default defineComponent({
  methods: {
    handleChange(event: Event) {
      console.log((event.target as HTMLInputElement).value)
    }
  }
})
```

## Global Özelliklerin Türlerini Genişletme {#augmenting-global-properties}

Bazı plugin'ler, [`app.config.globalProperties`](/api/application#app-config-globalproperties) aracılığıyla tüm bileşen örneklerine (instance) global özellikler ekler. Örneğin veri çekmek için `this.$http` veya uluslararasılaştırma için `this.$translate` ekleyebiliriz. Vue, bu özelliklerin TypeScript ile uyumlu çalışması için `ComponentCustomProperties` arayüzünü dışa açar. Bu arayüz, TypeScript'in [modül genişletme](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation) özelliğiyle genişletilebilecek şekilde tasarlanmıştır:

```ts
import axios from 'axios'

declare module 'vue' {
  interface ComponentCustomProperties {
    $http: typeof axios
    $translate: (key: string) => string
  }
}
```

Ayrıca bakınız:

- [Bileşen türlerini genişletmeye yönelik TypeScript birim testleri](https://github.com/vuejs/core/blob/main/packages-private/dts-test/componentTypeExtensions.test-d.tsx)

### Tür Genişletmenin Yeri {#type-augmentation-placement}

Tür genişletme bildirimini bir `.ts` dosyasına veya proje genelinde geçerli bir `*.d.ts` dosyasına yazabiliriz. Her iki durumda da dosyanın `tsconfig.json` kapsamına girdiğinden emin olun. Kütüphane veya plugin geliştiriyorsanız bu dosyayı `package.json` içindeki `types` özelliğinde belirtmelisiniz.

Modül genişletmeden (module augmentation) yararlanabilmek için genişletme bildirimini bir [TypeScript modülü](https://www.typescriptlang.org/docs/handbook/modules.html) içine yazmanız gerekir. Yani dosyada en az bir üst düzey `import` veya `export` bulunmalıdır. Bu, `export {}` bile olabilir. Bildirimi modülün dışına yazarsanız özgün türleri genişletmek yerine üzerlerine yazarsınız!

```ts
// Çalışmaz, özgün türlerin üzerine yazar.
declare module 'vue' {
  interface ComponentCustomProperties {
    $translate: (key: string) => string
  }
}
```

```ts
// Doğru çalışır
export {}

declare module 'vue' {
  interface ComponentCustomProperties {
    $translate: (key: string) => string
  }
}
```

## Özel Seçeneklerin Türlerini Genişletme {#augmenting-custom-options}

`vue-router` gibi bazı plugin'ler, `beforeRouteEnter` gibi özel bileşen seçeneklerini destekler:

```ts
import { defineComponent } from 'vue'

export default defineComponent({
  beforeRouteEnter(to, from, next) {
    // ...
  }
})
```

Uygun tür genişletmesi yapılmazsa bu kancanın argümanları örtük olarak `any` türünde olur. Bu özel seçenekleri desteklemek için `ComponentCustomOptions` arayüzünü genişletebiliriz:

```ts
import { Route } from 'vue-router'

declare module 'vue' {
  interface ComponentCustomOptions {
    beforeRouteEnter?(to: Route, from: Route, next: () => void): void
  }
}
```

Böylece `beforeRouteEnter` seçeneği doğru türü alır. Bu yalnızca bir örnektir. `vue-router` gibi türleri doğru tanımlanmış kütüphaneler, bu genişletmeleri kendi tür tanımlarında otomatik olarak yapmalıdır.

Global özelliklerin türlerini genişletirken geçerli olan [yerleştirme kısıtlamaları](#type-augmentation-placement) bu genişletme için de geçerlidir.

Ayrıca bakınız:

- [Bileşen türlerini genişletmeye yönelik TypeScript birim testleri](https://github.com/vuejs/core/blob/main/packages-private/dts-test/componentTypeExtensions.test-d.tsx)

## Global Özel Yönergelere Tür Verme {#typing-global-custom-directives}

[Global Özel Yönergelere Tür Verme](/guide/typescript/composition-api#typing-global-custom-directives) <sup class="vt-badge ts" /> bölümüne bakın.
