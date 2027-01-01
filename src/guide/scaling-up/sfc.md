# Tek Dosyalı Bileşenler {#single-file-components}

## Giriş {#introduction}

Vue Tek Dosyalı Bileşenleri (Single-File Component, yani `*.vue` dosyaları, kısaltması **SFC**), bir Vue bileşeninin şablonunu, mantığını **ve** stillerini tek bir dosyada toplamamızı sağlayan özel bir dosya biçimidir. İşte bir SFC örneği:

<div class="options-api">

```vue
<script>
export default {
  data() {
    return {
      greeting: 'Merhaba Dünya!'
    }
  }
}
</script>

<template>
  <p class="greeting">{{ greeting }}</p>
</template>

<style>
.greeting {
  color: red;
  font-weight: bold;
}
</style>
```

</div>

<div class="composition-api">

```vue
<script setup>
import { ref } from 'vue'
const greeting = ref('Merhaba Dünya!')
</script>

<template>
  <p class="greeting">{{ greeting }}</p>
</template>

<style>
.greeting {
  color: red;
  font-weight: bold;
}
</style>
```

</div>

Görüldüğü gibi Vue SFC, klasik HTML, CSS ve JavaScript üçlüsünün doğal bir uzantısıdır. `<template>`, `<script>` ve `<style>` blokları; bir bileşenin görünümünü, mantığını ve stilini aynı dosyada bir arada tutar. SFC söz diziminin tamamı [Söz Dizimi Belirtimi](/api/sfc-spec) sayfasında tanımlanmıştır.

## Neden SFC? {#why-sfc}

SFC'ler bir derleme adımı (build step) gerektirse de karşılığında pek çok avantaj sunar:

- Bildiğiniz HTML, CSS ve JavaScript söz dizimiyle modüler bileşenler yazma
- [Doğası gereği birbirine bağlı sorumlulukların aynı yerde tutulması](#what-about-separation-of-concerns)
- Çalışma zamanı derleme maliyeti olmadan önceden derlenmiş şablonlar
- [Bileşen kapsamına alınmış CSS](/api/sfc-css-features)
- [Composition API ile çalışırken daha ergonomik söz dizimi](/api/sfc-script-setup)
- Şablon ile script'in çapraz analiziyle daha fazla derleme zamanı optimizasyonu
- Şablon ifadeleri için otomatik tamamlama ve tür denetimi içeren [IDE desteği](/guide/scaling-up/tooling#ide-support)
- Yerleşik Hot Module Replacement (HMR) desteği

SFC, Vue'yu bir framework olarak tanımlayan temel özelliklerden biridir ve aşağıdaki senaryolarda Vue'yu kullanmanın önerilen yoludur:

- Tek Sayfalık Uygulamalar (SPA)
- Statik Site Üretimi (SSG)
- Daha iyi bir geliştirici deneyimi (DX) için derleme adımının gerekçelendirilebildiği, basit olmayan her frontend uygulaması

Yine de SFC'lerin bazı durumlarda gereğinden fazla gelebileceğinin farkındayız. Bu yüzden Vue, bir derleme adımı olmadan düz JavaScript ile de kullanılabilir. Büyük ölçüde statik HTML sayfalarını hafif etkileşimlerle geliştirmek istiyorsanız, aşamalı geliştirme (progressive enhancement) için optimize edilmiş 6 kB'lık Vue alt kümesi [petite-vue](https://github.com/vuejs/petite-vue)'ya da göz atabilirsiniz.

## Nasıl Çalışır {#how-it-works}

Vue SFC, Vue'ya özgü bir dosya biçimidir ve [@vue/compiler-sfc](https://github.com/vuejs/core/tree/main/packages/compiler-sfc) tarafından standart JavaScript ve CSS'e önceden derlenmelidir. Derlenmiş bir SFC, standart bir JavaScript (ES) modülüdür; yani uygun bir derleme kurulumuyla bir SFC'yi modül gibi içe aktarabilirsiniz:

```js
import MyComponent from './MyComponent.vue'

export default {
  components: {
    MyComponent
  }
}
```

SFC'lerin içindeki `<style>` etiketleri, geliştirme sırasında anlık güncellemeleri (hot updates) desteklemek için genellikle native `<style>` etiketleri olarak enjekte edilir. Üretimde ise çıkarılıp tek bir CSS dosyasında birleştirilebilir.

SFC'lerle denemeler yapmak ve nasıl derlendiklerini görmek için [Vue SFC Oyun Alanı'nı](https://play.vuejs.org/) kullanabilirsiniz.

Gerçek projelerde SFC derleyicisini genellikle [Vite](https://vite.dev/) veya [Vue CLI](http://cli.vuejs.org/) ([webpack](https://webpack.js.org/) tabanlı) gibi bir derleme aracıyla entegre ederiz. Vue, SFC'lerle mümkün olan en hızlı şekilde başlamanız için resmî proje iskeleti oluşturma araçları sağlar. Daha fazla ayrıntı için [Araçlar](/guide/scaling-up/tooling) sayfasına bakın.

## Peki ya Sorumlulukların Ayrılması? {#what-about-separation-of-concerns}

Geleneksel web geliştirme geçmişine sahip bazı kullanıcılar, SFC'lerin farklı sorumlulukları aynı yerde karıştırdığından endişe duyabilir. Oysa HTML/CSS/JS'in amacı bunları ayırmaktı!

Bu soruyu yanıtlamak için önce şu konuda uzlaşmamız önemli: **Sorumlulukların ayrılması, dosya türlerinin ayrılmasıyla aynı şey değildir.** Mühendislik ilkelerinin nihai amacı kod tabanının sürdürülebilirliğini artırmaktır. Sorumlulukların ayrılması ilkesini dogmatik biçimde dosya türlerini ayırmak olarak uygulamak, giderek karmaşıklaşan frontend uygulamalarında bu amaca ulaşmamıza yardımcı olmaz.

Modern kullanıcı arayüzü geliştirmede, kod tabanını iç içe geçmiş üç büyük katmana bölmek yerine, gevşek bağlı bileşenlere ayırıp bunları bir araya getirmenin çok daha mantıklı olduğunu gördük. Bir bileşenin içinde şablon, mantık ve stiller doğası gereği birbirine bağlıdır; bunları aynı yerde tutmak bileşeni aslında daha uyumlu ve sürdürülebilir kılar.

Tek Dosyalı Bileşenler fikri hoşunuza gitmese bile, JavaScript ve CSS'inizi [`src` ile içe aktararak](/api/sfc-spec#src-imports) ayrı dosyalara ayırabilirsiniz. Böylece anlık yeniden yükleme (hot-reload) ve önceden derleme özelliklerinden yararlanmayı sürdürürsünüz.
