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
  <button @click="count++">You clicked me {{ count }} times.</button>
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
  <button @click="count++">You clicked me {{ count }} times.</button>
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
      You clicked me {{ count }} times.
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
      You clicked me {{ count }} times.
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
  <h1>Here is a child component!</h1>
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
  <h1>Here is a child component!</h1>
  <ButtonCounter />
</template>
```

`<script setup>` ile içe aktardığınız bileşenler şablonda otomatik olarak kullanılabilir hâle gelir.

</div>

Bir bileşeni global olarak da kaydedebilirsiniz. Böylece uygulamadaki tüm bileşenler onu içe aktarmadan kullanabilir. Global ve yerel kaydın avantajlarını ve dezavantajlarını [Bileşen Kaydı](/guide/components/registration) sayfasında ele alıyoruz.

Bileşenleri istediğiniz kadar yeniden kullanabilirsiniz:

```vue-html
<h1>Here are many child components!</h1>
<ButtonCounter />
<ButtonCounter />
<ButtonCounter />
```

<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqVUE1LxDAQ/StjLqusNHotcfHj4l8QcontLBtsJiGdiFL6301SdrEqyEJyeG9m3ps3k3gIoXlPKFqhxi7awDtN1gUfGR4Ts6cnn4gxwj56B5tGrtgyutEEoAk/6lCPe5MGhqmwnc9KhMRjuxCwFi3UrCk/JU/uGTC6MBjGglgdbnfPGBFM/s7QJ3QHO/TfxC+UzD21d72zPItU8uQrrsWvnKsT/ZW2N2wur45BI3KKdETlFlmphZsF58j/RgdQr3UJuO8G273daVFFtlstahngxSeoNezBIUzTYgPzDGwdjk1VkYvMj4jzF0nwsyQ=)

</div>
<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqVj91KAzEQhV/lmJsqlY3eSlr8ufEVhNys6ZQGNz8kE0GWfXez2SJUsdCLuZiZM9+ZM4qnGLvPQuJBqGySjYxMXOJWe+tiSIznwhz8SyieKWGfgsOqkyfTGbDSXsmFUG9rw+Ti0DPNHavD/faVEqGv5Xr/BXOwww4mVBNPnvOVklXTtKeO8qKhkj++4lb8+fL/mCMS7TEdAy6BtDfBZ65fVgA2s+L67uZMUEC9N0s8msGaj40W7Xa91qKtgbdQ0Ha0gyOM45E+TWDrKHeNIhfMr0DTN4U0me8=)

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
<BlogPost title="My journey with Vue" />
<BlogPost title="Blogging with Vue" />
<BlogPost title="Why Vue is so fun" />
```

Ancak tipik bir uygulamada blog yazılarını muhtemelen üst bileşendeki bir dizide tutarsınız:

<div class="options-api">

```js
export default {
  // ...
  data() {
    return {
      posts: [
        { id: 1, title: 'My journey with Vue' },
        { id: 2, title: 'Blogging with Vue' },
        { id: 3, title: 'Why Vue is so fun' }
      ]
    }
  }
}
```

</div>
<div class="composition-api">

```js
const posts = ref([
  { id: 1, title: 'My journey with Vue' },
  { id: 2, title: 'Blogging with Vue' },
  { id: 3, title: 'Why Vue is so fun' }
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

[Playground'da Deneyin](https://play.vuejs.org/#eNp9UU1rhDAU/CtDLrawVfpxklRo74We2kPtQdaoaTUJ8bmtiP+9ia6uC2VBgjOZeXnz3sCejAkPnWAx4+3eSkNJqmRjtCU817p81S2hsLpBEEYL4Q1BqoBUid9Jmosi62rC4Nm9dn4lFLXxTGAt5dG482eeUXZ1vdxbQZ1VCwKM0zr3x4KBATKPcbsDSapFjOClx5d2JtHjR1KFN9fTsfbWcXdy+CZKqcqL+vuT/r3qvQqyRatRdMrpF/nn/DNhd7iPR+v8HCDRmDoj4RHxbfyUDjeFto8p8yEh1Rw2ZV4JxN+iP96FMvest8RTTws/gdmQ8HUr7ikere+yHduu62y//y3NWG38xIOpeODyXcoE8OohGYZ5VhhHHjl83sD4B3XgyGI=)

</div>
<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp9kU9PhDAUxL/KpBfWBCH+OZEuid5N9qSHrQezFKhC27RlDSF8d1tYQBP1+N78OpN5HciD1sm54yQj1J6M0A6Wu07nTIpWK+MwwPASI0qjWkQejVbpsVHVQVl30ZJ0WQRHjwFMnpT0gPZLi32w2h2DMEAUGW5iOOEaniF66vGuOiN5j0/hajx7B4zxxt5ubIiphKz+IO828qXugw5hYRXKTnqSydcrJmk61/VF/eB4q5s3x8Pk6FJjauDO16Uye0ZCBwg5d2EkkED2wfuLlogibMOTbMpf9tMwP8jpeiMfRdM1l8Tk+/F++Y6Cl0Lyg1Ha7o7R5Bn9WwSg9X0+DPMxMI409fPP1PELlVmwdQ==)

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
    <button>Enlarge text</button>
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
    <button @click="$emit('enlarge-text')">Enlarge text</button>
  </div>
</template>
```

Üst bileşen, `@enlarge-text="postFontSize += 0.1"` dinleyicisi sayesinde olayı alır ve `postFontSize` değerini günceller.

<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqNUsFOg0AQ/ZUJMaGNbbHqidCmmujNxMRED9IDhYWuhV0CQy0S/t1ZYIEmaiRkw8y8N/vmMZVxl6aLY8EM23ByP+Mprl3Bk1RmCPexjJ5ljhBmMgFzYemEIpiuAHAFOzXQgIVeESNUKutL4gsmMLfbBPStVFTP1Bl46E2mup4xLDKhI4CUsMR+1zFABTywYTkD5BgzG8ynEj4kkVgJnxz38Eqaut5jxvXAUCIiLqI/8TcD/m1fKhTwHHIJYSEIr+HbnqikPkqBL/yLSMs23eDooNexel8pQJaksYeMIgAn4EewcyxjtnKNCsK+zbgpXILJEnW30bCIN7ZTPcd5KDNqoWjARWufa+iyfWBlV13wYJRvJtWVJhiKGyZiL4vYHNkJO8wgaQVXi6UGr51+Ndq5LBqMvhyrH9eYGePtOVu3n3YozWSqFsBsVJmt3SzhzVaYY2nm9l82+7GX5zTGjlTM1SyNmy5SeX+7rqr2r0NdOxbFXWVXIEoBGz/m/oHIF0rB5Pz6KTV6aBOgEo7Vsn51ov4GgAAf2A==)

</div>
<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp1Uk1PwkAQ/SuTxqQYgYp6ahaiJngzITHRA/UAZQor7W7TnaK16X93th8UEuHEvPdm5s3bls5Tmo4POTq+I0yYyZTAIOXpLFAySXVGUEKGEVQQZToBl6XukXqO9XahDbXc2OsAO5FlAIEKtWJByqCBqR01WFqiBLnxYTIEkhSjD+5rAV86zxQW8C1pB+88Aaphr73rtXbNVqrtBeV9r/zYFZYHacBoiHLFykB9Xgfq1NmLVvQmf7E1OGFaeE0anAMXhEkarwhtRWIjD+AbKmKcBk4JUdvtn8+6ARcTu87hLuCf6NJpSoDDKNIZj7BtIFUTUuB0tL/HomXHcnOC18d1TF305COqeJVtcUT4Q62mtzSF2/GkE8/E8b1qh8Ljw/if8I7nOkPn9En/+Ug2GEmFi0ynZrB0azOujbfB54kki5+aqumL8bING28Yr4xh+2vePrI39CnuHmZl2TwwVJXwuG6ZdU6kFTyGsQz33HyFvH5wvvyaB80bACwgvKbrYgLVH979DQc=)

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
  Something bad happened.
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
    <strong>This is an Error for Demo Purposes</strong>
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

[Playground'da Deneyin](https://play.vuejs.org/#eNpVUcFOwzAM/RUTDruwFhCaUCmThsQXcO0lbbKtIo0jx52Kpv07TreWouTynl+en52z2oWQnXqrClXGhtrA28q3XUBi2DlL/IED7Ak7WGX5RKQHq8oDVN4Oo9TYve4dwzmxDcp7bz3HAs5/LpfKyy3zuY0Atl1wmm1CXE5SQeLNX9hZPrb+ALU2cNQhWG9NNkrnLKIt89lGPahlyDTVogVAadoTNE7H+F4pnZTrGodKjUUpRyb0h+0nEdKdRL3CW7GmfNY5ZLiiMhfP/ynG0SL/OAuxwWCNMNncbVqSQyrgfrPZvCVcIxkrxFMYIKJrDZA1i8qatGl72ehLGEY6aGNkNwU8P96YWjffB8Lem/Xkvn9NR6qy+fRd14FSgopvmtQmzTT9Toq9VZdfIpa5jQ==)

</div>
<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNpVUEtOwzAQvcpgFt3QBBCqUAiRisQJ2GbjxG4a4Xis8aQKqnp37PyUyqv3mZn3fBVH55JLr0Umcl9T6xi85t4VpW07h8RwNJr4Cwc4EXawS9KFiGO70ubpNBcmAmDdOSNZR8T5Yg0IoOQf7DSfW9tAJRWcpXPaapWM1nVt8ObpukY8ie29GHNzAiBX7QVqI73/LIWMzn2FQylGMcieCW1TfBMhPYSoE5zFitLVZ5BhQnkadt6nGKt5/jMafI1Oq8Ak6zW4xrEaDVIGj4fD4SPiCknpQLy4ATyaVgFptVH2JFXb+wze3DDSTioV/iaD1+eZqWT92xD2Vu2X7af3+IJ6G7/UToVigpJnTzwTO42eWDnELsTtH/wUqH4=)

</div>

Slot'lar hakkında şimdilik bilmeniz gerekenler bunlar. Bu sayfayı bitirip konuyu kavradıktan sonra buraya dönüp [Slot'lar](/guide/components/slots) rehberinin tamamını okumanızı öneririz.

## Dinamik Bileşenler {#dynamic-components}

Sekmeli bir arayüzde olduğu gibi, bazen bileşenler arasında dinamik olarak geçiş yapmak işe yarar:

<div class="options-api">

[Örneği Playground'da açın](https://play.vuejs.org/#eNqNVE2PmzAQ/Ssj9kArLSHbrXpwk1X31mMPvS17cIxJrICNbJMmivLfO/7AEG2jRiDkefP85sNmztlr3y8OA89ItjJMi96+VFJ0vdIWfqqOQ6NVB/midIYj5sn9Sxlrkt9b14RXzXbiMElEO5IAKsmPnljzhg6thbNDmcLdkktrSADAJ/IYlj5MXEc9Z1w8VFNLP30ed2luBy1HC4UHrVH2N90QyJ1kHnUALN1gtLeIQu6juEUMkb8H5sXHqiS+qzK1Cw3Lu76llqMFsKrFAVhLjVlXWc07VWUeR89msFbhhhAWDkWjNJIwPgjp06iy5CV7fgrOOTgKv+XoKIIgpnoGyiymSmZ1wnq9dqJweZ8p/GCtYHtUmBMdLXFitgDnc9ju68b0yxDO1WzRTEcFRLiUJsEqSw3wwi+rMpFDj0psEq5W5ax1aBp7at1y4foWzq5R0hYN7UR7ImCoNIXhWjTfnW+jdM01gaf+CEa1ooYHzvnMVWhaiwEP90t/9HBP61rILQJL3POMHw93VG+FLKzqUYx3c2yjsOaOwNeRO2B8zKHlzBKQWJNH1YHrplV/iiMBOliFILYNK5mOKdSTMviGCTyNojFdTKBoeWNT3s8f/Vpsd7cIV61gjHkXnotR6OqVkJbrQKdsv9VqkDWBh2bpnn8VXaDcHPexE4wFzsojO9eDUOSVPF+65wN/EW7sHRsi5XaFqaexn+EH9Xcpe8zG2eWG3O0/NVzUaeJMk+jGhUXlNPXulw5j8w7t2bi8X32cuf/Vv/wF/SL98A==)

</div>
<div class="composition-api">

[Örneği Playground'da açın](https://play.vuejs.org/#eNqNVMGOmzAQ/ZURe2BXCiHbrXpwk1X31mMPvS1V5RiTWAEb2SZNhPLvHdvggLZRE6TIM/P8/N5gpk/e2nZ57HhCkrVhWrQWDLdd+1pI0bRKW/iuGg6VVg2ky9wFDp7G8g9lrIl1H80Bb5rtxfFKMcRzUA+aV3AZQKEEhWRKGgus05pL+5NuYeNwj6mTkT4VckRYujVY63GT17twC6/Fr4YjC3kp5DoPNtEgBpY3bU0txwhgXYojsJoasymSkjeqSHweK9vOWoUbXIC/Y1YpjaDH3wt39hMI6TUUSYSQAz8jArPT5Mj+nmIhC6zpAu1TZlEhmXndbBwpXH5NGL6xWrADMsyaMj1lkAzQ92E7mvYe8nCcM24xZApbL5ECiHCSnP73KyseGnvh6V/XedwS2pVjv3C1ziddxNDYc+2WS9fC8E4qJW1W0UbUZwKGSpMZrkX11dW2SpdcE3huT2BULUp44JxPSpmmpegMgU/tyadbWpZC7jCxwj0v+OfTDdU7ITOrWiTjzTS3Vei8IfB5xHZ4PmqoObMEJHryWXXkuqrVn+xEgHZWYRKbh06uLyv4iQq+oIDnkXSQiwKymlc26n75WNdit78FmLWCMeZL+GKMwlKrhLRcBzhlh51WnSwJPFQr9/zLdIZ007w/O6bR4MQe2bseBJMzer5yzwf8MtzbOzYMkNsOY0+HfoZv1d+lZJGMg8fNqdsfbbio4b77uRVv7I0Li8xxZN1PHWbeHdyTWXc/+zgw/8t/+QsROe9h)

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
<blog-post post-title="hello!" @update-post="onUpdatePost"></blog-post>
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
<span>hello</span>
```

şu şekilde ayrıştırılır:

```vue-html
<my-component>
  <span>hello</span>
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
