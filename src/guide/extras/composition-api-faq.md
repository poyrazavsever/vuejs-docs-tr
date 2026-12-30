---
outline: deep
---

# Composition API SSS {#composition-api-faq}

:::tip
Bu sayfada daha önce Vue kullandığınızı, özellikle de Vue 2'de ağırlıklı olarak Options API ile çalıştığınızı varsayıyoruz.
:::

## Composition API nedir? {#what-is-composition-api}

<VueSchoolLink href="https://vueschool.io/lessons/introduction-to-the-vue-js-3-composition-api" title="Ücretsiz Composition API Dersi"/>

Composition API, Vue bileşenlerini seçenekler tanımlamak yerine içe aktardığımız fonksiyonları kullanarak yazmamızı sağlayan bir API kümesidir. Bu ad aşağıdaki API'leri kapsar:

- [Tepkisellik: Çekirdek](/api/reactivity-core) sayfasındaki `ref()` ve `reactive()` gibi tepkisellik (reactivity) API'leriyle doğrudan tepkisel durum (state), hesaplanan durum ve izleyiciler (watcher) oluşturabiliriz.

- [Yaşam Döngüsü Kancaları](/api/composition-api-lifecycle) kapsamında yer alan `onMounted()` ve `onUnmounted()` gibi yaşam döngüsü kancaları (lifecycle hook) ile bileşenin yaşam döngüsüne (lifecycle) kodla bağlanabiliriz.

- [Bağımlılık Enjeksiyonu](/api/composition-api-dependency-injection) fonksiyonları `provide()` ve `inject()`, tepkisellik API'lerini kullanırken Vue'nun bağımlılık enjeksiyonu (dependency injection) sisteminden yararlanmamızı sağlar.

Composition API, Vue 3 ve [Vue 2.7](https://blog.vuejs.org/posts/vue-2-7-naruto.html) sürümlerinde yerleşik olarak bulunur. Vue 2'nin daha eski sürümlerinde, bakımı resmî olarak sürdürülen [`@vue/composition-api`](https://github.com/vuejs/composition-api) plugin'ini kullanın. Vue 3'te Composition API ağırlıklı olarak Tek Dosyalı Bileşenlerde (SFC) [`<script setup>`](/api/sfc-script-setup) söz dizimiyle birlikte kullanılır. Aşağıda Composition API kullanan temel bir bileşen örneği yer alır:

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
  console.log(`The initial count is ${count.value}.`)
})
</script>

<template>
  <button @click="increment">Count is: {{ count }}</button>
</template>
```

Fonksiyon bileşimine (function composition) dayansa da **Composition API fonksiyonel programlama DEĞİLDİR**. Composition API, Vue'nun tepkisellik modelini temel alır. Bu modelde veriler değiştirilebilir ve Vue değişiklikleri ayrıntılı olarak izler. Fonksiyonel programlama ise değişmezliği (immutability) öne çıkarır.

Vue'yu Composition API ile kullanmayı öğrenmek istiyorsanız sol kenar çubuğunun üst kısmındaki anahtarla site genelinde geçerli API tercihini Composition API olarak ayarlayabilir, ardından rehberi baştan okuyabilirsiniz.

## Neden Composition API? {#why-composition-api}

### Mantığı Daha Etkili Yeniden Kullanma {#better-logic-reuse}

Composition API'nin başlıca avantajı, [composable'lar](/guide/reusability/composables) sayesinde mantığı düzenli ve verimli biçimde yeniden kullanabilmemizdir. Options API'de mantığı yeniden kullanmanın başlıca aracı olan [mixin'lerin bütün sakıncalarını](/guide/reusability/composables#vs-mixins) giderir.

Composition API'nin mantığı yeniden kullanma olanağı sunması, [VueUse](https://vueuse.org/) gibi etkileyici topluluk projelerinin ortaya çıkmasını sağladı. VueUse, sürekli büyüyen bir yardımcı composable koleksiyonudur. Composition API ayrıca durum tutan üçüncü taraf hizmetlerini veya kütüphanelerini az çabayla ve kodun düzenini koruyarak Vue'nun tepkisellik sistemine entegre etmemizi sağlar. [Değişmez veriler](/guide/extras/reactivity-in-depth#immutable-data), [durum makineleri](/guide/extras/reactivity-in-depth#state-machines) ve [RxJS](/guide/extras/reactivity-in-depth#rxjs) buna örnektir.

### Daha Esnek Kod Düzeni {#more-flexible-code-organization}

Pek çok kullanıcı, Options API ile varsayılan olarak düzenli kod yazabilmemizi sever. Her kod parçasının, ait olduğu seçeneğe göre belirli bir yeri vardır. Ancak tek bir bileşenin mantığı belli bir karmaşıklık düzeyini aştığında Options API ciddi kısıtlamalar getirir. Üretimde çalışan pek çok Vue 2 uygulamasında bizzat gördüğümüz bu kısıtlama, birden fazla **sorumluluğu** olan bileşenlerde özellikle belirgindir.

Örnek olarak Vue CLI'ın grafik arayüzündeki klasör gezgini bileşenini ele alalım. Bu bileşenin sorumlulukları şunlardır:

- Geçerli klasörün durumunu izlemek ve içeriğini göstermek
- Klasörlerde gezinmeyi yönetmek (açma, kapatma, yenileme...)
- Yeni klasör oluşturmayı yönetmek
- Yalnızca favori klasörleri gösterme seçeneğini açıp kapatmak
- Gizli klasörleri gösterme seçeneğini açıp kapatmak
- Geçerli çalışma dizini değiştiğinde gereken işlemleri yapmak

Bileşenin [ilk sürümü](https://github.com/vuejs/vue-cli/blob/a09407dd5b9f18ace7501ddb603b95e31d6d93c0/packages/@vue/cli-ui/src/components/folder/FolderExplorer.vue#L198-L404) Options API ile yazılmıştı. Her kod satırını ilgili olduğu sorumluluğa göre renklendirirsek ortaya şu görüntü çıkar:

<img alt="Klasör bileşeninin önceki hâli" src="./images/options-api.png" width="129" height="500" style="margin: 1.2em auto">

Aynı sorumluluğa ilişkin kodun dosyanın farklı yerlerindeki seçeneklere dağılmak zorunda kaldığına dikkat edin. Birkaç yüz satırlık bir bileşende tek bir sorumluluğu anlamak ve ilgili kodu takip etmek için dosyayı sürekli yukarı aşağı kaydırmak gerekir. Bu da işi olması gerekenden çok daha zor hâle getirir. Ayrıca bir sorumluluğa ait mantığı yeniden kullanılabilir bir yardımcıya taşımak istersek dosyanın farklı yerlerindeki doğru kod parçalarını bulup çıkarmak epey uğraştırır.

Aşağıda aynı bileşenin [Composition API ile yeniden düzenleme](https://gist.github.com/yyx990803/8854f8f6a97631576c14b63c8acd8f2e) öncesindeki ve sonrasındaki hâllerini görebilirsiniz:

![Klasör bileşeninin sonraki hâli](./images/composition-api-after.png)

Aynı sorumluluğa ilişkin kodu artık bir arada tutabildiğimize dikkat edin. Belirli bir sorumluluk üzerinde çalışırken farklı seçenek blokları arasında gidip gelmemiz gerekmez. Üstelik ilgili kod parçalarını bir araya getirmek için artık dosya içinde yerlerini değiştirmemiz gerekmez. Böylece bu kodu çok az çabayla ayrı bir dosyaya taşıyabiliriz. Kodu yeniden düzenlemenin (refactoring) daha az uğraş gerektirmesi, büyük kod tabanlarının bakımını uzun vadede sürdürebilmek açısından belirleyicidir.

### Daha İyi Tür Çıkarımı {#better-type-inference}

Son yıllarda giderek daha fazla frontend geliştiricisi [TypeScript](https://www.typescriptlang.org/) kullanıyor. TypeScript daha sağlam kod yazmamıza, daha güvenle değişiklik yapmamıza yardımcı olur ve IDE desteğiyle iyi bir geliştirme deneyimi sunar. Ancak ilk kez 2013'te ortaya çıkan Options API, tür çıkarımı (type inference) gözetilerek tasarlanmadı. Options API'de tür çıkarımının çalışması için [akıl almaz derecede karmaşık tür tanımları](https://github.com/vuejs/core/blob/44b95276f5c086e1d88fa3c686a5f39eb5bb7821/packages/runtime-core/src/componentPublicInstance.ts#L132-L165) yazmak zorunda kaldık. Bütün bu çabaya rağmen, Options API'de mixin'ler ve bağımlılık enjeksiyonu söz konusu olduğunda tür çıkarımı hâlâ aksayabilir.

Bu durum, Vue'yu TypeScript ile kullanmak isteyen pek çok geliştiriciyi `vue-class-component` ile sunulan Class API'ye yöneltmişti. Ancak sınıf tabanlı bir API, büyük ölçüde ES dekoratörlerine (decorator) dayanır. Bu dil özelliği, Vue 3'ün geliştirildiği 2019 yılında henüz ikinci aşamada bir öneriydi. Resmî bir API'yi henüz kararlı hâle gelmemiş bir öneriye dayandırmayı fazla riskli bulduk. O zamandan bu yana dekoratör önerisi bir kez daha baştan aşağı değişti ve 2022'de nihayet üçüncü aşamaya ulaştı. Ayrıca sınıf tabanlı API de mantığı yeniden kullanma ve kodu düzenleme konusunda Options API'dekine benzer kısıtlamalar getirir.

Buna karşılık Composition API çoğunlukla tür sistemine doğal olarak uyum sağlayan sıradan değişkenler ve fonksiyonlar kullanır. Composition API ile yazılan kodda tam tür çıkarımından yararlanabilirsiniz. Türleri elle belirtmeniz nadiren gerekir. Çoğu zaman Composition API kodu, TypeScript'te ve sade JavaScript'te büyük ölçüde aynı görünür. Böylece sade JavaScript kullananlar da kısmi tür çıkarımından yararlanabilir.

### Daha Küçük Üretim Bundle'ı ve Daha Düşük Performans Maliyeti {#smaller-production-bundle-and-less-overhead}

Composition API ve `<script setup>` ile yazılan kod, Options API ile yazılan eşdeğer koda göre daha verimli çalışır ve kod küçültmeye (minification) daha elverişlidir. Derleyici, `<script setup>` kullanan bir bileşenin şablonunu satır içi bir fonksiyona dönüştürüp `<script setup>` koduyla aynı kapsama yerleştirir. Derlenmiş şablon kodu, `this` üzerinden özelliklere erişmek yerine `<script setup>` içinde tanımlanan değişkenlere araya bir örnek (instance) proxy'si girmeden doğrudan erişebilir. Tüm değişken adları güvenle kısaltılabildiğinden kod daha iyi küçültülebilir.

## Options API ile İlişkisi {#relationship-with-options-api}

### Ödünleşimler {#trade-offs}

Options API'den geçiş yapan bazı kullanıcılar, Composition API ile yazdıkları kodu daha dağınık bulup Composition API'nin kod düzeni açısından "daha kötü" olduğu sonucuna vardı. Böyle düşünen kullanıcılara konuya başka bir açıdan bakmalarını öneririz.

Composition API'de hangi kodu nereye yazacağınız konusunda size yol gösteren kuralların artık olmadığı doğru. Bunun karşılığında bileşen kodunu sıradan JavaScript yazar gibi yazabilirsiniz. Dolayısıyla **normal JavaScript yazarken kod düzeniyle ilgili benimsediğiniz tüm iyi uygulamaları Composition API kodunuza da aktarabilirsiniz ve aktarmalısınız**. Düzenli JavaScript kodu yazabiliyorsanız düzenli Composition API kodu da yazabilmelisiniz.

Options API gerçekten de bileşen kodu yazarken "daha az düşünmenizi" sağlar. Birçok kullanıcı onu bu yüzden sever. Ancak zihinsel yükü azaltırken sizi önceden belirlenmiş bir kod düzenine bağlar ve bu düzenin dışına çıkmanıza izin vermez. Bu da daha büyük ölçekli projelerde kodu yeniden düzenlemeyi veya kalitesini artırmayı zorlaştırabilir. Bu açıdan Composition API uzun vadede daha iyi ölçeklenebilirlik (scalability) sunar.

### Composition API tüm kullanım senaryolarını kapsar mı? {#does-composition-api-cover-all-use-cases}

Durum tutan mantık açısından evet. Composition API kullanırken yalnızca birkaç seçeneğe ihtiyaç duyabilirsiniz: `props`, `emits`, `name` ve `inheritAttrs`.

:::tip

3.3'ten itibaren bileşen adını veya `inheritAttrs` özelliğini ayarlamak için doğrudan `<script setup>` içinde `defineOptions` kullanabilirsiniz.

:::

Yalnızca Composition API'yi (yukarıda listelenen seçeneklerle birlikte) kullanmayı düşünüyorsanız Options API ile ilgili kodu Vue'dan çıkaran bir [derleme zamanı bayrağıyla](/api/compile-time-flags) üretim bundle'ınızı birkaç kilobayt küçültebilirsiniz. Bunun bağımlılıklarınızda yer alan Vue bileşenlerini de etkilediğini unutmayın.

### İki API'yi aynı bileşende kullanabilir miyim? {#can-i-use-both-apis-in-the-same-component}

Evet. Bir Options API bileşeninde [`setup()`](/api/composition-api-setup) seçeneği üzerinden Composition API'yi kullanabilirsiniz.

Ancak bunu yalnızca mevcut Options API kod tabanınızı Composition API ile yazılmış yeni özelliklerle veya harici kütüphanelerle entegre etmeniz gerekiyorsa öneririz.

### Options API kullanımdan kaldırılacak mı? {#will-options-api-be-deprecated}

Hayır, böyle bir planımız yok. Options API, Vue'nun ayrılmaz bir parçasıdır ve birçok geliştiricinin Vue'yu sevme nedenidir. Ayrıca Composition API'nin avantajlarının çoğunun yalnızca daha büyük ölçekli projelerde ortaya çıktığının ve Options API'nin düşük veya orta karmaşıklıktaki pek çok senaryo için hâlâ iyi bir seçenek olduğunun farkındayız.

## Class API ile İlişkisi {#relationship-with-class-api}

Artık Vue 3 ile Class API kullanmanızı önermiyoruz. Composition API iyi bir TypeScript entegrasyonu sunmanın yanı sıra mantığı yeniden kullanma ve kodu düzenleme açısından da avantaj sağlar.

## React Hooks ile Karşılaştırma {#comparison-with-react-hooks}

Composition API, React Hooks ile aynı düzeyde mantık birleştirme olanağı sunar, ancak aralarında bazı önemli farklar vardır.

Bir bileşen her güncellendiğinde React kancaları yeniden çağrılır. Bu yüzden dikkat etmeniz gereken bazı noktalar deneyimli React geliştiricilerinin bile kafasını karıştırabilir. Ayrıca bu durum geliştirme deneyimini ciddi biçimde etkileyebilen performans optimizasyonu sorunlarına yol açar. Birkaç örnek:

- Kancalarda çağrı sırası önemlidir ve kancalar koşula bağlı olarak çağrılamaz.

- Bir kancanın kapanımı (closure), React bileşeninde tanımlanan değişkenleri yakalayabilir. Geliştirici doğru bağımlılık dizisini vermezse bu değişkenler güncelliğini yitirebilir. Bu nedenle React geliştiricileri doğru bağımlılıkların verildiğinden emin olmak için ESLint kurallarına bel bağlar. Ancak ilgili kural çoğu zaman durumu yeterince iyi değerlendiremez ve doğruluğu sağlamak için gereğinden katı davranır. Bu da sonuçların gereksiz yere geçersiz sayılmasına yol açar ve uç durumlarla karşılaşıldığında geliştiricileri uğraştırır.

- Maliyetli hesaplamalar `useMemo` kullanmayı gerektirir. Bunun için de doğru bağımlılık dizisini elle vermek gerekir.

- Alt bileşenlere iletilen olay işleyicileri varsayılan olarak bu bileşenlerde gereksiz güncellemelere yol açar. Bunu önlemek için açıkça `useCallback` kullanmak gerekir. Bu optimizasyon neredeyse her zaman gereklidir ve burada da bağımlılık dizisinin doğru olması gerekir. Bunu ihmal ederseniz uygulamalar varsayılan olarak gereğinden sık render edilir ve farkına varmadan performans sorunlarına yol açabilirsiniz.

- Güncelliğini yitiren kapanım sorunu, eşzamanlılık özellikleriyle (concurrent features) birleşince kanca içeren bir kod parçasının ne zaman çalışacağını anlamak zorlaşır. Ayrıca render'lar arasında (`useRef` aracılığıyla) korunması gereken değiştirilebilir durumla çalışmak zahmetli hâle gelir.

> Not: Yakında çıkacak [React Compiler](https://react.dev/learn/react-compiler), yukarıda sözü edilen memoization sorunlarının bazılarını çözebilir.

Vue'nun Composition API'sinde ise durum şöyle:

- Vue, `setup()` veya `<script setup>` kodunu yalnızca bir kez çalıştırır. Kapanımların güncelliğini yitirmesinden endişe etmeniz gerekmediği için kod, JavaScript yazarken alıştığınız şekilde davranır. Ayrıca Composition API çağrılarının sırası önemli değildir ve çağrılar koşula bağlı olabilir.

- Vue'nun çalışma zamanındaki tepkisellik sistemi, hesaplanan özelliklerde (computed property) ve izleyicilerde kullanılan tepkisel bağımlılıkları otomatik olarak toplar. Bu yüzden bağımlılıkları elle tanımlamak gerekmez.

- Alt bileşenlerde gereksiz güncellemeleri önlemek için callback fonksiyonlarını elle önbelleğe almanız gerekmez. Vue'nun değişiklikleri ayrıntılı olarak izleyen tepkisellik sistemi genel olarak alt bileşenlerin yalnızca gerektiğinde güncellenmesini sağlar. Vue geliştiricilerinin alt bileşen güncellemelerini elle optimize etmesi nadiren gerekir.

React Hooks'un yaratıcı bir yaklaşım olduğunu kabul ediyoruz. Composition API için de önemli bir ilham kaynağıdır. Ancak yukarıda değindiğimiz sorunlar React Hooks'un tasarımında gerçekten vardır ve Vue'nun tepkisellik modelinin bu sorunlardan kaçınmaya olanak verdiğini fark ettik.
