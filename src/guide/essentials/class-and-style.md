# Sınıf ve Stil Bağlamaları {#class-and-style-bindings}

Veri bağlamada yaygın bir ihtiyaç, bir elementin sınıf listesini ve satır içi stillerini yönetmektir. Hem `class` hem de `style` birer nitelik olduğu için, tıpkı diğer niteliklerde olduğu gibi bunlara da dinamik olarak string değeri atamak için `v-bind` kullanabiliriz. Ancak bu değerleri string birleştirerek oluşturmaya çalışmak zahmetli ve hataya açık olabilir. Bu nedenle Vue, `v-bind` yönergesi (directive) `class` ve `style` ile kullanıldığında özel iyileştirmeler sağlar. İfadeler string'lerin yanı sıra nesne veya dizi de döndürebilir.

## HTML Sınıflarını Bağlama {#binding-html-classes}

<div class="options-api">
  <VueSchoolLink href="https://vueschool.io/lessons/dynamic-css-classes-with-vue-3" title="Ücretsiz Vue.js Dinamik CSS Sınıfları Dersi"/>
</div>

<div class="composition-api">
  <VueSchoolLink href="https://vueschool.io/lessons/vue-fundamentals-capi-dynamic-css-classes-with-vue" title="Ücretsiz Vue.js Dinamik CSS Sınıfları Dersi"/>
</div>

### Nesnelere Bağlama {#binding-to-objects}

Sınıfları dinamik olarak açıp kapatmak için `:class`'a (`v-bind:class` için kısa yazım) bir nesne geçirebiliriz:

```vue-html
<div :class="{ active: isActive }"></div>
```

Yukarıdaki söz dizimi, `active` sınıfının bulunup bulunmayacağının, `isActive` veri özelliğinin [doğru değerli](https://developer.mozilla.org/en-US/docs/Glossary/Truthy) (truthy) olup olmamasına göre belirleneceği anlamına gelir.

Nesneye daha fazla alan ekleyerek birden fazla sınıfın açılıp kapanmasını sağlayabilirsiniz. Ayrıca `:class` yönergesi, düz `class` niteliğiyle bir arada bulunabilir. Durumumuz (state) şöyle olsun:

<div class="composition-api">

```js
const isActive = ref(true)
const hasError = ref(false)
```

</div>

<div class="options-api">

```js
data() {
  return {
    isActive: true,
    hasError: false
  }
}
```

</div>

Şablonumuz da şöyle olsun:

```vue-html
<div
  class="static"
  :class="{ active: isActive, 'text-danger': hasError }"
></div>
```

Bu, şu çıktıyı üretir:

```vue-html
<div class="static active"></div>
```

`isActive` veya `hasError` değiştiğinde sınıf listesi buna göre güncellenir. Örneğin `hasError` `true` olursa sınıf listesi `"static active text-danger"` olur.

Bağlanan nesnenin satır içi olması gerekmez:

<div class="composition-api">

```js
const classObject = reactive({
  active: true,
  'text-danger': false
})
```

</div>

<div class="options-api">

```js
data() {
  return {
    classObject: {
      active: true,
      'text-danger': false
    }
  }
}
```

</div>

```vue-html
<div :class="classObject"></div>
```

Bu, şu çıktıyı üretir:

```vue-html
<div class="active"></div>
```

Ayrıca nesne döndüren bir [hesaplanan özelliğe](./computed) (computed property) de bağlama yapabiliriz. Bu yaygın ve güçlü bir kalıptır:

<div class="composition-api">

```js
const isActive = ref(true)
const error = ref(null)

const classObject = computed(() => ({
  active: isActive.value && !error.value,
  'text-danger': error.value && error.value.type === 'fatal'
}))
```

</div>

<div class="options-api">

```js
data() {
  return {
    isActive: true,
    error: null
  }
},
computed: {
  classObject() {
    return {
      active: this.isActive && !this.error,
      'text-danger': this.error && this.error.type === 'fatal'
    }
  }
}
```

</div>

```vue-html
<div :class="classObject"></div>
```

### Dizilere Bağlama {#binding-to-arrays}

Bir sınıf listesi uygulamak için `:class`'ı bir diziye bağlayabiliriz:

<div class="composition-api">

```js
const activeClass = ref('active')
const errorClass = ref('text-danger')
```

</div>

<div class="options-api">

```js
data() {
  return {
    activeClass: 'active',
    errorClass: 'text-danger'
  }
}
```

</div>

```vue-html
<div :class="[activeClass, errorClass]"></div>
```

Bu, şu çıktıyı üretir:

```vue-html
<div class="active text-danger"></div>
```

Listedeki bir sınıfı koşullu olarak açıp kapatmak isterseniz, bunu bir üçlü ifadeyle yapabilirsiniz:

```vue-html
<div :class="[isActive ? activeClass : '', errorClass]"></div>
```

Burada `errorClass` her zaman, `activeClass` ise yalnızca `isActive` doğru değerli olduğunda uygulanır.

Ancak birden fazla koşullu sınıfınız olduğunda bu yazım biraz uzayabilir. Bu nedenle dizi söz dizimi içinde nesne söz dizimi kullanmak da mümkündür:

```vue-html
<div :class="[{ [activeClass]: isActive }, errorClass]"></div>
```

### Bileşenlerle Kullanımı {#with-components}

> Bu bölüm [Bileşenler](/guide/essentials/component-basics) hakkında bilgi sahibi olduğunuzu varsayar. Dilerseniz bu bölümü atlayıp daha sonra geri dönebilirsiniz.

Tek kök elementi olan bir bileşende `class` niteliğini kullandığınızda bu sınıflar bileşenin kök elementine eklenir ve elementte zaten bulunan sınıflarla birleştirilir.

Örneğin, aşağıdaki şablona sahip `MyComponent` adında bir bileşenimiz olduğunu varsayalım:

```vue-html
<!-- alt bileşen şablonu -->
<p class="foo bar">Hi!</p>
```

Ardından bileşeni kullanırken bazı sınıflar ekleyelim:

```vue-html
<!-- bileşeni kullanırken -->
<MyComponent class="baz boo" />
```

HTML çıktısı şu şekilde olur:

```vue-html
<p class="foo bar baz boo">Hi!</p>
```

Aynı durum sınıf bağlamaları için de geçerlidir:

```vue-html
<MyComponent :class="{ active: isActive }" />
```

`isActive` doğru değerli olduğunda HTML çıktısı şu şekilde olur:

```vue-html
<p class="foo bar active">Hi!</p>
```

Bileşeninizin birden fazla kök elementi varsa bu sınıfı hangi elementin alacağını belirtmeniz gerekir. Bunu `$attrs` bileşen özelliğini kullanarak yapabilirsiniz:

```vue-html
<!-- MyComponent şablonu $attrs kullanıyor -->
<p :class="$attrs.class">Hi!</p>
<span>This is a child component</span>
```

```vue-html
<MyComponent class="baz" />
```

Bu, şu çıktıyı üretir:

```html
<p class="baz">Hi!</p>
<span>This is a child component</span>
```

Bileşenlerde nitelik kalıtımı hakkında daha fazla bilgiyi [Aktarılan Nitelikler](/guide/components/attrs) (fallthrough attributes) bölümünde bulabilirsiniz.

## Satır İçi Stilleri Bağlama {#binding-inline-styles}

### Nesnelere Bağlama {#binding-to-objects-1}

`:style`, JavaScript nesne değerlerine bağlamayı destekler. Bu, bir [HTML elementinin `style` özelliğine](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) karşılık gelir:

<div class="composition-api">

```js
const activeColor = ref('red')
const fontSize = ref(30)
```

</div>

<div class="options-api">

```js
data() {
  return {
    activeColor: 'red',
    fontSize: 30
  }
}
```

</div>

```vue-html
<div :style="{ color: activeColor, fontSize: fontSize + 'px' }"></div>
```

camelCase anahtarlar önerilse de `:style`, gerçek CSS'teki kullanıma karşılık gelen kebab-case CSS özellik anahtarlarını da destekler. Örneğin:

```vue-html
<div :style="{ 'font-size': fontSize + 'px' }"></div>
```

Şablonun daha temiz olması için genellikle doğrudan bir stil nesnesine bağlamak iyi bir fikirdir:

<div class="composition-api">

```js
const styleObject = reactive({
  color: 'red',
  fontSize: '30px'
})
```

</div>

<div class="options-api">

```js
data() {
  return {
    styleObject: {
      color: 'red',
      fontSize: '13px'
    }
  }
}
```

</div>

```vue-html
<div :style="styleObject"></div>
```

Nesneyle stil bağlama da genellikle nesne döndüren hesaplanan özelliklerle birlikte kullanılır.

`:style` yönergeleri de tıpkı `:class` gibi normal `style` nitelikleriyle bir arada bulunabilir.

Şablon:

```vue-html
<h1 style="color: red" :style="'font-size: 1em'">hello</h1>
```

Şu çıktıyı verir:

```vue-html
<h1 style="color: red; font-size: 1em;">hello</h1>
```

### Dizilere Bağlama {#binding-to-arrays-1}

`:style`'ı birden fazla stil nesnesinden oluşan bir diziye bağlayabiliriz. Bu nesneler birleştirilir ve aynı elemente uygulanır:

```vue-html
<div :style="[baseStyles, overridingStyles]"></div>
```

### Otomatik Ön Ek Ekleme {#auto-prefixing}

`:style` içinde [tarayıcıya özgü ön ek](https://developer.mozilla.org/en-US/docs/Glossary/Vendor_Prefix) gerektiren bir CSS özelliği kullandığınızda, Vue uygun ön eki otomatik olarak ekler. Vue bunu, mevcut tarayıcıda hangi stil özelliklerinin desteklendiğini çalışma zamanında kontrol ederek yapar. Tarayıcı belirli bir özelliği desteklemiyorsa Vue, desteklenen birini bulmak için çeşitli ön ekli varyantları dener.

### Çoklu Değerler {#multiple-values}

Bir stil özelliğine birden fazla (ön ekli) değerden oluşan bir dizi sağlayabilirsiniz, örneğin:

```vue-html
<div :style="{ display: ['-webkit-box', '-ms-flexbox', 'flex'] }"></div>
```

Bu, dizideki değerlerden yalnızca tarayıcının desteklediği sonuncusunu render eder. Bu örnekte, flexbox'ın ön eksiz sürümünü destekleyen tarayıcılar için `display: flex` render edilir.
