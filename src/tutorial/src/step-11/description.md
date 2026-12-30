# Bileşenler {#components}

Buraya kadar yalnızca tek bir bileşenle çalıştık. Gerçek Vue uygulamaları genellikle iç içe bileşenlerden oluşur.

Bir üst bileşen, kendi şablonunda başka bir bileşeni alt bileşen olarak render edebilir. Alt bileşeni kullanmak için önce onu içe aktarmamız gerekir:

<div class="composition-api">
<div class="sfc">

```js
import ChildComp from './ChildComp.vue'
```

</div>
</div>

<div class="options-api">
<div class="sfc">

```js
import ChildComp from './ChildComp.vue'

export default {
  components: {
    ChildComp
  }
}
```

Ayrıca bileşeni `components` seçeneğiyle kaydetmemiz gerekir. Burada `ChildComp` bileşenini `ChildComp` anahtarı altında kaydetmek için nesne özelliklerinin kısa yazımını kullanıyoruz.

</div>
</div>

<div class="sfc">

Ardından bileşeni şablonda şöyle kullanabiliriz:

```vue-html
<ChildComp />
```

</div>

<div class="html">

```js
import ChildComp from './ChildComp.js'

createApp({
  components: {
    ChildComp
  }
})
```

Ayrıca bileşeni `components` seçeneğiyle kaydetmemiz gerekir. Burada `ChildComp` bileşenini `ChildComp` anahtarı altında kaydetmek için nesne özelliklerinin kısa yazımını kullanıyoruz.

Şablonu DOM içinde yazdığımız için tarayıcı şablonu kendi ayrıştırma kurallarına göre işler. Tarayıcı etiket adlarında büyük ve küçük harf ayrımı yapmaz. Bu nedenle alt bileşene başvururken adını kebab-case biçiminde yazmamız gerekir:

```vue-html
<child-comp></child-comp>
```

</div>


Şimdi kendiniz deneyin. Alt bileşeni içe aktarın ve şablonda render edin.
