# Uygulama Oluşturma {#creating-a-vue-application}

## Uygulama Örneği {#the-application-instance}

Her Vue uygulaması, [`createApp`](/api/application#createapp) fonksiyonu ile yeni bir **uygulama örneği (instance)** oluşturularak başlar:

```js
import { createApp } from 'vue'

const app = createApp({
  /* kök bileşen seçenekleri */
})
```

## Kök Bileşen {#the-root-component}

`createApp` fonksiyonuna verdiğimiz nesne aslında bir bileşendir. Her uygulama, alt bileşen olarak başka bileşenler içerebilen bir "kök bileşen" gerektirir.

Tek Dosyalı Bileşenler (Single-File Component) kullanırken kök bileşeni genellikle başka bir dosyadan içe aktarırız:

```js
import { createApp } from 'vue'
// Kök bileşen olan App'i bir Tek Dosyalı Bileşenden içe aktarın.
import App from './App.vue'

const app = createApp(App)
```

Bu rehberdeki birçok örnek yalnızca tek bir bileşene ihtiyaç duysa da gerçek uygulamaların çoğu, iç içe geçmiş ve yeniden kullanılabilir bileşenlerden oluşan bir ağaç şeklinde düzenlenir. Örneğin bir Todo uygulamasının bileşen ağacı şöyle görünebilir:

```
App (root component)
├─ TodoList
│  └─ TodoItem
│     ├─ TodoDeleteButton
│     └─ TodoEditButton
└─ TodoFooter
   ├─ TodoClearButton
   └─ TodoStatistics
```

Rehberin sonraki bölümlerinde birden fazla bileşeni nasıl tanımlayıp bir araya getireceğimizi ele alacağız. Ondan önce tek bir bileşenin içinde neler olduğuna odaklanacağız.

## Uygulamayı Mount Etme {#mounting-the-app}

Bir uygulama örneği, `.mount()` metodu çağrılana kadar hiçbir şey render etmez. Bu metot bir "kapsayıcı" argümanı bekler. Kapsayıcı, gerçek bir DOM elementi ya da bir seçici dizesi olabilir:

```html
<div id="app"></div>
```

```js
app.mount('#app')
```

Uygulamanın kök bileşeninin içeriği, kapsayıcı elementin içinde render edilir. Kapsayıcı elementin kendisi uygulamanın bir parçası sayılmaz.

`.mount()` metodu her zaman tüm uygulama yapılandırmaları ve varlık (asset) kayıtları tamamlandıktan sonra çağrılmalıdır. Ayrıca varlık kayıt metotlarından farklı olarak bu metodun uygulama örneğini değil, kök bileşen örneğini döndürdüğünü unutmayın.

### DOM İçi Kök Bileşen Şablonu {#in-dom-root-component-template}

Kök bileşenin şablonu genellikle bileşenin kendisinin bir parçasıdır. Ancak şablonu doğrudan mount kapsayıcısının içine yazarak ayrıca vermek de mümkündür:

```html
<div id="app">
  <button @click="count++">{{ count }}</button>
</div>
```

```js
import { createApp } from 'vue'

const app = createApp({
  data() {
    return {
      count: 0
    }
  }
})

app.mount('#app')
```

Kök bileşende bir `template` seçeneği yoksa Vue otomatik olarak kapsayıcının `innerHTML` içeriğini şablon olarak kullanır.

DOM içi şablonlar genellikle derleme adımı (build step) olmadan [Vue kullanan uygulamalarda](/guide/quick-start.html#using-vue-from-cdn) tercih edilir. Sunucu taraflı framework'lerle birlikte de kullanılabilirler. Bu durumda kök şablonu sunucu dinamik olarak üretebilir.

## Uygulama Yapılandırmaları {#app-configurations}

Uygulama örneği, uygulama düzeyindeki bazı seçenekleri yapılandırmamızı sağlayan bir `.config` nesnesi sunar. Örneğin tüm alt bileşenlerdeki hataları yakalayan, uygulama düzeyinde bir hata işleyicisi tanımlayabiliriz:

```js
app.config.errorHandler = (err) => {
  /* hatayı işle */
}
```

Uygulama örneği, uygulama kapsamındaki varlıkları kaydetmek için birkaç metot da sağlar. Örneğin bir bileşeni kaydetmek için:

```js
app.component('TodoDeleteButton', TodoDeleteButton)
```

Bu sayede `TodoDeleteButton`, uygulamamızın her yerinde kullanılabilir. Rehberin sonraki bölümlerinde bileşenlerin ve diğer varlık türlerinin kaydını ele alacağız. Uygulama örneği API'lerinin tam listesine [API referansında](/api/application) da göz atabilirsiniz.

Tüm uygulama yapılandırmalarını uygulamayı mount etmeden önce yaptığınızdan emin olun!

## Birden Fazla Uygulama Örneği {#multiple-application-instances}

Aynı sayfada tek bir uygulama örneğiyle sınırlı değilsiniz. `createApp` API'si, aynı sayfada birden fazla Vue uygulamasının birlikte var olmasına izin verir. Her uygulamanın yapılandırma ve global varlıklar için kendi kapsamı bulunur:

```js
const app1 = createApp({
  /* ... */
})
app1.mount('#container-1')

const app2 = createApp({
  /* ... */
})
app2.mount('#container-2')
```

Vue'yu sunucuda render edilmiş HTML'i zenginleştirmek için kullanıyorsanız ve Vue'nun büyük bir sayfanın yalnızca belirli bölümlerini yönetmesi gerekiyorsa, tüm sayfaya tek bir Vue uygulama örneği mount etmekten kaçının. Bunun yerine birden fazla küçük uygulama örneği oluşturun ve her birini sorumlu olduğu elemente mount edin.
