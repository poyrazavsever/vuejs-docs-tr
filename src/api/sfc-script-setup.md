# \<script setup> {#script-setup}

`<script setup>`, Tek Dosyalı Bileşenlerde (SFC) Composition API kullanmak için sunulan, derleme zamanında işlenen bir söz dizimi kolaylığıdır. Hem SFC hem de Composition API kullanıyorsanız önerilen söz dizimi budur. Normal `<script>` söz dizimine göre birçok avantaj sağlar:

- Daha az boilerplate içeren, daha kısa ve öz kod
- Prop'ları ve emit edilen olayları yalnızca TypeScript kullanarak bildirebilme
- Daha iyi çalışma zamanı performansı (şablon, arada bir proxy olmadan aynı kapsamdaki bir render fonksiyonuna (render function) derlenir)
- IDE'de daha iyi tür çıkarımı (type inference) performansı (dil sunucusu, türleri koddan çıkarmak için daha az iş yapar)

## Temel Söz Dizimi {#basic-syntax}

Bu söz dizimini etkinleştirmek için `<script>` bloğuna `setup` niteliğini ekleyin:

```vue
<script setup>
console.log('merhaba script setup')
</script>
```

Vue bu bloğun içindeki kodu bileşenin `setup()` fonksiyonunun gövdesi olarak derler. Normal `<script>` bloğu, bileşen ilk kez içe aktarıldığında yalnızca bir kez çalışır. `<script setup>` içindeki kod ise **bileşenin her yeni örneği (instance) oluşturulduğunda çalışır**.

### Üst düzey bağlamalar şablona açılır {#top-level-bindings-are-exposed-to-template}

`<script setup>` içinde bildirilen tüm üst düzey bağlamaları (değişkenler, fonksiyon bildirimleri ve içe aktarılanlar dahil) şablonda doğrudan kullanabilirsiniz:

```vue
<script setup>
// değişken
const msg = 'Merhaba!'

// fonksiyonlar
function log() {
  console.log(msg)
}
</script>

<template>
  <button @click="log">{{ msg }}</button>
</template>
```

İçe aktarılan bağlamalar da aynı şekilde dışa açılır. Yani içe aktardığınız bir yardımcı fonksiyonu `methods` seçeneğiyle dışa açmanız gerekmeden şablon ifadelerinde doğrudan kullanabilirsiniz:

```vue
<script setup>
import { capitalize } from './helpers'
</script>

<template>
  <div>{{ capitalize('merhaba') }}</div>
</template>
```

## Tepkisellik {#reactivity}

Tepkisel durumu (state), [Tepkisellik: Çekirdek](./reactivity-core) sayfasındaki tepkisellik (reactivity) API'lerini kullanarak açıkça oluşturmanız gerekir. `setup()` fonksiyonundan döndürülen değerlerde olduğu gibi, şablonda başvurduğunuz ref'lerin değerleri otomatik olarak açılır:

```vue
<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <button @click="count++">{{ count }}</button>
</template>
```

## Bileşenleri Kullanma {#using-components}

`<script setup>` kapsamındaki değerler, özel bileşen etiketi adı olarak da doğrudan kullanılabilir:

```vue
<script setup>
import MyComponent from './MyComponent.vue'
</script>

<template>
  <MyComponent />
</template>
```

`MyComponent`'e bir değişken gibi başvurulduğunu düşünün. JSX kullandıysanız bu yaklaşım size tanıdık gelecektir. Şablonda kebab-case karşılığı olan `<my-component>` de çalışır, ancak tutarlılık için bileşen etiketlerinde PascalCase kullanmanızı şiddetle öneririz. Bu, bileşenleri tarayıcının yerleşik olarak desteklediği custom element'lerden ayırt etmeye de yardımcı olur.

### Dinamik Bileşenler {#dynamic-components}

Bileşenler dize türünde anahtarlarla kaydedilmek yerine değişken olarak kullanıldığından, `<script setup>` içinde dinamik bileşenlerle çalışırken dinamik `:is` bağlamasını kullanmalıyız:

```vue
<script setup>
import Foo from './Foo.vue'
import Bar from './Bar.vue'
</script>

<template>
  <component :is="Foo" />
  <component :is="someCondition ? Foo : Bar" />
</template>
```

Bileşenlerin üçlü bir ifadede (ternary expression) değişken olarak kullanılabildiğine dikkat edin.

### Özyinelemeli Bileşenler {#recursive-components}

Bir SFC, dosya adı aracılığıyla örtük olarak kendisine başvurabilir. Örneğin `FooBar.vue` adlı bir dosya, şablonunda kendisine `<FooBar/>` olarak başvurabilir.

İçe aktarılan bileşenlerin öncelikli olduğunu unutmayın. Adlandırılmış bir içe aktarımda (named import) kullandığınız ad, bileşenin dosya adından çıkarılan adla çakışıyorsa içe aktarırken takma ad (alias) kullanabilirsiniz:

```js
import { FooBar as FooBarChild } from './components'
```

### Ad Alanlı Bileşenler {#namespaced-components}

Bir nesnenin iç içe geçmiş özelliklerinde yer alan bileşenlere başvurmak için `<Foo.Bar>` gibi noktalı bileşen etiketleri kullanabilirsiniz. Bu, tek bir dosyadan birden fazla bileşen içe aktardığınızda kullanışlıdır:

```vue
<script setup>
import * as Form from './form-components'
</script>

<template>
  <Form.Input>
    <Form.Label>etiket</Form.Label>
  </Form.Input>
</template>
```

## Özel Yönergeleri Kullanma {#using-custom-directives}

Global olarak kaydedilen özel yönergeler her zamanki gibi çalışır. Yerel özel yönergeleri `<script setup>` ile açıkça kaydetmek gerekmez, ancak adlarının `vNameOfDirective` biçimine uyması gerekir:

```vue
<script setup>
const vMyDirective = {
  beforeMount: (el) => {
    // element üzerinde bir işlem yap
  }
}
</script>
<template>
  <h1 v-my-directive>Bu bir Başlık</h1>
</template>
```

Bir yönergeyi (directive) başka bir yerden içe aktarıyorsanız, gereken adlandırma biçimine uyması için yeniden adlandırabilirsiniz:

```vue
<script setup>
import { myDirective as vMyDirective } from './MyDirective.js'
</script>
```

## defineProps() ve defineEmits() {#defineprops-defineemits}

`props` ve `emits` gibi seçenekleri tam tür çıkarımı desteğiyle bildirmek için, `<script setup>` içinde otomatik olarak kullanılabilen `defineProps` ve `defineEmits` API'lerinden yararlanabiliriz:

```vue
<script setup>
const props = defineProps({
  foo: String
})

const emit = defineEmits(['change', 'delete'])
// setup kodu
</script>
```

- `defineProps` ve `defineEmits`, yalnızca `<script setup>` içinde kullanılabilen **derleyici makrolarıdır**. İçe aktarılmaları gerekmez ve `<script setup>` işlenirken derleme sırasında koddan çıkarılırlar.

- `defineProps`, `props` seçeneğiyle aynı değeri; `defineEmits` ise `emits` seçeneğiyle aynı değeri kabul eder.

- `defineProps` ve `defineEmits`, aktarılan seçeneklere göre doğru tür çıkarımı sağlar.

- `defineProps` ve `defineEmits` makrolarına aktarılan seçenekler, hoisting ile setup kapsamından modül kapsamına taşınır. Bu nedenle seçenekler, setup kapsamında bildirilen yerel değişkenlere başvuramaz. Başvurursa derleme hatası oluşur. Ancak içe aktarılan bağlamalar da modül kapsamında olduğundan onlara _başvurabilir_.

### Yalnızca türle prop/emit bildirimi<sup class="vt-badge ts" /> {#type-only-props-emit-declarations}

Prop'ları ve emit edilecek olayları yalnızca tür söz dizimiyle de bildirebilirsiniz. Bunun için `defineProps` veya `defineEmits` çağrısında tür argümanını doğrudan bir değişmez (literal) olarak aktarın:

```ts
const props = defineProps<{
  foo: string
  bar?: number
}>()

const emit = defineEmits<{
  (e: 'change', id: number): void
  (e: 'update', value: string): void
}>()

// 3.3+: alternatif, daha kısa söz dizimi
const emit = defineEmits<{
  change: [id: number] // isimli demet (named tuple) söz dizimi
  update: [value: string]
}>()
```

- `defineProps` veya `defineEmits`, ya çalışma zamanı bildirimini YA DA tür bildirimini kullanabilir. İkisini aynı anda kullanmak derleme hatasına yol açar.

- Tür bildirimi kullanıldığında, eş değer çalışma zamanı bildirimi statik analizle otomatik olarak üretilir. Böylece aynı bildirimi iki kez yapmanız gerekmez ve çalışma zamanı davranışı yine doğru olur.

  - Geliştirme modunda derleyici, türlerden yola çıkarak çalışma zamanında hangi doğrulamanın yapılacağını belirlemeye çalışır. Örneğin burada `foo: string` türünden `foo: String` çıkarılır. TypeScript'in eş bağımlılık (peer dependency) olarak kurulu olması koşuluyla içe aktarılan türler de çözümlenir.

  - Üretim modunda derleyici, bundle boyutunu küçültmek için dizi biçiminde bir bildirim üretir (buradaki prop'lar `['foo', 'bar']` olarak derlenir).

- 3.2 ve önceki sürümlerde `defineProps()`'un generic tür parametresi, bir tür değişmezi (type literal) veya yerel bir arayüze başvuruyla sınırlıydı.

  Bu sınırlama 3.3 sürümünde giderildi. Vue'nun son sürümü, tür parametresi olarak içe aktarılan türlere ve sınırlı sayıda karmaşık türe başvurmayı destekler. Ancak türlerin çalışma zamanı seçeneklerine dönüştürülmesi hâlâ soyut söz dizimi ağacına (AST) dayandığından koşullu türler (conditional type) gibi gerçek tür analizi gerektiren bazı karmaşık türler desteklenmez. Koşullu türleri tek bir prop'un türü için kullanabilirsiniz, ancak prop nesnesinin tamamı için kullanamazsınız.

### Tepkisel Prop'larda Yapı Bozumu <sup class="vt-badge" data-text="3.5+" /> {#reactive-props-destructure}

Vue 3.5 ve sonraki sürümlerde, `defineProps`'un dönüş değerinden yapı bozumuyla (destructure) alınan değişkenler tepkiseldir. Aynı `<script setup>` bloğundaki kod, `defineProps`'tan yapı bozumuyla alınan değişkenlere eriştiğinde Vue'nun derleyicisi başlarına otomatik olarak `props.` ekler:

```ts
const { foo } = defineProps(['foo'])

watchEffect(() => {
  // 3.5 öncesinde yalnızca bir kez çalışır
  // 3.5+ sürümlerinde "foo" prop'u değiştiğinde yeniden çalışır
  console.log(foo)
})
```

Derleyici yukarıdaki kodu şu eş değer koda dönüştürür:

```js {5}
const props = defineProps(['foo'])

watchEffect(() => {
  // derleyici `foo` ifadesini `props.foo` ifadesine dönüştürür
  console.log(props.foo)
})
```

Ayrıca prop'ların varsayılan değerlerini bildirmek için JavaScript'in kendi varsayılan değer söz dizimini kullanabilirsiniz. Bu, özellikle prop'ları türe dayalı olarak bildirirken işe yarar:

```ts
interface Props {
  msg?: string
  labels?: string[]
}

const { msg = 'merhaba', labels = ['one', 'two'] } = defineProps<Props>()
```

### Tür bildirimi kullanırken varsayılan prop değerleri <sup class="vt-badge ts" /> {#default-props-values-when-using-type-declaration}

3.5 ve sonraki sürümlerde tepkisel prop'larda yapı bozumu sırasında varsayılan değerleri doğrudan bildirebilirsiniz. Ancak 3.4 ve önceki sürümlerde tepkisel prop'larda yapı bozumu varsayılan olarak etkin değildir. Türe dayalı bildirimlerde prop'lara varsayılan değer vermek için `withDefaults` derleyici makrosu gerekir:

```ts
interface Props {
  msg?: string
  labels?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  msg: 'merhaba',
  labels: () => ['one', 'two']
})
```

Bu kod derlendiğinde prop'lar için eş değer `default` seçenekleri oluşturulur ve bunlar çalışma zamanında kullanılır. Ayrıca `withDefaults` yardımcısı varsayılan değerlerin türlerini denetler ve döndürülen `props` türünde varsayılan değeri bildirilen özelliklerden isteğe bağlılık işaretini kaldırır.

:::info
`withDefaults` kullanırken yanlışlıkla değişiklik yapılmasını ve dışarıya yansıyan yan etkileri (side effect) önlemek için dizi ve nesne gibi değiştirilebilir referans türlerinin (mutable reference type) varsayılan değerlerini fonksiyonlarla sarmalamalısınız. Böylece her bileşen örneği varsayılan değerin kendi kopyasını alır. Varsayılan değerleri yapı bozumu sırasında belirtiyorsanız buna **gerek yoktur**.
:::

## defineModel() {#definemodel}

- Yalnızca 3.4+ sürümlerinde kullanılabilir

Bu makroyla çift yönlü bağlama (two-way binding) sağlayan bir prop bildirebilirsiniz. Üst bileşen bu prop'u `v-model` ile kullanabilir. Örnek kullanım, [Bileşende `v-model`](/guide/components/v-model) rehberinde de ele alınır.

Arka planda bu makro, bir model prop'u ve buna karşılık gelen bir değer güncelleme olayı bildirir. İlk argüman bir dize değişmezi (string literal) ise prop adı olarak kullanılır. Aksi hâlde prop adı varsayılan olarak `"modelValue"` olur. Her iki durumda da prop'un seçeneklerini ve model ref'inin değer dönüştürme seçeneklerini içerebilen ek bir nesne aktarabilirsiniz.

```js
// "modelValue" prop'unu bildirir, üst bileşen v-model ile kullanır
const model = defineModel()
// VEYA: "modelValue" prop'unu seçeneklerle bildirir
const model = defineModel({ type: String })

// değiştirildiğinde "update:modelValue" emit eder
model.value = 'merhaba'

// "count" prop'unu bildirir, üst bileşen v-model:count ile kullanır
const count = defineModel('count')
// VEYA: "count" prop'unu seçeneklerle bildirir
const count = defineModel('count', { type: Number, default: 0 })

function inc() {
  // değiştirildiğinde "update:count" emit eder
  count.value++
}
```

:::warning
`defineModel` ile bildirdiğiniz prop için bir `default` değeri belirtirseniz ve üst bileşenden bu prop'a hiçbir değer aktarmazsanız üst ve alt bileşenler arasındaki senkronizasyon bozulabilir. Aşağıdaki örnekte üst bileşenin `myRef` değeri undefined, alt bileşenin `model` değeri ise 1'dir:

```vue [Child.vue]
<script setup>
const model = defineModel({ default: 1 })
</script>
```

```vue [Parent.vue]
<script setup>
const myRef = ref()
</script>

<template>
  <Child v-model="myRef"></Child>
</template>
```

Ayrıca dizi ve nesne gibi değiştirilebilir referans türlerinin varsayılan değerlerini, `defineProps` ile `withDefaults` kullanırken olduğu gibi `defineModel` içinde de fonksiyonlarla sarmalamalısınız. Böylece yanlışlıkla değişiklik yapılmasını ve dışarıya yansıyan yan etkileri önlersiniz.
:::

### Değiştiriciler ve Dönüştürücüler {#modifiers-and-transformers}

`v-model` yönergesiyle kullanılan değiştiricilere (modifier) erişmek için `defineModel()`'in dönüş değerine şu şekilde yapı bozumu uygulayabiliriz:

```js
const [modelValue, modelModifiers] = defineModel()

// v-model.trim karşılığı
if (modelModifiers.trim) {
  // ...
}
```

Bir değiştirici varsa değeri okurken veya üst bileşendeki değerle yeniden eşitlerken büyük olasılıkla dönüştürmemiz gerekir. Bunu `get` ve `set` dönüştürücü seçenekleriyle yapabiliriz:

```js
const [modelValue, modelModifiers] = defineModel({
  // burada gerekmediği için get() yazılmadı
  set(value) {
    // .trim değiştiricisi kullanıldıysa kırpılmış değeri döndür
    if (modelModifiers.trim) {
      return value.trim()
    }
    // aksi hâlde değeri olduğu gibi döndür
    return value
  }
})
```

### TypeScript ile Kullanım <sup class="vt-badge ts" /> {#usage-with-typescript}

`defineProps` ve `defineEmits` gibi `defineModel` de model değerinin ve değiştiricilerin türlerini belirtmek için tür argümanları alabilir:

```ts
const modelValue = defineModel<string>()
//    ^? Ref<string | undefined>

// seçenekli varsayılan model, required olası undefined değerlerini kaldırır
const modelValue = defineModel<string>({ required: true })
//    ^? Ref<string>

const [modelValue, modifiers] = defineModel<string, 'trim' | 'uppercase'>()
//                 ^? Record<'trim' | 'uppercase', true | undefined>
```

## defineExpose() {#defineexpose}

`<script setup>` kullanan bileşenler **varsayılan olarak kapalıdır**. Yani bileşenin şablon ref'leri (template ref) veya `$parent` zincirleri üzerinden alınan herkese açık örneği, `<script setup>` içinde bildirilen bağlamaların hiçbirini **dışa açmaz**.

Bir `<script setup>` bileşeninde özellikleri açıkça dışa açmak için `defineExpose` derleyici makrosunu kullanın:

```vue
<script setup>
import { ref } from 'vue'

const a = 1
const b = ref(2)

defineExpose({
  a,
  b
})
</script>
```

Bir üst bileşen bu bileşenin örneğini şablon ref'leri üzerinden aldığında, elde ettiği örnek `{ a: number, b: number }` biçiminde olur (ref'lerin değerleri, normal örneklerde olduğu gibi otomatik olarak açılır).

## defineOptions() {#defineoptions}

- Yalnızca 3.3+ sürümlerinde desteklenir

Bu makro, ayrı bir `<script>` bloğu kullanmanız gerekmeden bileşen seçeneklerini doğrudan `<script setup>` içinde bildirmek için kullanılabilir:

```vue
<script setup>
defineOptions({
  inheritAttrs: false,
  customOptions: {
    /* ... */
  }
})
</script>
```

- Bu bir makrodur. Seçenekler modül kapsamına taşınır ve `<script setup>` içinde bir değişmezle tanımlanmış sabitler dışındaki yerel değişkenlere erişemez.

## defineSlots()<sup class="vt-badge ts"/> {#defineslots}

- Yalnızca 3.3+ sürümlerinde desteklenir

Bu makroyla IDE'lere slot adını ve slot prop'larının türlerini denetlemeleri için tür ipuçları verebilirsiniz.

`defineSlots()` yalnızca bir tür parametresi kabul eder, çalışma zamanı argümanı almaz. Tür parametresi, özellik anahtarının slot adı, değer türünün ise slot fonksiyonu olduğu bir tür değişmezi olmalıdır. Fonksiyonun ilk argümanı slot'un almayı beklediği prop'ları içerir. Şablondaki slot prop'ları için bu argümanın türü kullanılır. Dönüş türü şu anda yok sayılır ve `any` olabilir, ancak gelecekte slot içeriğini denetlemek için bundan yararlanabiliriz.

Makro ayrıca `slots` nesnesini döndürür. Bu nesne, setup bağlamında sunulan veya `useSlots()`'un döndürdüğü `slots` nesnesine eş değerdir.

```vue
<script setup lang="ts">
const slots = defineSlots<{
  default(props: { msg: string }): any
}>()
</script>
```

## `useSlots()` ve `useAttrs()` {#useslots-useattrs}

Şablonda `slots` ve `attrs` nesnelerine doğrudan `$slots` ve `$attrs` olarak erişebildiğiniz için bunları `<script setup>` içinde kullanmaya nadiren ihtiyaç duyarsınız. Gerektiğinde sırasıyla `useSlots` ve `useAttrs` yardımcılarını kullanın:

```vue
<script setup>
import { useSlots, useAttrs } from 'vue'

const slots = useSlots()
const attrs = useAttrs()
</script>
```

`useSlots` ve `useAttrs`, sırasıyla `setupContext.slots` ve `setupContext.attrs` ile eş değer nesneler döndüren gerçek çalışma zamanı fonksiyonlarıdır. Normal Composition API fonksiyonlarında da kullanılabilirler.

## Normal `<script>` ile birlikte kullanım {#usage-alongside-normal-script}

`<script setup>`, normal `<script>` ile birlikte kullanılabilir. Şu durumlarda normal bir `<script>` bloğuna ihtiyaç duyabilirsiniz:

- `inheritAttrs` veya plugin'lerle etkinleştirilen özel seçenekler gibi `<script setup>` içinde ifade edilemeyen seçenekleri bildirmek (3.3+ sürümlerinde bunun yerine [`defineOptions`](/api/sfc-script-setup#defineoptions) kullanılabilir).
- `export const version = 1` gibi adlandırılmış bir değeri dışa aktarmak (named export). `export interface Props { msg: string }` gibi yalnızca tür içeren dışa aktarımlara `<script setup lang="ts">` içinde izin verilir, çünkü TypeScript bunları derleme sırasında kaldırır.
- Bir yan etkiyi yalnızca bir kez çalıştırmak veya bir nesneyi yalnızca bir kez oluşturmak.

```vue
<script>
// normal <script>, modül kapsamında çalışır (yalnızca bir kez)
runSideEffectOnce()

// ek seçenekleri bildir
export default {
  inheritAttrs: false,
  customOptions: {}
}
</script>

<script setup>
// setup() kapsamında çalışır (her örnek için)
</script>
```

Aynı bileşende `<script setup>` ile `<script>`'i birleştirme desteği yukarıda açıklanan senaryolarla sınırlıdır. Özellikle:

- `props` ve `emits` gibi `<script setup>` ile zaten tanımlanabilen seçenekler için ayrı bir `<script>` bölümü **KULLANMAYIN**.
- `<script setup>` içinde oluşturulan değişkenler bileşen örneğine özellik olarak eklenmez, bu nedenle Options API'den erişilemez. API'leri bu şekilde karıştırmamanızı şiddetle öneririz.

Kullanım senaryonuz desteklenmiyorsa `<script setup>` yerine [`setup()`](/api/composition-api-setup) fonksiyonunu açıkça tanımlamayı düşünmelisiniz.

## Üst düzey `await` {#top-level-await}

Üst düzey `await`, `<script setup>` içinde kullanılabilir. Ortaya çıkan kod `async setup()` olarak derlenir:

```vue
<script setup>
const post = await fetch(`/api/post/1`).then((r) => r.json())
</script>
```

Ayrıca sonucu beklenen ifade, `await` sonrasında geçerli bileşen örneğinin bağlamını koruyan bir biçimde otomatik olarak derlenir.

:::warning Not
`async setup()` fonksiyonunun şu anda hâlâ deneysel bir özellik olan [`Suspense`](/guide/built-ins/suspense.html) ile birlikte kullanılması gerekir. Bu özelliği gelecekteki bir sürümde son hâline getirip belgelemeyi planlıyoruz. Şimdiden merak ediyorsanız nasıl çalıştığını görmek için [testlerine](https://github.com/vuejs/core/blob/main/packages/runtime-core/__tests__/components/Suspense.spec.ts) bakabilirsiniz.
:::

## İçe Aktarma Deyimleri {#imports-statements}

Vue'daki içe aktarma deyimleri [ECMAScript modül belirtimine](https://nodejs.org/api/esm.html) uyar.
Ayrıca derleme aracınızın yapılandırmasında tanımlanan takma adları kullanabilirsiniz:

```vue
<script setup>
import { ref } from 'vue'
import { componentA } from './Components'
import { componentB } from '@/Components'
import { componentC } from '~/Components'
</script>
```

## Generic'ler <sup class="vt-badge ts" /> {#generics}

Generic tür parametreleri, `<script>` etiketindeki `generic` niteliğiyle bildirilebilir:

```vue
<script setup lang="ts" generic="T">
defineProps<{
  items: T[]
  selected: T
}>()
</script>
```

`generic` değeri, TypeScript'te `<...>` arasındaki parametre listesiyle tamamen aynı şekilde çalışır. Örneğin birden fazla parametre, `extends` kısıtlamaları ve varsayılan türler kullanabilir, içe aktarılan türlere başvurabilirsiniz:

```vue
<script
  setup
  lang="ts"
  generic="T extends string | number, U extends Item"
>
import type { Item } from './types'
defineProps<{
  id: T
  list: U[]
}>()
</script>
```

Tür çıkarılamadığında, türleri açıkça aktarmak için `@vue-generic` yönergesini kullanabilirsiniz:

```vue
<template>
  <!-- @vue-generic {import('@/api').Actor} -->
  <ApiSelect v-model="peopleIds" endpoint="/api/actors" id-prop="actorId" />

  <!-- @vue-generic {import('@/api').Genre} -->
  <ApiSelect v-model="genreIds" endpoint="/api/genres" id-prop="genreId" />
</template>
```

Bir `ref` içinde generic bir bileşene başvurmak için [`vue-component-type-helpers`](https://www.npmjs.com/package/vue-component-type-helpers) kütüphanesini kullanmanız gerekir, çünkü `InstanceType` çalışmaz.

```vue
<script
  setup
  lang="ts"
>
import componentWithoutGenerics from '../component-without-generics.vue';
import genericComponent from '../generic-component.vue';

import type { ComponentExposed } from 'vue-component-type-helpers';

// Generic içermeyen bir bileşen için çalışır
ref<InstanceType<typeof componentWithoutGenerics>>();

ref<ComponentExposed<typeof genericComponent>>();
```

## Kısıtlamalar {#restrictions}

- Modüllerin çalıştırılma biçimindeki fark nedeniyle `<script setup>` içindeki kod, SFC bağlamına dayanır. Bu kod harici `.js` veya `.ts` dosyalarına taşındığında hem geliştiriciler hem de araçlar için kafa karışıklığına yol açabilir. Bu nedenle **`<script setup>`**, `src` niteliğiyle birlikte kullanılamaz.
- `<script setup>`, DOM içi kök bileşen şablonunu desteklemez. ([İlgili tartışma](https://github.com/vuejs/core/issues/8391))
