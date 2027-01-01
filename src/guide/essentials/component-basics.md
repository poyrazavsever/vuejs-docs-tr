# Bileşenlerin Temelleri {#components-basics}

<ScrimbaLink href="https://scrimba.com/links/vue-component-basics" title="Vue.js Bileşenlerinin Temelleri Üzerine Ücretsiz Ders" type="scrimba">
  Scrimba'da etkileşimli bir video dersi izleyin
</ScrimbaLink>

Bileşenler, kullanıcı arayüzünü (UI) bağımsız ve yeniden kullanılabilir parçalara ayırmamızı ve her parçayı tek başına ele almamızı sağlar. Uygulamalar genellikle iç içe bileşenlerden oluşan bir ağaç biçiminde düzenlenir:

![Bir kök bileşenin birden çok alt bileşene ve bunların iç içe alt bileşenlerine dallandığı bileşen ağacını gösteren diyagram](./images/components.png)

<!-- https://www.figma.com/file/qa7WHDQRWuEZNRs7iZRZSI/components -->

Bu yapı, native HTML elementlerini iç içe yerleştirme biçimimize çok benzer. Vue'nun kendi bileşen modeli ise özel içeriği ve mantığı her bileşenin içinde kapsüllememizi sağlar. Vue, tarayıcının yerleşik olarak desteklediği Web Bileşenleriyle (Web Components) de uyumlu çalışır. Vue bileşenleriyle tarayıcının Web Bileşenleri arasındaki ilişkiyi merak ediyorsanız [Vue ve Web Bileşenleri](/guide/extras/web-components) sayfasına bakın.

## Bileşen Tanımlama {#defining-a-component}

Bir derleme adımı (build step) kullandığımızda genellikle her Vue bileşenini `.vue` uzantılı ayrı bir dosyada tanımlarız. Bu biçimde tanımlanan bileşene [Tek Dosyalı Bileşen](/guide/scaling-up/sfc) (SFC) denir:

<div class="options-api">

```vue
<script>
export default {
  data() {
    return {
      count: 0
    }
  }
}
</script>

<template>
  <button @click="count++">Bana {{ count }} kez tıkladınız.</button>
</template>
```

</div>
<div class="composition-api">

```vue
<script setup>
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <button @click="count++">Bana {{ count }} kez tıkladınız.</button>
</template>
```

</div>

Derleme adımı kullanmadığınızda bir Vue bileşenini, Vue'ya özgü seçenekleri içeren sıradan bir JavaScript nesnesi olarak tanımlayabilirsiniz:

<div class="options-api">

```js
export default {
  data() {
    return {
      count: 0
    }
  },
  template: `
    <button @click="count++">
      Bana {{ count }} kez tıkladınız.
    </button>`
}
```

</div>
<div class="composition-api">

```js
import { ref } from 'vue'

export default {
  setup() {
    const count = ref(0)
    return { count }
  },
  template: `
    <button @click="count++">
      Bana {{ count }} kez tıkladınız.
    </button>`
  // DOM içi bir şablonu da hedefleyebilir:
  // template: '#my-template-element'
}
```

</div>

Burada şablonu satır içi bir JavaScript dizesi olarak yazıyoruz. Vue bu dizeyi çalışma zamanında derler. Bir elementi (genellikle native bir `<template>` elementini) işaret eden bir kimlik seçicisi (ID selector) de kullanabilirsiniz. Vue, bu elementin içeriğini şablonun kaynağı olarak kullanır.

Yukarıdaki örnek tek bir bileşen tanımlar ve onu bir `.js` dosyasının varsayılan dışa aktarımı (default export) olarak sunar. Aynı dosyadan birden fazla bileşeni dışa aktarmak için adlandırılmış dışa aktarım (named export) kullanabilirsiniz.

## Bileşen Kullanma {#using-a-component}

:::tip
Bu rehberin geri kalanında SFC söz dizimini kullanacağız. Derleme adımı kullanıp kullanmamanız bileşenlerle ilgili kavramları değiştirmez. [Örnekler](/examples/) bölümü her iki durumda da bileşenlerin nasıl kullanıldığını gösterir.
:::

Bir alt bileşeni kullanmak için onu üst bileşende içe aktarmamız gerekir. Sayaç bileşenimizi `ButtonCounter.vue` adlı bir dosyaya yerleştirdiğimizi varsayalım. Bileşen, dosyanın varsayılan dışa aktarımı olarak sunulur:

<div class="options-api">

```vue
<script>
import ButtonCounter from './ButtonCounter.vue'

export default {
  components: {
    ButtonCounter
  }
}
</script>

<template>
  <h1>İşte bir alt bileşen!</h1>
  <ButtonCounter />
</template>
```

İçe aktardığımız bileşeni şablonda kullanıma açmak için `components` seçeneğiyle [kaydetmemiz](/guide/components/registration) gerekir. Ardından bileşeni kaydettiğimiz anahtarı şablonda etiket adı olarak kullanabiliriz.

</div>

<div class="composition-api">

```vue
<script setup>
import ButtonCounter from './ButtonCounter.vue'
</script>

<template>
  <h1>İşte bir alt bileşen!</h1>
  <ButtonCounter />
</template>
```

`<script setup>` ile içe aktardığınız bileşenler şablonda otomatik olarak kullanılabilir hâle gelir.

</div>

Bir bileşeni global olarak da kaydedebilirsiniz. Böylece uygulamadaki tüm bileşenler onu içe aktarmadan kullanabilir. Global ve yerel kaydın avantajlarını ve dezavantajlarını [Bileşen Kaydı](/guide/components/registration) sayfasında ele alıyoruz.

Bileşenleri istediğiniz kadar yeniden kullanabilirsiniz:

```vue-html
<h1>İşte birçok alt bileşen!</h1>
<ButtonCounter />
<ButtonCounter />
<ButtonCounter />
```

<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqVkE1OwzAQha8yeFNQUUy3kYn4uYY3TjJVozjjyB0j1Mhn6ZItOQPpvVASWinAApbvaebNfK8Tj22bvAQUqVD7wlctZ5qqpnWe4SkwO3p2gRg9bL1rYJXIhTuurjQBaMLXaanErQmWoRvdwjWtIyTep7MBy9DRipqiJiUv1zUpxqa1hnFUrHabbHg/HRkhr/zHm6vBWIa8sng6Il0pudvMg8uH5b9MJS9Hxa34Abno5zfU0rC5vjlTeuTg6azGIgJxCnezjn/gBlD59AQ8FLYq6nstppD1Wovsq0pDBrpuDocYocYD8NDX1pRDT0N/SKYcOQd9g4yfGSK3gg==)

</div>
<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqVj01OwzAQRq8yeFNQUUy3yI1Kew1vHDNVrThjy5l00Shn6ZItOQPpvVCSCqkgkFjO3/vmteIlxuzYoHgWqrbJRYYauYm5JlfFkBi2DXOgXWiIMcE+hQoWmbzpjoCFJiVnQq5Jk2KsojeMY8XqsMqH98uZEQqXPt5CCcYzFM7j5Yx0p+RhNS/exsl/NZX8ChWP4seLvzu2kHAP3dVuttFkA9UMdgTAety4f3r4wxJAFVMkbKx3tlxrMd0ul1pMY4CtIQNte2V2HZR4Ah760pvXoaehP2UTR86gb0rdJ0iQnk0=)

</div>

Düğmelere tıkladığınızda her birinin kendi `count` değerini tuttuğuna dikkat edin. Çünkü Vue, bir bileşeni her kullandığınızda o bileşenin yeni bir **örneğini** (instance) oluşturur.

SFC'lerde alt bileşenleri native HTML elementlerinden ayırmak için `PascalCase` etiket adları kullanmanızı öneririz. Native HTML etiket adlarında büyük ve küçük harf ayrımı yapılmaz. Vue, SFC'leri derlediği için etiket adlarında büyük ve küçük harf ayrımı yapabiliriz. Etiketi `/>` ile de kapatabiliriz.

Şablonlarınızı doğrudan DOM içinde yazıyorsanız (örneğin native bir `<template>` elementinin içeriği olarak), tarayıcı şablonu kendi HTML ayrıştırma kurallarına göre işler. Bu durumda bileşenler için `kebab-case` kullanmanız ve kapanış etiketlerini açıkça yazmanız gerekir:

```vue-html
<!-- bu şablon DOM içinde yazılmışsa -->
<button-counter></button-counter>
<button-counter></button-counter>
<button-counter></button-counter>
```

Daha fazla ayrıntı için [DOM içi şablonları ayrıştırırken dikkat edilmesi gereken noktalar](#in-dom-template-parsing-caveats) bölümüne bakın.

## Prop'ları Aktarma {#passing-props}

Bir blog oluşturuyorsak muhtemelen bir blog yazısını temsil eden bir bileşene ihtiyacımız olur. Tüm blog yazılarının aynı görsel düzeni paylaşmasını, içeriklerinin ise farklı olmasını isteriz. Böyle bir bileşenin işe yaraması için bileşene veri aktarabilmemiz gerekir. Örneğin göstermek istediğimiz yazının başlığını ve içeriğini aktarabilmeliyiz. Prop'lar bu işe yarar.

Prop'lar, bir bileşene kaydedebileceğiniz özel niteliklerdir. Blog yazısı bileşenimize bir başlık aktarmak için <span class="options-api">[`props`](/api/options-state#props) seçeneğini</span><span class="composition-api">[`defineProps`](/api/sfc-script-setup#defineprops-defineemits) makrosunu</span> kullanarak başlığı bileşenin kabul ettiği prop'lar listesinde bildirmemiz gerekir:

<div class="options-api">

```vue [BlogPost.vue]
<script>
export default {
  props: ['title']
}
</script>

<template>
  <h4>{{ title }}</h4>
</template>
```

Bir prop niteliğine değer aktardığınızda bu değer, bileşen örneğinin bir özelliğine atanır. Diğer bileşen özelliklerinde olduğu gibi bu özelliğin değerine şablon içinden ve bileşenin `this` bağlamından erişebilirsiniz.

</div>
<div class="composition-api">

```vue [BlogPost.vue]
<script setup>
defineProps(['title'])
</script>

<template>
  <h4>{{ title }}</h4>
</template>
```

`defineProps`, yalnızca `<script setup>` içinde kullanılabilen bir derleme zamanı makrosudur (compile-time macro). Açıkça içe aktarmanız gerekmez. Bildirdiğiniz prop'lar şablonda otomatik olarak kullanıma açılır. `defineProps` ayrıca bileşene aktarılan tüm prop'ları içeren bir nesne döndürür. Böylece gerektiğinde bu prop'lara JavaScript'ten erişebiliriz:

```js
const props = defineProps(['title'])
console.log(props.title)
```

Ayrıca [Bileşen Prop'larına Tür Verme](/guide/typescript/composition-api#typing-component-props) <sup class="vt-badge ts" /> bölümüne bakın.

`<script setup>` kullanmıyorsanız prop'ları `props` seçeneğiyle bildirmelisiniz. Vue, prop'ları içeren nesneyi `setup()` fonksiyonuna ilk argüman olarak aktarır:

```js
export default {
  props: ['title'],
  setup(props) {
    console.log(props.title)
  }
}
```

</div>

Bir bileşenin istediğiniz kadar prop'u olabilir. Varsayılan olarak her prop'a herhangi bir değer aktarabilirsiniz.

Bir prop'u kaydettikten sonra aşağıdaki gibi özel bir nitelik üzerinden ona veri aktarabilirsiniz:

```vue-html
<BlogPost title="Vue ile yolculuğum" />
<BlogPost title="Vue ile blog yazmak" />
<BlogPost title="Vue neden bu kadar eğlenceli" />
```

Ancak tipik bir uygulamada blog yazılarını muhtemelen üst bileşendeki bir dizide tutarsınız:

<div class="options-api">

```js
export default {
  // ...
  data() {
    return {
      posts: [
        { id: 1, title: 'Vue ile yolculuğum' },
        { id: 2, title: 'Vue ile blog yazmak' },
        { id: 3, title: 'Vue neden bu kadar eğlenceli' }
      ]
    }
  }
}
```

</div>
<div class="composition-api">

```js
const posts = ref([
  { id: 1, title: 'Vue ile yolculuğum' },
  { id: 2, title: 'Vue ile blog yazmak' },
  { id: 3, title: 'Vue neden bu kadar eğlenceli' }
])
```

</div>

Ardından `v-for` kullanarak her yazı için bir bileşen render etmek isteriz:

```vue-html
<BlogPost
  v-for="post in posts"
  :key="post.id"
  :title="post.title"
 />
```

<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp9kU1OwzAQha/ylI1BKq2ArqIQCU7Aig3uwk2mrRXHthy7okQ5Sy/TgyEnTdRCxcbye+NvPD9t8mrtfB8oSZOsKZy0Puda1tY4jzdltu+m8dg4U4PNF6MRAcY1wDV99U9L2oigPNroFqa2RpP2TToYmFJF1c3iWQov7u7HuCMfnB4VYE0T6c9RAy1kmeJxBi+9ohTsIxCkIhyMKoIKp2Oo2Tn3JfH0l1grs8VBfNeiukU8XxOaStJYB1SiFA50OirSBSnJ0I3oarj0uuO64zpbTNPkOvNUWyU8ReWzy2Fwv3/YGPfCk9gypB5a50l8CaQVHc6xuSyjG5G0r2/0ezEAeTbtKI81TP8ms+RyeVfbvrVC64yN82d9crb6vycg2y3zth3mhq7LFrvlrwK6H0Nrzy8=)

</div>
<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp9UUtuwjAUvMooG1OJBrVlFZlI7QlYdYO7CMkLWDi25dhINMpZuAwHq5wALW3F8s3M+8y8Lnm1Nt0HSrKEt6WT1qMlH2wutGyscR4dHNXoUTvTgO0DsSv1psxmaVp/5tLZBUhHGSB0aXTrYU3rWyziqMkqEh1kleFpCi+9ogzsPRCkIhyMKoMKp2NoGPrpt/b5r3atzAaH4rMpdrfal1utpoo01gG7oioc6HRUpEtSkqEX+uNBaD4bzedCC809NVYVnmLl+cXU4MfvH2vjFiKJjiD16EwkUQlkOzqcuVRWEY0t2XDLBR+KsSHn18TyeMN1bzJNfkb5z3MqqqWmpTO2nazYMJPdNQLw7TzvujEY9D2fbee/tvZftJm3Qg==)

</div>

Dinamik prop değerlerini aktarmak için [`v-bind` söz dizimini](/api/built-in-directives#v-bind) (`:title="post.title"`) nasıl kullandığımıza dikkat edin. Bu, özellikle render edeceğiniz içeriğin tam olarak ne olacağını önceden bilmediğinizde işe yarar.

Prop'lar hakkında şimdilik bilmeniz gerekenler bunlar. Bu sayfayı bitirip konuyu kavradıktan sonra buraya dönüp [Props](/guide/components/props) rehberinin tamamını okumanızı öneririz.

## Olayları Dinleme {#listening-to-events}

`<BlogPost>` bileşenimizi geliştirirken bazı özellikler için üst bileşene bilgi iletmemiz gerekebilir. Örneğin sayfanın geri kalanını varsayılan boyutunda bırakıp blog yazılarının metnini büyüten bir erişilebilirlik (accessibility) özelliği eklemeye karar verebiliriz.

Bu özelliği desteklemek için üst bileşene `postFontSize` adlı bir <span class="options-api">veri özelliği</span><span class="composition-api">ref</span> ekleyebiliriz:

<div class="options-api">

```js{6}
data() {
  return {
    posts: [
      /* ... */
    ],
    postFontSize: 1
  }
}
```

</div>
<div class="composition-api">

```js{5}
const posts = ref([
  /* ... */
])

const postFontSize = ref(1)
```

</div>

Bunu şablonda tüm blog yazılarının metin boyutunu ayarlamak için kullanabiliriz:

```vue-html{1,7}
<div :style="{ fontSize: postFontSize + 'em' }">
  <BlogPost
    v-for="post in posts"
    :key="post.id"
    :title="post.title"
   />
</div>
```

Şimdi `<BlogPost>` bileşeninin şablonuna bir düğme ekleyelim:

```vue{5} [BlogPost.vue]
<!-- <script> bölümü gösterilmiyor -->
<template>
  <div class="blog-post">
    <h4>{{ title }}</h4>
    <button>Metni büyüt</button>
  </div>
</template>
```

Düğme henüz bir işlem yapmıyor. Düğmeye tıklandığında üst bileşene tüm yazıların metnini büyütmesi gerektiğini bildirmek istiyoruz. Bileşenler bunun için özel olayları destekleyen bir sistem sunar. Üst bileşen, native bir DOM olayında olduğu gibi `v-on` veya `@` ile alt bileşen örneğindeki herhangi bir olayı dinleyebilir:

```vue-html{3}
<BlogPost
  ...
  @enlarge-text="postFontSize += 0.1"
 />
```

Ardından alt bileşen, yerleşik [**`$emit`** metodunu](/api/component-instance#emit) olayın adıyla çağırarak kendi üzerinde bir olay emit edebilir:

```vue{5} [BlogPost.vue]
<!-- <script> bölümü gösterilmiyor -->
<template>
  <div class="blog-post">
    <h4>{{ title }}</h4>
    <button @click="$emit('enlarge-text')">Metni büyüt</button>
  </div>
</template>
```

Üst bileşen, `@enlarge-text="postFontSize += 0.1"` dinleyicisi sayesinde olayı alır ve `postFontSize` değerini günceller.

<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqNUsFq3DAQ/ZVBBJSQ3XW33ZOxTZJDb4VCoZcqB609uxErS0IeL3GMvyU/klvyYUX22vGSFOqDYebNG817vJbdOrc61shillS5V44yYVTprCe403b/01YEO29L4KtobAQCFwZAGHzsRwvcyVoTtKGb29JZg4aqeGjAtCpU3SL8C0ny8mrEPVLtzVgBOFsF9p+xBmhBFTGsF0CKNMbAf9cISiM0Vue1rt+e65Kfds8ZXz8yttruoZFPpTx8xvh2zjBYoIFtDQdZSA/49qzR5KgVh26k3i/mh3+3hn6pJ4xhPbT7uU6YTpgkmlwWJiEsnZaEWRhICnWEuKJGYypYC7tpzXwpXAPHoFSwbNiezM0N33G5sz4VLNBAmcFMwUY4PmBzQleqmPV71SPSF+/gDRot/R6XhI90mnk/KYUvq/U4nCVTUAZdUaGOWZA+yWULNs/SWfg+S5Tz1oU48P4qPtiNpeozwuen8fv/sjnXsqpSwUIUlkFL76YggORhk7XtkADouiR62IzItiayBm5yrfJDKthFuODy/PkrwbIfSEbB9vWleX2hJBpo/7Si+wsbTChs)

</div>
<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp1Uttq3DAQ/ZVBFLxLd+1umycjm7TQvhUChb5EefDa441YWTLWyNQx/pb8SN6SDyvyZS+0eZw5Z0bnnFHPvtZ12DpkMeM2b2RNYJFcnQotq9o0BD00WMIAZWMqCFqHwQn6pszhzliasTBaGuFEAxA6N9oS1MaShcSvWt17oAdZxLDbAElSGEPw2yFIhdAZlTvl3p5dFcCwOXM//8vdK3OALnuqsuM198s1V2OBGvYOjlmRNYBvzwp1jkoGMAj9sBb6UucPo+mXfMJZ7m4tNI+mbFLP5IRVrTJCXxEvZAuxpU5hIlgP5TwdX+/6CAF6Q4KlXiYAX7KaSoB2W5omEcyPgdRTZIItcHzEbkZDWVz0R6MLMhZn8Ba1ypoDbgn/0Mw5S0rgU7hbyCk/XW9UyKNCtqm3frLLNuzywP/5MgWWUuNdY2q7ug9GMYGPd+p/ryT5/qWoEX43XoAx3lxl1iaC+XtvvYdzio83ad9Px4Zh4NHjzYLsHZHRcJsrmR8TwT5gJWl1/fhasPQnkpawf33pXl+IR9PYuxEMfwH9LxWb)

</div>

İstersek emit edilen olayları <span class="options-api">[`emits`](/api/options-state#emits) seçeneğiyle</span><span class="composition-api">[`defineEmits`](/api/sfc-script-setup#defineprops-defineemits) makrosuyla</span> bildirebiliriz:

<div class="options-api">

```vue{4} [BlogPost.vue]
<script>
export default {
  props: ['title'],
  emits: ['enlarge-text']
}
</script>
```

</div>
<div class="composition-api">

```vue{3} [BlogPost.vue]
<script setup>
defineProps(['title'])
defineEmits(['enlarge-text'])
</script>
```

</div>

Bu bildirim, bileşenin emit ettiği tüm olayları belgeler ve isteğe bağlı olarak [bu olayları doğrular](/guide/components/events#events-validation). Ayrıca Vue'nun bu olayların dinleyicilerini alt bileşenin kök elementine örtük biçimde native dinleyici olarak eklemesini önler.

<div class="composition-api">

`defineProps` gibi `defineEmits` de yalnızca `<script setup>` içinde kullanılabilir ve içe aktarmanız gerekmez. `$emit` metoduna eş değer bir `emit` fonksiyonu döndürür. Bileşenin `<script setup>` bölümünde `$emit` metoduna doğrudan erişemediğimiz için olayları emit etmek üzere bu fonksiyonu kullanabiliriz:

```vue
<script setup>
const emit = defineEmits(['enlarge-text'])

emit('enlarge-text')
</script>
```

Ayrıca [Bileşen Emit'lerine Tür Verme](/guide/typescript/composition-api#typing-component-emits) <sup class="vt-badge ts" /> bölümüne bakın.

`<script setup>` kullanmıyorsanız emit edilen olayları `emits` seçeneğiyle bildirebilirsiniz. `setup()` fonksiyonu ikinci argüman olarak setup bağlamını (setup context) alır. `emit` fonksiyonuna bu bağlamın bir özelliği olarak erişebilirsiniz:

```js
export default {
  emits: ['enlarge-text'],
  setup(props, ctx) {
    ctx.emit('enlarge-text')
  }
}
```

</div>

Özel bileşen olayları hakkında şimdilik bilmeniz gerekenler bunlar. Bu sayfayı bitirip konuyu kavradıktan sonra buraya dönüp [Bileşen Olayları](/guide/components/events) rehberinin tamamını okumanızı öneririz.

## Slot'larla İçerik Dağıtımı {#content-distribution-with-slots}

HTML elementlerine olduğu gibi bileşenlere de içerik aktarabilmek çoğu zaman işe yarar. Örneğin:

```vue-html
<AlertBox>
  Kötü bir şey oldu.
</AlertBox>
```

Bileşen buna benzer bir çıktı render edebilir:

:::danger Bu hata örnek amaçlıdır
Bir sorun oluştu.
:::

Bunu Vue'nun özel `<slot>` elementiyle sağlayabiliriz:

```vue{4} [AlertBox.vue]
<template>
  <div class="alert-box">
    <strong>Bu, Tanıtım Amaçlı Bir Hatadır</strong>
    <slot />
  </div>
</template>

<style scoped>
.alert-box {
  /* ... */
}
</style>
```

Yukarıda gördüğünüz gibi içeriğin görünmesini istediğimiz yerde `<slot>` elementini yer tutucu (placeholder) olarak kullanıyoruz. Hepsi bu, işimiz bitti!

<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNpVUUFOwzAQ/MpiDr3QGBCqUGoilRMSX/DFid3IwrEte1OlqvoWfsGJW8W/kN0kBPm0s+OZnd0T2XlfHHpFSsJiE7THilvdeRcQdkYFfHUD7IPrYFXQCUgfVtwCcKuGTJVqL3qDcEpo4zrvrLIYSzj9qZy5PXPL6GzDLUPVeSNQpQrZRK2yNr5fvvDyDbUO8POpjuCM7ItMpAsmo7MIuSPLEVOmhQEAk/oAjRExvnAiEnNdu4GT3ARgEYOzbfUmUNwwOlZjrw50phmHcK0Ylfrwf4icK+LRKIiN80pW3Baz2bQh40IJt5vNZpvq2gWpQgkPfoDojJYQlFx01kFI3ccSnvyQYS+k1LYt4fF+RGrRfLTB9VauJ/X9c3rbvPZ0q2ugNAHHkZNsUqbpNGnsipx/ARkxufE=)

</div>
<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNpVkEFOwzAQRa8ymEU3NAaEKpSaSGWFxBW8cWK3sura1ngSJap6Fm7Bil3FvZDTtAry6s+8mT/fR7aJsehaw0omUoM2EiRDbaykt4cYkGDjDNJ76GGL4QCLgl8LeWwhveCXuUp66QWZQ3SKTFYkrmglPYCkz/M3nX+gtgi/X2aA4HRbjCCfkYLflrAHNnfLR84MAIS2HTROpfQmmcrksg69ZGMTQCTC4HfVhyJ1J/ikpl6N/Ia5QHBRgmvb/T9izJVocAZSE6LRlfTFzQyOeawJLmAJ96vVap11HVAbLOEp9pCCsxrQ6FlniUrbNpXwEvuxHJXW1u9KeH6cKrVq9jsMrdfL6/bta35r6U/jf/pLoHyBpInJNjnTyOTIgzMVO/0BJeuo4g==)

</div>

Slot'lar hakkında şimdilik bilmeniz gerekenler bunlar. Bu sayfayı bitirip konuyu kavradıktan sonra buraya dönüp [Slot'lar](/guide/components/slots) rehberinin tamamını okumanızı öneririz.

## Dinamik Bileşenler {#dynamic-components}

Sekmeli bir arayüzde olduğu gibi, bazen bileşenler arasında dinamik olarak geçiş yapmak işe yarar:

<div class="options-api">

[Örneği Oyun Alanında açın](https://play.vuejs.org/#eNqNVM1u2zAMfhXCPXgD4vy0ww6qE6y3HXfYre5BlulUqC0JEu2lCPIse5q91yDJdhx0wQJfRPLTR/ITzWPyZMyy7zBhSe6ElYZ2hZKt0Zbgu24RaqtbSJcrb3hgOoV/aEduigfrEvBkxavszxSDPYAACoWHAKyw5l1DcPReoVujFSpyLDogFLKIx5BmOA983jgFV8WJf/o83rJInVWjBSA6a1HRT14ySD1luhhDxEvH4HnwQhqy+MOQIn2JyFPIVahTofLVJFehcsLWNJxw5wF5JXsQDXduWyQVtrpIdvF+XnZEWo1poc9qbbdFQrwEqUIZRTJF2Ru+x+DcORI/p8TLLBKmCzgCFyR7ZLM+YbvdelI4vcwYvolGirdtkcyBMM+yG7HHY7x+GspfxXS+ZwLIp6cCJt0FYZFMAgTiXb6awFGjVSX7nZdxJl2hckfvjT8uvW7x7WqtKKt5K5t3Bo4rlzm0sn70sVLbCi2DjTmA042s4A4RZ6HM8kp2jsG9OQS34VUl1Z7B/doc4GE9uFtu91JlpA2DDbZzX6mJdMvgy4jtHNrMYYOCGCitYj7do60b/Ss7MOAd6ccwJoVanp8p9jNV8NUcYDOSDuWSNlmDNU11P3yMW7l/vQa4kEIIEUKis05bBkZLRWgjnIu3vdWdqhjc1Wv//avpbHMpUMg9uU8X7bFXr0Fs8oIe1/77gF/Gib3hwgC53uGk6aBn/EHDLCWLZNxdfsld/1PjoJ43DpSywT+/UckrA5sskmnr3U4d1+YN3LN1eTv7uHP/y3/6C5Yf/ys=)

</div>
<div class="composition-api">

[Örneği Oyun Alanında açın](https://play.vuejs.org/#eNqNVM1u2zAMfhVCPaQF4vy0Qw+qHay3HXfYrSoGWZZTobYkSLSXIsiz7Gn2XoMs27HRBQt0kchPH8lPFI/k2dpV20hCSeqFUxbBS2zsjmlVW+MQvplaQulMDYvVOhwCfDG6vxuPfvR3pzng2Yk31Z4p+vMcdAQnSzj1oOgCpoXRHkE0zkmNP3gOWcDdLkIaizumBwTy3EMGR6ahy3cZNl0u3a4PyfSJ6XQdy9yF2ynK2lYc5S7A0kK1ICrufcZIIWvDSGcHSPMG0eh4AIA2KY3LGLn9uQyx70DpLgdGRgh9lx8ZI8jzqXFgf1kgz5PIuljCEbhA1Uo6qzXLAimcXicMX0WlxHvGyEyUaZTdgD0e4/VTX8M6hguFI0AqTG2NlhqBKh8z9S9n1ldGRi06+l26Hq9EudaFandB0YmKTKceP6qwXQUJ45uURmNS8lpVHxQ81z7x0qnyKfhy4wrpKGztAbypVAE3UsqJK3G8UI2ncG8PndnyolB6T+F+Yw/wsOnNNXd7pRM0lsJW1lNbbhBNTeHLgG28dImXlRRIQRsd45lWurIyv5IDBd6geeo6hunV+bFiPWMGj/YA24G0TxeNTSpZ4pj3w2e/U/u3S4CZFEKIziUa542jYI3SKF2Ec/G+d6bRBYWbchPWv4pOtnOButij+TQrj74FDWKRM3q5CesTfhX79ooLPeRyhaOmvZ7xr3a9RJZkGDxhTl3+tLFRY793cytXlfzzW2p1oWHJkowj63rqOPOu4J7MuuvZh4H5X/7TX6on8Jw=)

</div>

Vue'nun `<component>` elementi, özel `is` niteliğiyle birlikte yukarıdaki geçişi mümkün kılar:

<div class="options-api">

```vue-html
<!-- currentTab değiştiğinde bileşen de değişir -->
<component :is="currentTab"></component>
```

</div>
<div class="composition-api">

```vue-html
<!-- currentTab değiştiğinde bileşen de değişir -->
<component :is="tabs[currentTab]"></component>
```

</div>

Yukarıdaki örnekte `:is` niteliğine şu iki değerden birini aktarabilirsiniz:

- Kayıtlı bir bileşenin adını içeren dize VEYA
- İçe aktarılan bileşen nesnesinin kendisi

`is` niteliğini sıradan HTML elementleri oluşturmak için de kullanabilirsiniz.

`<component :is="...">` ile bir bileşenden diğerine geçtiğimizde Vue önceki bileşeni unmount eder. Yerleşik [`<KeepAlive>` bileşeniyle](/guide/built-ins/keep-alive) etkin olmayan bileşenleri "canlı" tutabiliriz.

## DOM İçi Şablonları Ayrıştırırken Dikkat Edilmesi Gereken Noktalar {#in-dom-template-parsing-caveats}

Vue şablonlarınızı doğrudan DOM içinde yazıyorsanız Vue'nun şablon dizesini DOM'dan alması gerekir. Tarayıcıların kendi HTML ayrıştırma kuralları nedeniyle bu durumda dikkat etmeniz gereken bazı noktalar vardır.

:::tip
Aşağıdaki kısıtlamaların yalnızca şablonlarınızı doğrudan DOM içinde yazdığınızda geçerli olduğunu unutmayın. Şu kaynaklardan gelen dize şablonları için geçerli DEĞİLDİR:

- Tek Dosyalı Bileşenler
- Satır içi şablon dizeleri (örneğin `template: '...'`)
- `<script type="text/x-template">`
  :::

### Büyük ve Küçük Harf Ayrımı Yapılmaması {#case-insensitivity}

HTML etiket ve nitelik adlarında büyük ve küçük harf ayrımı yapılmaz. Bu nedenle tarayıcılar büyük harfleri küçük harf olarak yorumlar. Bu yüzden DOM içi şablonlarda PascalCase biçimindeki bileşen adlarını ve camelCase biçimindeki prop veya `v-on` olay adlarını kebab-case biçiminde (sözcükleri kısa çizgiyle ayırarak) yazmanız gerekir:

```js
// JavaScript'te camelCase
const BlogPost = {
  props: ['postTitle'],
  emits: ['updatePost'],
  template: `
    <h3>{{ postTitle }}</h3>
  `
}
```

```vue-html
<!-- HTML'de kebab-case -->
<blog-post post-title="merhaba!" @update-post="onUpdatePost"></blog-post>
```

### Kendiliğinden Kapanan Etiketler {#self-closing-tags}

Önceki kod örneklerinde bileşenler için kendiliğinden kapanan etiketler (self-closing tag) kullandık:

```vue-html
<MyComponent />
```

Bunun nedeni, Vue'nun şablon ayrıştırıcısının etiketin türü ne olursa olsun `/>` işaretini etiketin sonu olarak kabul etmesidir.

Ancak DOM içi şablonlarda kapanış etiketlerini her zaman açıkça yazmamız gerekir:

```vue-html
<my-component></my-component>
```

Çünkü HTML standardı, kapanış etiketinin atlanmasına [yalnızca belirli birkaç element](https://html.spec.whatwg.org/multipage/syntax.html#void-elements) için izin verir. Bunların en yaygınları `<input>` ve `<img>` elementleridir. Diğer tüm elementlerde kapanış etiketini atlarsanız tarayıcının HTML ayrıştırıcısı, açılış etiketini hiç kapatmadığınızı varsayar. Örneğin şu kod parçası:

```vue-html
<my-component /> <!-- etiketi burada kapatmak istiyoruz... -->
<span>merhaba</span>
```

şu şekilde ayrıştırılır:

```vue-html
<my-component>
  <span>merhaba</span>
</my-component> <!-- ancak tarayıcı etiketi burada kapatır. -->
```

### Element Yerleşimi Kısıtlamaları {#element-placement-restrictions}

`<ul>`, `<ol>`, `<table>` ve `<select>` gibi bazı HTML elementlerinin içinde hangi elementlerin yer alabileceği kısıtlıdır. `<li>`, `<tr>` ve `<option>` gibi bazı elementler de yalnızca belirli başka elementlerin içinde yer alabilir.

Bu kısıtlamalara sahip elementlerle birlikte bileşen kullandığınızda sorunlar ortaya çıkar. Örneğin:

```vue-html
<table>
  <blog-post-row></blog-post-row>
</table>
```

Tarayıcı, özel `<blog-post-row>` bileşenini geçersiz içerik sayıp tablonun dışına taşır. Bu da render edilen son çıktıda hatalara yol açar. Bu sorunu aşmak için özel [`is` niteliğini](/api/built-in-special-attributes#is) kullanabiliriz:

```vue-html
<table>
  <tr is="vue:blog-post-row"></tr>
</table>
```

:::tip
`is` niteliğini native HTML elementlerinde kullandığınızda, değerin bir Vue bileşeni olarak yorumlanması için başına `vue:` eklemeniz gerekir. Bu ön ek, Vue bileşenlerinin tarayıcının [özelleştirilmiş yerleşik elementleriyle](https://html.spec.whatwg.org/multipage/custom-elements.html#custom-elements-customized-builtin-example) karışmasını önlemek için gereklidir.
:::

DOM içi şablonları ayrıştırırken dikkat edilmesi gereken noktalar hakkında şimdilik bilmeniz gerekenler bunlar.
