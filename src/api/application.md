# Uygulama {#application-api}

## createApp() {#createapp}

Bir uygulama örneği (instance) oluşturur.

- **Tür**

  ```ts
  function createApp(rootComponent: Component, rootProps?: object): App
  ```

- **Ayrıntılar**

  İlk argüman kök bileşendir. İsteğe bağlı ikinci argüman, kök bileşene aktarılacak prop'lardır.

- **Örnek**

  Satır içi kök bileşenle:

  ```js
  import { createApp } from 'vue'

  const app = createApp({
    /* kök bileşen seçenekleri */
  })
  ```

  İçe aktarılan bileşenle:

  ```js
  import { createApp } from 'vue'
  import App from './App.vue'

  const app = createApp(App)
  ```

- **Ayrıca bakınız** [Rehber - Uygulama Oluşturma](/guide/essentials/application)

## createSSRApp() {#createssrapp}

Sunucu tarafında render etme (SSR) için [hydration](/guide/scaling-up/ssr#client-hydration) modunda bir uygulama örneği oluşturur. Kullanımı `createApp()` ile tamamen aynıdır.

## app.mount() {#app-mount}

Uygulama örneğini bir kapsayıcı elemente mount eder.

- **Tür**

  ```ts
  interface App {
    mount(rootContainer: Element | string): ComponentPublicInstance
  }
  ```

- **Ayrıntılar**

  Argüman gerçek bir DOM elementi veya bir CSS seçicisi (CSS selector) olabilir. Seçici verirseniz Vue eşleşen ilk elementi kullanır. Metot kök bileşen örneğini döndürür.

  Bileşende bir şablon veya render fonksiyonu (render function) tanımlanmışsa Vue, kapsayıcıdaki mevcut DOM düğümlerini bileşenin çıktısıyla değiştirir. Aksi hâlde, çalışma zamanı derleyicisi varsa Vue kapsayıcının `innerHTML` değerini şablon olarak kullanır.

  SSR hydration modunda kapsayıcının içindeki mevcut DOM düğümlerini hydrate eder. [Uyuşmazlıklar](/guide/scaling-up/ssr#hydration-mismatch) varsa mevcut DOM düğümleri beklenen çıktıyla eşleşecek biçimde dönüştürülür.

  Her uygulama örneği için `mount()` yalnızca bir kez çağrılabilir.

- **Örnek**

  ```js
  import { createApp } from 'vue'
  const app = createApp(/* ... */)

  app.mount('#app')
  ```

  Gerçek bir DOM elementine de mount edilebilir:

  ```js
  app.mount(document.body.firstChild)
  ```

## app.unmount() {#app-unmount}

Mount edilmiş bir uygulama örneğini unmount eder ve uygulamanın bileşen ağacındaki tüm bileşenlerin unmount yaşam döngüsü kancalarını (lifecycle hook) tetikler.

- **Tür**

  ```ts
  interface App {
    unmount(): void
  }
  ```

## app.onUnmount() <sup class="vt-badge" data-text="3.5+" /> {#app-onunmount}

Uygulama unmount edildiğinde çağrılacak bir callback kaydeder.

- **Tür**

  ```ts
  interface App {
    onUnmount(callback: () => any): void
  }
  ```

## app.component() {#app-component}

Bir ad dizesi ve bir bileşen tanımı aktarırsanız bileşeni global olarak kaydeder. Yalnızca ad aktarırsanız daha önce bu adla kaydedilmiş bileşeni döndürür.

- **Tür**

  ```ts
  interface App {
    component(name: string): Component | undefined
    component(name: string, component: Component): this
  }
  ```

- **Örnek**

  ```js
  import { createApp } from 'vue'

  const app = createApp({})

  // bir seçenekler nesnesi kaydedin
  app.component('MyComponent', {
    /* ... */
  })

  // kayıtlı bir bileşeni alın
  const MyComponent = app.component('MyComponent')
  ```

- **Ayrıca bakınız** [Bileşen Kaydı](/guide/components/registration)

## app.directive() {#app-directive}

Bir ad dizesi ve bir yönerge (directive) tanımı aktarırsanız özel yönergeyi global olarak kaydeder. Yalnızca ad aktarırsanız daha önce bu adla kaydedilmiş yönergeyi döndürür.

- **Tür**

  ```ts
  interface App {
    directive(name: string): Directive | undefined
    directive(name: string, directive: Directive): this
  }
  ```

- **Örnek**

  ```js
  import { createApp } from 'vue'

  const app = createApp({
    /* ... */
  })

  // yönergeyi nesne olarak kaydedin
  app.directive('myDirective', {
    /* özel yönerge kancaları */
  })

  // kısa yazımla yönergeyi fonksiyon olarak kaydedin
  app.directive('myDirective', () => {
    /* ... */
  })

  // kayıtlı bir yönergeyi alın
  const myDirective = app.directive('myDirective')
  ```

- **Ayrıca bakınız** [Özel Yönergeler](/guide/reusability/custom-directives)

## app.use() {#app-use}

Bir [plugin](/guide/reusability/plugins) kurar.

- **Tür**

  ```ts
  interface App {
    use(plugin: Plugin, ...options: any[]): this
  }
  ```

- **Ayrıntılar**

  İlk argüman olarak plugin'i, ikinci argüman olarak isteğe bağlı plugin seçeneklerini bekler.

  Plugin, `install()` metodu olan bir nesne veya `install()` metodu olarak kullanılacak bir fonksiyon olabilir. Seçenekler (`app.use()`'un ikinci argümanı) plugin'in `install()` metoduna aktarılır.

  `app.use()` aynı plugin için birden çok kez çağrıldığında plugin yalnızca bir kez kurulur.

- **Örnek**

  ```js
  import { createApp } from 'vue'
  import MyPlugin from './plugins/MyPlugin'

  const app = createApp({
    /* ... */
  })

  app.use(MyPlugin)
  ```

- **Ayrıca bakınız** [Plugin'ler](/guide/reusability/plugins)

## app.mixin() {#app-mixin}

Global bir mixin uygular (kapsamı uygulamayla sınırlıdır). Global mixin, içerdiği seçenekleri uygulamadaki her bileşen örneğine uygular.

:::warning Önerilmez
Mixin'ler, ekosistemdeki kütüphanelerde yaygın olarak kullanıldıkları için Vue 3'te temelde geriye dönük uyumluluk amacıyla desteklenir. Uygulama kodunda mixin'lerden, özellikle de global mixin'lerden kaçınılmalıdır.

Mantığı yeniden kullanmak için [Composable'ları](/guide/reusability/composables) tercih edin.
:::

- **Tür**

  ```ts
  interface App {
    mixin(mixin: ComponentOptions): this
  }
  ```

## app.provide() {#app-provide}

Uygulamadaki tüm alt bileşenlerin inject edebileceği bir değer sağlar.

- **Tür**

  ```ts
  interface App {
    provide<T>(key: InjectionKey<T> | symbol | string, value: T): this
  }
  ```

- **Ayrıntılar**

  İlk argüman olarak enjeksiyon anahtarını (injection key), ikinci argüman olarak sağlanan değeri bekler. Uygulama örneğinin kendisini döndürür.

- **Örnek**

  ```js
  import { createApp } from 'vue'

  const app = createApp(/* ... */)

  app.provide('message', 'merhaba')
  ```

  Uygulamadaki bir bileşenin içinde:

  <div class="composition-api">

  ```js
  import { inject } from 'vue'

  export default {
    setup() {
      console.log(inject('message')) // 'merhaba'
    }
  }
  ```

  </div>
  <div class="options-api">

  ```js
  export default {
    inject: ['message'],
    created() {
      console.log(this.message) // 'merhaba'
    }
  }
  ```

  </div>

- **Ayrıca bakınız**
  - [Provide / Inject](/guide/components/provide-inject)
  - [Uygulama Düzeyinde Provide](/guide/components/provide-inject#app-level-provide)
  - [app.runWithContext()](#app-runwithcontext)

## app.runWithContext() {#app-runwithcontext}

- Yalnızca 3.3+ sürümlerinde desteklenir

Geçerli uygulamayı enjeksiyon bağlamı (injection context) olarak kullanarak bir callback çalıştırır.

- **Tür**

  ```ts
  interface App {
    runWithContext<T>(fn: () => T): T
  }
  ```

- **Ayrıntılar**

  Bir callback fonksiyonu bekler ve hemen çalıştırır. Callback senkron olarak çalışırken etkin bir bileşen örneği olmasa bile `inject()` çağrıları, istenen değeri geçerli uygulamanın sağladığı değerler arasında arayabilir. Metodun dönüş değeri, callback'in dönüş değeriyle aynıdır.

- **Örnek**

  ```js
  import { inject } from 'vue'

  app.provide('id', 1)

  const injected = app.runWithContext(() => {
    return inject('id')
  })

  console.log(injected) // 1
  ```

## app.version {#app-version}

Uygulamayı oluşturmak için kullanılan Vue sürümünü verir. [Plugin'lerde](/guide/reusability/plugins) Vue sürümüne göre farklı işlemler yapmanız gerekebilir. Bu bilgi böyle durumlarda yararlıdır.

- **Tür**

  ```ts
  interface App {
    version: string
  }
  ```

- **Örnek**

  Bir plugin içinde sürüm denetimi yapma:

  ```js
  export default {
    install(app) {
      const version = Number(app.version.split('.')[0])
      if (version < 3) {
        console.warn('Bu eklenti Vue 3 gerektirir')
      }
    }
  }
  ```

- **Ayrıca bakınız** [Global API - version](/api/general#version)

## app.config {#app-config}

Her uygulama örneği, o uygulamanın yapılandırma ayarlarını içeren bir `config` nesnesini dışa açar. Uygulamanızı mount etmeden önce bu nesnenin aşağıda açıklanan özelliklerini değiştirebilirsiniz.

```js
import { createApp } from 'vue'

const app = createApp(/* ... */)

console.log(app.config)
```

## app.config.errorHandler {#app-config-errorhandler}

Uygulamanın içinden yayılan yakalanmamış hatalar için global bir işleyici atar.

- **Tür**

  ```ts
  interface AppConfig {
    errorHandler?: (
      err: unknown,
      instance: ComponentPublicInstance | null,
      // `info`, Vue'ya özgü bir hata bilgisidir,
      // ör. hatanın hangi yaşam döngüsü kancasında fırlatıldığı
      info: string
    ) => void
  }
  ```

- **Ayrıntılar**

  Hata işleyicisi üç argüman alır: hata, hatayı tetikleyen bileşen örneği ve hata kaynağının türünü belirten bir dize.

  Aşağıdaki kaynaklardan gelen hataları yakalayabilir:

  - Bileşen render işlemleri
  - Olay işleyicileri
  - Yaşam döngüsü kancaları
  - `setup()` fonksiyonu
  - İzleyiciler (watcher)
  - Özel yönerge kancaları
  - Geçiş kancaları

  :::tip
  Üretim ortamında (production) üçüncü argüman (`info`) tam bilgi metni yerine kısa bir koddur. Kodların metin karşılıklarını [Üretim Hata Kodu Referansı](/error-reference/#runtime-errors) sayfasında bulabilirsiniz.
  :::

- **Örnek**

  ```js
  app.config.errorHandler = (err, instance, info) => {
    // hatayı işleyin, örneğin bir servise bildirin
  }
  ```

- **Varsayılan**

  Varsayılan hata işleyicisi, hataları geliştirme sırasında yeniden fırlatır, üretimde ise konsola yazar.
  Bunu [throwUnhandledErrorInProduction](#app-config-throwunhandlederrorinproduction) özelliğiyle yapılandırabilirsiniz.

## app.config.warnHandler {#app-config-warnhandler}

Vue'nun çalışma zamanı uyarıları için özel bir işleyici atar.

- **Tür**

  ```ts
  interface AppConfig {
    warnHandler?: (
      msg: string,
      instance: ComponentPublicInstance | null,
      trace: string
    ) => void
  }
  ```

- **Ayrıntılar**

  Uyarı işleyicisi ilk argüman olarak uyarı mesajını, ikinci argüman olarak uyarının kaynağı olan bileşen örneğini, üçüncü argüman olarak da bileşen hiyerarşisindeki yolu gösteren bir dizeyi alır.

  Konsoldaki mesaj sayısını azaltmak için bu işleyiciyle belirli uyarıları filtreleyebilirsiniz. Geliştirme sırasında tüm Vue uyarılarını gidermelisiniz. Bu nedenle filtrelemeyi yalnızca hata ayıklarken çok sayıda uyarı arasından belirli uyarılara odaklanmak için öneririz. Hata ayıklamayı bitirdiğinizde bu ayarı kaldırmalısınız.

  :::tip
  Vue yalnızca geliştirme sırasında uyarı verdiği için üretim modunda bu ayarı yok sayar.
  :::

- **Örnek**

  ```js
  app.config.warnHandler = (msg, instance, trace) => {
    // `trace`, bileşen hiyerarşisindeki yolu gösterir
  }
  ```

## app.config.performance {#app-config-performance}

Bileşenlerin başlatma, derleme, render ve patch işlemlerinin performansını tarayıcıdaki devtools'un performans/zaman çizelgesi panelinde izlemek için bu ayarı `true` yapın. Bu ayar yalnızca geliştirme modunda ve [performance.mark](https://developer.mozilla.org/en-US/docs/Web/API/Performance/mark) API'sini destekleyen tarayıcılarda çalışır.

- **Tür:** `boolean`

- **Ayrıca bakınız** [Rehber - Performans](/guide/best-practices/performance)

## app.config.compilerOptions {#app-config-compileroptions}

Çalışma zamanı derleyicisinin seçeneklerini yapılandırır. Bu nesnede belirlediğiniz değerler tarayıcıda çalışan şablon derleyicisine aktarılır ve uygulamadaki tüm bileşenleri etkiler. [`compilerOptions` seçeneğiyle](/api/options-rendering#compileroptions) bu ayarları her bileşen için ayrı ayrı geçersiz kılabilirsiniz.

::: warning Önemli
Bu ayar yalnızca tam derlemeyi (full build), yani şablonları tarayıcıda derleyebilen bağımsız `vue.js` dosyasını kullandığınızda dikkate alınır. Bir derleme aracıyla (build tool) birlikte yalnızca çalışma zamanını içeren derlemeyi (runtime-only build) kullanıyorsanız derleyici seçeneklerini derleme aracının ayarları üzerinden `@vue/compiler-dom`'a aktarmanız gerekir.

- `vue-loader` için: [Loader'ın `compilerOptions` seçeneğiyle aktarın](https://vue-loader.vuejs.org/options.html#compileroptions). Ayrıca [bu seçeneğin `vue-cli` içinde nasıl yapılandırılacağına](https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader) bakın.

- `vite` için: [`@vitejs/plugin-vue` seçenekleriyle aktarın](https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#options).
  :::

### app.config.compilerOptions.isCustomElement {#app-config-compileroptions-iscustomelement}

Native custom element'leri tanımak için bir denetim metodu belirtir.

- **Tür:** `(tag: string) => boolean`

- **Ayrıntılar**

  Etiketin native bir custom element olarak ele alınması gerekiyorsa `true` döndürmelidir. Vue, eşleşen etiketi bir Vue bileşeni olarak çözümlemeye çalışmak yerine native element olarak render eder.

  Native HTML ve SVG etiketlerini bu fonksiyonda eşleştirmeniz gerekmez. Vue'nun ayrıştırıcısı (parser) bu etiketleri otomatik olarak tanır.

- **Örnek**

  ```js
  // 'ion-' ile başlayan tüm etiketleri custom element olarak ele alın
  app.config.compilerOptions.isCustomElement = (tag) => {
    return tag.startsWith('ion-')
  }
  ```

- **Ayrıca bakınız** [Vue ve Web Bileşenleri](/guide/extras/web-components)

### app.config.compilerOptions.whitespace {#app-config-compileroptions-whitespace}

Şablondaki boşluk karakterlerinin nasıl işleneceğini ayarlar.

- **Tür:** `'condense' | 'preserve'`

- **Varsayılan:** `'condense'`

- **Ayrıntılar**

  Vue, daha verimli bir derleme çıktısı üretmek için şablonlardaki boşluk karakterlerini kaldırır veya sayılarını azaltır. Varsayılan "condense" stratejisi şu kuralları uygular:

  1. Element içeriğinin başında veya sonunda art arda gelen boşluk karakterleri tek bir boşluğa indirilir.
  2. İki element arasındaki boşluk dizisi yeni satır karakteri içeriyorsa dizinin tamamı kaldırılır.
  3. Metin düğümlerindeki ardışık boşluk karakterleri tek bir boşluğa indirilir.

  Bu seçeneği `'preserve'` olarak ayarlarsanız ikinci ve üçüncü kurallar devre dışı kalır.

- **Örnek**

  ```js
  app.config.compilerOptions.whitespace = 'preserve'
  ```

### app.config.compilerOptions.delimiters {#app-config-compileroptions-delimiters}

Şablonda metin interpolasyonu (interpolation) için kullanılan ayırıcıları (delimiter) ayarlar.

- **Tür:** `[string, string]`

- **Varsayılan:** `{{ "['\u007b\u007b', '\u007d\u007d']" }}`

- **Ayrıntılar**

  Bu ayar genellikle çift süslü parantez (mustache) söz dizimini de kullanan sunucu tarafı framework'leriyle çakışmayı önlemek için kullanılır.

- **Örnek**

  ```js
  // Ayırıcılar ES6 şablon dizelerinin söz dizimine uyarlandı
  app.config.compilerOptions.delimiters = ['${', '}']
  ```

### app.config.compilerOptions.comments {#app-config-compileroptions-comments}

Şablonlardaki HTML yorumlarının nasıl ele alınacağını ayarlar.

- **Tür:** `boolean`

- **Varsayılan:** `false`

- **Ayrıntılar**

  Vue varsayılan olarak üretimde yorumları kaldırır. Bu seçeneği `true` yaparsanız Vue yorumları üretimde de korur. Geliştirme sırasında yorumlar her zaman korunur. Bu seçenek genellikle Vue ile birlikte HTML yorumlarına ihtiyaç duyan başka kütüphaneler kullanıldığında tercih edilir.

- **Örnek**

  ```js
  app.config.compilerOptions.comments = true
  ```

## app.config.globalProperties {#app-config-globalproperties}

Uygulamadaki tüm bileşen örneklerinden erişilebilen global özellikleri kaydetmek için kullanabileceğiniz bir nesnedir.

- **Tür**

  ```ts
  interface AppConfig {
    globalProperties: Record<string, any>
  }
  ```

- **Ayrıntılar**

  Bu nesne, Vue 2'de bulunan ancak Vue 3'te kaldırılan `Vue.prototype`'ın yerini alır. Global olan her şey gibi bu nesneyi de ölçülü kullanmalısınız.

  Global bir özellik bileşenin kendi özelliğiyle çakışırsa öncelik bileşenin kendi özelliğindedir.

- **Kullanım**

  ```js
  app.config.globalProperties.msg = 'merhaba'
  ```

  Böylece `msg` özelliğini uygulamadaki tüm bileşenlerin şablonlarında kullanabilir ve her bileşen örneğinde `this` üzerinden bu özelliğe erişebilirsiniz:

  ```js
  export default {
    mounted() {
      console.log(this.msg) // 'merhaba'
    }
  }
  ```

- **Ayrıca bakınız** [Rehber - Global Özelliklerin Türlerini Genişletme](/guide/typescript/options-api#augmenting-global-properties) <sup class="vt-badge ts" />

## app.config.optionMergeStrategies {#app-config-optionmergestrategies}

Özel bileşen seçenekleri için birleştirme stratejileri (merge strategy) tanımlamaya yarayan bir nesnedir.

- **Tür**

  ```ts
  interface AppConfig {
    optionMergeStrategies: Record<string, OptionMergeFunction>
  }

  type OptionMergeFunction = (to: unknown, from: unknown) => any
  ```

- **Ayrıntılar**

  Bazı plugin'ler ve kütüphaneler global mixin'ler ekleyerek özel bileşen seçeneklerini destekler. Aynı seçenek birden fazla kaynaktan (örneğin mixin'lerden veya bileşen kalıtımından) gelebilir. Bu durumda seçeneğin değerlerini "birleştirmek" için özel bir mantık gerekebilir.

  Özel bir seçeneğe yönelik birleştirme stratejisini kaydetmek için `app.config.optionMergeStrategies` nesnesinde seçenek adını anahtar, strateji fonksiyonunu da değer olarak kullanın.

  Birleştirme stratejisi fonksiyonu, o seçeneğin üst ve alt örneklerde tanımlanan değerlerini sırasıyla birinci ve ikinci argüman olarak alır.

- **Örnek**

  ```js
  const app = createApp({
    // bileşenin kendi seçeneği
    msg: 'Vue',
    // bir mixin'den gelen seçenek
    mixins: [
      {
        msg: 'Hello '
      }
    ],
    mounted() {
      // birleştirilen seçenekler this.$options üzerinde dışa açılır
      console.log(this.$options.msg)
    }
  })

  // `msg` için özel bir birleştirme stratejisi tanımlayın
  app.config.optionMergeStrategies.msg = (parent, child) => {
    return (parent || '') + (child || '')
  }

  app.mount('#app')
  // konsola 'Hello Vue' yazar
  ```

- **Ayrıca bakınız** [Bileşen Örneği - `$options`](/api/component-instance#options)

## app.config.idPrefix <sup class="vt-badge" data-text="3.5+" /> {#app-config-idprefix}

Bu uygulamada [useId()](/api/composition-api-helpers.html#useid) ile üretilen tüm ID'ler için bir ön ek (prefix) belirler.

- **Tür:** `string`

- **Varsayılan:** `undefined`

- **Örnek**

  ```js
  app.config.idPrefix = 'myApp'
  ```

  ```js
  // bir bileşende:
  const id1 = useId() // 'myApp:0'
  const id2 = useId() // 'myApp:1'
  ```

## app.config.throwUnhandledErrorInProduction <sup class="vt-badge" data-text="3.5+" /> {#app-config-throwunhandlederrorinproduction}

İşlenmeyen hataların üretim modunda fırlatılmasını zorunlu kılar.

- **Tür:** `boolean`

- **Varsayılan:** `false`

- **Ayrıntılar**

  Varsayılan olarak Vue, uygulama içinde fırlatılan ancak açıkça işlenmeyen hataları geliştirme ve üretim modlarında farklı biçimlerde ele alır:

  - Geliştirme modunda hata fırlatılır ve uygulamanın çökmesine yol açabilir. Amaç, hatayı daha belirgin hâle getirerek geliştirme sırasında fark edilip düzeltilmesini sağlamaktır.

  - Üretim modunda son kullanıcıların olabildiğince az etkilenmesi için hata yalnızca konsola yazılır. Ancak bu durum, hata izleme servislerinin yalnızca üretimde ortaya çıkan hataları yakalamasını engelleyebilir.

  `app.config.throwUnhandledErrorInProduction` değerini `true` yaptığınızda işlenmeyen hatalar üretim modunda da fırlatılır.
