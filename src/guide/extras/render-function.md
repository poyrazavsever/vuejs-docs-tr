---
outline: deep
---

# Render Fonksiyonları ve JSX {#render-functions-jsx}

Vue, uygulama geliştirirken hemen her durumda şablon kullanmanızı önerir. Ancak bazı durumlarda JavaScript'in tüm programlama olanaklarından yararlanmanız gerekir. Böyle durumlarda **render fonksiyonu** (render function) kullanabilirsiniz.

> Sanal DOM ve render fonksiyonlarıyla yeni tanışıyorsanız önce [Render Mekanizması](/guide/extras/rendering-mechanism) bölümünü okuyun.

## Temel Kullanım {#basic-usage}

### Sanal Düğüm Oluşturma {#creating-vnodes}

Vue, sanal düğüm (vnode) oluşturmak için `h()` fonksiyonunu sunar:

```js
import { h } from 'vue'

const vnode = h(
  'div', // tür
  { id: 'foo', class: 'bar' }, // prop'lar
  [
    /* alt düğümler */
  ]
)
```

`h()`, **hyperscript** sözcüğünün kısaltmasıdır ve "HTML (hipermetin işaretleme dili) üreten JavaScript" anlamına gelir. Bu ad, pek çok sanal DOM uygulamasının benimsediği bir adlandırma geleneğinden gelir. `createVNode()` daha açıklayıcı bir ad olabilirdi, ancak bir render fonksiyonu içinde bu fonksiyonu defalarca çağırmanız gerektiğinde kısa bir ad işe yarar.

`h()` fonksiyonu oldukça esnek bir kullanım sunacak şekilde tasarlanmıştır:

```js
// tür dışındaki tüm argümanlar isteğe bağlıdır
h('div')
h('div', { id: 'foo' })

// prop'larda hem nitelikler hem de özellikler kullanılabilir
// Vue uygun atama biçimini otomatik olarak seçer
h('div', { class: 'bar', innerHTML: 'merhaba' })

// `.prop` ve `.attr` gibi prop değiştiricileri sırasıyla
// `.` ve `^` ön ekleriyle eklenebilir
h('div', { '.name': 'some-name', '^width': '100' })

// class ve style, şablonlarda olduğu gibi
// nesne ve dizi değerlerini destekler
h('div', { class: [foo, { bar }], style: { color: 'red' } })

// olay dinleyicileri onXxx biçiminde verilmelidir
h('div', { onClick: () => {} })

// alt düğümler argümanı bir dize olabilir
h('div', { id: 'foo' }, 'merhaba')

// prop yoksa bu argüman atlanabilir
h('div', 'merhaba')
h('div', [h('span', 'merhaba')])

// alt düğüm dizisi hem sanal düğümler hem de dizeler içerebilir
h('div', ['merhaba', h('span', 'merhaba')])
```

Oluşan sanal düğümün yapısı aşağıdaki gibidir:

```js
const vnode = h('div', { id: 'foo' }, [])

vnode.type // 'div'
vnode.props // { id: 'foo' }
vnode.children // []
vnode.key // null
```

:::warning Not
`VNode` arayüzünün tamamında başka birçok dahili özellik de bulunur, ancak yalnızca burada listelenen özelliklere dayanmanızı önemle öneririz. Böylece dahili özellikler değişirse kodunuz beklenmedik biçimde bozulmaz.
:::

### Render Fonksiyonlarını Tanımlama {#declaring-render-functions}

<div class="composition-api">

Composition API ile şablon kullanırken `setup()` kancasından döndürdüğünüz değerle verileri şablonun erişimine açarsınız. Render fonksiyonu kullanırken ise doğrudan render fonksiyonunu döndürebilirsiniz:

```js
import { ref, h } from 'vue'

export default {
  props: {
    /* ... */
  },
  setup(props) {
    const count = ref(1)

    // render fonksiyonunu döndürün
    return () => h('div', props.msg + count.value)
  }
}
```

Render fonksiyonu `setup()` içinde tanımlandığı için prop'lara ve aynı kapsamda tanımlanan tepkisel duruma (state) erişebilir.

Tek bir sanal düğümün yanı sıra dize veya dizi de döndürebilirsiniz:

```js
export default {
  setup() {
    return () => 'merhaba dünya!'
  }
}
```

```js
import { h } from 'vue'

export default {
  setup() {
    // birden fazla kök düğüm döndürmek için dizi kullanın
    return () => [
      h('div'),
      h('div'),
      h('div')
    ]
  }
}
```

:::tip
Doğrudan değer döndürmek yerine bir fonksiyon döndürdüğünüzden emin olun! Vue, `setup()` fonksiyonunu her bileşen için yalnızca bir kez çağırır. Döndürülen render fonksiyonunu ise birden çok kez çağırır.
:::

</div>
<div class="options-api">

`render` seçeneğini kullanarak render fonksiyonu tanımlayabilirsiniz:

```js
import { h } from 'vue'

export default {
  data() {
    return {
      msg: 'merhaba'
    }
  },
  render() {
    return h('div', this.msg)
  }
}
```

`render()` fonksiyonu, bileşen örneğine (instance) `this` üzerinden erişebilir.

Tek bir sanal düğümün yanı sıra dize veya dizi de döndürebilirsiniz:

```js
export default {
  render() {
    return 'merhaba dünya!'
  }
}
```

```js
import { h } from 'vue'

export default {
  render() {
    // birden fazla kök düğüm döndürmek için dizi kullanın
    return [
      h('div'),
      h('div'),
      h('div')
    ]
  }
}
```

</div>

Render fonksiyonu kullanan bir bileşende her bileşen örneğine özgü bir durum tutmanız gerekmiyorsa kodu kısaltmak için bileşeni doğrudan bir fonksiyon olarak tanımlayabilirsiniz:

```js
function Hello() {
  return 'merhaba dünya!'
}
```

Evet, bu geçerli bir Vue bileşenidir! Bu söz dizimi hakkında ayrıntılar için [Fonksiyonel Bileşenler](#functional-components) bölümüne bakın.

### Sanal Düğümler Benzersiz Olmalıdır {#vnodes-must-be-unique}

Bileşen ağacındaki tüm sanal düğümlerin benzersiz olması gerekir. Bu yüzden aşağıdaki render fonksiyonu geçersizdir:

```js
function render() {
  const p = h('p', 'hi')
  return h('div', [
    // Dikkat, aynı sanal düğüm iki kez kullanılmış!
    p,
    p
  ])
}
```

Aynı elementi veya bileşeni birden çok kez oluşturmak istiyorsanız bir fabrika fonksiyonu kullanabilirsiniz. Örneğin aşağıdaki render fonksiyonuyla birbirinin aynısı 20 paragrafı render edebilirsiniz:

```js
function render() {
  return h(
    'div',
    Array.from({ length: 20 }).map(() => {
      return h('p', 'hi')
    })
  )
}
```

### `<template>` İçinde Sanal Düğüm Kullanma {#using-vnodes-in-template}

```vue
<script setup>
import { h } from 'vue'

const vnode = h('button', ['Merhaba'])
</script>

<template>
  <!-- <component /> üzerinden -->
  <component :is="vnode">Selam</component>

  <!-- Veya doğrudan element olarak -->
  <vnode />
  <vnode>Selam</vnode>
</template>
```

`setup()` içinde tanımladığınız bir sanal düğüm nesnesini normal bir bileşen gibi render edebilirsiniz.

:::warning
Sanal düğüm bir bileşen tanımı değildir. Önceden oluşturulmuş bir render çıktısını temsil eder. `<template>` içinde bir sanal düğüm kullandığınızda Vue, yeni bir bileşen örneği oluşturmadan düğümü olduğu gibi render eder.

Bu yaklaşımı dikkatli kullanmalı ve normal bileşenlerin yerini tutmadığını göz önünde bulundurmalısınız.
:::

## JSX / TSX {#jsx-tsx}

[JSX](https://react.dev/learn/writing-markup-with-jsx), JavaScript için XML benzeri bir uzantıdır ve aşağıdaki gibi kod yazmanıza olanak tanır:

```jsx
const vnode = <div>merhaba</div>
```

JSX ifadelerinin içine dinamik değerler yerleştirmek için süslü parantez kullanın:

```jsx
const vnode = <div id={dynamicId}>hello, {userName}</div>
```

Hem `create-vue` hem de Vue CLI, JSX desteği önceden yapılandırılmış proje iskeletleri oluşturma seçeneği sunar. JSX'i elle yapılandırıyorsanız ayrıntılar için [`@vue/babel-plugin-jsx`](https://github.com/vuejs/jsx-next) dokümantasyonuna bakın.

JSX'i ilk kez React kullanıma sundu. Ancak JSX'in çalışma zamanında nasıl davranacağı önceden tanımlanmamıştır ve JSX farklı çıktılara derlenebilir. Daha önce JSX ile çalıştıysanız **Vue'nun JSX dönüşümünün (JSX transform) React'inkinden farklı olduğunu** göz önünde bulundurun. Bu yüzden React'in JSX dönüşümünü Vue uygulamalarında kullanamazsınız. Vue ile React'in JSX kullanımı arasındaki başlıca farklardan bazıları aşağıdadır:

- `class` ve `for` gibi HTML niteliklerini prop olarak kullanabilirsiniz. `className` veya `htmlFor` kullanmanız gerekmez.
- Bileşenlere alt düğüm (yani slot) aktarma [farklı şekilde çalışır](#passing-slots).

Vue'nun tür tanımı, TSX kullanırken tür çıkarımı (type inference) da sağlar. TSX kullanırken `tsconfig.json` dosyasında `"jsx": "preserve"` ayarını belirttiğinizden emin olun. Böylece TypeScript, JSX söz dizimini olduğu gibi bırakır ve Vue'nun JSX dönüşümü bu söz dizimini işleyebilir.

### JSX Tür Çıkarımı {#jsx-type-inference}

Vue'da JSX için farklı bir dönüşümün yanı sıra farklı tür tanımları da gerekir.

Vue, 3.4 sürümünden itibaren global `JSX` ad alanını (namespace) örtük olarak kaydetmez. TypeScript'e Vue'nun JSX tür tanımlarını kullanmasını söylemek için aşağıdaki ayarları `tsconfig.json` dosyanıza eklediğinizden emin olun:

```json
{
  "compilerOptions": {
    "jsx": "preserve",
    "jsxImportSource": "vue"
    // ...
  }
}
```

Bu seçeneği dosya bazında etkinleştirmek için dosyanın başına `/* @jsxImportSource vue */` yorumunu da ekleyebilirsiniz.

Kodunuz global `JSX` ad alanına bağlıysa projenizde `vue/jsx` modülünü açıkça içe aktarabilir veya bu modüle başvurabilirsiniz. Böylece global `JSX` ad alanı kaydedilir ve 3.4 öncesindeki global davranış aynen korunur.

## Render Fonksiyonu Örnekleri {#render-function-recipes}

Aşağıdaki örnekler, şablon özelliklerinin karşılıklarını render fonksiyonlarıyla ve JSX ile yazmanın yaygın yollarını gösterir.

### `v-if` {#v-if}

Şablon:

```vue-html
<div>
  <div v-if="ok">evet</div>
  <span v-else>hayır</span>
</div>
```

Eş değer render fonksiyonu / JSX:

<div class="composition-api">

```js
h('div', [ok.value ? h('div', 'yes') : h('span', 'no')])
```

```jsx
<div>{ok.value ? <div>evet</div> : <span>hayır</span>}</div>
```

</div>
<div class="options-api">

```js
h('div', [this.ok ? h('div', 'yes') : h('span', 'no')])
```

```jsx
<div>{this.ok ? <div>evet</div> : <span>hayır</span>}</div>
```

</div>

### `v-for` {#v-for}

Şablon:

```vue-html
<ul>
  <li v-for="{ id, text } in items" :key="id">
    {{ text }}
  </li>
</ul>
```

Eş değer render fonksiyonu / JSX:

<div class="composition-api">

```js
h(
  'ul',
  // `items` değerinin dizi içeren bir ref olduğunu varsayıyoruz
  items.value.map(({ id, text }) => {
    return h('li', { key: id }, text)
  })
)
```

```jsx
<ul>
  {items.value.map(({ id, text }) => {
    return <li key={id}>{text}</li>
  })}
</ul>
```

</div>
<div class="options-api">

```js
h(
  'ul',
  this.items.map(({ id, text }) => {
    return h('li', { key: id }, text)
  })
)
```

```jsx
<ul>
  {this.items.map(({ id, text }) => {
    return <li key={id}>{text}</li>
  })}
</ul>
```

</div>

### `v-on` {#v-on}

Vue, adı `on` ile başlayıp büyük harfle devam eden prop'ları olay dinleyicisi olarak ele alır. Örneğin `onClick`, şablonlardaki `@click` kullanımına karşılık gelir.

```js
h(
  'button',
  {
    onClick(event) {
      /* ... */
    }
  },
  'Bana Tıkla'
)
```

```jsx
<button
  onClick={(event) => {
    /* ... */
  }}
>
  Bana Tıkla
</button>
```

#### Olay Değiştiricileri {#event-modifiers}

`.passive`, `.capture` ve `.once` olay değiştiricilerini (modifier) camelCase kullanarak olay adının sonuna ekleyebilirsiniz.

Aşağıdaki örnek bu kullanımı gösterir:

```js
h('input', {
  onClickCapture() {
    /* yakalama kipindeki dinleyici */
  },
  onKeyupOnce() {
    /* yalnızca bir kez tetiklenir */
  },
  onMouseoverOnceCapture() {
    /* bir kez + yakalama */
  }
})
```

```jsx
<input
  onClickCapture={() => {}}
  onKeyupOnce={() => {}}
  onMouseoverOnceCapture={() => {}}
/>
```

Diğer olay ve tuş değiştiricileri için [`withModifiers`](/api/render-function#withmodifiers) yardımcı fonksiyonunu kullanabilirsiniz:

```js
import { withModifiers } from 'vue'

h('div', {
  onClick: withModifiers(() => {}, ['self'])
})
```

```jsx
<div onClick={withModifiers(() => {}, ['self'])} />
```

### Bileşenler {#components}

Bir bileşenin sanal düğümünü oluşturmak için `h()` fonksiyonuna ilk argüman olarak bileşen tanımını vermelisiniz. Böylece render fonksiyonlarında bileşenleri kaydetmeniz gerekmez. İçe aktardığınız bileşenleri doğrudan kullanabilirsiniz:

```js
import Foo from './Foo.vue'
import Bar from './Bar.jsx'

function render() {
  return h('div', [h(Foo), h(Bar)])
}
```

```jsx
function render() {
  return (
    <div>
      <Foo />
      <Bar />
    </div>
  )
}
```

Gördüğünüz gibi `h`, herhangi bir dosya biçiminden içe aktarılan geçerli Vue bileşenleriyle çalışabilir.

Render fonksiyonlarında dinamik bileşenleri aşağıdaki gibi kullanabilirsiniz:

```js
import Foo from './Foo.vue'
import Bar from './Bar.jsx'

function render() {
  return ok.value ? h(Foo) : h(Bar)
}
```

```jsx
function render() {
  return ok.value ? <Foo /> : <Bar />
}
```

Bir bileşen, adıyla kaydedilmişse ve doğrudan içe aktarılamıyorsa (örneğin bileşeni bir kütüphane global olarak kaydetmişse) [`resolveComponent()`](/api/render-function#resolvecomponent) yardımcı fonksiyonunu kullanarak bileşeni kod içinde çözümleyebilirsiniz.

### Slot'ları Render Etme {#rendering-slots}

<div class="composition-api">

Render fonksiyonlarında slot'lara `setup()` bağlamından erişebilirsiniz. `slots` nesnesindeki her slot, **sanal düğüm dizisi döndüren bir fonksiyondur**:

```js
export default {
  props: ['message'],
  setup(props, { slots }) {
    return () => [
      // varsayılan slot:
      // <div><slot /></div>
      h('div', slots.default()),

      // isimli slot:
      // <div><slot name="footer" :text="message" /></div>
      h(
        'div',
        slots.footer({
          text: props.message
        })
      )
    ]
  }
}
```

JSX karşılığı:

```jsx
// varsayılan
<div>{slots.default()}</div>

// isimli
<div>{slots.footer({ text: props.message })}</div>
```

</div>
<div class="options-api">

Render fonksiyonlarında slot'lara [`this.$slots`](/api/component-instance#slots) üzerinden erişebilirsiniz:

```js
export default {
  props: ['message'],
  render() {
    return [
      // <div><slot /></div>
      h('div', this.$slots.default()),

      // <div><slot name="footer" :text="message" /></div>
      h(
        'div',
        this.$slots.footer({
          text: this.message
        })
      )
    ]
  }
}
```

JSX karşılığı:

```jsx
// <div><slot /></div>
<div>{this.$slots.default()}</div>

// <div><slot name="footer" :text="message" /></div>
<div>{this.$slots.footer({ text: this.message })}</div>
```

</div>

### Slot'ları Aktarma {#passing-slots}

Bileşenlere alt düğüm aktarmak, elementlere alt düğüm aktarmaktan biraz farklıdır. Dizi yerine bir slot fonksiyonu veya slot fonksiyonlarından oluşan bir nesne vermeniz gerekir. Slot fonksiyonları, normal bir render fonksiyonunun döndürebileceği her şeyi döndürebilir. Alt bileşen slot'lara eriştiğinde Vue, bu fonksiyonların dönüş değerlerini her zaman sanal düğüm dizilerine dönüştürür.

```js
// tek bir varsayılan slot
h(MyComponent, () => 'merhaba')

// isimli slot'lar
// slot nesnesinin prop olarak ele alınmasını önlemek için
// `null` vermeniz gerektiğine dikkat edin
h(MyComponent, null, {
  default: () => 'varsayılan slot',
  foo: () => h('div', 'foo'),
  bar: () => [h('span', 'one'), h('span', 'two')]
})
```

JSX karşılığı:

```jsx
// varsayılan
<MyComponent>{() => 'merhaba'}</MyComponent>

// isimli
<MyComponent>{{
  default: () => 'varsayılan slot',
  foo: () => <div>foo</div>,
  bar: () => [<span>bir</span>, <span>iki</span>]
}}</MyComponent>
```

Slot'ları fonksiyon olarak verdiğinizde alt bileşen bunları gerektiğinde çağırabilir. Böylece slot'un bağımlılıklarını üst bileşen yerine alt bileşen takip eder. Bu da güncellemeleri daha doğru ve verimli kılar.

### Kapsamlı Slot'lar {#scoped-slots}

Üst bileşende kapsamlı bir slot'u (scoped slot) render etmek için alt bileşene bir slot verilir. Slot'un artık `text` parametresini aldığına dikkat edin. Alt bileşen slot'u çağırır ve kendi verisini üst bileşene aktarır.

```js
// üst bileşen
export default {
  setup() {
    return () => h(MyComp, null, {
      default: ({ text }) => h('p', text)
    })
  }
}
```

Slot'ların prop olarak ele alınmaması için `null` vermeyi unutmayın.

```js
// alt bileşen
export default {
  setup(props, { slots }) {
    const text = ref('hi')
    return () => h('div', null, slots.default({ text: text.value }))
  }
}
```

JSX karşılığı:

```jsx
<MyComponent>{{
  default: ({ text }) => <p>{ text }</p>  
}}</MyComponent>
```

### Yerleşik Bileşenler {#built-in-components}

`<KeepAlive>`, `<Transition>`, `<TransitionGroup>`, `<Teleport>` ve `<Suspense>` gibi [yerleşik bileşenleri](/api/built-in-components) render fonksiyonlarında kullanabilmek için içe aktarmanız gerekir:

<div class="composition-api">

```js
import { h, KeepAlive, Teleport, Transition, TransitionGroup } from 'vue'

export default {
  setup () {
    return () => h(Transition, { mode: 'out-in' }, /* ... */)
  }
}
```

</div>
<div class="options-api">

```js
import { h, KeepAlive, Teleport, Transition, TransitionGroup } from 'vue'

export default {
  render () {
    return h(Transition, { mode: 'out-in' }, /* ... */)
  }
}
```

</div>

### `v-model` {#v-model}

Şablon derlenirken `v-model` yönergesi (directive), `modelValue` ve `onUpdate:modelValue` prop'larına dönüştürülür. Render fonksiyonunda bu prop'ları sizin vermeniz gerekir:

<div class="composition-api">

```js
export default {
  props: ['modelValue'],
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return () =>
      h(SomeComponent, {
        modelValue: props.modelValue,
        'onUpdate:modelValue': (value) => emit('update:modelValue', value)
      })
  }
}
```

</div>
<div class="options-api">

```js
export default {
  props: ['modelValue'],
  emits: ['update:modelValue'],
  render() {
    return h(SomeComponent, {
      modelValue: this.modelValue,
      'onUpdate:modelValue': (value) => this.$emit('update:modelValue', value)
    })
  }
}
```

</div>

### Özel Yönergeler {#custom-directives}

[`withDirectives`](/api/render-function#withdirectives) ile bir sanal düğüme özel yönergeler uygulayabilirsiniz:

```js
import { h, withDirectives } from 'vue'

// özel bir yönerge
const pin = {
  mounted() { /* ... */ },
  updated() { /* ... */ }
}

// <div v-pin:top.animate="200"></div>
const vnode = withDirectives(h('div'), [
  [pin, 200, 'top', { animate: true }]
])
```

Yönerge, adıyla kaydedilmişse ve doğrudan içe aktarılamıyorsa [`resolveDirective`](/api/render-function#resolvedirective) yardımcı fonksiyonuyla yönergeyi çözümleyebilirsiniz.

### Şablon Ref'leri {#template-refs}

<div class="composition-api">

Composition API ile [`useTemplateRef()`](/api/composition-api-helpers#usetemplateref) <sup class="vt-badge" data-text="3.5+" /> kullanıyorsanız şablon ref'i (template ref) oluşturmak için dize değerini sanal düğüme prop olarak verin:

```js
import { h, useTemplateRef } from 'vue'

export default {
  setup() {
    const divEl = useTemplateRef('my-div')

    // <div ref="my-div">
    return () => h('div', { ref: 'my-div' })
  }
}
```

<details>
<summary>3.5 öncesinde kullanım</summary>

3.5 öncesi sürümlerde useTemplateRef() henüz yoktu. Bu sürümlerde şablon ref'i oluşturmak için ref() çağrısından dönen ref'i doğrudan sanal düğüme prop olarak verin:

```js
import { h, ref } from 'vue'

export default {
  setup() {
    const divEl = ref()

    // <div ref="divEl">
    return () => h('div', { ref: divEl })
  }
}
```
</details>
</div>
<div class="options-api">

Options API ile şablon ref'i oluşturmak için ref'in adını sanal düğümün prop'ları içinde dize olarak verin:

```js
export default {
  render() {
    // <div ref="divEl">
    return h('div', { ref: 'divEl' })
  }
}
```

</div>

## Fonksiyonel Bileşenler {#functional-components}

Fonksiyonel bileşenler (functional component), kendine ait durumu olmayan alternatif bir bileşen türüdür. Saf fonksiyonlar (pure function) gibi çalışır, prop'ları alıp sanal düğümler döndürür. Vue, bunları bileşen örneği oluşturmadan (dolayısıyla `this` olmadan) ve olağan bileşen yaşam döngüsü kancalarını (lifecycle hook) kullanmadan render eder.

Fonksiyonel bir bileşen oluşturmak için seçenek nesnesi yerine normal bir fonksiyon kullanırsınız. Bu fonksiyon, bileşenin `render` fonksiyonu görevini görür.

<div class="composition-api">

Fonksiyonel bileşenin imzası (signature), `setup()` kancasının imzasıyla aynıdır:

```js
function MyComponent(props, { slots, emit, attrs }) {
  // ...
}
```

</div>
<div class="options-api">

Fonksiyonel bileşenin `this` referansı olmadığı için Vue, `props` nesnesini ilk argüman olarak verir:

```js
function MyComponent(props, context) {
  // ...
}
```

İkinci argüman olan `context`, `attrs`, `emit` ve `slots` adlı üç özellik içerir. Bunlar sırasıyla bileşen örneğinin [`$attrs`](/api/component-instance#attrs), [`$emit`](/api/component-instance#emit) ve [`$slots`](/api/component-instance#slots) özelliklerine karşılık gelir.

</div>

Bileşenler için kullanılan olağan yapılandırma seçeneklerinin çoğu fonksiyonel bileşenlerde kullanılamaz. Ancak [`props`](/api/options-state#props) ve [`emits`](/api/options-state#emits) seçeneklerini fonksiyona özellik olarak ekleyerek tanımlayabilirsiniz:

```js
MyComponent.props = ['value']
MyComponent.emits = ['click']
```

`props` seçeneğini belirtmezseniz fonksiyona verilen `props` nesnesi, `attrs` gibi tüm nitelikleri içerir. Vue, prop adlarını yalnızca `props` seçeneğini belirttiğinizde camelCase biçimine dönüştürür.

`props` seçeneği açıkça belirtilen fonksiyonel bileşenlerde [aktarılan nitelikler](/guide/components/attrs), normal bileşenlerdekiyle büyük ölçüde aynı şekilde çalışır. Ancak `props` seçeneğini açıkça belirtmezseniz `attrs` içinden varsayılan olarak aktarılan nitelikler (fallthrough attribute) `class` ve `style` nitelikleri ile `onXxx` biçimindeki olay dinleyicileriyle sınırlıdır. Her iki durumda da niteliklerin devralınmasını kapatmak için `inheritAttrs` değerini `false` olarak ayarlayabilirsiniz:

```js
MyComponent.inheritAttrs = false
```

Fonksiyonel bileşenleri normal bileşenler gibi kaydedebilir ve kullanabilirsiniz. `h()` fonksiyonuna ilk argüman olarak bir fonksiyon verirseniz Vue, onu fonksiyonel bileşen olarak ele alır.

### Fonksiyonel Bileşenlere Tür Verme<sup class="vt-badge ts" /> {#typing-functional-components}

Fonksiyonel bir bileşene isimli veya anonim olmasına göre farklı şekillerde tür verebilirsiniz. [Vue - Official eklentisi](https://github.com/vuejs/language-tools), türlerini doğru tanımladığınız fonksiyonel bileşenleri Tek Dosyalı Bileşen (SFC) şablonlarında kullanırken tür denetimini de destekler.

**İsimli Fonksiyonel Bileşen**

```tsx
import type { SetupContext } from 'vue'
type FComponentProps = {
  message: string
}

type Events = {
  sendMessage(message: string): void
}

function FComponent(
  props: FComponentProps,
  context: SetupContext<Events>
) {
  return (
    <button onClick={() => context.emit('sendMessage', props.message)}>
        {props.message} {' '}
    </button>
  )
}

FComponent.props = {
  message: {
    type: String,
    required: true
  }
}

FComponent.emits = {
  sendMessage: (value: unknown) => typeof value === 'string'
}
```

**Anonim Fonksiyonel Bileşen**

```tsx
import type { FunctionalComponent } from 'vue'

type FComponentProps = {
  message: string
}

type Events = {
  sendMessage(message: string): void
}

const FComponent: FunctionalComponent<FComponentProps, Events> = (
  props,
  context
) => {
  return (
    <button onClick={() => context.emit('sendMessage', props.message)}>
        {props.message} {' '}
    </button>
  )
}

FComponent.props = {
  message: {
    type: String,
    required: true
  }
}

FComponent.emits = {
  sendMessage: (value) => typeof value === 'string'
}
```
