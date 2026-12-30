# Söz Dizimi Belirtimi {#sfc-syntax-specification}

## Genel Bakış {#overview}

Vue'da Tek Dosyalı Bileşen (SFC), bir Vue bileşenini HTML benzeri bir söz dizimiyle tanımlamak için kullanılan özel bir dosya biçimidir. Bu dosyalar genellikle `*.vue` uzantısını taşır. Vue SFC'leri söz dizimi açısından HTML ile uyumludur.

Her `*.vue` dosyası üç tür üst düzey dil bloğundan oluşur: `<template>`, `<script>` ve `<style>`. İsteğe bağlı olarak başka özel bloklar da içerebilir:

```vue
<template>
  <div class="example">{{ msg }}</div>
</template>

<script>
export default {
  data() {
    return {
      msg: 'Merhaba dünya!'
    }
  }
}
</script>

<style>
.example {
  color: red;
}
</style>

<custom1>
  Burada örneğin bileşenin dokümantasyonu yer alabilir.
</custom1>
```

## Dil Blokları {#language-blocks}

### `<template>` {#template}

- Her `*.vue` dosyası en fazla bir üst düzey `<template>` bloğu içerebilir.

- Bloğun içeriği çıkarılıp `@vue/compiler-dom` paketine aktarılır, JavaScript render fonksiyonlarına (render function) önceden derlenir ve dışa aktarılan bileşene `render` seçeneği olarak eklenir.

### `<script>` {#script}

- Her `*.vue` dosyası en fazla bir `<script>` bloğu içerebilir ([`<script setup>`](/api/sfc-script-setup) hariç).

- Script, bir ES modülü olarak çalıştırılır.

- **Varsayılan dışa aktarım** (default export), bir Vue bileşeninin seçeneklerini içeren bir nesne olmalıdır. Bu nesne düz bir nesne (plain object) veya [defineComponent](/api/general#definecomponent) fonksiyonunun döndürdüğü değer olabilir.

### `<script setup>` {#script-setup}

- Her `*.vue` dosyası en fazla bir `<script setup>` bloğu içerebilir (normal `<script>` hariç).

- Script ön işlemden geçirilir ve bileşenin `setup()` fonksiyonu olarak kullanılır. Yani **bileşenin her örneği (instance) için** çalıştırılır. `<script setup>` içindeki üst düzey bağlamalar otomatik olarak şablonun kullanımına açılır. Ayrıntılar için [`<script setup>`](/api/sfc-script-setup) sayfasına bakın.

### `<style>` {#style}

- Tek bir `*.vue` dosyası birden fazla `<style>` etiketi içerebilir.

- `<style>` etiketine ekleyebileceğiniz `scoped` veya `module` niteliği, stilleri geçerli bileşenle sınırlamanıza yardımcı olur (ayrıntılar için [CSS Özellikleri](/api/sfc-css-features) sayfasına bakın). Aynı bileşende farklı kapsülleme (encapsulation) modlarına sahip birden fazla `<style>` etiketini birlikte kullanabilirsiniz.

### Özel Bloklar {#custom-blocks}

Projeye özgü ihtiyaçlar için `*.vue` dosyasına `<docs>` gibi özel bloklar ekleyebilirsiniz. Gerçek projelerde kullanılan özel bloklara bazı örnekler:

- [Gridsome: `<page-query>`](https://gridsome.org/docs/querying-data/)
- [vite-plugin-vue-gql: `<gql>`](https://github.com/wheatjs/vite-plugin-vue-gql)
- [vue-i18n: `<i18n>`](https://github.com/intlify/bundle-tools/tree/main/packages/unplugin-vue-i18n#i18n-custom-block)

Özel blokların nasıl işleneceği kullanılan araçlara bağlıdır. Kendi özel blok entegrasyonlarınızı geliştirmek istiyorsanız daha fazla ayrıntı için [Araçlar sayfasındaki SFC Özel Blok Entegrasyonları bölümüne](/guide/scaling-up/tooling#sfc-custom-block-integrations) bakın.

## Otomatik Ad Çıkarımı {#automatic-name-inference}

Bir SFC, aşağıdaki durumlarda bileşenin adını **dosya adından** otomatik olarak çıkarır:

- Geliştirme uyarılarının biçimlendirilmesi
- DevTools ile inceleme
- Özyinelemeli olarak kendine başvurma. Örneğin `FooBar.vue` adlı bir dosya, şablonunda kendisine `<FooBar/>` olarak başvurabilir. Açıkça kaydedilen veya içe aktarılan bileşenler bu başvurudan daha yüksek önceliğe sahiptir.

## Ön İşlemciler {#pre-processors}

Bir blokta kullanılacak ön işlemci (pre-processor) dilini `lang` niteliğiyle belirtebilirsiniz. Bunun en yaygın örneği `<script>` bloğunda TypeScript kullanmaktır:

```vue-html
<script lang="ts">
  // TypeScript kullan
</script>
```

`lang` herhangi bir bloğa uygulanabilir. Örneğin `<style>` ile [Sass](https://sass-lang.com/), `<template>` ile [Pug](https://pugjs.org/api/getting-started.html) kullanabiliriz:

```vue-html
<template lang="pug">
p {{ msg }}
</template>

<style lang="scss">
  $primary-color: #333;
  body {
    color: $primary-color;
  }
</style>
```

Farklı ön işlemcilerle entegrasyonun kullandığınız araç zincirine (toolchain) göre değişebileceğini unutmayın. Örnekler için ilgili dokümantasyona göz atın:

- [Vite](https://vite.dev/guide/features.html#css-pre-processors)
- [Vue CLI](https://cli.vuejs.org/guide/css.html#pre-processors)
- [webpack + vue-loader](https://vue-loader.vuejs.org/guide/pre-processors.html#using-pre-processors)

## `src` ile İçe Aktarma {#src-imports}

`*.vue` bileşenlerinizi birden fazla dosyaya bölmeyi tercih ediyorsanız `src` niteliğiyle bir dil bloğunun içeriğini harici bir dosyadan içe aktarabilirsiniz:

```vue
<template src="./template.html"></template>
<style src="./style.css"></style>
<script src="./script.js"></script>
```

`src` ile içe aktarırken webpack modül isteklerindeki yol çözümleme (path resolution) kurallarının geçerli olduğunu unutmayın. Yani:

- Göreli yolların (relative path) `./` ile başlaması gerekir
- npm bağımlılıklarından kaynak içe aktarabilirsiniz:

```vue
<!-- kurulu "todomvc-app-css" npm paketinden bir dosyayı içe aktar -->
<style src="todomvc-app-css/index.css" />
```

`src` ile içe aktarma özel bloklarda da çalışır, örneğin:

```vue
<unit-test src="./unit-test.js">
</unit-test>
```

:::warning Not
`src` içinde kullandığınız takma adların (alias) başına `~` koymayın. `~` işaretinden sonra gelen her şey bir modül isteği olarak yorumlanır. Bu sayede Node modüllerindeki varlıklara (asset) başvurabilirsiniz:
```vue
<img src="~some-npm-package/foo.png">
```
:::

## Yorumlar {#comments}

Her blokta o bloğun diline (HTML, CSS, JavaScript, Pug vb.) özgü yorum söz dizimini kullanmanız gerekir. Üst düzey yorumlar için HTML yorum söz dizimini kullanın: `<!-- comment contents here -->`
