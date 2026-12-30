# Özel Elementler {#built-in-special-elements}

:::info Bileşen Değildir
`<component>`, `<slot>` ve `<template>`, bileşen benzeri özelliklerdir ve şablon söz diziminin bir parçasıdır. Gerçek bileşen değildirler ve şablon derlenirken ortadan kalkarlar. Bu nedenle şablonlarda geleneksel olarak küçük harfle yazılırlar.
:::

## `<component>` {#component}

Dinamik bileşenleri veya elementleri render etmek için kullanılan bir "meta bileşen".

- **Props**

  ```ts
  interface DynamicComponentProps {
    is: string | Component
  }
  ```

- **Ayrıntılar**

  Render edilecek asıl bileşeni `is` prop'u belirler.

  - `is` bir dize olduğunda HTML etiketi adı veya bir bileşenin kayıtlı adı olabilir.

  - Bunun yerine `is`, doğrudan bir bileşenin tanımına da bağlanabilir.

- **Örnek**

  Bileşenleri kayıtlı adlarıyla render etme (Options API):

  ```vue
  <script>
  import Foo from './Foo.vue'
  import Bar from './Bar.vue'

  export default {
    components: { Foo, Bar },
    data() {
      return {
        view: 'Foo'
      }
    }
  }
  </script>

  <template>
    <component :is="view" />
  </template>
  ```

  Bileşenleri tanımlarıyla render etme (`<script setup>` ile Composition API):

  ```vue
  <script setup>
  import Foo from './Foo.vue'
  import Bar from './Bar.vue'
  </script>

  <template>
    <component :is="Math.random() > 0.5 ? Foo : Bar" />
  </template>
  ```

  HTML elementlerini render etme:

  ```vue-html
  <component :is="href ? 'a' : 'span'"></component>
  ```

  Tüm [yerleşik bileşenleri](./built-in-components) `is` prop'una aktarabilirsiniz. Ancak bileşenleri adlarıyla aktarmak istiyorsanız önce kaydetmeniz gerekir. Örneğin:

  ```vue
  <script>
  import { Transition, TransitionGroup } from 'vue'

  export default {
    components: {
      Transition,
      TransitionGroup
    }
  }
  </script>

  <template>
    <component :is="isGroup ? 'TransitionGroup' : 'Transition'">
      ...
    </component>
  </template>
  ```

  Örneğin `<script setup>` içinde olduğu gibi, `is` prop'una bileşenin adı yerine kendisini aktarırsanız bileşeni kaydetmeniz gerekmez.

  Bir `<component>` etiketinde `v-model` kullandığınızda şablon derleyicisi, diğer bileşenlerde olduğu gibi `v-model`'i bir `modelValue` prop'una ve bir `update:modelValue` olay dinleyicisine dönüştürür. Ancak bu yapı `<input>` veya `<select>` gibi native HTML elementleriyle uyumlu değildir. Bu nedenle `v-model`, dinamik olarak oluşturulan native bir elementle çalışmaz:

  ```vue
  <script setup>
  import { ref } from 'vue'

  const tag = ref('input')
  const username = ref('')
  </script>

  <template>
    <!-- 'input' yerel bir HTML elementi olduğu için bu çalışmaz -->
    <component :is="tag" v-model="username" />
  </template>
  ```

  Gerçek uygulamalarda native form alanları genellikle bileşenlerle sarmalandığından bu uç durumla pek karşılaşılmaz. Native bir elementi doğrudan kullanmanız gerekiyorsa `v-model` yerine niteliği ve olayı ayrı ayrı kendiniz yazabilirsiniz.

- **Ayrıca bakınız** [Dinamik Bileşenler](/guide/essentials/component-basics#dynamic-components)

## `<slot>` {#slot}

Şablonlarda slot içeriğinin render edileceği slot çıkış noktalarını (slot outlet) belirtir.

- **Props**

  ```ts
  interface SlotProps {
    /**
     * <slot>'a aktarılan tüm prop'lar kapsamlı slot'lara
     * argüman olarak iletilir.
     */
    [key: string]: any
    /**
     * Slot adını belirtmek için ayrılmıştır.
     */
    name?: string
  }
  ```

- **Ayrıntılar**

  `<slot>` elementi, slot adını belirtmek için `name` niteliğini kullanabilir. `name` belirtilmediğinde varsayılan slot'u render eder. Slot elementine verilen ek nitelikler üst bileşende tanımlanan kapsamlı slot'a (scoped slot) slot prop'ları olarak aktarılır.

  Elementin yerini, eşleşen slot içeriği alır.

  Vue şablonlarındaki `<slot>` elementleri JavaScript'e derlenir, bu nedenle [native `<slot>` elementleriyle](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/slot) karıştırılmamalıdır.

- **Ayrıca bakınız** [Bileşenler - Slot'lar](/guide/components/slots)

## `<template>` {#template}

DOM'da bir element render etmeden yerleşik bir yönerge (directive) kullanmak istediğinizde `<template>` etiketi yer tutucu (placeholder) görevi görür.

- **Ayrıntılar**

  Vue, `<template>` etiketini yalnızca şu yönergelerden biriyle birlikte kullanıldığında özel olarak işler:

  - `v-if`, `v-else-if` veya `v-else`
  - `v-for`
  - `v-slot`

  Bu yönergelerden hiçbiri yoksa Vue etiketi [native bir `<template>` elementi](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template) olarak render eder.

  `v-for` içeren bir `<template>`, [`key` niteliğine](/api/built-in-special-attributes#key) de sahip olabilir. Diğer tüm nitelikler ve yönergeler, karşılık gelen bir element olmadan anlam taşımadıkları için atılır.

  Tek Dosyalı Bileşenler (SFC), şablonun tamamını sarmak için [üst düzey bir `<template>` etiketi](/api/sfc-spec#language-blocks) kullanır. Bu kullanım, yukarıda açıklanan `<template>` kullanımından ayrıdır. Üst düzeydeki bu etiket şablonun bir parçası değildir ve şablon söz diziminin yönerge gibi öğelerini desteklemez.

- **Ayrıca bakınız**
  - [Rehber - `<template>` Üzerinde `v-if`](/guide/essentials/conditional#v-if-on-template)
  - [Rehber - `<template>` Üzerinde `v-for` Kullanımı](/guide/essentials/list#v-for-on-template)
  - [Rehber - İsimli Slot'lar](/guide/components/slots#named-slots)
