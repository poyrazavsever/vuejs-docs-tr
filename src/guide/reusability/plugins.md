# Plugin'ler {#plugins}

## Giriş {#introduction}

Plugin'ler, genellikle Vue'ya uygulama düzeyinde işlevsellik kazandıran bağımsız kod parçalarıdır. Bir plugin'i şöyle kurarız:

```js
import { createApp } from 'vue'

const app = createApp({})

app.use(myPlugin, {
  /* isteğe bağlı seçenekler */
})
```

Bir plugin'i `install()` metodunu dışa açan bir nesne olarak ya da kurulum işini doğrudan üstlenen bir fonksiyon olarak tanımlayabilirsiniz. Kurulum fonksiyonu [uygulama](/api/application) örneğini (instance) ve varsa `app.use()` çağrısına verilen ek seçenekleri alır:

```js
const myPlugin = {
  install(app, options) {
    // uygulamayı yapılandırın
  }
}
```

Plugin'lerin kapsamı kesin sınırlarla belirlenmez. Plugin'lerin işe yaradığı yaygın kullanım senaryolarından bazıları şunlardır:

1. [`app.component()`](/api/application#app-component) ve [`app.directive()`](/api/application#app-directive) ile bir veya daha fazla global bileşen ya da özel yönerge kaydetmek.

2. [`app.provide()`](/api/application#app-provide) çağrısıyla bir kaynağın uygulamanın her yerinde [inject edilebilmesini](/guide/components/provide-inject) sağlamak.

3. [`app.config.globalProperties`](/api/application#app-config-globalproperties) nesnesine özellikler veya metotlar ekleyerek bunları tüm bileşen örneklerinde kullanılabilir hâle getirmek.

4. Yukarıdaki işlemlerden birkaçını bir arada yapması gereken bir kütüphane geliştirmek (örneğin [vue-router](https://github.com/vuejs/vue-router-next)).

## Plugin Yazma {#writing-a-plugin}

Kendi Vue.js plugin'lerinizi nasıl yazacağınızı daha iyi anlamanız için `i18n` dizelerini gösteren bir plugin'in oldukça sadeleştirilmiş bir sürümünü oluşturacağız. `i18n`, [uluslararasılaştırma](https://en.wikipedia.org/wiki/Internationalization_and_localization) anlamına gelen İngilizce "internationalization" sözcüğünün kısaltmasıdır.

Önce plugin nesnesini oluşturalım. Plugin'in mantığını tek yerde ve uygulamadan ayrı tutmak için nesneyi aşağıda gösterildiği gibi ayrı bir dosyada oluşturup dışa aktarmanızı öneririz.

```js [plugins/i18n.js]
export default {
  install: (app, options) => {
    // Plugin kodu buraya gelir
  }
}
```

Bir çeviri fonksiyonu oluşturmak istiyoruz. Bu fonksiyon, parçaları noktayla ayrılmış bir `key` dizesi alacak. Bu dizeyle, kullanıcının verdiği seçeneklerde çevrilmiş dizeyi bulacağız. Fonksiyonu şablonlarda şöyle kullanacağız:

```vue-html
<h1>{{ $translate('greetings.hello') }}</h1>
```

Bu fonksiyon tüm şablonlarda global olarak kullanılabilmeli. Bunun için plugin'imizde fonksiyonu `app.config.globalProperties` nesnesine ekleyeceğiz:

```js{3-10} [plugins/i18n.js]
export default {
  install: (app, options) => {
    // global olarak kullanılabilen bir $translate() metodu inject edin
    app.config.globalProperties.$translate = (key) => {
      // `options` nesnesindeki iç içe bir özelliğe erişin
      // yol olarak `key` değerini kullanın
      return key.split('.').reduce((o, i) => {
        if (o) return o[i]
      }, options)
    }
  }
}
```

`$translate` fonksiyonumuz `greetings.hello` gibi bir dize alır, kullanıcının sağladığı yapılandırmada bu dizeye karşılık gelen çeviriyi bulup döndürür.

Çevrilmiş anahtarları içeren nesneyi kurulum sırasında `app.use()` çağrısındaki ek parametreler aracılığıyla plugin'e vermelisiniz:

```js
import i18nPlugin from './plugins/i18n'

app.use(i18nPlugin, {
  greetings: {
    hello: 'Bonjour!'
  }
})
```

Artık baştaki `$translate('greetings.hello')` ifademizin yerini çalışma zamanında `Bonjour!` alır.

Ayrıca [Global Özelliklerin Türlerini Genişletme](/guide/typescript/options-api#augmenting-global-properties) bölümüne bakın. <sup class="vt-badge ts" />

:::tip
Global özellikleri az kullanın. Farklı plugin'lerin inject ettiği çok sayıda global özellik uygulamanın her yerinde kullanılırsa işler kısa sürede karışabilir.
:::

### Plugin'lerle Provide / Inject {#provide-inject-with-plugins}

Bir plugin'de `provide` kullanarak kullanıcıların bir fonksiyona veya niteliğe erişmesini de sağlayabiliriz. Örneğin `options` parametresini uygulamanın erişimine açabiliriz. Böylece uygulama çevirileri içeren nesneyi kullanabilir.

```js{3} [plugins/i18n.js]
export default {
  install: (app, options) => {
    app.provide('i18n', options)
  }
}
```

Artık plugin'i kullananlar `i18n` anahtarıyla plugin seçeneklerini kendi bileşenlerine inject edebilir:

<div class="composition-api">

```vue{4}
<script setup>
import { inject } from 'vue'

const i18n = inject('i18n')

console.log(i18n.greetings.hello)
</script>
```

</div>
<div class="options-api">

```js{2}
export default {
  inject: ['i18n'],
  created() {
    console.log(this.i18n.greetings.hello)
  }
}
```

</div>

### NPM için Paketleme {#bundle-for-npm}

Plugin'inizi başkalarının kullanabilmesi için derleyip yayımlamak da istiyorsanız Vite dokümantasyonundaki [Kütüphane Modu](https://vite.dev/guide/build.html#library-mode) bölümüne bakın.
