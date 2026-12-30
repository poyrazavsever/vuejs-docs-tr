---
footer: false
---

<script setup>
import { VTCodeGroup, VTCodeGroupTab } from '@vue/theme'
</script>

# Hızlı Başlangıç {#quick-start}

## Vue'yu Çevrimiçi Deneyin {#try-vue-online}

- Vue'yu hızlıca tanımak için doğrudan [Playground](https://play.vuejs.org/#eNo9Tb0KwjAQfpUzS3XQ0rXEgODqG2SJ9mwLzTUkl6KEvJmbLyah2Om+/0vi4txpiShaIcPDj46VJny52TN0+DRxYkiaADrDZn9YMYBHjp7+DMCGvoXqhn4wdwPX74feZletbi4na8qaZL390CQZrZsMoyoBOTQqpTIEOct6aFZ1JBcZlqOdO5zOWtjQa6HK0tYW+QfXdkKz) üzerinden deneyebilirsiniz.

- Herhangi bir derleme adımı (build step) olmadan düz bir HTML kurulumunu tercih ederseniz, başlangıç noktası olarak bu [JSFiddle](https://jsfiddle.net/yyx990803/2ke1ab0z/)'ı kullanabilirsiniz.

- Node.js'i ve derleme araçları kavramını zaten biliyorsanız, doğrudan tarayıcınızda [StackBlitz](https://vite.new/vue) üzerinde eksiksiz bir derleme kurulumunu da deneyebilirsiniz.

- Önerilen kurulumu adım adım görmek isterseniz bu etkileşimli [Scrimba](http://scrimba.com/links/vue-quickstart) eğitimini izleyin. Eğitim, ilk Vue uygulamanızı nasıl çalıştıracağınızı, düzenleyeceğinizi ve dağıtacağınızı gösterir.

## Vue Uygulaması Oluşturma {#creating-a-vue-application}

:::tip Ön Koşullar

- Komut satırına aşina olmak
- [Node.js](https://nodejs.org/)'in `^22.18.0 || >=24.12.0` sürümünü yüklemek
  :::

Bu bölümde yerel makinenizde bir Vue [Tek Sayfalık Uygulamasının](/guide/extras/ways-of-using-vue#single-page-application-spa) (SPA) iskeletini nasıl oluşturacağınızı göstereceğiz. Oluşturulan proje, [Vite](https://vite.dev/) tabanlı bir derleme kurulumu kullanır ve Vue [Tek Dosyalı Bileşenleri](/guide/scaling-up/sfc) (Single-File Component, SFC) kullanmamızı sağlar.

Güncel bir [Node.js](https://nodejs.org/) sürümünün yüklü olduğundan ve projeyi oluşturmak istediğiniz dizinde bulunduğunuzdan emin olun. Komut satırınızda aşağıdaki komutu (baştaki `$` işareti olmadan) çalıştırın:

::: code-group

```sh [npm]
$ npm create vue@latest
```

```sh [pnpm]
$ pnpm create vue@latest
```

```sh [yarn]
# Yarn (v1+) için
$ yarn create vue

# Modern Yarn (v2+) için
$ yarn create vue@latest

# Yarn ^v4.11 için
$ yarn dlx create-vue@latest
```

```sh [bun]
$ bun create vue@latest
```

```sh [vite+]
$ vp create vue@latest
```
:::

Bu komut, resmî Vue proje iskeleti oluşturma aracı olan [create-vue](https://github.com/vuejs/create-vue)'yu yükler ve çalıştırır. TypeScript ve test desteği gibi isteğe bağlı çeşitli özellikler için size birkaç soru sorulur:

<div class="language-sh"><pre><code><span style="color:var(--vt-c-green);">✔</span> <span style="color:#A6ACCD;">Project name: <span style="color:#888;">… <span style="color:#89DDFF;">&lt;</span><span style="color:#888;">your-project-name</span><span style="color:#89DDFF;">&gt;</span></span></span>
<span style="color:var(--vt-c-green);">✔</span> <span style="color:#A6ACCD;">Add TypeScript? <span style="color:#888;">… <span style="color:#89DDFF;text-decoration:underline">No</span> / Yes</span></span>
<span style="color:var(--vt-c-green);">✔</span> <span style="color:#A6ACCD;">Add JSX Support? <span style="color:#888;">… <span style="color:#89DDFF;text-decoration:underline">No</span> / Yes</span></span>
<span style="color:var(--vt-c-green);">✔</span> <span style="color:#A6ACCD;">Add Vue Router for Single Page Application development? <span style="color:#888;">… <span style="color:#89DDFF;text-decoration:underline">No</span> / Yes</span></span>
<span style="color:var(--vt-c-green);">✔</span> <span style="color:#A6ACCD;">Add Pinia for state management? <span style="color:#888;">… <span style="color:#89DDFF;text-decoration:underline">No</span> / Yes</span></span>
<span style="color:var(--vt-c-green);">✔</span> <span style="color:#A6ACCD;">Add Vitest for Unit testing? <span style="color:#888;">… <span style="color:#89DDFF;text-decoration:underline">No</span> / Yes</span></span>
<span style="color:var(--vt-c-green);">✔</span> <span style="color:#A6ACCD;">Add an End-to-End Testing Solution? <span style="color:#888;">… <span style="color:#89DDFF;text-decoration:underline">No</span> / Cypress / Nightwatch / Playwright</span></span>
<span style="color:var(--vt-c-green);">✔</span> <span style="color:#A6ACCD;">Add ESLint for code quality? <span style="color:#888;">… No / <span style="color:#89DDFF;text-decoration:underline">Yes</span></span></span>
<span style="color:var(--vt-c-green);">✔</span> <span style="color:#A6ACCD;">Add Prettier for code formatting? <span style="color:#888;">… <span style="color:#89DDFF;text-decoration:underline">No</span> / Yes</span></span>
<span style="color:var(--vt-c-green);">✔</span> <span style="color:#A6ACCD;">Add Vue DevTools 7 extension for debugging? (experimental) <span style="color:#888;">… <span style="color:#89DDFF;text-decoration:underline">No</span> / Yes</span></span>
<span></span>
<span style="color:#A6ACCD;">Scaffolding project in ./<span style="color:#89DDFF;">&lt;</span><span style="color:#888;">your-project-name</span><span style="color:#89DDFF;">&gt;</span>...</span>
<span style="color:#A6ACCD;">Done.</span></code></pre></div>

Bir seçenekten emin değilseniz şimdilik enter tuşuna basarak `No` seçeneğini seçin. Proje oluşturulduktan sonra bağımlılıkları yüklemek ve geliştirme sunucusunu başlatmak için talimatları izleyin:

::: code-group

```sh-vue [npm]
$ cd {{'<your-project-name>'}}
$ npm install
$ npm run dev
```

```sh-vue [pnpm]
$ cd {{'<your-project-name>'}}
$ pnpm install
$ pnpm run dev
```

```sh-vue [yarn]
$ cd {{'<your-project-name>'}}
$ yarn
$ yarn dev
```

```sh-vue [bun]
$ cd {{'<your-project-name>'}}
$ bun install
$ bun run dev
```

```sh-vue [vite+]
$ cd {{'<your-project-name>'}}
$ vp install
$ vp run dev
```

:::

Artık ilk Vue projeniz çalışıyor olmalı! Oluşturulan projedeki örnek bileşenlerin, [Options API](/guide/introduction#options-api) yerine [Composition API](/guide/introduction#composition-api) ve `<script setup>` kullanılarak yazıldığına dikkat edin. İşte bazı ek ipuçları:

- Önerilen IDE kurulumu [Visual Studio Code](https://code.visualstudio.com/) + [Vue - Official eklentisidir](https://marketplace.visualstudio.com/items?itemName=Vue.volar). Başka bir editör kullanıyorsanız [IDE desteği bölümüne](/guide/scaling-up/tooling#ide-support) göz atın.
- Backend framework'leriyle entegrasyon da dahil olmak üzere araçlarla ilgili daha fazla ayrıntı [Araçlar](/guide/scaling-up/tooling) sayfasında ele alınır.
- Arka plandaki derleme aracı Vite hakkında daha fazla bilgi edinmek için [Vite dokümantasyonuna](https://vite.dev/) göz atın.
- TypeScript kullanmayı seçerseniz TypeScript rehberinin [Genel Bakış](typescript/overview) sayfasına göz atın.

Uygulamanızı üretime taşımaya hazır olduğunuzda aşağıdaki komutu çalıştırın:

::: code-group

```sh [npm]
$ npm run build
```

```sh [pnpm]
$ pnpm run build
```

```sh [yarn]
$ yarn build
```

```sh [bun]
$ bun run build
```

```sh [vite+]
$ vp run build
```

:::

Bu komut, uygulamanızın üretime hazır derlemesini projenin `./dist` dizininde oluşturur. Uygulamanızı üretime taşıma hakkında daha fazla bilgi edinmek için [Üretime Dağıtım](/guide/best-practices/production-deployment) sayfasına göz atın.

[Sonraki Adımlar >](#next-steps)

## Vue'yu CDN'den Kullanma {#using-vue-from-cdn}

Vue'yu doğrudan bir CDN üzerinden bir `script` etiketi aracılığıyla kullanabilirsiniz:

```html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
```

Burada [unpkg](https://unpkg.com/) kullanıyoruz, ancak npm paketleri sunan herhangi bir CDN'yi (örneğin [jsdelivr](https://www.jsdelivr.com/package/npm/vue) veya [cdnjs](https://cdnjs.com/libraries/vue)) de kullanabilirsiniz. Elbette bu dosyayı indirip kendiniz de sunabilirsiniz.

Vue'yu bir CDN'den kullanırken "derleme adımı" yoktur. Bu, kurulumu çok daha basit hâle getirir ve statik HTML'i zenginleştirmek veya bir backend framework'ü ile entegre olmak için uygundur. Ancak Tek Dosyalı Bileşen (SFC) söz dizimini kullanamazsınız.

### Global Derlemeyi Kullanma {#using-the-global-build}

Yukarıdaki bağlantı, tüm üst düzey API'lerin global `Vue` nesnesinin özellikleri olarak sunulduğu Vue _global derlemesini_ yükler. İşte global derlemeyi kullanan eksiksiz bir örnek:

<div class="options-api">

```html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

<div id="app">{{ message }}</div>

<script>
  const { createApp } = Vue

  createApp({
    data() {
      return {
        message: 'Merhaba Vue!'
      }
    }
  }).mount('#app')
</script>
```

[CodePen Demosu >](https://codepen.io/vuejs-examples/pen/QWJwJLp)

</div>

<div class="composition-api">

```html
<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

<div id="app">{{ message }}</div>

<script>
  const { createApp, ref } = Vue

  createApp({
    setup() {
      const message = ref('Merhaba vue!')
      return {
        message
      }
    }
  }).mount('#app')
</script>
```

[CodePen Demosu >](https://codepen.io/vuejs-examples/pen/eYQpQEG)

:::tip
Rehber boyunca Composition API örneklerinin çoğu, derleme araçları gerektiren `<script setup>` söz dizimini kullanır. Composition API'yi derleme adımı olmadan kullanmayı planlıyorsanız [`setup()` seçeneğinin](/api/composition-api-setup) kullanımına bakın.
:::

</div>

### ES Modülü Derlemesini Kullanma {#using-the-es-module-build}

Dokümantasyonun geri kalanında ağırlıklı olarak [ES modülleri](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) söz dizimini kullanacağız. Modern tarayıcıların çoğu artık ES modüllerini doğrudan destekler. Bu nedenle Vue'yu bir CDN'den, tarayıcının kendi ES modülü desteğiyle şu şekilde kullanabiliriz:

<div class="options-api">

```html{3,4}
<div id="app">{{ message }}</div>

<script type="module">
  import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js'

  createApp({
    data() {
      return {
        message: 'Merhaba Vue!'
      }
    }
  }).mount('#app')
</script>
```

</div>

<div class="composition-api">

```html{3,4}
<div id="app">{{ message }}</div>

<script type="module">
  import { createApp, ref } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js'

  createApp({
    setup() {
      const message = ref('Merhaba Vue!')
      return {
        message
      }
    }
  }).mount('#app')
</script>
```

</div>

`<script type="module">` kullandığımıza ve içe aktarılan CDN URL'sinin bu kez Vue'nun **ES modülleri derlemesini** işaret ettiğine dikkat edin.

<div class="options-api">

[CodePen Demosu >](https://codepen.io/vuejs-examples/pen/VwVYVZO)

</div>
<div class="composition-api">

[CodePen Demosu >](https://codepen.io/vuejs-examples/pen/MWzazEv)

</div>

### Import Maps'i Etkinleştirme {#enabling-import-maps}

Yukarıdaki örnekte tam CDN URL'sinden içe aktarıyoruz, ancak dokümantasyonun geri kalanında şuna benzer kodlar göreceksiniz:

```js
import { createApp } from 'vue'
```

[Import Maps](https://caniuse.com/import-maps) kullanarak tarayıcıya `vue` import'unu nerede bulacağını öğretebiliriz:

<div class="options-api">

```html{1-7,12}
<script type="importmap">
  {
    "imports": {
      "vue": "https://unpkg.com/vue@3/dist/vue.esm-browser.js"
    }
  }
</script>

<div id="app">{{ message }}</div>

<script type="module">
  import { createApp } from 'vue'

  createApp({
    data() {
      return {
        message: 'Merhaba Vue!'
      }
    }
  }).mount('#app')
</script>
```

[CodePen Demosu >](https://codepen.io/vuejs-examples/pen/wvQKQyM)

</div>

<div class="composition-api">

```html{1-7,12}
<script type="importmap">
  {
    "imports": {
      "vue": "https://unpkg.com/vue@3/dist/vue.esm-browser.js"
    }
  }
</script>

<div id="app">{{ message }}</div>

<script type="module">
  import { createApp, ref } from 'vue'

  createApp({
    setup() {
      const message = ref('Merhaba Vue!')
      return {
        message
      }
    }
  }).mount('#app')
</script>
```

[CodePen Demosu >](https://codepen.io/vuejs-examples/pen/YzRyRYM)

</div>

Import map'e diğer bağımlılıklar için de kayıt ekleyebilirsiniz. Ancak bu kayıtların, kullanmayı planladığınız kütüphanenin ES modülleri sürümünü işaret ettiğinden emin olun.

:::tip Import Maps Tarayıcı Desteği
Import Maps nispeten yeni bir tarayıcı özelliğidir. [Destek aralığındaki](https://caniuse.com/import-maps) bir tarayıcı kullandığınızdan emin olun. Özellikle Safari'de yalnızca 16.4+ sürümlerinde desteklenir.
:::

:::warning Üretimde Kullanımla İlgili Notlar
Şu ana kadarki örnekler Vue'nun geliştirme derlemesini kullanıyor. Vue'yu üretimde bir CDN'den kullanmayı planlıyorsanız [Üretime Dağıtım](/guide/best-practices/production-deployment#without-build-tools) sayfasına mutlaka göz atın.

Vue'yu bir derleme sistemi olmadan kullanmak mümkündür. Ancak [`vuejs/petite-vue`](https://github.com/vuejs/petite-vue) da değerlendirebileceğiniz bir alternatiftir. Geçmişte [`jquery/jquery`](https://github.com/jquery/jquery), günümüzde ise [`alpinejs/alpine`](https://github.com/alpinejs/alpine) kullanılabilecek durumlara daha uygun olabilir.
:::

### Modüllere Bölme {#splitting-up-the-modules}

Rehberde ilerledikçe, yönetimi daha kolay olsun diye kodumuzu ayrı JavaScript dosyalarına bölmemiz gerekebilir. Örneğin:

```html [index.html]
<div id="app"></div>

<script type="module">
  import { createApp } from 'vue'
  import MyComponent from './my-component.js'

  createApp(MyComponent).mount('#app')
</script>
```

<div class="options-api">

```js [my-component.js]
export default {
  data() {
    return { count: 0 }
  },
  template: `<div>Sayaç: {{ count }}</div>`
}
```

</div>
<div class="composition-api">

```js [my-component.js]
import { ref } from 'vue'
export default {
  setup() {
    const count = ref(0)
    return { count }
  },
  template: `<div>Sayaç: {{ count }}</div>`
}
```

</div>

Yukarıdaki `index.html` dosyasını doğrudan tarayıcınızda açarsanız hata verdiğini görürsünüz. Bunun nedeni, ES modüllerinin `file://` protokolü üzerinden çalışamamasıdır. Yerel bir dosyayı açtığınızda tarayıcı bu protokolü kullanır.

Güvenlik nedenleriyle ES modülleri yalnızca `http://` protokolü üzerinden çalışabilir. Bu, tarayıcıların web'deki sayfaları açarken kullandığı protokoldür. ES modüllerinin yerel makinemizde çalışması için `index.html` dosyasını yerel bir HTTP sunucusuyla `http://` protokolü üzerinden sunmamız gerekir.

Yerel bir HTTP sunucusu başlatmak için öncelikle [Node.js](https://nodejs.org/en/)'in yüklü olduğundan emin olun, ardından HTML dosyanızla aynı dizinde komut satırından `npx serve` komutunu çalıştırın. Doğru MIME türlerine sahip statik dosyaları sunabilen başka herhangi bir HTTP sunucusu da kullanabilirsiniz.

İçe aktarılan bileşenin şablonunun satır içi bir JavaScript dizesi olarak yazıldığını fark etmiş olabilirsiniz. VS Code kullanıyorsanız [es6-string-html](https://marketplace.visualstudio.com/items?itemName=Tobermory.es6-string-html) eklentisini yükleyebilir ve dizelerin başına `/*html*/` yorumunu ekleyerek söz dizimi vurgulaması elde edebilirsiniz.

## Framework'ler {#frameworks}

Sunucu tarafında render etmeyi ([SSR](/guide/scaling-up/ssr)) ve diğer özellikleri hazır olarak destekleyen Vue framework'leri vardır:
- [Nuxt](https://nuxt.com/)
- [Vike](https://vike.dev/)
- [Astro](https://astro.build/)
- [Quasar](https://quasar.dev/)

:::tip
Genel öneri, yalnızca SSR'a ihtiyacınız varsa bir framework kullanmanızdır.

SSR'a ihtiyacınız yoksa [Vite](https://vite.dev/) yeterlidir. Yukarıdaki [Vue Uygulaması Oluşturma](#creating-a-vue-application) bölümü de Vite tabanlı bir proje kurar.
:::

:::info
Vue framework'leri genellikle arka planda Vite kullanır. Bu nedenle SSR'a ihtiyacınız yoksa bir Vue framework'ü yerine doğrudan Vite kullanmak daha yalın bir kurulum sağlar. Öte yandan framework'ler, arayüz temaları gibi ek özellikler de sunar. Bu da Vite'ı tek başına kullanmak yerine bir Vue framework'ünü tercih etmek için bir neden olabilir.
:::

## Sonraki Adımlar {#next-steps}

[Giriş](/guide/introduction) sayfasını atladıysanız dokümantasyonun geri kalanına geçmeden önce okumanızı önemle öneririz.

<div class="vt-box-container next-steps">
  <a class="vt-box" href="/guide/essentials/application.html">
    <p class="next-steps-link">Rehbere Devam Edin</p>
    <p class="next-steps-caption">Rehber, framework'ün her yönünü tüm ayrıntılarıyla anlatır.</p>
  </a>
  <a class="vt-box" href="/tutorial/">
    <p class="next-steps-link">Eğitimi Deneyin</p>
    <p class="next-steps-caption">Uygulayarak öğrenmeyi tercih edenler için.</p>
  </a>
  <a class="vt-box" href="/examples/">
    <p class="next-steps-link">Örneklere Göz Atın</p>
    <p class="next-steps-caption">Temel özelliklerin ve yaygın arayüz görevlerinin örneklerini keşfedin.</p>
  </a>
</div>
