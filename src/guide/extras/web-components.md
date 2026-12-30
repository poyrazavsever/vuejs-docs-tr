# Vue ve Web Bileşenleri {#vue-and-web-components}

[Web Bileşenleri](https://developer.mozilla.org/en-US/docs/Web/Web_Components) (Web Components), geliştiricilerin yeniden kullanılabilir custom element'ler oluşturmasını sağlayan bir dizi yerleşik web API'sinin ortak adıdır.

Vue'yu ve Web Bileşenlerini öncelikle birbirini tamamlayan teknolojiler olarak görüyoruz. Vue, custom element'leri hem kullanmak hem de oluşturmak için güçlü destek sunar. İster custom element'leri mevcut bir Vue uygulamasına entegre edin ister Vue ile custom element'ler oluşturup dağıtın, bu yolu izleyen pek çok geliştirici var.

## Vue'da Custom Element Kullanma {#using-custom-elements-in-vue}

Vue, [Custom Elements Everywhere testlerinden %100 puan alır](https://custom-elements-everywhere.com/libraries/vue/results/results.html). Bir Vue uygulamasında custom element kullanımı, birkaç noktaya dikkat ettiğiniz sürece büyük ölçüde yerleşik HTML elementlerinin kullanımıyla aynıdır:

### Bileşen Çözümlemesini Atlama {#skipping-component-resolution}

Vue varsayılan olarak, yerleşik olmayan bir HTML etiketini custom element olarak render etmeden önce onu kayıtlı bir Vue bileşeni olarak çözümlemeye çalışır. Çözümleme başarısız olursa Vue, geliştirme sırasında "failed to resolve component" uyarısını verir. Vue'nun belirli elementleri custom element olarak ele alıp bileşen çözümlemesini (component resolution) atlaması için [`compilerOptions.isCustomElement` seçeneğini](/api/application#app-config-compileroptions) belirtebilirsiniz.

Vue'yu derleme araçlarıyla kullanıyorsanız bu seçeneği derleme yapılandırmasında belirtmelisiniz çünkü seçenek derleme zamanında uygulanır.

#### Tarayıcı İçi Yapılandırma Örneği {#example-in-browser-config}

```js
// Yalnızca derleme tarayıcıda yapıldığında çalışır.
// Derleme araçları kullanıyorsanız aşağıdaki yapılandırma örneklerine bakın.
app.config.compilerOptions.isCustomElement = (tag) => tag.includes('-')
```

#### Vite Yapılandırma Örneği {#example-vite-config}

```js [vite.config.js]
import vue from '@vitejs/plugin-vue'

export default {
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Kısa çizgi içeren tüm etiketleri custom element olarak ele alın
          isCustomElement: (tag) => tag.includes('-')
        }
      }
    })
  ]
}
```

#### Vue CLI Yapılandırma Örneği {#example-vue-cli-config}

```js [vue.config.js]
module.exports = {
  chainWebpack: (config) => {
    config.module
      .rule('vue')
      .use('vue-loader')
      .tap((options) => ({
        ...options,
        compilerOptions: {
          // ion- ile başlayan tüm etiketleri custom element olarak ele alın
          isCustomElement: (tag) => tag.startsWith('ion-')
        }
      }))
  }
}
```

### DOM Özelliklerini Geçirme {#passing-dom-properties}

DOM nitelikleri yalnızca dize olabildiğinden karmaşık verileri custom element'lere DOM özelliği olarak geçirmemiz gerekir. Vue 3, bir custom element'in prop'larını ayarlarken DOM özelliğinin varlığını `in` operatörüyle otomatik olarak kontrol eder. Anahtar varsa değeri DOM özelliği olarak ayarlamayı tercih eder. Bu nedenle custom element [önerilen uygulamaları](https://web.dev/custom-elements-best-practices/) izliyorsa çoğu durumda bunu düşünmeniz gerekmez.

Nadiren, veriyi DOM özelliği olarak geçirmeniz gerektiği hâlde custom element bu özelliği doğru tanımlamayabilir ya da yansıtmayabilir. Böylece `in` kontrolü başarısız olur. Bu durumda `.prop` değiştiricisini (modifier) kullanarak Vue'yu `v-bind` ile bağlanan değeri DOM özelliği olarak ayarlamaya zorlayabilirsiniz:

```vue-html
<my-element :user.prop="{ name: 'jack' }"></my-element>

<!-- kısa yazım karşılığı -->
<my-element .user="{ name: 'jack' }"></my-element>
```

## Vue ile Custom Element Oluşturma {#building-custom-elements-with-vue}

Custom element'lerin başlıca avantajı, herhangi bir framework ile, hatta framework olmadan da kullanılabilmeleridir. Bileşenleri kullanacak geliştirici farklı frontend teknolojileri kullanıyor olabilir. Ayrıca uygulamayı, kullandığı bileşenlerin iç işleyişinden bağımsız tutmak isteyebilirsiniz. Custom element'ler her iki durumda da bileşen dağıtmak için idealdir.

### defineCustomElement {#definecustomelement}

[`defineCustomElement`](/api/custom-elements#definecustomelement) metodu sayesinde Vue bileşenleri için kullandığınız API'lerle custom element de oluşturabilirsiniz. Bu metot [`defineComponent`](/api/general#definecomponent) ile aynı argümanı alır. Aralarındaki fark, `defineCustomElement` metodunun `HTMLElement` sınıfını genişleten bir custom element kurucusu (constructor) döndürmesidir:

```vue-html
<my-vue-element></my-vue-element>
```

```js
import { defineCustomElement } from 'vue'

const MyVueElement = defineCustomElement({
  // Standart Vue bileşen seçenekleri burada yer alır
  props: {},
  emits: {},
  template: `...`,

  // Yalnızca defineCustomElement için geçerli. Gölge köküne eklenecek CSS
  styles: [`/* inlined css */`]
})

// Custom element'i kaydedin.
// Kayıttan sonra sayfadaki tüm `<my-vue-element>` etiketleri
// bu custom element tanımına yükseltilir.
customElements.define('my-vue-element', MyVueElement)

// Elementin bir örneğini kodla da oluşturabilirsiniz
// (bu işlem yalnızca kayıttan sonra yapılabilir).
document.body.appendChild(
  new MyVueElement({
    // Başlangıç prop'ları (isteğe bağlı)
  })
)
```

#### Yaşam Döngüsü {#lifecycle}

- Bir Vue custom element'inin [`connectedCallback`](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_custom_elements#using_the_lifecycle_callbacks) metodu ilk kez çağrıldığında element, kendi gölge köküne (shadow root) dahili bir Vue bileşeni örneğini (instance) mount eder.

- Elementin `disconnectedCallback` metodu çağrıldığında Vue, bir mikro görev (microtask) döngüsü bekleyip elementin belgeden ayrılıp ayrılmadığını kontrol eder.

  - Element hâlâ belgedeyse yer değiştirmiştir ve Vue bileşen örneğini korur.

  - Element belgeden ayrılmışsa kaldırılmıştır ve Vue bileşen örneğini unmount eder.

#### Prop'lar {#props}

- Vue, `props` seçeneğiyle bildirilen tüm prop'ları custom element üzerinde özellik olarak tanımlar. Uygun durumlarda niteliklerle özellikler arasındaki yansıtmayı (reflection) otomatik olarak yönetir.

  - Nitelikler her zaman karşılık gelen özelliklere yansıtılır.

  - İlkel değer (primitive value) taşıyan özellikler (`string`, `boolean` veya `number`) nitelik olarak yansıtılır.

- Vue, `Boolean` veya `Number` türünde bildirilen prop'lar nitelik olarak ayarlandığında, her zaman dize olan bu nitelik değerlerini otomatik olarak istenen türe dönüştürür. Örneğin aşağıdaki prop bildirimini ele alalım:

  ```js
  props: {
    selected: Boolean,
    index: Number
  }
  ```

  Custom element'i şu şekilde kullanalım:

  ```vue-html
  <my-element selected index="1"></my-element>
  ```

  Vue, bileşen içinde `selected` prop'unu `true` (mantıksal değer), `index` prop'unu da `1` (sayı) değerine dönüştürür.

#### Olaylar {#events}

`this.$emit` veya setup içindeki `emit` ile emit edilen olaylar, custom element üzerinde yerleşik [CustomEvent olayları](https://developer.mozilla.org/en-US/docs/Web/Events/Creating_and_triggering_events#adding_custom_data_%E2%80%93_customevent) olarak tetiklenir. Vue, olayın ek argümanlarını (payload) CustomEvent nesnesinin `detail` özelliğinde bir dizi olarak dışa açar.

#### Slot'lar {#slots}

Bileşenin içinde slot'ları her zamanki gibi `<slot/>` elementiyle render edebilirsiniz. Ancak oluşturduğunuz element yalnızca [yerleşik slot söz dizimini](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_templates_and_slots) kabul eder:

- [Kapsamlı slot](/guide/components/slots#scoped-slots) (scoped slot) desteği yoktur.

- İsimli slot'ları geçirmek için `v-slot` yönergesi (directive) yerine `slot` niteliğini kullanın:

  ```vue-html
  <my-element>
    <div slot="named">hello</div>
  </my-element>
  ```

#### Provide / Inject {#provide-inject}

[Provide / Inject API'si](/guide/components/provide-inject#provide-inject) ve [Composition API'deki karşılığı](/api/composition-api-dependency-injection#provide), Vue ile tanımlanan custom element'ler arasında da çalışır. Bunun **yalnızca custom element'ler arasında** çalıştığına dikkat edin. Yani Vue ile tanımlanan bir custom element, custom element olmayan bir Vue bileşeninin sağladığı özellikleri inject edemez.

#### Uygulama Düzeyinde Yapılandırma <sup class="vt-badge" data-text="3.5+" /> {#app-level-config}

Bir Vue custom element'inin uygulama örneğini `configureApp` seçeneğiyle yapılandırabilirsiniz:

```js
defineCustomElement(MyComponent, {
  configureApp(app) {
    app.config.errorHandler = (err) => {
      /* ... */
    }
  }
})
```

### Custom Element Olarak SFC {#sfc-as-custom-element}

`defineCustomElement`, Vue'nun Tek Dosyalı Bileşenleriyle (SFC) de çalışır. Ancak araçların varsayılan yapılandırması, üretim derlemesi sırasında SFC'lerdeki `<style>` içeriğini yine çıkarıp tek bir CSS dosyasında birleştirir. Bir SFC'yi custom element olarak kullanırken genellikle bunun yerine `<style>` etiketlerini custom element'in gölge köküne eklemek istersiniz.

Resmî SFC araçları, SFC'leri "custom element modunda" içe aktarmayı destekler (`@vitejs/plugin-vue@^1.4.0` veya `vue-loader@^16.5.0` gerekir). Bu modda yüklenen bir SFC, `<style>` etiketlerini CSS dizeleri olarak satır içine alır ve bunları bileşenin `styles` seçeneği altında dışa açar. `defineCustomElement`, bu stilleri alır ve elementin örneği oluşturulduğunda bunları gölge köküne ekler.

Bu modu etkinleştirmek için bileşen dosyanızın adını `.ce.vue` ile bitirin:

```js
import { defineCustomElement } from 'vue'
import Example from './Example.ce.vue'

console.log(Example.styles) // ["/* inlined css */"]

// Custom element kurucusuna dönüştürün
const ExampleElement = defineCustomElement(Example)

// Kaydedin
customElements.define('my-example', ExampleElement)
```

Hangi dosyaların custom element modunda içe aktarılacağını özelleştirmek isterseniz (örneğin SFC'lerin _tümünü_ custom element olarak ele almak için) ilgili derleme plugin'lerine `customElement` seçeneğini geçirebilirsiniz:

- [@vitejs/plugin-vue](https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#using-vue-sfcs-as-custom-elements)
- [vue-loader](https://github.com/vuejs/vue-loader/tree/next#v16-only-options)

### Vue ile Custom Element Kütüphanesi Oluşturma İpuçları {#tips-for-a-vue-custom-elements-library}

Vue ile oluşturduğunuz custom element'ler Vue'nun çalışma zamanına bağımlıdır. Vue'nun çalışma zamanı, kullandığınız özelliklerin sayısına bağlı olarak toplam boyuta yaklaşık 16 kb ekler. Bu nedenle, tek bir custom element dağıtıyorsanız Vue ideal bir seçim değildir. Saf JavaScript (vanilla JavaScript), [petite-vue](https://github.com/vuejs/petite-vue) ya da küçük bir çalışma zamanı sunmaya odaklanan framework'leri tercih edebilirsiniz. Ancak karmaşık işlemler yapan bir grup custom element dağıtıyorsanız Vue her bir bileşeni çok daha az kodla yazmanızı sağlar ve bu kazanç boyut maliyetine fazlasıyla değer. Birlikte dağıttığınız element sayısı arttıkça bu ödünleşim sizin için daha avantajlı hâle gelir.

Custom element'ler Vue kullanan bir uygulamada kullanılacaksa Vue'yu derlemenin ürettiği bundle'ın dışında tutabilirsiniz. Böylece elementler, ana uygulamanın kullandığı Vue kopyasını kullanır.

Kullanıcılarınızın ihtiyaç duydukları element kurucularını içe aktarabilmeleri ve istedikleri etiket adlarıyla kaydedebilmeleri için kurucuları ayrı ayrı dışa aktarmanızı öneririz. Tüm elementleri otomatik olarak kaydeden bir yardımcı fonksiyonu da dışa aktarabilirsiniz. Aşağıda Vue ile oluşturulan bir custom element kütüphanesinin giriş noktası (entry point) örneği yer alıyor:

```js [elements.js]

import { defineCustomElement } from 'vue'
import Foo from './MyFoo.ce.vue'
import Bar from './MyBar.ce.vue'

const MyFoo = defineCustomElement(Foo)
const MyBar = defineCustomElement(Bar)

// Elementleri ayrı ayrı dışa aktarın
export { MyFoo, MyBar }

export function register() {
  customElements.define('my-foo', MyFoo)
  customElements.define('my-bar', MyBar)
}
```

Kütüphaneyi kullanan bir geliştirici elementleri bir Vue dosyasında kullanabilir:

```vue
<script setup>
import { register } from 'path/to/elements.js'
register()
</script>

<template>
  <my-foo ...>
    <my-bar ...></my-bar>
  </my-foo>
</template>
```

Elementleri başka herhangi bir framework'te, örneğin JSX destekleyen bir framework'te, kendi seçtiği adlarla da kullanabilir:

```jsx
import { MyFoo, MyBar } from 'path/to/elements.js'

customElements.define('some-foo', MyFoo)
customElements.define('some-bar', MyBar)

export function MyComponent() {
  return <>
    <some-foo ... >
      <some-bar ... ></some-bar>
    </some-foo>
  </>
}
```

### Vue Tabanlı Web Bileşenleri ve TypeScript {#web-components-and-typescript}

Vue SFC şablonları yazarken custom element olarak tanımladıklarınız dahil olmak üzere Vue bileşenlerinize [tür denetimi](/guide/scaling-up/tooling.html#typescript) uygulamak isteyebilirsiniz.

Custom element'ler, tarayıcıların yerleşik API'leriyle global olarak kaydedilir. Vue şablonlarında kullanıldıklarında varsayılan olarak tür çıkarımı (type inference) yapılmaz. Custom element olarak kaydedilen Vue bileşenlerinin türlerini Vue şablonlarında denetleyebilmek için [`GlobalComponents` arayüzünü](https://github.com/vuejs/language-tools/wiki/Global-Component-Types) genişleterek global bileşen türlerini kaydedebiliriz. JSX kullanıyorsanız bunun yerine [JSX.IntrinsicElements](https://www.typescriptlang.org/docs/handbook/jsx.html#intrinsic-elements) türünü genişletebilirsiniz. JSX için bu işlemi burada göstermiyoruz.

Vue ile oluşturduğunuz bir custom element'in türünü şöyle tanımlayabilirsiniz:

```typescript
import { defineCustomElement } from 'vue'

// Vue bileşenini içe aktarın.
import SomeComponent from './src/components/SomeComponent.ce.vue'

// Vue bileşenini bir custom element sınıfına dönüştürün.
export const SomeElement = defineCustomElement(SomeComponent)

// Element sınıfını tarayıcıya kaydetmeyi unutmayın.
customElements.define('some-element', SomeElement)

// Yeni element türünü Vue'nun GlobalComponents türüne ekleyin.
declare module 'vue' {
  interface GlobalComponents {
    // Burada Vue bileşeninin türünü geçirdiğinizden emin olun
    // (SomeElement *yerine* SomeComponent).
    // Custom element adları kısa çizgi içermelidir.
    // Bu nedenle burada kısa çizgili element adını kullanın.
    'some-element': typeof SomeComponent
  }
}
```

## Vue Kullanmayan Web Bileşenleri ve TypeScript {#non-vue-web-components-and-typescript}

Vue ile oluşturulmamış custom element'ler için SFC şablonlarında tür denetimini etkinleştirmenin önerilen yolu aşağıda açıklanıyor.

:::tip Not
Bu, kullanabileceğiniz yaklaşımlardan biridir. İzleyeceğiniz yol, custom element'leri oluşturmak için kullandığınız framework'e göre değişebilir.
:::

Bazı JavaScript özellikleri ve olayları tanımlanmış bir custom element'imiz olduğunu ve bu elementin `some-lib` adlı bir kütüphanenin parçası olarak dağıtıldığını varsayalım:

```ts [some-lib/src/SomeElement.ts]
// JavaScript özelliklerinin türleri belirtilmiş bir sınıf tanımlayın.
export class SomeElement extends HTMLElement {
  foo: number = 123
  bar: string = 'blah'

  lorem: boolean = false

  // Bu metot şablon türlerine açılmamalıdır.
  someMethod() {
    /* ... */
  }

  // ... uygulama ayrıntıları gösterilmiyor ...
  // ... elementin "apple-fell" adlı olayları tetiklediğini varsayın ...
}

customElements.define('some-element', SomeElement)

// Bu liste, framework şablonlarında (örneğin Vue SFC şablonlarında)
// tür denetimine dahil edilecek SomeElement özelliklerini içerir.
// Diğer özellikler dışa açılmaz.
export type SomeElementAttributes = 'foo' | 'bar'

// SomeElement'in tetiklediği olayların türlerini tanımlayın.
export type SomeElementEvents = {
  'apple-fell': AppleFellEvent
}

export class AppleFellEvent extends Event {
  /* ... ayrıntılar gösterilmiyor ... */
}
```

Uygulama ayrıntılarını burada göstermedik. Önemli olan, hem prop'lar hem de olaylar için tür tanımlarımızın olmasıdır.

Custom element tür tanımlarını Vue'ya kaydetmeyi kolaylaştıran bir yardımcı tür oluşturalım:

```ts [some-lib/src/DefineCustomElement.ts]
// Tanımlamamız gereken her element için bu yardımcı türü yeniden kullanabiliriz.
type DefineCustomElement<
  ElementType extends HTMLElement,
  Events extends EventMap = {},
  SelectedAttributes extends keyof ElementType = keyof ElementType
> = new () => ElementType & {
  // Şablon tür denetimine açılan özellikleri $props ile tanımlayın.
  // Vue, prop tanımlarını özellikle `$props` türünden okur.
  // Elementin prop'larını global HTML prop'ları ve
  // Vue'nun özel prop'larıyla birleştirdiğimize dikkat edin.
  /** @deprecated Custom element ref'i üzerinde $props özelliğini kullanmayın.
    Bu özellik yalnızca şablondaki prop türleri içindir. */
  $props: HTMLAttributes &
    Partial<Pick<ElementType, SelectedAttributes>> &
    PublicProps

  // Olay türlerini $emit ile tanımlayın.
  // Vue, olay türlerini doğrudan `$emit` türünden okur.
  // `Events` türünü `$emit`'in beklediği belirli biçime dönüştürdüğümüze dikkat edin.
  /** @deprecated Custom element ref'i üzerinde $emit özelliğini kullanmayın.
    Bu özellik yalnızca şablondaki prop türleri içindir. */
  $emit: VueEmit<Events>
}

type EventMap = {
  [event: string]: Event
}

// Bu tür, EventMap'i Vue'nun $emit türünün beklediği biçime dönüştürür.
type VueEmit<T extends EventMap> = EmitFn<{
  [K in keyof T]: (event: T[K]) => void
}>
```

:::tip Not
Bir custom element'e `ref` ile eriştiğimizde `$props` ve `$emit` özelliklerini yanlışlıkla kullanmayalım diye bu özellikleri “kullanımdan kaldırılacak” olarak işaretledik. Custom element'lerde bu özellikler yalnızca tür denetimine yarar. Aslında custom element örneklerinde bu özellikler bulunmaz.
:::

Artık bu yardımcı türle Vue şablonlarında tür denetimine açmak istediğimiz JavaScript özelliklerini seçebiliriz:

```ts [some-lib/src/SomeElement.vue.ts]
import {
  SomeElement,
  SomeElementAttributes,
  SomeElementEvents
} from './SomeElement.js'
import type { Component } from 'vue'
import type { DefineCustomElement } from './DefineCustomElement'

// Yeni element türünü Vue'nun GlobalComponents türüne ekleyin.
declare module 'vue' {
  interface GlobalComponents {
    'some-element': DefineCustomElement<
      SomeElement,
      SomeElementAttributes,
      SomeElementEvents
    >
  }
}
```

`some-lib` kütüphanesinin TypeScript kaynak dosyalarını derleyip çıktıyı `dist/` klasörüne yazdığını varsayalım. `some-lib` kullanan bir geliştirici `SomeElement`'i içe aktarıp bir Vue SFC'sinde aşağıdaki gibi kullanabilir:

```vue [SomeElementImpl.vue]
<script setup lang="ts">
// Bu içe aktarma elementi oluşturur ve tarayıcıya kaydeder.
import 'some-lib/dist/SomeElement.js'

// TypeScript ve Vue kullanıyorsanız Vue'ya özgü tür tanımını da içe aktarmalısınız
// (başka framework'leri kullananlar kendi framework'lerine özgü
// tür tanımlarını içe aktarabilir).
import type {} from 'some-lib/dist/SomeElement.vue.js'

import { useTemplateRef, onMounted } from 'vue'

const el = useTemplateRef('el')

onMounted(() => {
  console.log(
    el.value!.foo,
    el.value!.bar,
    el.value!.lorem,
    el.value!.someMethod()
  )

  // Bu prop'ları kullanmayın çünkü değerleri `undefined`
  // IDE bunları üstü çizili gösterir
  el.$props
  el.$emit
})
</script>

<template>
  <!-- Artık elementi tür denetimiyle kullanabiliriz: -->
  <some-element
    ref="el"
    :foo="456"
    :blah="'hello'"
    @apple-fell="
      (event) => {
        // Burada `event`'in türü `AppleFellEvent` olarak çıkarılır
      }
    "
  ></some-element>
</template>
```

Bir elementin tür tanımları yoksa özellik ve olay türlerini elle belirleyebilirsiniz:

```vue [SomeElementImpl.vue]
<script setup lang="ts">
// `some-lib` kütüphanesinin tür tanımı içermeyen yalın JavaScript'ten oluştuğunu
// ve TypeScript'in türleri çıkaramadığını varsayalım.
import { SomeElement } from 'some-lib'

// Önceki örnekteki yardımcı türü kullanacağız.
import { DefineCustomElement } from './DefineCustomElement'

type SomeElementProps = { foo?: number; bar?: string }
type SomeElementEvents = { 'apple-fell': AppleFellEvent }
interface AppleFellEvent extends Event {
  /* ... */
}

// Yeni element türünü Vue'nun GlobalComponents türüne ekleyin.
declare module 'vue' {
  interface GlobalComponents {
    'some-element': DefineCustomElement<
      SomeElementProps,
      SomeElementEvents
    >
  }
}

// ... önceki örnekte olduğu gibi, elemente işaret eden bir referans kullanın ...
</script>

<template>
  <!-- ... önceki örnekte olduğu gibi, elementi şablonda kullanın ... -->
</template>
```

Custom element geliştiricileri, framework'e özgü custom element tür tanımlarını kütüphanelerinden otomatik olarak dışa aktarmamalıdır. Örneğin bu tanımları, kütüphanenin geri kalanını da dışa aktaran bir `index.ts` dosyasından dışa aktarmamalıdırlar. Aksi hâlde kullanıcılar beklenmedik modül genişletme (module augmentation) hatalarıyla karşılaşır. Kullanıcılar, ihtiyaç duydukları framework'e özgü tür tanımı dosyasını içe aktarmalıdır.

## Web Bileşenleri ile Vue Bileşenlerinin Karşılaştırması {#web-components-vs-vue-components}

Bazı geliştiriciler, framework'e özgü bileşen modellerinden kaçınmak gerektiğini ve yalnızca custom element kullanmanın bir uygulamayı "gelecekteki değişikliklere karşı dayanıklı" kıldığını düşünüyor. Burada bu bakış açısının konuyu neden fazla basite indirgediğini düşündüğümüzü açıklamaya çalışacağız.

Custom element'lerle Vue bileşenlerinin bazı özellikleri gerçekten örtüşür. Her ikisiyle de yeniden kullanılabilir bileşenler tanımlayabilir, bu bileşenlere veri aktarabilir, bileşenlerden olay emit edebilir ve bileşenlerin yaşam döngüsünü (lifecycle) yönetebiliriz. Ancak Web Bileşenleri API'leri görece düşük seviyelidir ve temel işlevlerle sınırlıdır. Gerçek bir uygulama geliştirmek için platformun sunmadığı pek çok ek olanağa ihtiyaç duyarız:

- Bildirimsel (declarative) ve verimli bir şablon sistemi.

- Mantığı bileşenlerden ayırıp farklı bileşenlerde yeniden kullanmayı kolaylaştıran tepkisel bir durum yönetimi (state management) sistemi.

- Bileşenleri sunucuda render edip istemcide hydrate etmek için performanslı bir yol. Sunucu tarafında render etme (SSR), SEO ve [LCP gibi Web Vitals metrikleri](https://web.dev/vitals/) için önemlidir. Tarayıcının yerleşik API'leriyle oluşturulan custom element'lerde SSR genellikle DOM'u Node.js'te simüle etmeyi, ardından değiştirilen DOM'u serileştirmeyi (serialization) gerektirir. Vue SSR ise mümkün olduğunda şablonları dize birleştirme işlemlerine (string concatenation) derler ve bu çok daha verimlidir.

Vue'nun bileşen modeli, bu ihtiyaçlar gözetilerek bütünlüklü bir sistem olarak tasarlanmıştır.

Yetkin bir mühendislik ekibiyle muhtemelen tarayıcının yerleşik custom element desteği üzerine eşdeğer bir sistem kurabilirsiniz. Ancak böylece kendi framework'ünüzün uzun vadeli bakım yükünü üstlenir ve Vue gibi olgun bir framework'ün ekosisteminin ve topluluğunun sağladığı avantajlardan mahrum kalırsınız.

Bileşen modelini custom element'ler üzerine kuran framework'ler de var. Ancak bunların hepsi, yukarıdaki sorunlara kaçınılmaz olarak kendi çözümlerini getirmek zorundadır. Bu framework'leri kullanmak, söz konusu sorunları nasıl çözeceklerine ilişkin teknik kararlarını benimsemek anlamına gelir. Tanıtımlarında ne söylenirse söylensin, bu seçim sizi ileride yaşanabilecek değişikliklerden kendiliğinden korumaz.

Custom element'lerin sınırlayıcı olduğunu düşündüğümüz başka noktalar da var:

- Slot içeriğinin baştan değerlendirilmesi (eager evaluation), bileşenleri bir araya getirmeyi zorlaştırır. Vue'nun [kapsamlı slot'ları](/guide/components/slots#scoped-slots), bileşenleri bir araya getirmek için güçlü bir mekanizma sunar. Yerleşik slot'lar baştan değerlendirildiği için custom element'ler bu mekanizmayı destekleyemez. İçeriğin baştan değerlendirilmesi, slot'u alan bileşenin slot içeriğinin bir parçasını ne zaman render edeceğine ya da render edip etmeyeceğine karar verememesi anlamına da gelir.

- Günümüzde bir custom element'i dağıtırken CSS kurallarının kapsamını gölge DOM (shadow DOM) ile sınırlıyorsanız CSS'i JavaScript koduna gömmeniz gerekir. Böylece stiller çalışma zamanında gölge köklerine eklenebilir. Bu kullanım, SSR senaryolarında stillerin işaretleme (markup) içinde tekrarlanmasına da yol açar. Bu alanda [platform özellikleri](https://github.com/whatwg/html/pull/4898/) geliştiriliyor. Ancak bu özellikler henüz her yerde desteklenmiyor. Üretim ortamındaki performans ve SSR konusunda hâlâ çözülmesi gereken sorunlar var. Bu arada Vue SFC'leri, stilleri düz CSS dosyalarına çıkarmayı destekleyen [CSS kapsamlandırma mekanizmaları](/api/sfc-css-features) sunar.

Vue, web platformunun en güncel standartlarına her zaman ayak uyduracak. İşimizi kolaylaştırdıkları sürece platformun sunduğu olanaklardan memnuniyetle yararlanacağız. Ancak amacımız bugün kullanılabilen ve iyi çalışan çözümler sunmak. Bu nedenle yeni platform özelliklerini eleştirel bir gözle değerlendirerek kullanmamız ve standartların eksik kaldığı yerlerde bu eksikler giderilene kadar boşlukları doldurmamız gerekiyor.
