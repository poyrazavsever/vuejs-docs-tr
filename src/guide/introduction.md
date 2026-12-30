---
footer: false
---

# Giriş {#introduction}

:::info Vue 3 dokümantasyonunu okuyorsunuz!

- Vue 2 desteği **31 Aralık 2023** itibarıyla sona ermiştir. [Vue 2 EOL](https://v2.vuejs.org/eol/) hakkında daha fazla bilgi edinin.
- Vue 2'den yükseltme mi yapıyorsunuz? [Geçiş Rehberi](https://v3-migration.vuejs.org/)'ne göz atın.
  :::

<style src="@theme/styles/vue-mastery.css"></style>
<div class="vue-mastery-link">
  <a href="https://www.vuemastery.com/courses/" target="_blank">
    <div class="banner-wrapper">
      <img class="banner" alt="Vue Mastery banner" width="96px" height="56px" src="https://storage.googleapis.com/vue-mastery.appspot.com/flamelink/media/vuemastery-graphical-link-96x56.png" />
    </div>
    <p class="description"><span>VueMastery.com</span> üzerindeki video eğitimleriyle Vue'yu öğrenin</p>
    <div class="logo-wrapper">
        <img alt="Vue Mastery Logo" width="25px" src="https://storage.googleapis.com/vue-mastery.appspot.com/flamelink/media/vue-mastery-logo.png" />
    </div>
  </a>
</div>

## Vue Nedir? {#what-is-vue}

Vue (/vjuː/ olarak okunur, **view** gibi), kullanıcı arayüzleri oluşturmak için kullanılan bir JavaScript framework'üdür. Standart HTML, CSS ve JavaScript üzerine inşa edilir ve her karmaşıklıkta kullanıcı arayüzünü verimli bir şekilde geliştirmenize yardımcı olan bildirimsel (declarative), bileşen tabanlı bir programlama modeli sunar.

İşte minimal bir örnek:

<div class="options-api">

```js
import { createApp } from 'vue'

createApp({
  data() {
    return {
      count: 0
    }
  }
}).mount('#app')
```

</div>
<div class="composition-api">

```js
import { createApp, ref } from 'vue'

createApp({
  setup() {
    return {
      count: ref(0)
    }
  }
}).mount('#app')
```

</div>

```vue-html
<div id="app">
  <button @click="count++">
    Sayaç: {{ count }}
  </button>
</div>
```

**Sonuç**

<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<div class="demo">
  <button @click="count++">
    Sayaç: {{ count }}
  </button>
</div>

Yukarıdaki örnek Vue'nun iki temel özelliğini gösterir:

- **Bildirimsel Render Etme**: Vue, standart HTML'i bir şablon söz dizimiyle genişletir. Bu söz dizimi, HTML çıktısını JavaScript durumuna (state) dayalı olarak bildirimsel bir şekilde tanımlamamızı sağlar.

- **Tepkisellik (reactivity)**: Vue, JavaScript durumundaki değişiklikleri otomatik olarak izler ve değişiklik olduğunda DOM'u verimli bir şekilde günceller.

Şimdiden sorularınız olabilir, endişelenmeyin. Dokümantasyonun geri kalanında en küçük ayrıntısına kadar her şeyi ele alacağız. Şimdilik Vue'nun sunduklarını genel hatlarıyla anlamak için lütfen okumaya devam edin.

:::tip Ön Koşullar
Dokümantasyonun geri kalanı temel düzeyde HTML, CSS ve JavaScript bildiğinizi varsayar. Frontend geliştirmede tamamen yeniyseniz ilk adım olarak doğrudan bir framework'e atlamak çok iyi bir fikir olmayabilir. Önce temelleri kavrayın, sonra geri dönün! Gerekirse bilgi düzeyinizi bu [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/A_re-introduction_to_JavaScript), [HTML](https://developer.mozilla.org/en-US/docs/Learn/HTML/Introduction_to_HTML) ve [CSS](https://developer.mozilla.org/en-US/docs/Learn/CSS/First_steps) özetleriyle kontrol edebilirsiniz. Diğer framework'lerle ilgili deneyiminiz işinize yarar ama şart değildir.
:::

## Aşamalı Framework {#the-progressive-framework}

Vue, frontend geliştirmede ihtiyaç duyulan yaygın özelliklerin çoğunu kapsayan bir framework ve ekosistemdir. Ancak web son derece çeşitlidir. Web için geliştirdiğimiz şeyler biçim ve ölçek olarak büyük ölçüde değişebilir. Vue bu nedenle esnek olacak ve kademeli olarak benimsenebilecek şekilde tasarlanmıştır. Vue'yu kullanım senaryonuza göre farklı şekillerde kullanabilirsiniz:

- Derleme adımı (build step) olmadan statik HTML'i zenginleştirmek
- Herhangi bir sayfaya Web Bileşenleri olarak gömmek
- Tek Sayfalık Uygulama (SPA)
- Fullstack / Sunucu Tarafında Render Etme (SSR)
- Jamstack / Statik Site Üretimi (SSG)
- Masaüstünü, mobili, WebGL'i ve hatta terminali hedeflemek

Bu kavramlar gözünüzü korkutuyorsa endişelenmeyin! Eğitim ve rehber yalnızca temel HTML ve JavaScript bilgisi gerektirir. Bunların hiçbirinde uzman olmadan da anlatılanları takip edebilirsiniz.

Vue'yu kullandığınız teknolojilerle en iyi nasıl bir araya getireceğinizi araştıran deneyimli bir geliştiriciyseniz veya bu terimlerin ne anlama geldiğini merak ediyorsanız [Vue Kullanım Yolları](/guide/extras/ways-of-using-vue) sayfasına göz atın. Orada bu kavramları daha ayrıntılı ele alıyoruz.

Bu esnekliğe rağmen Vue'nun nasıl çalıştığına dair temel bilgi, tüm bu kullanım senaryolarında ortaktır. Şu an yeni başlıyor olsanız bile yol boyunca edindiğiniz bilgiler, ileride daha iddialı hedeflere yöneldiğinizde de işinize yarar. Deneyimliyseniz çözmeye çalıştığınız problemlere göre Vue'dan en uygun şekilde yararlanabilir, aynı üretkenliği koruyabilirsiniz. Vue'ya "Aşamalı Framework" dememizin nedeni budur: sizinle birlikte büyüyebilen ve ihtiyaçlarınıza uyum sağlayabilen bir framework'tür.

## Tek Dosyalı Bileşenler {#single-file-components}

Derleme aracı kullanan çoğu Vue projesinde bileşenleri, HTML benzeri bir dosya biçimi olan **Tek Dosyalı Bileşen (Single-File Component)** ile yazarız. Bu biçim `*.vue` dosyaları olarak da bilinir ve **SFC** olarak kısaltılır. Adından da anlaşılacağı gibi bir Vue SFC'si bileşenin mantığını (JavaScript), şablonunu (HTML) ve stillerini (CSS) tek bir dosyada toplar. Önceki örneğin SFC biçiminde yazılmış hâli şöyledir:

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
  <button @click="count++">Sayaç: {{ count }}</button>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
```

</div>
<div class="composition-api">

```vue
<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>

<template>
  <button @click="count++">Sayaç: {{ count }}</button>
</template>

<style scoped>
button {
  font-weight: bold;
}
</style>
```

</div>

SFC, Vue'nun belirleyici bir özelliğidir ve kullanım senaryonuz bir derleme kurulumunu gerektiriyor**sa** Vue bileşenleri yazmanın önerilen yoludur. [SFC'nin nasıl ve neden kullanıldığı](/guide/scaling-up/sfc) hakkında kendi bölümünde daha fazla bilgi edinebilirsiniz. Şimdilik tüm derleme araçlarının kurulumunu Vue'nun sizin yerinize yapacağını bilmeniz yeterlidir.

## API Stilleri {#api-styles}

Vue bileşenleri iki farklı API stiliyle yazılabilir: **Options API** ve **Composition API**.

### Options API {#options-api}

Options API ile bir bileşenin mantığını `data`, `methods` ve `mounted` gibi seçeneklerden oluşan bir nesneyle tanımlarız. Seçeneklerle tanımlanan özelliklere fonksiyonların içinde `this` üzerinden erişilir. `this`, bileşen örneğini (instance) işaret eder:

```vue
<script>
export default {
  // data() içinden döndürülen özellikler tepkisel duruma dönüşür
  // ve `this` üzerinden erişilebilir hâle gelir.
  data() {
    return {
      count: 0
    }
  },

  // Metotlar, durumu değiştiren ve güncellemeleri tetikleyen fonksiyonlardır.
  // Şablonlarda olay işleyicisi olarak bağlanabilirler.
  methods: {
    increment() {
      this.count++
    }
  },

  // Yaşam döngüsü kancaları, bileşenin yaşam döngüsünün
  // farklı aşamalarında çağrılır.
  // Bu fonksiyon, bileşen mount edildiğinde çağrılır.
  mounted() {
    console.log(`Sayacın başlangıç değeri: ${this.count}.`)
  }
}
</script>

<template>
  <button @click="increment">Sayaç: {{ count }}</button>
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNptkLFug0AMhl/FQh0SpYLOiKL2GbrekMvhkBOHDx2+qAjxLIyZWTplg7xXBTTJ0smy9fv7f7sNPqsqPHsM4iCpldMVp4Lwu7KOIcOj9IahFQQQRcBYFbpGA5l3vpyHmWS52a4CAIfsHd07AGU9cQxva9/NpXsV9EdbIB4ynHp961k7JDgj5OOVFBqDJRp0GhhZFwYbJDhaKmrdWDLSzZAS+WSzOr47alIOSyR+RgLgk67DJclu93+QRt56WUI2/lA+XuvxCoUkJY1007DYzMuYPaHKUm0Nhsbmm/2XbKSaBoKDvPVGUj4N42W5Cp2O4aV9BujC/XbxFtQJSqLHvwUljGVlJGM6C5KDZ7YEH8poVbyL4HGZCNLZcLzE0Lbrg6HrkmhdSGfqgxR0v8j4re0=)

### Composition API {#composition-api}

Composition API ile bir bileşenin mantığını, içe aktarılan API fonksiyonlarını kullanarak tanımlarız. SFC'lerde Composition API genellikle [`<script setup>`](/api/sfc-script-setup) ile birlikte kullanılır. `setup` niteliği, Vue'ya derleme zamanında bazı dönüşümler yapmasını söyleyen bir ipucudur. Bu dönüşümler sayesinde Composition API'yi daha az boilerplate ile kullanabiliriz. Örneğin `<script setup>` içinde tanımlanan import'lar ve üst düzey değişkenler / fonksiyonlar doğrudan şablonda kullanılabilir.

Aynı bileşenin, şablonu hiç değişmeden Composition API ve `<script setup>` ile yazılmış hâli şöyledir:

```vue
<script setup>
import { ref, onMounted } from 'vue'

// tepkisel durum
const count = ref(0)

// durumu değiştiren ve güncellemeleri tetikleyen fonksiyonlar
function increment() {
  count.value++
}

// yaşam döngüsü kancaları
onMounted(() => {
  console.log(`Sayacın başlangıç değeri: ${count.value}.`)
})
</script>

<template>
  <button @click="increment">Sayaç: {{ count }}</button>
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNpNkLFug0AQRH9lhSIZ5AhSWxg5H5Aq7RU+Hws6ceyhYw8JIb6F0rWbVO7A/xVhO1b6mXkzMwSfTRN3HoNdkLbK6YahRfZNJkjXjXUMAzgs3sHSl/XEmMMIhbM1bDqPG0GCkgQYm0q3aCD3zteClKWWQa0G2K/+8CN6Su8KDzkuk75NrB0SdAjlfCWFxmCNBp0GRtaVwR4JCktVq3tLRjpBhSfF2hJoUg5rJA4jGATBAxd30njcbgWNT2Avb5OsIZ9/qJyv7XyFSpKSRrrlIug1Kwwj2Gd/SdRag7GxZXj8lr1Uy4XgJG+TkVQul/l8749O7+Bt+Mcd42MkaIwEpcnjzWxtkTLWjZGM2ZqenjyzJTgoo1W1F8FriQiylTafdzAMz/vGMU0ehmxNfSUF4y/766pi)

### Hangisini Seçmeliyim? {#which-to-choose}

Her iki API stili de yaygın kullanım senaryolarını eksiksiz karşılar. Bunlar tamamen aynı temel sisteme dayanan farklı arayüzlerdir. Hatta Options API, Composition API'nin üzerine inşa edilmiştir! Vue ile ilgili temel kavramlar ve bilgiler iki stilde de ortaktır.

Options API'nin merkezinde "bileşen örneği" kavramı (örnekte görülen `this`) vardır. Bu yaklaşım, nesne yönelimli dillerden gelen kullanıcıların alışık olduğu sınıf tabanlı düşünme biçimine genellikle daha iyi uyar. Tepkisellik ayrıntılarını soyutladığı ve kodun seçenek gruplarına göre düzenlenmesini zorunlu kıldığı için yeni başlayanlara da daha uygundur.

Composition API'nin merkezinde ise tepkisel durum değişkenlerini doğrudan fonksiyon kapsamında tanımlamak ve karmaşıklığı yönetmek için birden çok fonksiyondan gelen durumu birleştirmek vardır. Daha serbest biçimlidir ve etkili kullanılabilmesi için Vue'da tepkiselliğin nasıl çalıştığını anlamak gerekir. Buna karşılık esnekliği, mantığı düzenlemek ve yeniden kullanmak için daha güçlü kalıplara olanak tanır.

İki stilin karşılaştırması ve Composition API'nin olası faydaları hakkında [Composition API SSS](/guide/extras/composition-api-faq) sayfasında daha fazla bilgi edinebilirsiniz.

Vue'da yeniyseniz genel önerimiz şudur:

- Öğrenme aşamasında size daha anlaşılır gelen stili seçin. Temel kavramların çoğu iki stilde de ortaktır. Diğer stili daha sonra istediğiniz zaman öğrenebilirsiniz.

- Üretimde kullanım için:

  - Derleme araçları kullanmıyorsanız veya Vue'yu ağırlıklı olarak aşamalı geliştirme (progressive enhancement) gibi karmaşıklığı düşük senaryolarda kullanmayı planlıyorsanız Options API'yi seçin.

  - Vue ile eksiksiz uygulamalar geliştirmeyi planlıyorsanız Composition API + Tek Dosyalı Bileşenler'i seçin.

Öğrenme aşamasında tek bir stile bağlı kalmanız gerekmez. Dokümantasyonun geri kalanı, uygun olan yerlerde kod örneklerini iki stilde de sunar. Sol kenar çubuğunun üst kısmındaki **API Tercihi anahtarlarını** kullanarak istediğiniz zaman stiller arasında geçiş yapabilirsiniz.

## Başka Sorularınız mı Var? {#still-got-questions}

[SSS](/about/faq) sayfamıza göz atın.

## Öğrenme Yolunuzu Seçin {#pick-your-learning-path}

Her geliştiricinin öğrenme biçimi farklıdır. Tercihinize uyan öğrenme yolunu seçmekte özgürsünüz. Yine de mümkünse içeriğin tamamını gözden geçirmenizi öneririz!

<div class="vt-box-container next-steps">
  <a class="vt-box" href="/tutorial/">
    <p class="next-steps-link">Eğitimi Deneyin</p>
    <p class="next-steps-caption">Uygulayarak öğrenmeyi tercih edenler için.</p>
  </a>
  <a class="vt-box" href="/guide/quick-start.html">
    <p class="next-steps-link">Rehberi Okuyun</p>
    <p class="next-steps-caption">Rehber, framework'ün her yönünü tüm ayrıntılarıyla anlatır.</p>
  </a>
  <a class="vt-box" href="/examples/">
    <p class="next-steps-link">Örneklere Göz Atın</p>
    <p class="next-steps-caption">Temel özelliklerin ve yaygın arayüz görevlerinin örneklerini keşfedin.</p>
  </a>
</div>
