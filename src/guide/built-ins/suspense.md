---
outline: deep
---

# Suspense {#suspense}

:::warning Deneysel Özellik
`<Suspense>` deneysel bir özelliktir. Kararlı hâle geleceği kesin değildir. Kararlı hâle gelene kadar API değişebilir.
:::

`<Suspense>`, bir bileşen ağacındaki asenkron bağımlılıkları (async dependency) koordine eden yerleşik bir bileşendir. Ağaçta iç içe yer alan birden fazla asenkron bağımlılığın hazır olmasını beklerken bir yükleme durumu (state) render edebilir.

## Asenkron Bağımlılıklar {#async-dependencies}

`<Suspense>`'in hangi sorunu çözmeye çalıştığını ve bu asenkron bağımlılıklarla nasıl etkileşime girdiğini anlamak için aşağıdaki gibi bir bileşen hiyerarşisi düşünelim:

```
<Suspense>
└─ <Dashboard>
   ├─ <Profile>
   │  └─ <FriendStatus> (async setup() kullanan bileşen)
   └─ <Content>
      ├─ <ActivityFeed> (asenkron bileşen)
      └─ <Stats> (asenkron bileşen)
```

Bu ağaçta iç içe yer alan birden fazla bileşenin render edilebilmesi için önce bir asenkron kaynağın hazır olması gerekir. `<Suspense>` kullanılmadığında her bileşen yükleme sırasında, bir hata oluştuğunda ve yükleme tamamlandığında kendi durumunu yönetmek zorunda kalır. En kötü durumda sayfada üç ayrı yükleme göstergesinin döndüğünü ve içeriklerin farklı zamanlarda belirdiğini görebiliriz.

`<Suspense>` bileşeni, iç içe yer alan bu asenkron bağımlılıkların hazır olmasını beklerken yükleme ve hata durumlarını üst düzeyde göstermemizi sağlar.

`<Suspense>` iki tür asenkron bağımlılığı bekleyebilir:

1. Asenkron bir `setup()` kancası olan bileşenler. `<script setup>` içinde üst düzey `await` ifadeleri kullanan bileşenler de buna dahildir.

2. [Asenkron Bileşenler](/guide/components/async).

### `async setup()` {#async-setup}

Composition API kullanan bir bileşenin `setup()` kancası aşağıdaki gibi asenkron olabilir:

```js
export default {
  async setup() {
    const res = await fetch(...)
    const posts = await res.json()
    return {
      posts
    }
  }
}
```

`<script setup>` kullanıyorsanız üst düzey `await` ifadeleri bileşeni otomatik olarak asenkron bir bağımlılığa dönüştürür:

```vue
<script setup>
const res = await fetch(...)
const posts = await res.json()
</script>

<template>
  {{ posts }}
</template>
```

### Asenkron Bileşenler {#async-components}

Asenkron bileşenler (async component) varsayılan olarak **Suspense denetimine açıktır** (suspensible). Asenkron bir bileşenin üst bileşenlerinden biri `<Suspense>` ise bileşen bu `<Suspense>`'in asenkron bağımlılığı sayılır. Bu durumda yükleme durumunu `<Suspense>` denetler ve bileşenin kendi yükleme, hata, gecikme ve zaman aşımı seçeneklerini yok sayar.

Asenkron bileşenin seçeneklerinde `suspensible: false` belirterek `Suspense` denetimini devre dışı bırakabilirsiniz. Böylece bileşen yükleme durumunu her zaman kendisi denetler.

## Yükleme Durumu {#loading-state}

`<Suspense>` bileşeninin `#default` ve `#fallback` olmak üzere iki slot'u vardır. Her slot doğrudan bağlı **yalnızca bir** alt düğüm kabul eder. Mümkünse varsayılan slot'taki düğüm gösterilir. Bu mümkün olmadığında yedek slot'taki düğüm gösterilir.

```vue-html
<Suspense>
  <!-- iç içe asenkron bağımlılıkları olan bileşen -->
  <Dashboard />

  <!-- #fallback slot'u üzerinden yükleme durumu -->
  <template #fallback>
    Yükleniyor...
  </template>
</Suspense>
```

İlk render sırasında `<Suspense>`, varsayılan slot'un içeriğini bellekte render eder. Bu sırada bir asenkron bağımlılıkla karşılaşırsa **bekleme** (pending) durumuna geçer. Bekleme durumunda yedek içerik gösterilir. Karşılaşılan tüm asenkron bağımlılıklar hazır olduğunda `<Suspense>` **hazır** (resolved) durumuna geçer ve varsayılan slot'un hazır olan içeriği gösterilir.

İlk render sırasında hiçbir asenkron bağımlılıkla karşılaşılmazsa `<Suspense>` doğrudan hazır durumuna geçer.

`<Suspense>` hazır durumuna geçtikten sonra yalnızca `#default` slot'unun kök düğümü başka bir düğümle değiştirilirse bekleme durumuna döner. Ağacın daha derinlerinde ortaya çıkan yeni asenkron bağımlılıklar `<Suspense>`'in bekleme durumuna dönmesine **yol açmaz**.

Bekleme durumuna dönüldüğünde yedek içerik hemen gösterilmez. `<Suspense>`, yeni içerik ve onun asenkron bağımlılıkları hazır olana kadar önceki `#default` içeriğini gösterir. Bu davranışı `timeout` prop'uyla ayarlayabilirsiniz. Yeni varsayılan içeriğin render edilmesi `timeout` milisaniyeden uzun sürerse `<Suspense>` yedek içeriğe geçer. `timeout` değeri `0` ise varsayılan içerik değiştirildiği anda yedek içerik gösterilir.

## Olaylar {#events}

`<Suspense>` bileşeni `pending`, `resolve` ve `fallback` olmak üzere üç olay emit eder. `pending` olayı bekleme durumuna geçildiğinde gerçekleşir. `default` slot'undaki yeni içerik hazır olduğunda `resolve` olayı emit edilir. `fallback` slot'unun içeriği gösterildiğinde `fallback` olayı tetiklenir.

Örneğin yeni bileşenler yüklenirken eski DOM içeriğinin üzerinde bir yükleme göstergesi görüntülemek için bu olayları kullanabilirsiniz.

## Hata Yönetimi {#error-handling}

`<Suspense>` bileşeni şu anda kendi içinde hata yönetimi sunmaz. Asenkron hataları `<Suspense>`'in üst bileşeninde yakalayıp işlemek için [`errorCaptured`](/api/options-lifecycle#errorcaptured) seçeneğini veya [`onErrorCaptured()`](/api/composition-api-lifecycle#onerrorcaptured) kancasını kullanabilirsiniz.

## Diğer Bileşenlerle Birlikte Kullanım {#combining-with-other-components}

`<Suspense>`'i [`<Transition>`](./transition) ve [`<KeepAlive>`](./keep-alive) bileşenleriyle birlikte kullanmak yaygın bir ihtiyaçtır. Hepsinin doğru çalışması için bu bileşenleri hangi sırayla iç içe yerleştirdiğiniz önemlidir.

Ayrıca bu bileşenler genellikle [Vue Router'daki](https://router.vuejs.org/) `<RouterView>` bileşeniyle birlikte kullanılır.

Aşağıdaki örnek, hepsinin beklendiği gibi davranması için bu bileşenleri nasıl iç içe yerleştireceğinizi gösterir. Daha sade birleşimlerde ihtiyaç duymadığınız bileşenleri çıkarabilirsiniz:

```vue-html
<RouterView v-slot="{ Component }">
  <template v-if="Component">
    <Transition mode="out-in">
      <KeepAlive>
        <Suspense>
          <!-- ana içerik -->
          <component :is="Component"></component>

          <!-- yükleme durumu -->
          <template #fallback>
            Yükleniyor...
          </template>
        </Suspense>
      </KeepAlive>
    </Transition>
  </template>
</RouterView>
```

Vue Router, dinamik içe aktarma (dynamic import) yoluyla [bileşenlerin tembel yüklenmesini](https://router.vuejs.org/guide/advanced/lazy-loading.html) yerleşik olarak destekler. Tembel yükleme (lazy loading) uygulanan bileşenler asenkron bileşenlerden farklıdır ve şu anda `<Suspense>`'i tetiklemez. Yine de bu bileşenlerin alt ağacında yer alan asenkron bileşenler `<Suspense>`'i her zamanki gibi tetikleyebilir.

## İç İçe Suspense {#nested-suspense}

- Yalnızca 3.3+ sürümlerinde desteklenir

Aşağıdaki gibi birden fazla asenkron bileşenimiz olduğunu düşünelim. Bu, iç içe veya yerleşim tabanlı rotalarda sık görülür:

```vue-html
<Suspense>
  <component :is="DynamicAsyncOuter">
    <component :is="DynamicAsyncInner" />
  </component>
</Suspense>
```

`<Suspense>`, beklendiği gibi, kendi alt ağacındaki tüm asenkron bileşenlerin hazır olmasını bekleyen bir sınır (boundary) oluşturur. `DynamicAsyncOuter` değiştiğinde `<Suspense>` bu bileşenin hazır olmasını bekler. `DynamicAsyncInner` değiştiğinde ise içteki bileşen, hazır olana kadar önceki düğümün veya yedek slot'un yerine boş bir düğüm render eder.

Bu sorunu çözmek için aşağıdaki gibi ilk Suspense'in içine ikinci bir Suspense yerleştirip alt bileşeni patch etme işini ona bırakabiliriz:

```vue-html
<Suspense>
  <component :is="DynamicAsyncOuter">
    <Suspense suspensible> <!-- burası -->
      <component :is="DynamicAsyncInner" />
    </Suspense>
  </component>
</Suspense>
```

`suspensible` prop'unu ayarlamazsanız üst `<Suspense>`, içteki `<Suspense>`'i senkron bir bileşen (sync component) gibi ele alır. Bu durumda içteki `<Suspense>`'in kendi yedek slot'u vardır. Her iki `Dynamic` bileşeni aynı anda değişirse içteki `<Suspense>` kendi bağımlılık ağacını yüklerken boş düğümler oluşabilir ve birden fazla patch döngüsü yaşanabilir. Bu, istemediğiniz bir davranış olabilir. Prop ayarlandığında üst `<Suspense>` tüm asenkron bağımlılıkların yönetimini üstlenir (emit edilen olaylar da buna dahildir). İçteki `<Suspense>` ise yalnızca bağımlılıkların çözümlenmesi ve patch işlemleri için ayrı bir sınır görevi görür.

---

**İlgili Bağlantılar**

- [`<Suspense>` API referansı](/api/built-in-components#suspense)
