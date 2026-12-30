# Özel Yönergeler {#custom-directives}

<script setup>
const vHighlight = {
  mounted: el => {
    el.classList.add('is-highlight')
  }
}
</script>

<style>
.vt-doc p.is-highlight {
  margin-bottom: 0;
}

.is-highlight {
  background-color: yellow;
  color: black;
}
</style>

## Giriş {#introduction}

Vue çekirdeğinde `v-model` ve `v-show` gibi varsayılan yönergeler (directive) bulunur. Vue, kendi özel yönergelerinizi kaydetmenize de olanak tanır.

Şimdiye kadar [Bileşenlerin Temelleri](/guide/essentials/component-basics) ve [Composable'lar](./composables) bölümlerinde Vue'da kodu yeniden kullanmanın iki yolunu gördük. Bileşenler ana yapı taşlarıdır. Composable'lar ise durumlu mantığı (stateful logic) yeniden kullanmaya odaklanır. Özel yönergelerin temel amacı, sıradan DOM elementlerine düşük düzeyde erişim gerektiren mantığı yeniden kullanmaktır.

Özel bir yönerge, bileşenlerdekine benzer yaşam döngüsü kancaları (lifecycle hook) içeren bir nesne olarak tanımlanır. Kancalar, yönergenin bağlandığı elementi alır. Aşağıdaki örnekte yönerge, Vue bir elementi DOM'a eklediğinde o elemente bir sınıf ekler:

<div class="composition-api">

```vue
<script setup>
// v-highlight yönergesini şablonlarda kullanılabilir kılar
const vHighlight = {
  mounted: (el) => {
    el.classList.add('is-highlight')
  }
}
</script>

<template>
  <p v-highlight>This sentence is important!</p>
</template>
```

</div>

<div class="options-api">

```js
const highlight = {
  mounted: (el) => el.classList.add('is-highlight')
}

export default {
  directives: {
    // v-highlight yönergesini şablonda kullanılabilir kılar
    highlight
  }
}
```

```vue-html
<p v-highlight>This sentence is important!</p>
```

</div>

<div class="demo">
  <p v-highlight>Bu cümle önemli!</p>
</div>

<div class="composition-api">

`<script setup>` içinde `v` ön ekiyle başlayan camelCase biçimindeki her değişkeni özel yönerge olarak kullanabilirsiniz. Yukarıdaki örnekte `vHighlight` değişkenini şablonda `v-highlight` olarak kullanabilirsiniz.

`<script setup>` kullanmıyorsanız özel yönergeleri `directives` seçeneğiyle kaydedebilirsiniz:

```js
export default {
  setup() {
    /*...*/
  },
  directives: {
    // v-highlight yönergesini şablonda kullanılabilir kılar
    highlight: {
      /* ... */
    }
  }
}
```

</div>

<div class="options-api">

Bileşenler gibi özel yönergelerin de şablonlarda kullanılabilmesi için kaydedilmesi gerekir. Yukarıdaki örnekte `directives` seçeneğiyle yerel kayıt yapıyoruz.

</div>

Özel yönergeleri uygulama düzeyinde global olarak kaydetmek de yaygındır:

```js
const app = createApp({})

// v-highlight yönergesini tüm bileşenlerde kullanılabilir kılar
app.directive('highlight', {
  /* ... */
})
```

`vue` paketindeki `GlobalDirectives` arayüzünü genişleterek global özel yönergelere tür verebilirsiniz.

[Global Özel Yönergelere Tür Verme](/guide/typescript/composition-api#typing-global-custom-directives) bölümünde daha fazla ayrıntı bulabilirsiniz. <sup class="vt-badge ts" />

## Özel Yönergeler Ne Zaman Kullanılır? {#when-to-use}

Özel yönergeleri yalnızca istediğiniz işlev için DOM'a doğrudan müdahalenin zorunlu olduğu durumlarda kullanmalısınız.

Bunun yaygın bir örneği, bir elementi odağa alan `v-focus` özel yönergesidir.

<div class="composition-api">

```vue
<script setup>
// v-focus yönergesini şablonlarda kullanılabilir kılar
const vFocus = {
  mounted: (el) => el.focus()
}
</script>

<template>
  <input v-focus />
</template>
```

</div>

<div class="options-api">

```js
const focus = {
  mounted: (el) => el.focus()
}

export default {
  directives: {
    // v-focus yönergesini şablonda kullanılabilir kılar
    focus
  }
}
```

```vue-html
<input v-focus />
```

</div>

Bu yönerge hem sayfa yüklenirken hem de Vue elementi dinamik olarak eklediğinde çalışır. Bu yüzden `autofocus` niteliğinden daha kullanışlıdır!

Mümkün olduğunda `v-bind` gibi yerleşik yönergelerle bildirimsel (declarative) şablonlar yazmanızı öneririz. Bu yönergeler daha verimlidir ve sunucu tarafında render etmeye elverişlidir.

## Yönerge Kancaları {#directive-hooks}

Yönergeyi tanımlayan nesne, tümü isteğe bağlı olan çeşitli kanca fonksiyonları sağlayabilir:

```js
const myDirective = {
  // yönergenin bağlandığı elemente nitelikler
  // veya olay dinleyicileri uygulanmadan önce çağrılır
  created(el, binding, vnode) {
    // argümanların ayrıntıları için aşağıya bakın
  },
  // element DOM'a eklenmeden hemen önce çağrılır.
  beforeMount(el, binding, vnode) {},
  // yönergenin bağlandığı elementin üst bileşeni
  // ve bu bileşenin tüm alt bileşenleri mount edildiğinde çağrılır.
  mounted(el, binding, vnode) {},
  // üst bileşen güncellenmeden önce çağrılır
  beforeUpdate(el, binding, vnode, prevVnode) {},
  // üst bileşen ve bu bileşenin tüm alt bileşenleri
  // güncellendikten sonra çağrılır
  updated(el, binding, vnode, prevVnode) {},
  // üst bileşen unmount edilmeden önce çağrılır
  beforeUnmount(el, binding, vnode) {},
  // üst bileşen unmount edildiğinde çağrılır
  unmounted(el, binding, vnode) {}
}
```

### Kanca Argümanları {#hook-arguments}

Yönerge kancalarına şu argümanlar verilir:

- `el`: Yönergenin bağlandığı element. DOM'a doğrudan müdahale etmek için kullanabilirsiniz.

- `binding`: Aşağıdaki özellikleri içeren bir nesne.

  - `value`: Yönergeye verilen değer. Örneğin `v-my-directive="1 + 1"` kullanımında değer `2` olur.
  - `oldValue`: Önceki değer. Değer değişse de değişmese de bu özelliğe yalnızca `beforeUpdate` ve `updated` kancalarında erişebilirsiniz.
  - `arg`: Varsa yönergeye verilen argüman. Örneğin `v-my-directive:foo` kullanımında argüman `"foo"` olur.
  - `modifiers`: Varsa değiştiricileri (modifier) içeren bir nesne. Örneğin `v-my-directive.foo.bar` kullanımında değiştiricileri içeren nesne `{ foo: true, bar: true }` olur.
  - `instance`: Yönergenin kullanıldığı bileşenin örneği (instance).
  - `dir`: Yönergeyi tanımlayan nesne.

- `vnode`: Vue'nun, yönergenin bağlandığı elementi temsil etmek için kullandığı VNode.
- `prevVnode`: Yönergenin bağlandığı elementi önceki render işleminde temsil eden VNode. Yalnızca `beforeUpdate` ve `updated` kancalarında kullanılabilir.

Örnek olarak yönergenin aşağıdaki kullanımını ele alın:

```vue-html
<div v-example:foo.bar="baz">
```

`binding` argümanı şu yapıda bir nesne olur:

```js
{
  arg: 'foo',
  modifiers: { bar: true },
  value: /* `baz` değeri */,
  oldValue: /* `baz` değerinin önceki güncellemedeki hâli */
}
```

Yerleşik yönergelerde olduğu gibi özel yönergelerin argümanları da dinamik olabilir. Örneğin:

```vue-html
<div v-example:[arg]="value"></div>
```

Bu örnekte yönergenin argümanı, bileşenin durumundaki (state) `arg` özelliğine göre tepkisel olarak güncellenir.

:::tip Not
`el` dışındaki argümanları salt okunur kabul etmeli ve hiçbir zaman değiştirmemelisiniz. Kancalar arasında bilgi paylaşmanız gerekirse elementin [dataset](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset) özelliğini kullanmanızı öneririz.
:::

## Fonksiyonla Kısa Yazım {#function-shorthand}

Çoğu zaman özel bir yönerge `mounted` ve `updated` kancalarında aynı işlemi yapar ve diğer kancalara ihtiyaç duymaz. Böyle durumlarda yönergeyi bir fonksiyon olarak tanımlayabiliriz:

```vue-html
<div v-color="color"></div>
```

```js
app.directive('color', (el, binding) => {
  // hem `mounted` hem de `updated` için çağrılır
  el.style.color = binding.value
})
```

## Nesne Değişmezleri {#object-literals}

Yönergeniz birden fazla değere ihtiyaç duyuyorsa bir JavaScript nesne değişmezi (object literal) de verebilirsiniz. Yönergelerin geçerli herhangi bir JavaScript ifadesi alabileceğini unutmayın.

```vue-html
<div v-demo="{ color: 'white', text: 'hello!' }"></div>
```

```js
app.directive('demo', (el, binding) => {
  console.log(binding.value.color) // => "white"
  console.log(binding.value.text) // => "hello!"
})
```

## Bileşenlerde Kullanım {#usage-on-components}

:::warning Önerilmez
Bileşenlerde özel yönergelerin kullanılması önerilmez. Bir bileşenin birden fazla kök düğümü varsa beklenmedik davranışlar ortaya çıkabilir.
:::

Bileşenlerde kullanılan özel yönergeler de aktarılan nitelikler (fallthrough attribute) gibi her zaman bileşenin kök düğümüne uygulanır. Bu nitelikler [Aktarılan Nitelikler](/guide/components/attrs) bölümünde ele alınır.

```vue-html
<MyComponent v-demo="test" />
```

```vue-html
<!-- MyComponent bileşeninin şablonu -->

<div> <!-- v-demo yönergesi buraya uygulanır -->
  <span>My component content</span>
</div>
```

Bileşenlerin birden fazla kök düğümü olabileceğini unutmayın. Birden fazla kökü olan bir bileşene yönerge uygulandığında Vue, yönergeyi yok sayar ve bir uyarı verir. Niteliklerden farklı olarak yönergeleri `v-bind="$attrs"` ile başka bir elemente aktaramazsınız.
