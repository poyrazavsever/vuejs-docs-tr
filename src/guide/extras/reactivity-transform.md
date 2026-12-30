# Tepkisellik Dönüşümü {#reactivity-transform}

:::danger Kaldırılan Deneysel Özellik
Deneysel bir özellik olan Tepkisellik Dönüşümü (reactivity transform), son sürüm olan 3.4'te kaldırıldı. [Bu kararın gerekçesini](https://github.com/vuejs/rfcs/discussions/369#discussioncomment-5059028) okuyun.

Bu özelliği kullanmaya devam etmek istiyorsanız artık [Vue Macros](https://vue-macros.sxzz.moe/features/reactivity-transform.html) plugin'inde bulabilirsiniz.
:::

:::tip Composition API'ye Özel
Tepkisellik Dönüşümü yalnızca Composition API ile kullanılabilir ve bir derleme adımı (build step) gerektirir.
:::

## Ref'ler ve Tepkisel Değişkenler {#refs-vs-reactive-variables}

Composition API'nin kullanıma sunulmasından bu yana yanıt bekleyen başlıca sorulardan biri, ref'ler ile tepkisel nesneler arasında nasıl seçim yapılacağıdır. Tepkisel nesnelere yapı bozumu (destructure) uygularken tepkiselliği (reactivity) kaybedebilirsiniz. Ref'leri kullanırken de her yerde `.value` yazmak zahmetli olabilir. Ayrıca bir tür sistemi (type system) kullanmıyorsanız `.value` yazmayı unutabilirsiniz.

[Vue Tepkisellik Dönüşümü](https://github.com/vuejs/core/tree/main/packages/reactivity-transform), derleme zamanında (compile-time) uygulanan ve aşağıdaki gibi kod yazmamızı sağlayan bir dönüşümdür.

```vue
<script setup>
let count = $ref(0)

console.log(count)

function increment() {
  count++
}
</script>

<template>
  <button @click="increment">{{ count }}</button>
</template>
```

Buradaki `$ref()` metodu bir **derleme zamanı makrosudur** (compile-time macro). Çalışma zamanında çağrılacak gerçek bir metot değildir. Vue derleyicisine `count` değişkenini bir **tepkisel değişken** (reactive variable) olarak ele alması gerektiğini bildirir.

Tepkisel değişkenlere normal değişkenler gibi erişebilir ve yeniden değer atayabilirsiniz. Derleyici bu işlemleri ref'lerin `.value` özelliğini kullanacak şekilde dönüştürür. Örneğin yukarıdaki bileşenin `<script>` bölümü derlendiğinde şu kod ortaya çıkar.

```js{5,8}
import { ref } from 'vue'

let count = ref(0)

console.log(count.value)

function increment() {
  count.value++
}
```

Ref döndüren her tepkisellik API'sinin `$` önekli bir makro karşılığı vardır. Aşağıdaki API'ler bu gruba girer.

- [`ref`](/api/reactivity-core#ref) -> `$ref`
- [`computed`](/api/reactivity-core#computed) -> `$computed`
- [`shallowRef`](/api/reactivity-advanced#shallowref) -> `$shallowRef`
- [`customRef`](/api/reactivity-advanced#customref) -> `$customRef`
- [`toRef`](/api/reactivity-utilities#toref) -> `$toRef`

Tepkisellik Dönüşümü etkin olduğunda bu makrolar global olarak kullanılabilir ve içe aktarılmaları gerekmez. Kullanımlarını daha açık hâle getirmek isterseniz makroları `vue/macros` üzerinden içe aktarabilirsiniz.

```js
import { $ref } from 'vue/macros'

let count = $ref(0)
```

## `$()` ile Yapı Bozumu {#destructuring-with}

Bileşim fonksiyonlarının (composition function) ref'lerden oluşan bir nesne döndürmesi yaygındır. Bu ref'leri almak için de sıklıkla yapı bozumu kullanılır. Tepkisellik Dönüşümü bu amaçla **`$()`** makrosunu sağlar.

```js
import { useMouse } from '@vueuse/core'

const { x, y } = $(useMouse())

console.log(x, y)
```

Derleme çıktısı aşağıdaki gibidir.

```js
import { toRef } from 'vue'
import { useMouse } from '@vueuse/core'

const __temp = useMouse(),
  x = toRef(__temp, 'x'),
  y = toRef(__temp, 'y')

console.log(x.value, y.value)
```

`x` zaten bir ref ise `toRef(__temp, 'x')` yeni bir ref oluşturmadan onu olduğu gibi döndürür. Yapı bozumuyla elde edilen değer bir ref değilse, örneğin bir fonksiyonsa, işlem yine çalışır. Kodun geri kalanının beklendiği gibi çalışması için değer bir ref ile sarmalanır.

`$()` ile yapı bozumu hem tepkisel nesnelerde **hem de** ref içeren düz nesnelerde (plain object) çalışır.

## `$()` ile Mevcut Ref'leri Tepkisel Değişkenlere Dönüştürme {#convert-existing-refs-to-reactive-variables-with}

Bazı durumlarda sarmaladığımız fonksiyonlar da ref döndürebilir. Ancak Vue derleyicisi bir fonksiyonun ref döndüreceğini önceden bilemez. Böyle durumlarda `$()` makrosunu mevcut herhangi bir ref'i tepkisel değişkene dönüştürmek için de kullanabilirsiniz.

```js
function myCreateRef() {
  return ref(0)
}

let count = $(myCreateRef())
```

## Tepkisel Prop'larda Yapı Bozumu {#reactive-props-destructure}

`<script setup>` içinde `defineProps()` kullanımında şu anda iki sorun vardır.

1. `.value` kullanımında olduğu gibi, tepkiselliği korumak için prop'lara her zaman `props.x` biçiminde erişmeniz gerekir. Bu nedenle `defineProps` sonucuna yapı bozumu uygulayamazsınız. Elde edilen değişkenler tepkisel değildir ve güncellenmez.

2. [Yalnızca tür belirten prop bildirimini](/api/sfc-script-setup#type-only-props-emit-declarations) kullandığınızda prop'ların varsayılan değerlerini belirtmenin pratik bir yolu yoktur. `withDefaults()` API'sini tam da bu amaçla sunduk, ancak kullanımı hâlâ zahmetlidir.

`defineProps` ile yapı bozumu kullandığımızda bu sorunları derleme zamanında bir dönüşüm uygulayarak çözebiliriz. Bu dönüşüm, daha önce `$()` örneğinde gördüğümüze benzer.

```html
<script setup lang="ts">
  interface Props {
    msg: string
    count?: number
    foo?: string
  }

  const {
    msg,
    // varsayılan değer doğrudan belirtilebilir
    count = 1,
    // yerel takma ad da doğrudan kullanılabilir
    // burada `props.foo` için `bar` takma adını kullanıyoruz
    foo: bar
  } = defineProps<Props>()

  watchEffect(() => {
    // prop'lar her değiştiğinde konsola yazar
    console.log(msg, count, bar)
  })
</script>
```

Derleyici yukarıdaki kodu eşdeğer bir çalışma zamanı bildirimine dönüştürür.

```js
export default {
  props: {
    msg: { type: String, required: true },
    count: { type: Number, default: 1 },
    foo: String
  },
  setup(props) {
    watchEffect(() => {
      console.log(props.msg, props.count, props.foo)
    })
  }
}
```

## Fonksiyonlar Arasında Tepkiselliği Koruma {#retaining-reactivity-across-function-boundaries}

Tepkisel değişkenler her yerde `.value` kullanma gereğini ortadan kaldırır. Ancak bu değişkenleri fonksiyonlar arasında aktarırken iki durumda "tepkisellik kaybı" yaşanabilir.

### Fonksiyona Argüman Olarak Geçirme {#passing-into-function-as-argument}

Örneğin argüman olarak bir ref bekleyen şu fonksiyonu ele alalım.

```ts
function trackChange(x: Ref<number>) {
  watch(x, (x) => {
    console.log('x changed!')
  })
}

let count = $ref(0)
trackChange(count) // çalışmaz!
```

Yukarıdaki örnek beklendiği gibi çalışmaz çünkü derlendiğinde şu kod ortaya çıkar.

```ts
let count = ref(0)
trackChange(count.value)
```

Burada `trackChange` gerçek bir ref bekler. Ancak `count.value` bir sayı olarak iletilir. `count` değişkenini fonksiyona geçirmeden önce `$$()` ile sarmalayarak bunu düzeltebilirsiniz.

```diff
let count = $ref(0)
- trackChange(count)
+ trackChange($$(count))
```

Derleyici yukarıdaki kodu şu hâle getirir.

```js
import { ref } from 'vue'

let count = ref(0)
trackChange(count)
```

Gördüğümüz gibi, `$$()` bir **dönüşümü atlama işareti** (escape hint) görevi gören makrodur. Derleyici, `$$()` içindeki tepkisel değişkenlere `.value` eklemez.

### Fonksiyon Kapsamından Değer Döndürme {#returning-inside-function-scope}

Döndürülen bir ifadede tepkisel değişkenleri doğrudan kullanırsanız tepkisellik yine kaybolabilir.

```ts
function useMouse() {
  let x = $ref(0)
  let y = $ref(0)

  // mousemove olayını dinle...

  // çalışmaz!
  return {
    x,
    y
  }
}
```

Yukarıdaki döndürme deyimi derlendiğinde şu kod ortaya çıkar.

```ts
return {
  x: x.value,
  y: y.value
}
```

Tepkiselliği korumak için ref'lerin o anki değerleri yerine ref'lerin kendilerini döndürmeliyiz.

Bunu düzeltmek için yine `$$()` kullanabiliriz. Bu durumda `$$()` doğrudan döndürülen nesneye uygulanabilir. `$$()` çağrısı içinde kullandığımız her tepkisel değişken, karşılık geldiği ref'e başvurmaya devam eder.

```ts
function useMouse() {
  let x = $ref(0)
  let y = $ref(0)

  // mousemove olayını dinle...

  // düzeltildi
  return $$({
    x,
    y
  })
}
```

### Yapı Bozumu ile Alınan Prop'larda `$$()` Kullanma {#using-on-destructured-props}

Yapı bozumu ile alınan prop'lar da tepkisel değişken olduğu için `$$()` bu prop'larda da çalışır. Derleyici, verimlilik için bu dönüşümde `toRef` kullanır.

```ts
const { count } = defineProps<{ count: number }>()

passAsRef($$(count))
```

Örnek derlendiğinde şu kod ortaya çıkar.

```js
setup(props) {
  const __props_count = toRef(props, 'count')
  passAsRef(__props_count)
}
```

## TypeScript Entegrasyonu <sup class="vt-badge ts" /> {#typescript-integration}

Vue, global olarak kullanılabilen bu makrolar için tür tanımları (typings) sağlar ve tüm türler beklendiği gibi çalışır. Söz dizimi TypeScript'in standart anlam kurallarıyla uyumlu olduğu için mevcut araçların tümüyle çalışır.

Böylece makrolar, Vue'nun Tek Dosyalı Bileşenlerinin (SFC) yanı sıra geçerli JS / TS kodu yazılabilen her dosyada çalışabilir.

Makrolar global olarak kullanılabildiği için türlerine açıkça başvurmanız gerekir. Bunu örneğin bir `env.d.ts` dosyasında yapabilirsiniz.

```ts
/// <reference types="vue/macros-global" />
```

Makroları `vue/macros` üzerinden açıkça içe aktardığınızda, global bildirimler olmadan da türler çalışır.

## İsteğe Bağlı Etkinleştirme {#explicit-opt-in}

:::danger Vue Çekirdeği Artık Desteklemiyor
Aşağıdaki bilgiler yalnızca Vue 3.3 ve önceki sürümler için geçerlidir. Destek, Vue çekirdeğinin 3.4 ve sonraki sürümlerinde ve `@vitejs/plugin-vue`'nun 5.0 ve sonraki sürümlerinde kaldırıldı. Dönüşümü kullanmaya devam etmek istiyorsanız [Vue Macros](https://vue-macros.sxzz.moe/features/reactivity-transform.html) plugin'ine geçin.
:::

### Vite {#vite}

- `@vitejs/plugin-vue@>=2.0.0` gerektirir
- SFC'lere ve js(x)/ts(x) dosyalarına uygulanır. Dönüşümü uygulamadan önce dosyaların makroları kullanıp kullanmadığı hızla denetlenir. Bu nedenle makroları kullanmayan dosyalar için bir performans maliyeti oluşmaması beklenir.
- `reactivityTransform` seçeneği SFC'lerin yanı sıra başka dosyaları da etkilediği için artık `script.refSugar` adıyla iç içe tanımlanmaz. Bu seçeneği plugin'in kök düzeyinde tanımlarsınız.

```js [vite.config.js]
export default {
  plugins: [
    vue({
      reactivityTransform: true
    })
  ]
}
```

### `vue-cli` {#vue-cli}

- Şu anda yalnızca SFC'leri etkiler
- `vue-loader@>=17.0.0` gerektirir

```js [vue.config.js]
module.exports = {
  chainWebpack: (config) => {
    config.module
      .rule('vue')
      .use('vue-loader')
      .tap((options) => {
        return {
          ...options,
          reactivityTransform: true
        }
      })
  }
}
```

### Yalın `webpack` + `vue-loader` {#plain-webpack-vue-loader}

- Şu anda yalnızca SFC'leri etkiler
- `vue-loader@>=17.0.0` gerektirir

```js [webpack.config.js]
module.exports = {
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: 'vue-loader',
        options: {
          reactivityTransform: true
        }
      }
    ]
  }
}
```
