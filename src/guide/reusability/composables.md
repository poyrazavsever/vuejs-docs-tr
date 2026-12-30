# Composable'lar {#composables}

<script setup>
import { useMouse } from './mouse'
const { x, y } = useMouse()
</script>

:::tip
Bu bölüm, Composition API'yi temel düzeyde bildiğinizi varsayar. Vue'yu şimdiye kadar yalnızca Options API ile öğrendiyseniz sol kenar çubuğunun üst kısmındaki anahtarı kullanarak API Tercihi'ni Composition API olarak ayarlayabilir ve [Tepkiselliğin Temelleri](/guide/essentials/reactivity-fundamentals) ile [Yaşam Döngüsü Kancaları](/guide/essentials/lifecycle) bölümlerini yeniden okuyabilirsiniz.
:::

## Composable Nedir? {#what-is-a-composable}

Vue uygulamalarında "composable", **durumlu mantığı** (stateful logic) kapsüllemek ve yeniden kullanmak için Vue'nun Composition API'sinden yararlanan bir fonksiyondur.

Frontend uygulamaları geliştirirken sık yapılan işlerin mantığını çoğu zaman yeniden kullanmamız gerekir. Örneğin birçok yerde tarihleri biçimlendirmemiz gerekebilir. Bunun için biçimlendirme mantığını yeniden kullanılabilir bir fonksiyona ayırırız. Bu fonksiyon **durumsuz mantığı** (stateless logic) kapsüller. Bir girdi alır ve beklenen çıktıyı hemen döndürür. Durumsuz mantığı yeniden kullanmak için pek çok kütüphane vardır. Adını duymuş olabileceğiniz [lodash](https://lodash.com/) ve [date-fns](https://date-fns.org/) bunlara örnektir.

Durumlu mantık ise zamanla değişen durumu (state) yönetmeyi içerir. Fare imlecinin sayfadaki anlık konumunu izlemek bunun temel bir örneğidir. Gerçek uygulamalarda bu mantık, dokunma hareketlerini izlemek veya veritabanı bağlantısının durumunu takip etmek gibi daha karmaşık işler de içerebilir.

## Fare Konumunu İzleme Örneği {#mouse-tracker-example}

Fare konumunu izleme işlevini Composition API ile doğrudan bir bileşenin içinde yazsaydık kod şöyle görünürdü:

```vue [MouseComponent.vue]
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const x = ref(0)
const y = ref(0)

function update(event) {
  x.value = event.pageX
  y.value = event.pageY
}

onMounted(() => window.addEventListener('mousemove', update))
onUnmounted(() => window.removeEventListener('mousemove', update))
</script>

<template>Mouse position is at: {{ x }}, {{ y }}</template>
```

Peki aynı mantığı birden fazla bileşende yeniden kullanmak istersek ne yapabiliriz? Mantığı ayrı bir dosyaya composable olarak taşıyabiliriz:

```js [mouse.js]
import { ref, onMounted, onUnmounted } from 'vue'

// adlandırma geleneğine göre composable fonksiyonlarının adları "use" ile başlar
export function useMouse() {
  // composable'ın kapsüllediği ve yönettiği durum
  const x = ref(0)
  const y = ref(0)

  // composable, yönettiği durumu zaman içinde güncelleyebilir.
  function update(event) {
    x.value = event.pageX
    y.value = event.pageY
  }

  // composable, yan etkileri başlatıp temizlemek için
  // kendisini kullanan bileşenin yaşam döngüsünden de yararlanabilir.
  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  // yönetilen durumu dönüş değeri olarak dışa aç
  return { x, y }
}
```

Bileşenlerde de şöyle kullanabiliriz:

```vue [MouseComponent.vue]
<script setup>
import { useMouse } from './mouse.js'

const { x, y } = useMouse()
</script>

<template>Mouse position is at: {{ x }}, {{ y }}</template>
```

<div class="demo">
  Fare imlecinin konumu: {{ x }}, {{ y }}
</div>

[Playground'da Deneyin](https://play.vuejs.org/#eNqNkj1rwzAQhv/KocUOGKVzSAIdurVjoQUvJj4XlfgkJNmxMfrvPcmJkkKHLrbu69H7SlrEszFyHFDsxN6drDIeHPrBHGtSvdHWwwKDwzfNHwjQWd1DIbd9jOW3K2qq6aTJxb6pgpl7Dnmg3NS0365YBnLgsTfnxiNHACvUaKe80gTKQeN3sDAIQqjignEhIvKYqMRta1acFVrsKtDEQPLYxuU7cV8Msmg2mdTilIa6gU5p27tYWKKq1c3ENphaPrGFW25+yMXsHWFaFlfiiOSvFIBJjs15QJ5JeWmaL/xYS/Mfpc9YYrPxl52ULOpwhIuiVl9k07Yvsf9VOY+EtizSWfR6xKK6itgkvQ/+fyNs6v4XJXIsPwVL+WprCiL8AEUxw5s=)

Gördüğünüz gibi temel mantık aynı kaldı. Mantığı ayrı bir fonksiyona taşıyıp dışa açmak istediğimiz durumu döndürdük. Tıpkı bileşenlerde olduğu gibi composable'larda da [Composition API fonksiyonlarının](/api/#composition-api) tümünü kullanabilirsiniz. Artık `useMouse()` ile fare konumunu istediğiniz bileşende izleyebilirsiniz.

Composable'ların daha ilginç yanı, onları iç içe de kullanabilmenizdir. Bir composable içinden bir ya da birden çok composable çağırabilirsiniz. Böylece bir uygulamanın tamamını bileşenlerden oluşturduğumuz gibi karmaşık mantığı da küçük, birbirinden yalıtılmış parçalardan oluşturabiliriz. Bu deseni mümkün kılan API'lerin bütününe bu yüzden Composition API adını verdik.

Örneğin bir DOM olay dinleyicisini ekleme ve kaldırma mantığını ayrı bir composable'a taşıyabiliriz:

```js [event.js]
import { onMounted, onUnmounted } from 'vue'

export function useEventListener(target, event, callback) {
  // isterseniz hedef olarak seçici dizelerini de
  // destekleyecek biçimde yazabilirsiniz
  onMounted(() => target.addEventListener(event, callback))
  onUnmounted(() => target.removeEventListener(event, callback))
}
```

Böylece `useMouse()` composable'ını şu şekilde sadeleştirebiliriz:

```js{2,8-11} [mouse.js]
import { ref } from 'vue'
import { useEventListener } from './event'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  useEventListener(window, 'mousemove', (event) => {
    x.value = event.pageX
    y.value = event.pageY
  })

  return { x, y }
}
```

:::tip
`useMouse()` fonksiyonunu çağıran her bileşen örneği (instance), `x` ve `y` durum değerlerinin kendi kopyalarını oluşturur. Böylece örnekler birbirini etkilemez. Bileşenler arasında paylaşılan durumu yönetmek istiyorsanız [Durum Yönetimi](/guide/scaling-up/state-management) bölümünü okuyun.
:::

## Asenkron Durum Örneği {#async-state-example}

`useMouse()` composable'ı argüman almaz. Şimdi argüman alan başka bir örneğe bakalım. Asenkron olarak veri getirirken çoğu zaman yükleme, başarı ve hata durumlarını ayrı ayrı ele almamız gerekir:

```vue
<script setup>
import { ref } from 'vue'

const data = ref(null)
const error = ref(null)

fetch('...')
  .then((res) => res.json())
  .then((json) => (data.value = json))
  .catch((err) => (error.value = err))
</script>

<template>
  <div v-if="error">Oops! Error encountered: {{ error.message }}</div>
  <div v-else-if="data">
    Data loaded:
    <pre>{{ data }}</pre>
  </div>
  <div v-else>Loading...</div>
</template>
```

Veri getirmesi gereken her bileşende bu deseni tekrarlamak zahmetli olurdu. Bu deseni bir composable'a taşıyalım:

```js [fetch.js]
import { ref } from 'vue'

export function useFetch(url) {
  const data = ref(null)
  const error = ref(null)

  fetch(url)
    .then((res) => res.json())
    .then((json) => (data.value = json))
    .catch((err) => (error.value = err))

  return { data, error }
}
```

Artık bileşenimizde composable'ı şöyle kullanabiliriz:

```vue
<script setup>
import { useFetch } from './fetch.js'

const { data, error } = useFetch('...')
</script>
```

### Tepkisel Durumu Kabul Etme {#accepting-reactive-state}

`useFetch()` girdi olarak sabit bir URL dizesi alır. Bu yüzden veriyi yalnızca bir kez getirir ve işi biter. Peki URL her değiştiğinde veriyi yeniden getirmesini istersek ne yapabiliriz? Bunun için composable'a argüman olarak tepkisel bir durum vermemiz ve composable'ın bu durumu kullanarak işlem yapan izleyiciler (watcher) oluşturmasını sağlamamız gerekir.

Örneğin `useFetch()` bir ref'i kabul edebilmeli:

```js
const url = ref('/initial-url')

const { data, error } = useFetch(url)

// bu değişiklik verinin yeniden getirilmesini tetiklemeli
url.value = '/new-url'
```

Ya da bir [getter fonksiyonunu](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get#description) kabul edebilmeli:

```js
// props.id değiştiğinde veriyi yeniden getir
const { data, error } = useFetch(() => `/posts/${props.id}`)
```

Mevcut kodumuzu [`watchEffect()`](/api/reactivity-core.html#watcheffect) ve [`toValue()`](/api/reactivity-utilities.html#tovalue) API'leriyle yeniden düzenleyebiliriz:

```js{7,12} [fetch.js]
import { ref, watchEffect, toValue } from 'vue'

export function useFetch(url) {
  const data = ref(null)
  const error = ref(null)

  const fetchData = () => {
    // veri getirmeden önce durumu sıfırla..
    data.value = null
    error.value = null

    fetch(toValue(url))
      .then((res) => res.json())
      .then((json) => (data.value = json))
      .catch((err) => (error.value = err))
  }

  watchEffect(() => {
    fetchData()
  })

  return { data, error }
}
```

`toValue()`, 3.3 sürümünde eklenen bir API'dir. Ref'leri veya getter'ları bunların temsil ettiği değerlere dönüştürmek için tasarlanmıştır. Argüman bir ref ise ref'in değerini döndürür. Argüman bir fonksiyonsa fonksiyonu çağırır ve sonucunu döndürür. Diğer durumlarda argümanı olduğu gibi döndürür. [`unref()`](/api/reactivity-utilities.html#unref) gibi çalışır, ancak fonksiyonları özel olarak ele alır.

`toValue(url)` çağrısının `watchEffect` callback'inin **içinde** yapıldığına dikkat edin. Böylece izleyici, `toValue()` değeri dönüştürürken erişilen tüm tepkisel bağımlılıkları takip eder.

`useFetch()`'in bu sürümü sabit URL dizelerini, ref'leri ve getter'ları kabul ettiği için çok daha esnektir. İzleme etkisi (watch effect) hemen çalışır ve `toValue(url)` çalışırken erişilen tüm bağımlılıkları takip eder. Takip edilen bir bağımlılık yoksa (örneğin URL zaten bir dizeyse) etki yalnızca bir kez çalışır. Aksi hâlde, takip edilen bir bağımlılık her değiştiğinde yeniden çalışır.

[`useFetch()`'in güncellenmiş sürümünü](https://play.vuejs.org/#eNp9Vdtu20YQ/ZUpUUA0qpAOjL4YktCbC7Rom8BN8sSHrMihtfZql9iLZEHgv2dml6SpxMiDIWkuZ+acmR2fs1+7rjgEzG6zlaut7Dw49KHbVFruO2M9nMFiu4Ta7LvgsYEeWmv2sKCkxSwoOPwTfb2b/EU5mopHR5GVro12HrbC4UerYA2Lnfeduy3LR2d0p0SNO6MatIU/dbI2DRZUtPSmMa4kgJQuG8qkjvLF28XVaAwRb2wxz69gvZkK/UQ5xUGogBQ/ZpyhEV4sAa01lnpeTwRyApsFWvT2RO6Eea40THBMgfq6NLwlS1/pVZnUJB3ph8c98fNIvwD+MaKBzkQut2xYbYP3RsPhTWvsusokSA0/Vxn8UitZP7GFSX/+8Sz7z1W2OZ9BQt+vypQXS1R+1cgDQciW4iMrimR0wu8270znfoC7SBaJWdAeLTa3QFgxuNijc+IBIy5PPyYOjU19RDEI954/Z/UptKTy6VvqA5XD1AwLTTl/0Aco4s5lV51F5sG+VJJ+v4qxYbmkfiiKYvSvyknPbJnNtoyW+HJpj4Icd22LtV+CN5/ikC4XuNL4HFPaoGsvie3FIqSJp1WIzabl00HxkoyetEVfufhv1kAu3EnX8z0CKEtKofcGzhMb2CItAELL1SPlFMV1pwVj+GROc/vWPoc26oDgdxhfSArlLnbWaBOcOoEzIP3CgbeifqLXLRyICaDBDnVD+3KC7emCSyQ4sifspOx61Hh4Qy/d8BsaOEdkYb1sZS2FoiJKnIC6FbqhsaTVZfk8gDgK6cHLPZowFGUzAQTNWl/BUSrFbzRYHXmSdeAp28RMsI0fyFDaUJg9Spd0SbERZcvZDBRleCPdQMCPh8ARwdRRnBCTjGz5WkT0i0GlSMqixTR6VKyHmmWEHIfV+naSOETyRx8vEYwMv7pa8dJU+hU9Kz2t86ReqjcgaTzCe3oGpEOeD4uyJOcjTXe+obScHwaAi82lo9dC/q/wuyINjrwbuC5uZrS4WAQeyTN9ftOXIVwy537iecoX92kR4q/F1UvqIMsSbq6vo5XF6ekCeEcTauVDFJpuQESvMv53IBXadx3r4KqMrt0w0kwoZY5/R5u3AZejvd5h/fSK/dE9s63K3vN7tQesssnnhX1An9x3//+Hz/R9cu5NExRFf8d5zyIF7jGF/RZ0Q23P4mK3f8XLRmfhg7t79qjdSIobjXLE+Cqju/b7d6i/tHtT3MQ8VrH/Ahstp5A=) burada görebilirsiniz. Nasıl çalıştığını göstermek için örneğe yapay bir gecikme ekledik ve rastgele hata üretmesini sağladık.

## Yaygın Kurallar ve İyi Uygulamalar {#conventions-and-best-practices}

### Adlandırma {#naming}

Composable fonksiyonlarına "use" ile başlayan camelCase adlar vermek yaygın bir kuraldır.

### Girdi Argümanları {#input-arguments}

Bir composable, tepkisellik (reactivity) için ihtiyaç duymasa bile ref veya getter türünde argümanlar kabul edebilir. Başka geliştiricilerin kullanabileceği bir composable yazıyorsanız girdi argümanlarının ham değerler yerine ref ya da getter olabileceğini hesaba katmanız iyi olur. [`toValue()`](/api/reactivity-utilities#tovalue) yardımcı fonksiyonu bu iş için kullanışlıdır:

```js
import { toValue } from 'vue'

function useFeature(maybeRefOrGetter) {
  // maybeRefOrGetter bir ref veya getter ise
  // temsil ettiği değer döndürülür.
  // Aksi hâlde olduğu gibi döndürülür.
  const value = toValue(maybeRefOrGetter)
}
```

Composable'ınız, girdi bir ref veya getter olduğunda tepkisel etkiler (reactive effect) oluşturuyorsa girdinin doğru takip edildiğinden emin olun. Bunun için ref'i ya da getter'ı `watch()` ile açıkça izleyin veya `toValue()` çağrısını bir `watchEffect()` içinde yapın.

Daha önce ele aldığımız [useFetch() uygulaması](#accepting-reactive-state), girdi olarak ref'leri, getter'ları ve düz değerleri kabul eden bir composable'ın somut bir örneğidir.

### Dönüş Değerleri {#return-values}

Composable'larda `reactive()` yerine hep `ref()` kullandığımızı muhtemelen fark etmişsinizdir. Önerilen yaklaşım, composable'ların her zaman birden fazla ref içeren düz, tepkisel olmayan bir nesne döndürmesidir. Böylece bileşenlerde bu nesneye yapı bozumu (destructure) uygularken tepkiselliği koruyabilirsiniz:

```js
// x ve y birer ref'tir
const { x, y } = useMouse()
```

Bir composable tepkisel bir nesne döndürürse bu tür bir yapı bozumu, elde edilen değişkenlerle composable içindeki durum arasındaki tepkisellik bağını koparır. Ref'ler ise bu bağı korur.

Composable'ların döndürdüğü durumu nesne özellikleri olarak kullanmayı tercih ederseniz döndürülen nesneyi `reactive()` ile sarmalayabilirsiniz. Böylece Vue ref'leri otomatik olarak açar. Örneğin:

```js
const mouse = reactive(useMouse())
// mouse.x, özgün ref'e bağlıdır
console.log(mouse.x)
```

```vue-html
Mouse position is at: {{ mouse.x }}, {{ mouse.y }}
```

### Yan Etkiler {#side-effects}

Composable'larda yan etkilere (side effect) yol açan işlemler yapabilirsiniz (örneğin DOM olay dinleyicisi ekleyebilir veya veri getirebilirsiniz). Ancak şu kurallara dikkat edin:

- [Sunucu Tarafında Render Etme](/guide/scaling-up/ssr) (SSR) kullanan bir uygulama üzerinde çalışıyorsanız DOM'a özgü yan etkileri, bileşen mount edildikten sonra çalışan bir yaşam döngüsü kancası (lifecycle hook) içinde gerçekleştirin. `onMounted()` bu kancalardan biridir. Vue bu kancaları yalnızca tarayıcıda çağırır. Böylece içlerindeki kodun DOM'a erişebildiğinden emin olabilirsiniz.

- Yan etkileri `onUnmounted()` içinde temizlemeyi unutmayın. Örneğin bir composable bir DOM olay dinleyicisi eklerse `useMouse()` örneğinde gördüğümüz gibi bu dinleyiciyi `onUnmounted()` içinde kaldırmalı. `useEventListener()` örneğindeki gibi bu temizliği sizin yerinize otomatik olarak yapan bir composable kullanmak iyi bir seçenek olabilir.

### Kullanım Kısıtlamaları {#usage-restrictions}

Composable'ları yalnızca `<script setup>` içinde veya `setup()` kancasında çağırmalısınız. Her iki durumda da composable'ları **senkron olarak** çağırmalısınız. Bazı durumlarda composable'ları `onMounted()` gibi yaşam döngüsü kancalarında da çağırabilirsiniz.

Bu kısıtlamalar önemlidir, çünkü Vue o anda hangi bileşen örneğinin etkin olduğunu bu bağlamlarda belirleyebilir. Etkin bir bileşen örneğine erişim şu işlemler için gerekir:

1. Yaşam döngüsü kancalarını örneğe kaydetmek.

2. İzleyicileri örneğe bağlamak. Böylece örnek unmount edildiğinde izleyiciler sonlandırılabilir ve bellek sızıntıları önlenebilir.

:::tip
`await` kullandıktan **sonra** composable çağırabileceğiniz tek yer `<script setup>` bloğudur. Derleyici, asenkron işlemden sonra etkin örneğin bağlamını otomatik olarak geri yükler.
:::

## Kodu Düzenlemek İçin Mantığı Composable'lara Ayırma {#extracting-composables-for-code-organization}

Mantığı composable'lara ayırmak hem kodu yeniden kullanmanızı hem de düzenlemenizi sağlar. Bileşenleriniz karmaşıklaştıkça öyle büyüyebilir ki kod içinde gezinmek ve bileşenlerin nasıl çalıştığını anlamak zorlaşır. Composition API, bileşen kodunu sorumluluklarına göre daha küçük fonksiyonlara ayırırken size tam esneklik sağlar:

```vue
<script setup>
import { useFeatureA } from './featureA.js'
import { useFeatureB } from './featureB.js'
import { useFeatureC } from './featureC.js'

const { foo, bar } = useFeatureA()
const { baz } = useFeatureB(foo)
const { qux } = useFeatureC(baz)
</script>
```

Bu şekilde ayırdığınız composable'ları bir ölçüde birbirleriyle iletişim kurabilen ve kapsamı bileşenle sınırlı olan servisler olarak düşünebilirsiniz.

## Options API ile Composable Kullanımı {#using-composables-in-options-api}

Options API kullanıyorsanız composable'ları `setup()` içinde çağırmanız ve bu çağrılardan gelen bağlamaları `setup()`'tan döndürmeniz gerekir. Böylece bağlamalar `this` ve şablon üzerinden erişilebilir olur:

```js
import { useMouse } from './mouse.js'
import { useFetch } from './fetch.js'

export default {
  setup() {
    const { x, y } = useMouse()
    const { data, error } = useFetch('...')
    return { x, y, data, error }
  },
  mounted() {
    // setup() ile dışa açılan özelliklere `this` üzerinden erişilebilir
    console.log(this.x)
  }
  // ...diğer seçenekler
}
```

## Diğer Tekniklerle Karşılaştırma {#comparisons-with-other-techniques}

### Mixin'lerle Karşılaştırma {#vs-mixins}

Vue 2'den gelen kullanıcılar, bileşen mantığını yeniden kullanılabilir parçalara ayırmamızı sağlayan [mixins](/api/options-composition#mixins) seçeneğini biliyor olabilir. Mixin'lerin üç temel sakıncası vardır:

1. **Özelliklerin kaynağının belirsizliği**: Çok sayıda mixin kullanıldığında hangi mixin'in hangi örnek özelliğini eklediğini anlamak zorlaşır. Bu da ilgili kodu bulmayı ve bileşenin davranışını anlamayı güçleştirir. Composable'larda ref'leri yapı bozumu ile almayı önermemizin nedeni de budur. Bu desen, özelliklerin kaynağını composable'ı kullanan bileşende açıkça gösterir.

2. **Ad alanı çakışmaları**: Farklı kişilerin yazdığı mixin'ler aynı özellik anahtarlarını kaydedip ad alanı (namespace) çakışmalarına yol açabilir. Farklı composable'lardan gelen anahtarlar çakıştığında yapı bozumu ile elde ettiğiniz değişkenleri yeniden adlandırabilirsiniz.

3. **Mixin'ler arasında örtük iletişim**: Birbirleriyle etkileşime girmesi gereken mixin'ler ortak özellik anahtarlarına dayanmak zorundadır. Bu da aralarında örtük bir bağımlılık oluşturur. Composable'larda ise normal fonksiyonlarda olduğu gibi bir composable'ın döndürdüğü değerleri bir başkasına argüman olarak aktarabilirsiniz.

Bu nedenlerle Vue 3'te mixin kullanmayı artık önermiyoruz. Mixin desteğini yalnızca sürüm geçişini kolaylaştırmak ve kullanıcıların alışkanlıklarını gözetmek için sürdürüyoruz.

### Render Etmeyen Bileşenlerle Karşılaştırma {#vs-renderless-components}

Bileşen slot'ları bölümünde, kapsamlı slot'lara (scoped slot) dayanan [Render Etmeyen Bileşenler](/guide/components/slots#renderless-components) desenini ele aldık. Hatta aynı fare izleme örneğini render etmeyen bileşenlerle (renderless component) gerçekleştirdik.

Composable'ların render etmeyen bileşenlere göre en önemli avantajı, ek bileşen örnekleri oluşturma maliyetini ortadan kaldırmalarıdır. Render etmeyen bileşen deseni uygulamanın tamamında kullanıldığında, oluşturulan ek bileşen örneklerinin sayısı fark edilir bir performans maliyetine yol açabilir.

Yalnızca mantığı yeniden kullanacaksanız composable, hem mantığı hem de görsel düzeni yeniden kullanacaksanız bileşen kullanmanızı öneririz.

### React Hook'larıyla Karşılaştırma {#vs-react-hooks}

React ile deneyiminiz varsa bu yaklaşımın özel React Hook'larına çok benzediğini fark edebilirsiniz. Composition API'yi tasarlarken kısmen React Hook'larından esinlendik. Vue composable'ları mantığı birleştirme olanakları açısından gerçekten de React Hook'larına benzer. Ancak Vue composable'ları, Vue'nun tek tek bağımlılıkları takip eden tepkisellik sistemine dayanır. Bu sistem ile React Hook'larının çalışma modeli arasında temel bir fark vardır. Bu konuyu [Composition API SSS](/guide/extras/composition-api-faq#comparison-with-react-hooks) bölümünde daha ayrıntılı ele alıyoruz.

## Ek Okumalar {#further-reading}

- [Derinlemesine Tepkisellik](/guide/extras/reactivity-in-depth) bölümünde Vue'nun tepkisellik sisteminin nasıl çalıştığını alt düzeyde inceleyebilirsiniz.
- [Durum Yönetimi](/guide/scaling-up/state-management) bölümünde birden fazla bileşenin paylaştığı durumu yönetmeye yönelik desenleri bulabilirsiniz.
- [Composable Testleri](/guide/scaling-up/testing#testing-composables) bölümünde composable'ların birim testlerine ilişkin ipuçlarını bulabilirsiniz.
- [VueUse](https://vueuse.org/) sürekli büyüyen bir Vue composable koleksiyonudur. Kaynak kodunu inceleyerek de çok şey öğrenebilirsiniz.
