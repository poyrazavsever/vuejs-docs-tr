# Bileşen Kaydı {#component-registration}

> Bu sayfa, [Bileşenlerin Temelleri](/guide/essentials/component-basics) sayfasını okuduğunuzu varsayar. Bileşenlerle yeni tanışıyorsanız önce o sayfayı okuyun.

<VueSchoolLink href="https://vueschool.io/lessons/vue-3-global-vs-local-vue-components" title="Ücretsiz Vue.js Bileşen Kaydı Dersi"/>

Vue'nun bir şablonda karşılaştığı bileşenin tanımını nerede bulacağını bilmesi için o bileşenin "kaydedilmesi" gerekir. Bileşenleri kaydetmenin iki yolu vardır: global ve yerel.

## Global Kayıt {#global-registration}

`.component()` metoduyla bileşenleri mevcut [Vue uygulamasında](/guide/essentials/application) global olarak kullanılabilir hâle getirebiliriz:

```js
import { createApp } from 'vue'

const app = createApp({})

app.component(
  // kaydedilen ad
  'MyComponent',
  // bileşen tanımı
  {
    /* ... */
  }
)
```

Tek Dosyalı Bileşen (SFC) kullanıyorsanız içe aktardığınız `.vue` dosyalarını kaydedersiniz:

```js
import MyComponent from './App.vue'

app.component('MyComponent', MyComponent)
```

`.component()` metodunun çağrıları zincirlenebilir:

```js
app
  .component('ComponentA', ComponentA)
  .component('ComponentB', ComponentB)
  .component('ComponentC', ComponentC)
```

Global olarak kaydedilen bileşenler, bu uygulamadaki herhangi bir bileşenin şablonunda kullanılabilir:

```vue-html
<!-- bu, uygulama içindeki herhangi bir bileşende çalışır -->
<ComponentA/>
<ComponentB/>
<ComponentC/>
```

Bu, tüm alt bileşenler için de geçerlidir. Yani bu üç bileşen _birbirinin içinde_ de kullanılabilir.

## Yerel Kayıt {#local-registration}

Global kayıt kullanışlı olsa da birkaç dezavantajı vardır:

1. Global kayıt, derleme sistemlerinin kullanılmayan bileşenleri çıkarmasını ("tree-shaking") engeller. Global olarak kaydettiğiniz bir bileşeni uygulamanızın hiçbir yerinde kullanmasanız bile bu bileşen nihai bundle'a dahil edilir.

2. Global kayıt, büyük uygulamalarda bağımlılık ilişkilerini daha az belirgin hâle getirir. Bir alt bileşenin tanımını, onu kullanan üst bileşenden yola çıkarak bulmayı zorlaştırır. Bu, çok fazla global değişken kullanmaya benzer şekilde uzun vadede uygulamanın bakımını zorlaştırabilir.

Yerel kayıt, kaydedilen bileşenlerin kullanımını yalnızca mevcut bileşenle sınırlar. Bağımlılık ilişkisini daha belirgin hâle getirir ve tree-shaking'e daha uygundur.

<div class="composition-api">

SFC'lerde `<script setup>` kullanırken içe aktarılan bileşenler, kaydedilmeden yerel olarak kullanılabilir:

```vue
<script setup>
import ComponentA from './ComponentA.vue'
</script>

<template>
  <ComponentA />
</template>
```

`<script setup>` kullanmıyorsanız `components` seçeneğini kullanmanız gerekir:

```js
import ComponentA from './ComponentA.js'

export default {
  components: {
    ComponentA
  },
  setup() {
    // ...
  }
}
```

</div>
<div class="options-api">

Yerel kayıt, `components` seçeneğiyle yapılır:

```vue
<script>
import ComponentA from './ComponentA.vue'

export default {
  components: {
    ComponentA
  }
}
</script>

<template>
  <ComponentA />
</template>
```

</div>

`components` nesnesindeki her özelliğin anahtarı bileşenin kaydedilen adıdır, değeri ise bileşenin tanımını içerir. Yukarıdaki örnek, ES2015'in özellikler için sunduğu kısa yazımı kullanır ve şununla eş değerdir:

```js
export default {
  components: {
    ComponentA: ComponentA
  }
  // ...
}
```

**Yerel olarak kaydedilen bileşenlerin, alt ağaçtaki bileşenlerde de kullanılabilir hâle _gelmediğini_** unutmayın. Bu örnekte `ComponentA` yalnızca mevcut bileşende kullanılabilir. Doğrudan alt bileşenlerinde veya daha derindeki bileşenlerde kullanılamaz.

## Bileşen Adlarında Büyük/Küçük Harf Kullanımı {#component-name-casing}

Rehber boyunca bileşenleri kaydederken PascalCase adlar kullanıyoruz. Bunun nedenleri şunlardır:

1. PascalCase adlar geçerli JavaScript tanımlayıcılarıdır. Bu, bileşenleri JavaScript'te içe aktarmayı ve kaydetmeyi kolaylaştırır. IDE'lerin otomatik tamamlama yapmasına da yardımcı olur.

2. `<PascalCase />`, bunun yerleşik bir HTML elementi değil, bir Vue bileşeni olduğunu şablonlarda daha belirgin hâle getirir. Ayrıca Vue bileşenlerini custom element'lerden (Web Bileşenleri) ayırır.

SFC'lerle veya dize şablonlarıyla çalışırken önerilen stil budur. Ancak [DOM İçi Şablonları Ayrıştırırken Dikkat Edilmesi Gereken Noktalar](/guide/essentials/component-basics#in-dom-template-parsing-caveats) bölümünde açıklandığı gibi, PascalCase etiketler DOM içi şablonlarda kullanılamaz.

Neyse ki Vue, kebab-case etiketleri PascalCase ile kaydedilen bileşenlere çözümlemeyi destekler. Yani `MyComponent` olarak kaydedilen bir bileşene, Vue şablonunda (veya Vue'nun render ettiği bir HTML elementinin içinde) hem `<MyComponent>` hem de `<my-component>` ile başvurabilirsiniz. Böylece şablonun kaynağı ne olursa olsun aynı JavaScript bileşen kayıt kodunu kullanabiliriz.
