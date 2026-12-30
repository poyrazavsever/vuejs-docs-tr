# Composition API ile TS {#typescript-with-composition-api}

<ScrimbaLink href="https://scrimba.com/links/vue-ts-composition-api" title="Vue.js Composition API ile ücretsiz TypeScript dersi" type="scrimba">
  Scrimba'da etkileşimli bir video dersi izleyin
</ScrimbaLink>

> Bu sayfa, Vue'yu TypeScript ile kullanmayı anlatan [Genel Bakış](./overview) sayfasını daha önce okuduğunuzu varsayar.

## Bileşen Prop'larına Tür Verme {#typing-component-props}

### `<script setup>` Kullanımı {#using-script-setup}

`<script setup>` kullanırken `defineProps()` makrosu, kendisine aktarılan argümandan prop'ların türlerini çıkarabilir:

```vue
<script setup lang="ts">
const props = defineProps({
  foo: { type: String, required: true },
  bar: Number
})

props.foo // string
props.bar // number | undefined
</script>
```

`defineProps()` makrosuna aktardığınız argüman çalışma zamanında `props` seçeneği olarak kullanılır. Bu nedenle buna çalışma zamanı bildirimi (runtime declaration) denir.

Ancak prop'ları yalnızca türlerle tanımlamak için generic bir tür argümanı aktarmak genellikle daha anlaşılır bir yoldur:

```vue
<script setup lang="ts">
const props = defineProps<{
  foo: string
  bar?: number
}>()
</script>
```

Bu kullanıma türe dayalı bildirim (type-based declaration) denir. Derleyici, tür argümanına bakarak bu bildirime karşılık gelen çalışma zamanı seçeneklerini mümkün olduğunca doğru çıkarmaya çalışır. Bu durumda ikinci örnek derlendiğinde ilk örnekteki çalışma zamanı seçeneklerinin aynısı elde edilir.

Türe dayalı bildirimi veya çalışma zamanı bildirimini kullanabilirsiniz, ancak ikisini aynı anda kullanamazsınız.

Prop'ların türlerini ayrı bir arayüze de taşıyabiliriz:

```vue
<script setup lang="ts">
interface Props {
  foo: string
  bar?: number
}

const props = defineProps<Props>()
</script>
```

`Props` arayüzünü göreli bir yol veya yol takma adı (path alias, örneğin `@/types`) kullanarak başka bir dosyadan ya da harici bir bağımlılıktan (örneğin `node_modules`) içe aktardığınızda da bu yaklaşım geçerlidir. Bu özellik, TypeScript'in Vue'nun eş bağımlılığı (peer dependency) olmasını gerektirir.

```vue
<script setup lang="ts">
import type { Props } from './foo'

const props = defineProps<Props>()
</script>
```

#### Söz Dizimi Sınırlamaları {#syntax-limitations}

3.2 ve önceki sürümlerde `defineProps()`'un generic tür parametresi olarak yalnızca bir tür değişmezi (type literal) veya yerel bir arayüze başvuru kullanılabiliyordu.

Bu sınırlama 3.3 sürümünde giderildi. Vue'nun son sürümü, tür parametresi konumunda içe aktarılan türlere ve sınırlı sayıda karmaşık türe başvurmayı destekler. Türden çalışma zamanı seçeneklerine dönüşüm hâlâ soyut söz dizimi ağacına (AST) dayandığı için koşullu türler (conditional type) gibi gerçek tür analizi gerektiren bazı karmaşık türler desteklenmez. Tek bir prop'un türünü belirtmek için koşullu tür kullanabilirsiniz, ancak prop nesnesinin tamamı için kullanamazsınız.

### Varsayılan Prop Değerleri {#props-default-values}

Türe dayalı bildirim kullanırken prop'ların varsayılan değerlerini bildiremeyiz. Bu sorunu [Tepkisel Prop'larda Yapı Bozumu](/guide/components/props#reactive-props-destructure) <sup class="vt-badge" data-text="3.5+" /> ile çözebiliriz:

```ts
interface Props {
  msg?: string
  labels?: string[]
}

const { msg = 'hello', labels = ['one', 'two'] } = defineProps<Props>()
```

3.4 ve önceki sürümlerde tepkisel prop'larda yapı bozumu (destructure) varsayılan olarak etkin değildir. Bir diğer seçenek `withDefaults` derleyici makrosunu kullanmaktır:

```ts
interface Props {
  msg?: string
  labels?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  msg: 'hello',
  labels: () => ['one', 'two']
})
```

Derleyici bu bildirimi, prop'lar için çalışma zamanında kullanılan eş değer `default` seçeneklerine dönüştürür. Ayrıca `withDefaults` yardımcısı varsayılan değerlerin türünü denetler ve döndürülen `props` türünde varsayılan değeri bildirilen özelliklerin isteğe bağlılık işaretlerini kaldırır.

:::info
`withDefaults` kullanırken dizi veya nesne gibi değiştirilebilir referans türleri için varsayılan değerleri birer fonksiyonla sarmalamalısınız. Böylece bu değerlerin yanlışlıkla değiştirilmesini ve dışarıda yan etkilere (side effect) yol açmasını önlersiniz. Her bileşen örneği (instance) varsayılan değerin kendi kopyasını alır. Yapı bozumuyla birlikte varsayılan değer kullanırken buna gerek **yoktur**.
:::

### `<script setup>` Olmadan Kullanım {#without-script-setup}

`<script setup>` kullanmıyorsanız prop'larda tür çıkarımı (type inference) için `defineComponent()` kullanmanız gerekir. Vue, `setup()`'a aktarılan prop nesnesinin türünü `props` seçeneğinden çıkarır.

```ts
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    message: String
  },
  setup(props) {
    props.message // <-- tür: string
  }
})
```

### Karmaşık Prop Türleri {#complex-prop-types}

Türe dayalı bildirimde bir prop'a diğer türler gibi karmaşık bir tür de verebilirsiniz:

```vue
<script setup lang="ts">
interface Book {
  title: string
  author: string
  year: number
}

const props = defineProps<{
  book: Book
}>()
</script>
```

Çalışma zamanı bildiriminde `PropType` yardımcı türünü (utility type) kullanabiliriz:

```ts
import type { PropType } from 'vue'

const props = defineProps({
  book: Object as PropType<Book>
})
```

`props` seçeneğini doğrudan belirttiğimizde de kullanım hemen hemen aynıdır:

```ts
import { defineComponent } from 'vue'
import type { PropType } from 'vue'

export default defineComponent({
  props: {
    book: Object as PropType<Book>
  }
})
```

`props` seçeneği Options API ile daha sık kullanılır. Bu nedenle daha ayrıntılı örnekleri [Options API ile TS](/guide/typescript/options-api#typing-component-props) rehberinde bulabilirsiniz. Bu örneklerdeki teknikler `defineProps()` ile yapılan çalışma zamanı bildirimlerinde de geçerlidir.

## Bileşen Emit'lerine Tür Verme {#typing-component-emits}

`<script setup>` içinde `emit` fonksiyonuna da çalışma zamanı bildirimi veya tür bildirimiyle tür verebilirsiniz:

```vue
<script setup lang="ts">
// çalışma zamanı
const emit = defineEmits(['change', 'update'])

// seçeneğe dayalı
const emit = defineEmits({
  change: (id: number) => {
    // doğrulamanın sonucunu belirtmek için başarılıysa
    // `true`, başarısızsa `false` döndürün
  },
  update: (value: string) => {
    // doğrulamanın sonucunu belirtmek için başarılıysa
    // `true`, başarısızsa `false` döndürün
  }
})

// türe dayalı
const emit = defineEmits<{
  (e: 'change', id: number): void
  (e: 'update', value: string): void
}>()

// 3.3+: alternatif, daha kısa söz dizimi
const emit = defineEmits<{
  change: [id: number]
  update: [value: string]
}>()
</script>
```

Tür argümanı aşağıdakilerden biri olabilir:

1. [Çağrı imzaları](https://www.typescriptlang.org/docs/handbook/2/functions.html#call-signatures) içeren bir tür değişmezi biçiminde yazılmış çağrılabilir bir fonksiyon türü. Bu çağrı imzalarını (call signature) içeren tür, döndürülen `emit` fonksiyonunun türü olarak kullanılır.
2. Anahtarları olay adları olan bir tür değişmezi. Her anahtarın değeri, ilgili olayın kabul ettiği ek parametreleri temsil eden bir dizi veya demet (tuple) türüdür. Yukarıdaki örnekte her argümana açıkça bir ad verebilmek için isimli demetler (named tuple) kullanılır.

Örnekte de görüldüğü gibi tür bildirimi, emit edilen olayların tür kısıtlarını çok daha ayrıntılı belirlememizi sağlar.

`<script setup>` kullanmadığınızda `defineComponent()`, setup bağlamında dışa açılan `emit` fonksiyonunun hangi olaylara izin verdiğini çıkarabilir:

```ts
import { defineComponent } from 'vue'

export default defineComponent({
  emits: ['change'],
  setup(props, { emit }) {
    emit('change') // <-- tür denetimi / otomatik tamamlama
  }
})
```

## Bileşen Slot'larına Tür Verme {#typing-component-slots}

`<script setup>` içinde slot'lara `defineSlots()` makrosuyla <sup class="vt-badge" data-text="3.3+" /> tür verebilirsiniz. Makro, her anahtarın bir slot adı, her değerin ise o slot'un prop'larını alan bir fonksiyon olduğu bir tür değişmezi alır:

```vue
<script setup lang="ts">
defineSlots<{
  default(props: { msg: string }): any
}>()
</script>

<template>
  <slot msg="hello" />
</template>
```

Vue, şablondaki `<slot>` kullanımından slot türlerini çıkarabilir. `defineSlots()` ise slot'ların nasıl kullanılacağını açıkça tanımlayan bir sözleşme bildirmenizi sağlar. Böylece üst bileşenlerde slot adları ve slot prop'ları için daha iyi tür denetimi ve otomatik tamamlama elde edersiniz. Ayrıntılar için [defineSlots()](/api/sfc-script-setup#defineslots) bölümüne bakın.

### Özyinelemeli Bileşenlerde Slot'ları Aktarma {#forwarding-slots-in-recursive-components}

Bir bileşen, `<template #default="slotProps"><slot v-bind="slotProps" /></template>` ile bir slot'un tüm prop'larını alt bileşenin slot'una aktarabilir. Alt bileşen, bileşenin kendisiyse buna [özyinelemeli bileşen](/api/sfc-script-setup#recursive-components) denir. Bu durumda slot'un türünü `defineSlots()` ile açıkça bildirmezseniz TypeScript, `slotProps`'un türünü çıkaramaz ve `'slotProps' implicitly has type 'any'` hatasını verir:

```vue
<script setup lang="ts">
const props = defineProps<{ tier: number }>()

defineSlots<{
  default(props: { value: number }): any
}>()
</script>

<template>
  <div>
    <TreeNode v-if="props.tier > 1" :tier="props.tier - 1">
      <template #default="slotProps">
        <slot v-bind="slotProps" />
      </template>
    </TreeNode>
    <div v-else>
      <slot :value="props.tier" />
    </div>
  </div>
</template>
```


## `ref()`'e Tür Verme {#typing-ref}

Ref'in türü başlangıç değerinden çıkarılır:

```ts
import { ref } from 'vue'

// çıkarılan tür: Ref<number>
const year = ref(2020)

// => TS hatası: 'string' türü 'number' türüne atanamaz.
year.value = '2020'
```

Bazen bir ref'in tuttuğu değer için karmaşık bir tür belirtmemiz gerekebilir. Bunun için `Ref` türünü kullanabiliriz:

```ts
import { ref } from 'vue'
import type { Ref } from 'vue'

const year: Ref<string | number> = ref('2020')

year.value = 2020 // geçerli!
```

Varsayılan tür çıkarımını geçersiz kılmak için `ref()`'i çağırırken generic bir argüman da aktarabiliriz:

```ts
// elde edilen tür: Ref<string | number>
const year = ref<string | number>('2020')

year.value = 2020 // geçerli!
```

Generic bir tür argümanı aktarıp başlangıç değeri belirtmezseniz elde edeceğiniz birleşim türü (union type) `undefined` değerini de içerir:

```ts
// çıkarılan tür: Ref<number | undefined>
const n = ref<number>()
```

## `reactive()`'e Tür Verme {#typing-reactive}

`reactive()` de kendisine aktarılan argümandan örtük olarak tür çıkarımı yapar:

```ts
import { reactive } from 'vue'

// çıkarılan tür: { title: string }
const book = reactive({ title: 'Vue 3 Guide' })
```

Bir `reactive` özelliğinin türünü açıkça belirtmek için arayüz kullanabiliriz:

```ts
import { reactive } from 'vue'

interface Book {
  title: string
  year?: number
}

const book: Book = reactive({ title: 'Vue 3 Guide' })
```

:::tip
`reactive()`'e generic argüman aktarmanızı önermeyiz. Döndürülen tür, iç içe ref'lerin otomatik olarak açılmasını da hesaba kattığından generic argümanda verilen türden farklıdır.
:::

## `computed()`'a Tür Verme {#typing-computed}

`computed()` türünü getter'ın dönüş değerinden çıkarır:

```ts
import { ref, computed } from 'vue'

const count = ref(0)

// çıkarılan tür: ComputedRef<number>
const double = computed(() => count.value * 2)

// => TS hatası: 'number' türünde 'split' özelliği yok
const result = double.value.split('')
```

Generic bir argüman aktararak türü açıkça da belirtebilirsiniz:

```ts
const double = computed<number>(() => {
  // bu fonksiyon sayı döndürmezse tür hatası oluşur
})
```

## Olay İşleyicilerine Tür Verme {#typing-event-handlers}

Yerleşik DOM olaylarıyla çalışırken işleyiciye aktardığımız argümanın türünü doğru belirtmek yararlı olabilir. Şu örneği inceleyelim:

```vue
<script setup lang="ts">
function handleChange(event) {
  // `event` örtük olarak `any` türündedir
  console.log(event.target.value)
}
</script>

<template>
  <input type="text" @change="handleChange" />
</template>
```

Tür anotasyonu olmadan `event` argümanı örtük olarak `any` türünü alır. `tsconfig.json` dosyasında `"strict": true` veya `"noImplicitAny": true` kullanırsanız bu durum bir TS hatasına da yol açar. Bu nedenle olay işleyicilerinin argüman türünü açıkça belirtmenizi öneririz. Ayrıca `event`'in özelliklerine erişirken tür iddiası (type assertion) kullanmanız gerekebilir:

```ts
function handleChange(event: Event) {
  console.log((event.target as HTMLInputElement).value)
}
```

## Provide / Inject'e Tür Verme {#typing-provide-inject}

Bir değeri sağlama ve inject etme işlemlerini genellikle ayrı bileşenlerde yaparız. Vue, inject edilen değerlere doğru türü verebilmeniz için `Symbol` türünü genişleten generic `InjectionKey` arayüzünü sunar. Bu arayüz sayesinde inject edilen değerin türünü değeri sağlayan bileşenle kullanan bileşen arasında eşitleyebilirsiniz:

```ts
import { provide, inject } from 'vue'
import type { InjectionKey } from 'vue'

const key = Symbol() as InjectionKey<string>

provide(key, 'foo') // dize türünde olmayan bir değer sağlamak hataya yol açar

const foo = inject(key) // foo'nun türü: string | undefined
```

Birden fazla bileşende içe aktarabilmek için enjeksiyon anahtarını (injection key) ayrı bir dosyaya koymanızı öneririz.

Enjeksiyon anahtarı olarak dize kullandığınızda inject edilen değerin türü `unknown` olur. Bu türü generic bir tür argümanıyla açıkça belirtmeniz gerekir:

```ts
const foo = inject<string>('foo') // tür: string | undefined
```

Çalışma zamanında bu değeri sağlayan bir bileşen bulunmayabilir. Bu nedenle inject edilen değer yine de `undefined` olabilir.

Varsayılan değer vererek `undefined` türünü kaldırabilirsiniz:

```ts
const foo = inject<string>('foo', 'bar') // tür: string
```

Değerin her zaman sağlandığından eminseniz bir tür iddiasıyla TypeScript'in değeri belirttiğiniz türde kabul etmesini de sağlayabilirsiniz:

```ts
const foo = inject('foo') as string
```

## Şablon Ref'lerine Tür Verme {#typing-template-refs}

Tek Dosyalı Bileşenlerde (SFC) `useTemplateRef()` ile oluşturulan statik şablon ref'lerinin (template ref) türü, eşleşen `ref` niteliğinin hangi elementte kullanıldığına göre **otomatik olarak çıkarılabilir**. Bunun için Vue 3.5 ve hem IDE dil hizmetinin hem de `vue-tsc`'nin temelini oluşturan `@vue/language-tools` 2.1 kullanılır.

Otomatik tür çıkarımı mümkün olmadığında da generic bir argümanla şablon ref'inin türünü açıkça belirtebilirsiniz:

```ts
const el = useTemplateRef<HTMLInputElement>('el')
```

<details>
<summary>3.5 öncesi kullanım</summary>

Şablon ref'lerini oluştururken generic tür argümanını açıkça belirtmeli ve başlangıç değeri olarak `null` vermelisiniz:

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue'

const el = ref<HTMLInputElement | null>(null)

onMounted(() => {
  el.value?.focus()
})
</script>

<template>
  <input ref="el" />
</template>
```

</details>

Doğru DOM arayüzünü bulmak için [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#technical_summary) gibi sayfalara bakabilirsiniz.

Sıkı tür güvenliği (type safety) için `el.value` özelliğine erişirken isteğe bağlı zincirleme (optional chaining) veya tür koruyucusu kullanmanız gerekir. Çünkü ref'in değeri başlangıçta `null` olur ve bileşen mount edilene kadar öyle kalır. Başvurulan element `v-if` nedeniyle unmount edilirse ref'in değeri tekrar `null` olarak ayarlanabilir.

## Bileşen Şablon Ref'lerine Tür Verme {#typing-component-template-refs}

Tek Dosyalı Bileşenlerde `useTemplateRef()` ile oluşturulan statik ref'lerin türü, eşleşen `ref` niteliğinin hangi elementte veya bileşende kullanıldığına göre **otomatik olarak çıkarılabilir**. Bunun için Vue 3.5 ve hem IDE dil hizmetinin hem de `vue-tsc`'nin temelini oluşturan `@vue/language-tools` 2.1 kullanılır.

Otomatik tür çıkarımı mümkün olmadığında da (örneğin Tek Dosyalı Bileşen kullanmadığınızda veya dinamik bileşen kullandığınızda) generic bir argümanla şablon ref'inin türünü açıkça belirtebilirsiniz.

İçe aktardığımız bir bileşenin örnek türünü elde etmek için önce `typeof` ile bileşenin türünü almamız gerekir. Ardından TypeScript'in yerleşik `InstanceType` yardımcısıyla bu türden örnek türünü çıkarırız:

```vue{6,7} [App.vue]
<script setup lang="ts">
import { useTemplateRef } from 'vue'
import Foo from './Foo.vue'
import Bar from './Bar.vue'

type FooType = InstanceType<typeof Foo>
type BarType = InstanceType<typeof Bar>

const compRef = useTemplateRef<FooType | BarType>('comp')
</script>

<template>
  <component :is="Math.random() > 0.5 ? Foo : Bar" ref="comp" />
</template>
```

Bileşenin tam türüne erişemediğinizde veya bu türün önemi olmadığında `ComponentPublicInstance` kullanabilirsiniz. Bu tür yalnızca `$el` gibi tüm bileşenlerde ortak olan özellikleri içerir:

```ts
import { useTemplateRef } from 'vue'
import type { ComponentPublicInstance } from 'vue'

const child = useTemplateRef<ComponentPublicInstance>('child')
```

Başvurduğunuz bileşen `MyGenericModal` gibi bir [generic bileşen](/guide/typescript/overview.html#generic-components) olabilir:

```vue [MyGenericModal.vue]
<script setup lang="ts" generic="ContentType extends string | number">
import { ref } from 'vue'

const content = ref<ContentType | null>(null)

const open = (newContent: ContentType) => (content.value = newContent)

defineExpose({
  open
})
</script>
```

`InstanceType` bu kullanımı desteklemediği için bileşene [`vue-component-type-helpers`](https://www.npmjs.com/package/vue-component-type-helpers) kütüphanesindeki `ComponentExposed` türüyle başvurmanız gerekir.

```vue [App.vue]
<script setup lang="ts">
import { useTemplateRef } from 'vue'
import MyGenericModal from './MyGenericModal.vue'
import type { ComponentExposed } from 'vue-component-type-helpers'

const modal =
  useTemplateRef<ComponentExposed<typeof MyGenericModal>>('modal')

const openModal = () => {
  modal.value?.open('newValue')
}
</script>
```

`@vue/language-tools` 2.1+ ile statik şablon ref'lerinin türleri otomatik olarak çıkarılabilir. Yukarıdaki kullanımın yalnızca uç durumlarda gerekli olduğunu unutmayın.

## Global Özel Yönergelere Tür Verme {#typing-global-custom-directives}

`app.directive()` ile bildirdiğiniz global özel yönergeler (directive) için tür ipuçlarından (type hint) ve tür denetiminden yararlanmak istiyorsanız `GlobalDirectives` arayüzünü genişletebilirsiniz.

```ts [src/directives/highlight.ts]
import type { Directive } from 'vue'

export type HighlightDirective = Directive<HTMLElement, string>

declare module 'vue' {
  export interface GlobalDirectives {
    // v ön ekini kullanın (v-highlight)
    vHighlight: HighlightDirective
  }
}

export default {
  mounted: (el, binding) => {
    el.style.backgroundColor = binding.value
  }
} satisfies HighlightDirective
```

```ts [main.ts]
import highlight from './directives/highlight'
// ...diğer kodlar
const app = createApp(App)
app.directive('highlight', highlight)
```

Bileşen içinde kullanım

```vue [App.vue]
<template>
  <p v-highlight="'blue'">This sentence is important!</p>
</template>
```
