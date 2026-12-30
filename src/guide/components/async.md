# Asenkron Bileşenler {#async-components}

## Temel Kullanım {#basic-usage}

Büyük bir uygulamayı daha küçük parçalara (chunk) bölmemiz ve bir bileşeni yalnızca ihtiyaç duyduğumuzda sunucudan yüklememiz gerekebilir. Vue, bunun için asenkron bileşen (async component) tanımlayan [`defineAsyncComponent`](/api/general#defineasynccomponent) fonksiyonunu sunar.

```js
import { defineAsyncComponent } from 'vue'

const AsyncComp = defineAsyncComponent(() => {
  return new Promise((resolve, reject) => {
    // ...bileşeni sunucudan yükleyin
    resolve(/* yüklenen bileşen */)
  })
})
// ... `AsyncComp`'u normal bir bileşen gibi kullanın
```

Gördüğünüz gibi, `defineAsyncComponent` bir Promise döndüren yükleyici fonksiyon (loader function) kabul eder. Bileşen tanımını sunucudan aldığınızda Promise'in `resolve` callback'ini çağırmalısınız. Ayrıca yüklemenin başarısız olduğunu belirtmek için `reject(reason)` çağrısını yapabilirsiniz.

[ES modüllerini dinamik olarak içe aktarma](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import) işlemi de bir Promise döndürür. Bu yüzden çoğu zaman bu işlemi `defineAsyncComponent` ile birlikte kullanırız. Vite ve webpack gibi paketleyiciler (bundler) de bu söz dizimini destekler ve dinamik içe aktarma noktalarında bundle'ı böler. Böylece Vue Tek Dosyalı Bileşenlerini (SFC) bu söz dizimiyle içe aktarabiliriz.

```js
import { defineAsyncComponent } from 'vue'

const AsyncComp = defineAsyncComponent(() =>
  import('./components/MyComponent.vue')
)
```

Bu şekilde tanımladığımız `AsyncComp` bir sarmalayıcı bileşendir (wrapper component). Yükleyici fonksiyonu yalnızca kendisi sayfada render edildiğinde çağırır. Ayrıca tüm prop'ları ve slot'ları içteki bileşene aktarır. Böylece asıl bileşenin yerine asenkron sarmalayıcıyı sorunsuzca kullanabilir ve tembel yüklemeden (lazy loading) yararlanabilirsiniz.

Normal bileşenlerde olduğu gibi asenkron bileşenleri de `app.component()` ile [global olarak kaydedebilirsiniz](/guide/components/registration#global-registration).

```js
app.component('MyComponent', defineAsyncComponent(() =>
  import('./components/MyComponent.vue')
))
```

<div class="options-api">

Bir bileşeni [yerel olarak kaydederken](/guide/components/registration#local-registration) de `defineAsyncComponent` kullanabilirsiniz.

```vue
<script>
import { defineAsyncComponent } from 'vue'

export default {
  components: {
    AdminPage: defineAsyncComponent(() =>
      import('./components/AdminPageComponent.vue')
    )
  }
}
</script>

<template>
  <AdminPage />
</template>
```

</div>

<div class="composition-api">

Asenkron bileşenleri doğrudan üst bileşenlerinin içinde de tanımlayabilirsiniz.

```vue
<script setup>
import { defineAsyncComponent } from 'vue'

const AdminPage = defineAsyncComponent(() =>
  import('./components/AdminPageComponent.vue')
)
</script>

<template>
  <AdminPage />
</template>
```

</div>

## Yükleme ve Hata Durumları {#loading-and-error-states}

Asenkron işlemlerde yükleme ve hata durumları (state) kaçınılmazdır. `defineAsyncComponent()` gelişmiş seçeneklerle bu durumları ele almanızı sağlar.

```js
const AsyncComp = defineAsyncComponent({
  // Yükleyici fonksiyon
  loader: () => import('./Foo.vue'),

  // Asenkron bileşen yüklenirken kullanılacak bileşen
  loadingComponent: LoadingComponent,
  // Yükleme bileşeni gösterilmeden önceki gecikme. Varsayılan değer 200 ms.
  delay: 200,

  // Yükleme başarısız olursa kullanılacak bileşen
  errorComponent: ErrorComponent,
  // Bir zaman aşımı süresi belirtilir ve bu süre aşılırsa
  // hata bileşeni gösterilir. Varsayılan değer Infinity.
  timeout: 3000
})
```

Bir yükleme bileşeni belirtirseniz içteki bileşen yüklenirken önce yükleme bileşeni gösterilir. Vue, yükleme bileşenini göstermeden önce varsayılan olarak 200 ms bekler. Bu gecikme olmazsa hızlı ağlarda yükleme bileşeni göründüğü anda kaybolabilir ve ekran bir anlığına titremiş gibi görünebilir.

Bir hata bileşeni belirtirseniz yükleyici fonksiyonun döndürdüğü Promise reddedildiğinde bu bileşen gösterilir. Ayrıca istek çok uzun sürdüğünde hata bileşenini göstermek için bir zaman aşımı süresi (timeout) belirleyebilirsiniz.

## Tembel Hydration <sup class="vt-badge" data-text="3.5+" /> {#lazy-hydration}

> Bu bölüm yalnızca [sunucu tarafında render etme](/guide/scaling-up/ssr) (SSR) kullanıyorsanız geçerlidir.

Vue 3.5 ve sonraki sürümlerde asenkron bileşenler bir hydration stratejisi belirterek ne zaman hydrate edileceklerini kontrol edebilir.

- Vue birkaç yerleşik hydration stratejisi sunar. Kullanmadığınız stratejilerin tree-shaking ile bundle'dan çıkarılabilmesi için bu yerleşik stratejileri ayrı ayrı içe aktarmanız gerekir.

- Esneklik sağlamak için bilinçli olarak düşük düzeyli bir tasarım tercih edilmiştir. İleride bu tasarım temel alınarak Vue'nun çekirdeğine ya da [Vue framework'leri](/guide/quick-start#frameworks) gibi daha üst düzey çözümlere derleyicinin desteklediği söz dizimi kolaylıkları (syntax sugar) eklenebilir.

### Boşta Kalınca Hydrate Etme {#hydrate-on-idle}

`requestIdleCallback` aracılığıyla hydrate eder.

```js
import { defineAsyncComponent, hydrateOnIdle } from 'vue'

const AsyncComp = defineAsyncComponent({
  loader: () => import('./Comp.vue'),
  hydrate: hydrateOnIdle(/* isteğe bağlı olarak en uzun bekleme süresini belirtin */)
})
```

### Görünür Olunca Hydrate Etme {#hydrate-on-visible}

Elementler görünür olduğunda `IntersectionObserver` aracılığıyla hydrate eder.

```js
import { defineAsyncComponent, hydrateOnVisible } from 'vue'

const AsyncComp = defineAsyncComponent({
  loader: () => import('./Comp.vue'),
  hydrate: hydrateOnVisible()
})
```

İsterseniz gözlemciye bir seçenek nesnesi de verebilirsiniz.

```js
hydrateOnVisible({ rootMargin: '100px' })
```

### Medya Sorgusuna Göre Hydrate Etme {#hydrate-on-media-query}

Belirtilen medya sorgusu (media query) eşleştiğinde hydrate eder.

```js
import { defineAsyncComponent, hydrateOnMediaQuery } from 'vue'

const AsyncComp = defineAsyncComponent({
  loader: () => import('./Comp.vue'),
  hydrate: hydrateOnMediaQuery('(max-width:500px)')
})
```

### Etkileşimde Hydrate Etme {#hydrate-on-interaction}

Belirttiğiniz olaylardan biri bileşenin herhangi bir elementinde tetiklendiğinde bileşeni hydrate eder. Hydration tamamlandığında bu süreci başlatan olay yeniden tetiklenir.

```js
import { defineAsyncComponent, hydrateOnInteraction } from 'vue'

const AsyncComp = defineAsyncComponent({
  loader: () => import('./Comp.vue'),
  hydrate: hydrateOnInteraction('click')
})
```

Birden fazla olay türünü liste olarak da verebilirsiniz.

```js
hydrateOnInteraction(['wheel', 'mouseover'])
```

### Özel Strateji {#custom-strategy}

```ts
import { defineAsyncComponent, type HydrationStrategy } from 'vue'

const myStrategy: HydrationStrategy = (hydrate, forEachElement) => {
  // Kök, tek bir element yerine bir fragment olabileceğinden
  // forEachElement, bileşenin henüz hydrate edilmemiş DOM'undaki
  // tüm kök elementleri dolaşmaya yarayan bir yardımcıdır.
  forEachElement(el => {
    // ...
  })
  // Hazır olduğunuzda `hydrate` fonksiyonunu çağırın
  hydrate()
  return () => {
    // Gerekirse bir temizleme fonksiyonu döndürün
  }
}

const AsyncComp = defineAsyncComponent({
  loader: () => import('./Comp.vue'),
  hydrate: myStrategy
})
```

## Suspense ile Kullanım {#using-with-suspense}

Asenkron bileşenleri yerleşik `<Suspense>` bileşeniyle birlikte kullanabilirsiniz. `<Suspense>` ile asenkron bileşenlerin nasıl etkileştiği [`<Suspense>` bölümünde](/guide/built-ins/suspense) açıklanır.
