# Terimler Sözlüğü {#glossary}

Bu sözlük, Vue hakkında konuşurken yaygın olarak kullanılan teknik terimlerin anlamları konusunda yol göstermek için hazırlanmıştır. Terimlerin yaygın kullanımını *betimler*, nasıl kullanılmaları gerektiğine ilişkin kurallar *koymaz*. Bazı terimler, içinde geçtikleri bağlama göre biraz farklı anlamlar veya nüanslar taşıyabilir.

[[TOC]]

## asenkron bileşen {#async-component}

*Asenkron bileşen (async component)*, başka bir bileşeni sarmalayarak o bileşen için tembel yüklemeyi mümkün kılar. Genellikle derlenen `.js` dosyalarının boyutunu küçültmek için kullanılır: dosyalar, yalnızca gerektiğinde yüklenen daha küçük parçalara bölünebilir.

Vue Router'da [rota bileşenlerinin tembel yüklenmesi](https://router.vuejs.org/guide/advanced/lazy-loading.html) için benzer bir özellik vardır, ancak bu özellik Vue'nun asenkron bileşenlerini kullanmaz.

Daha fazla ayrıntı için:
- [Rehber - Asenkron Bileşenler](/guide/components/async.html)

## derleyici makrosu {#compiler-macro}

*Derleyici makrosu*, bir derleyicinin işleyip başka bir şeye dönüştürdüğü özel koddur. Makrolar aslında bir metni başka bir metinle değiştirmenin akıllıca bir yoludur.

Vue'nun [Tek Dosyalı Bileşen](#single-file-component) (SFC) derleyicisi `defineProps()`, `defineEmits()` ve `defineExpose()` gibi çeşitli makroları destekler. Bu makrolar, JavaScript ve TypeScript için kullanılan ayrıştırıcıdan ve tür çıkarımı (type inference) araçlarından yararlanabilmek için bilinçli olarak normal JavaScript fonksiyonlarına benzetilmiştir. Ancak bunlar tarayıcıda çalıştırılan gerçek fonksiyonlar değildir. Derleyici bu özel dizeleri (string) tanır ve çalıştırılacak JavaScript koduyla değiştirir.

Makroların kullanımında normal JavaScript kodu için geçerli olmayan sınırlamalar vardır. Örneğin `const dp = defineProps` yazarak `defineProps` için bir takma ad oluşturabileceğinizi düşünebilirsiniz, ancak bu aslında hataya yol açar. `defineProps()` makrosuna hangi değerlerin aktarılabileceği konusunda da sınırlamalar vardır, çünkü "argümanların" çalışma zamanında değil, derleyici tarafından işlenmesi gerekir.

Daha fazla ayrıntı için:
- [`<script setup>` - `defineProps()` ve `defineEmits()`](/api/sfc-script-setup.html#defineprops-defineemits)
- [`<script setup>` - `defineExpose()`](/api/sfc-script-setup.html#defineexpose)

## bileşen {#component}

*Bileşen* terimi Vue'ya özgü değildir. Birçok kullanıcı arayüzü framework'ünde kullanılır. Düğme veya onay kutusu gibi bir arayüz parçasını tanımlar. Bileşenler bir araya getirilerek daha büyük bileşenler de oluşturulabilir.

Bileşenler, bir kullanıcı arayüzünü daha küçük parçalara bölmek için Vue'nun sunduğu temel mekanizmadır. Bu hem bakımı kolaylaştırır hem de kodun yeniden kullanılmasına olanak tanır.

Vue bileşeni bir nesnedir. Tüm özellikleri isteğe bağlıdır, ancak bileşenin render edilebilmesi için ya bir şablon ya da bir render fonksiyonu (render function) gerekir. Örneğin aşağıdaki nesne geçerli bir bileşendir:

```js
const HelloWorldComponent = {
  render() {
    return 'Hello world!'
  }
}
```

Pratikte çoğu Vue uygulaması [Tek Dosyalı Bileşenler](#single-file-component) (`.vue` dosyaları) kullanılarak yazılır. Bu bileşenler ilk bakışta nesne gibi görünmeyebilir, ancak SFC derleyicisi onları bir nesneye dönüştürür ve bu nesne dosyanın varsayılan export'u olarak kullanılır. Dışarıdan bakıldığında `.vue` dosyası, bir bileşen nesnesini export eden bir ES modülünden ibarettir.

Bileşen nesnesinin özelliklerine genellikle *seçenek (option)* denir. [Options API](#options-api) adını buradan alır.

Bir bileşenin seçenekleri, o bileşenin örneklerinin (instance) nasıl oluşturulacağını tanımlar. Bileşenler kavramsal olarak sınıflara benzer, ancak Vue onları tanımlamak için gerçek JavaScript sınıfları kullanmaz.

Bileşen terimi, daha geniş anlamda bileşen örneklerini belirtmek için de kullanılabilir.

Daha fazla ayrıntı için:
- [Rehber - Bileşenlerin Temelleri](/guide/essentials/component-basics.html)

"Bileşen" kelimesi başka terimlerde de geçer:
- [asenkron bileşen](#async-component)
- [dinamik bileşen](#dynamic-component)
- [fonksiyonel bileşen](#functional-component)
- [web bileşeni](#web-component)

## composable {#composable}

*Composable* terimi, Vue'da yaygın bir kullanım desenini tanımlar. Vue'nun ayrı bir özelliği değildir, framework'ün [Composition API](#composition-api)'sini kullanmanın bir yoludur.

* Composable bir fonksiyondur.
* Composable'lar, durum (state) içeren mantığı kapsüllemek ve yeniden kullanmak için kullanılır.
* Diğer geliştiriciler composable olduğunu anlasın diye fonksiyonun adı genellikle `use` ile başlar.
* Fonksiyonun genellikle bir bileşenin `setup()` fonksiyonu senkron olarak çalışırken (veya buna eşdeğer olan `<script setup>` bloğu çalışırken) çağrılması beklenir. Böylece composable çağrısı, örneğin `provide()`, `inject()` veya `onMounted()` çağrıları aracılığıyla o anki bileşenin bağlamıyla ilişkilendirilir.
* Composable'lar genellikle tepkisel bir nesne değil, düz bir nesne döndürür. Bu nesne genellikle ref'ler ve fonksiyonlar içerir. Composable'ı çağıran kodun nesneye yapı bozumu (destructure) uygulaması beklenir.

Birçok desende olduğu gibi, belirli bir kodun composable sayılıp sayılmayacağı konusunda görüş ayrılıkları olabilir. Her JavaScript yardımcı fonksiyonu composable değildir. Bir fonksiyon Composition API kullanmıyorsa muhtemelen composable değildir. Fonksiyonun `setup()` senkron olarak çalışırken çağrılması beklenmiyorsa yine muhtemelen composable değildir. Composable'lar özellikle durum içeren mantığı kapsüllemek için kullanılır, fonksiyonlara yönelik bir adlandırma kuralından ibaret değildir.

Composable yazmaya ilişkin daha fazla ayrıntı için [Rehber - Composable'lar](/guide/reusability/composables.html) sayfasına bakın.

## Composition API {#composition-api}

*Composition API*, Vue'da bileşen ve composable yazmak için kullanılan fonksiyonların bütünüdür.

Terim, bileşen yazarken kullanılan iki ana stilden birini belirtmek için de kullanılır. Diğer stil [Options API](#options-api)'dir. Composition API ile yazılan bileşenler ya `<script setup>` ya da açıkça tanımlanmış bir `setup()` fonksiyonu kullanır.

Daha fazla ayrıntı için [Composition API SSS](/guide/extras/composition-api-faq) sayfasına bakın.

## custom element {#custom-element}

*Custom element*, modern web tarayıcılarının uyguladığı [Web Bileşenleri](#web-component) (Web Components) standardının bir özelliğidir. Bu özellik sayesinde HTML kodunuza özel bir HTML elementi yazarak sayfanın o noktasına bir web bileşeni ekleyebilirsiniz.

Vue, custom element'leri render etmek için yerleşik destek sunar ve bunların doğrudan Vue bileşen şablonlarında kullanılmasına izin verir.

Custom element'ler, Vue bileşenlerini başka bir Vue bileşeninin şablonunda etiket olarak kullanabilmekle karıştırılmamalıdır. Custom element'ler Vue bileşenleri değil, web bileşenleri oluşturmak için kullanılır.

Daha fazla ayrıntı için:
- [Rehber - Vue ve Web Bileşenleri](/guide/extras/web-components.html)

## yönerge {#directive}

*Yönerge (directive)* terimi, `v-` ön ekiyle başlayan şablon niteliklerini veya bunların eşdeğer kısa yazımlarını ifade eder.

Yerleşik yönergeler arasında `v-if`, `v-for`, `v-bind`, `v-on` ve `v-slot` bulunur.

Vue özel yönergeler oluşturmayı da destekler. Ancak özel yönergelere genellikle yalnızca DOM düğümlerini doğrudan değiştirmek gerektiğinde bir çıkış yolu olarak başvurulur. Yerleşik yönergelerin işlevlerini özel yönergelerle yeniden oluşturmak genellikle mümkün değildir.

Daha fazla ayrıntı için:
- [Rehber - Şablon Söz Dizimi - Yönergeler](/guide/essentials/template-syntax.html#directives)
- [Rehber - Özel Yönergeler](/guide/reusability/custom-directives.html)

## dinamik bileşen {#dynamic-component}

*Dinamik bileşen* terimi, hangi alt bileşenin render edileceğinin dinamik olarak seçilmesi gereken durumları tanımlamak için kullanılır. Bu genellikle `<component :is="type">` ile yapılır.

Dinamik bileşen, özel bir bileşen türü değildir. Her bileşen dinamik bileşen olarak kullanılabilir. Dinamik olan bileşenin kendisi değil, hangi bileşenin seçileceğidir.

Daha fazla ayrıntı için:
- [Rehber - Bileşenlerin Temelleri - Dinamik Bileşenler](/guide/essentials/component-basics.html#dynamic-components)

## etki {#effect}

[Tepkisel etki](#reactive-effect) ve [yan etki](#side-effect) maddelerine bakın.

## olay {#event}

Programlamanın birçok alanında, bir programın farklı bölümleri arasında iletişim kurmak için olaylar kullanılır. Vue'da bu terim hem yerel HTML elementi olayları hem de Vue bileşen olayları için kullanılır. Şablonlarda her iki olay türünü de dinlemek için `v-on` yönergesi kullanılır.

Daha fazla ayrıntı için:
- [Rehber - Olay İşleme](/guide/essentials/event-handling.html)
- [Rehber - Olaylar](/guide/components/events.html)

## fragment {#fragment}

*Fragment* terimi, diğer VNode'lara üst düğüm olan ancak kendisi herhangi bir element render etmeyen özel bir [VNode](#vnode) türünü ifade eder.

Adı, yerel DOM API'sindeki benzer bir kavram olan [`DocumentFragment`](https://developer.mozilla.org/en-US/docs/Web/API/DocumentFragment)'ten gelir.

Fragment'ler, birden fazla kök düğümü olan bileşenleri desteklemek için kullanılır. Bu bileşenlerin birden fazla kökü varmış gibi görünse de arka planda tek bir kök düğüm bulunur. Bu fragment düğümü, "kök" düğümlerin üst düğümüdür.

Şablon derleyicisi de fragment'leri birden fazla dinamik düğümü, örneğin `v-for` veya `v-if` ile oluşturulanları sarmalamak için kullanır. Bu sayede [VDOM](#virtual-dom) patch algoritmasına ek ipuçları aktarılabilir. Bu işlemlerin çoğu arka planda gerçekleşir. Ancak `v-for` içeren bir `<template>` etiketinde `key` kullandığınızda bununla doğrudan karşılaşabilirsiniz. Bu senaryoda `key`, fragment VNode'una bir [prop](#prop) olarak eklenir.

Fragment düğümleri şu anda DOM'a boş metin düğümleri olarak render edilir, ancak bu bir uygulama ayrıntısıdır. `$el` kullanırsanız veya DOM'u tarayıcının yerleşik API'leriyle dolaşmaya çalışırsanız bu metin düğümleriyle karşılaşabilirsiniz.

## fonksiyonel bileşen {#functional-component}

Bileşen tanımı genellikle seçenekler içeren bir nesnedir. `<script setup>` kullanıyorsanız öyle görünmeyebilir, ancak `.vue` dosyasından export edilen bileşen yine bir nesnedir.

*Fonksiyonel bileşen (functional component)*, nesne yerine fonksiyonla tanımlanan bir bileşendir. Bu fonksiyon, bileşenin [render fonksiyonu](#render-function) görevini görür.

Fonksiyonel bileşenin kendine ait bir durumu olamaz. Ayrıca olağan bileşen yaşam döngüsünden (lifecycle) geçmez, bu nedenle yaşam döngüsü kancaları (lifecycle hook) kullanılamaz. Bu yüzden fonksiyonel bileşenler durum içeren normal bileşenlerden biraz daha hafiftir.

Daha fazla ayrıntı için:
- [Rehber - Render Fonksiyonları ve JSX - Fonksiyonel Bileşenler](/guide/extras/render-function.html#functional-components)

## hoisting {#hoisting}

*Hoisting* terimi, bir kod bölümünün sırası gelmeden, diğer kodlardan önce çalıştırılmasını tanımlamak için kullanılır. Kodun çalıştırılma zamanı "öne çekilir".

JavaScript; `var`, `import` ve fonksiyon bildirimleri gibi bazı yapılarda hoisting kullanır.

Vue bağlamında derleyici, performansı artırmak için *hoisting* uygular. Bir bileşen derlenirken statik değerler bileşenin kapsamının dışına taşınır. Bu statik değerler bileşenin dışında oluşturulduğu için "hoist edilmiş" olarak tanımlanır.

## statik içeriği önbelleğe alma {#cache-static}

*Önbelleğe alma (cache)*, performansı artırmak için sık erişilen verileri geçici olarak saklama işlemidir.

Vue şablon derleyicisi statik VNode'ları belirler, ilk render sırasında önbelleğe alır ve sonraki her render işleminde aynı VNode'ları yeniden kullanır.

Daha fazla ayrıntı için:
- [Rehber - Render Mekanizması - Statik İçeriği Önbelleğe Alma](/guide/extras/rendering-mechanism.html#cache-static)

## DOM içi şablon {#in-dom-template}

Bir bileşenin şablonunu belirtmenin çeşitli yolları vardır. Çoğu durumda şablon bir dize olarak sağlanır.

*DOM içi şablon* terimi, şablonun dize yerine DOM düğümleri biçiminde sağlandığı senaryoyu ifade eder. Vue bu durumda DOM düğümlerini `innerHTML` kullanarak bir şablon dizesine dönüştürür.

DOM içi şablon genellikle doğrudan sayfanın HTML koduna yazılır. Tarayıcı bu kodu ayrıştırarak DOM düğümlerini oluşturur. Ardından Vue bu düğümlerin `innerHTML` değerini okur.

Daha fazla ayrıntı için:
- [Rehber - Uygulama Oluşturma - DOM İçi Kök Bileşen Şablonu](/guide/essentials/application.html#in-dom-root-component-template)
- [Rehber - Bileşenlerin Temelleri - DOM İçi Şablonları Ayrıştırırken Dikkat Edilmesi Gereken Noktalar](/guide/essentials/component-basics.html#in-dom-template-parsing-caveats)
- [Seçenekler: Render Etme - template](/api/options-rendering.html#template)

## inject {#inject}

[provide / inject](#provide-inject) maddesine bakın.

## yaşam döngüsü kancaları {#lifecycle-hooks}

Vue bileşen örneği bir yaşam döngüsünden geçer. Örneğin oluşturulur, mount edilir, güncellenir ve unmount edilir.

*Yaşam döngüsü kancaları*, bu yaşam döngüsü olaylarını dinlemenin bir yoludur.

Options API'de her kanca `mounted` gibi ayrı bir seçenek olarak sunulur. Composition API ise `onMounted()` gibi fonksiyonlar kullanır.

Daha fazla ayrıntı için:
- [Rehber - Yaşam Döngüsü Kancaları](/guide/essentials/lifecycle.html)

## makro {#macro}

[Derleyici makrosu](#compiler-macro) maddesine bakın.

## isimli slot {#named-slot}

Bir bileşenin, adlarıyla birbirinden ayrılan birden fazla slot'u olabilir. Varsayılan slot dışındaki slot'lara *isimli slot* denir.

Daha fazla ayrıntı için:
- [Rehber - Slot'lar - İsimli Slot'lar](/guide/components/slots.html#named-slots)

## Options API {#options-api}

Vue bileşenleri nesneler kullanılarak tanımlanır. Bu bileşen nesnelerinin özelliklerine *seçenek* denir.

Bileşenler iki stilde yazılabilir. Stillerden biri [Composition API](#composition-api)'yi `setup` ile birlikte kullanır (`setup()` seçeneği veya `<script setup>` aracılığıyla). Diğer stil Composition API'yi doğrudan çok az kullanır, benzer bir sonuca ulaşmak için bunun yerine çeşitli bileşen seçeneklerinden yararlanır. Bu şekilde kullanılan bileşen seçeneklerine *Options API* denir.

Options API; `data()`, `computed`, `methods` ve `created()` gibi seçenekleri içerir.

`props`, `emits` ve `inheritAttrs` gibi bazı seçenekler, her iki API ile bileşen yazarken de kullanılabilir. Bileşen seçeneği oldukları için Options API'nin parçası sayılabilirler. Ancak bu seçenekler `setup()` ile birlikte de kullanıldığından, onları iki bileşen stilinin ortak seçenekleri olarak düşünmek genellikle daha yararlıdır.

`setup()` fonksiyonunun kendisi de bir bileşen seçeneğidir, dolayısıyla Options API'nin parçası olarak *tanımlanabilir*. Ancak "Options API" terimi normalde bu şekilde kullanılmaz. Bunun yerine `setup()` fonksiyonu Composition API'nin parçası kabul edilir.

## plugin {#plugin}

*Plugin* terimi çok çeşitli bağlamlarda kullanılabilir. Vue'da ise uygulamaya işlevsellik eklemek için kullanılan belirli bir mekanizmayı ifade eder.

Plugin'ler bir uygulamaya `app.use(plugin)` çağrılarak eklenir. Plugin'in kendisi ya bir fonksiyon ya da `install` fonksiyonu olan bir nesnedir. Bu fonksiyona uygulama örneği aktarılır ve fonksiyon gereken her şeyi yapabilir.

Daha fazla ayrıntı için:
- [Rehber - Plugin'ler](/guide/reusability/plugins.html)

## prop {#prop}

*Prop* teriminin Vue'da üç yaygın kullanımı vardır:

* Bileşen prop'ları
* VNode prop'ları
* Slot prop'ları

Prop denince çoğu kişinin aklına *bileşen prop'ları* gelir. Bunlar, bir bileşenin `defineProps()` veya `props` seçeneğiyle açıkça tanımladığı prop'lardır.

*VNode prop'ları* terimi, `h()` fonksiyonuna ikinci argüman olarak aktarılan nesnenin özelliklerini ifade eder. Bunlar bileşen prop'larını içerebileceği gibi bileşen olaylarını, DOM olaylarını, DOM niteliklerini ve DOM özelliklerini de içerebilir. VNode prop'larıyla genellikle yalnızca render fonksiyonlarını kullanarak VNode'ları doğrudan değiştirirken karşılaşırsınız.

*Slot prop'ları*, kapsamlı slot'a (scoped slot) aktarılan özelliklerdir.

Her durumda prop'lar, başka bir yerden aktarılan özelliklerdir.

"Props" kelimesi Türkçede "özellikler" anlamına gelen *properties* kelimesinden türemiş olsa da Vue bağlamında çok daha özel bir anlam taşır. Bu terimi "properties" kelimesinin kısaltması olarak kullanmaktan kaçınmalısınız.

Daha fazla ayrıntı için:
- [Rehber - Props](/guide/components/props.html)
- [Rehber - Render Fonksiyonları ve JSX](/guide/extras/render-function.html)
- [Rehber - Slot'lar - Kapsamlı Slot'lar](/guide/components/slots.html#scoped-slots)

## provide / inject {#provide-inject}

`provide` ve `inject`, bileşenler arası bir iletişim biçimidir.

Bir bileşen bir değer *sağladığında*, o bileşenin altındaki her bileşen isterse `inject` kullanarak bu değeri alabilir. Prop'lardan farklı olarak, değeri sağlayan bileşen onu tam olarak hangi bileşenin aldığını bilmez.

`provide` ve `inject` bazen *prop drilling*'den kaçınmak için kullanılır. Bir bileşen bunları slot içeriğiyle örtük biçimde iletişim kurmak için de kullanabilir.

`provide` uygulama düzeyinde de kullanılabilir. Bu durumda değer, o uygulamadaki tüm bileşenlerin erişimine açılır.

Daha fazla ayrıntı için:
- [Rehber - Provide / Inject](/guide/components/provide-inject.html)

## tepkisel etki {#reactive-effect}

*Tepkisel etki*, Vue'nun tepkisellik (reactivity) sisteminin bir parçasıdır. Bir fonksiyonun bağımlılıklarını takip etme ve bu bağımlılıkların değerleri değiştiğinde fonksiyonu yeniden çalıştırma sürecini ifade eder.

`watchEffect()`, etki oluşturmanın en doğrudan yoludur. Vue başka yerlerde de arka planda etkilerden yararlanır. Örneğin bileşenleri yeniden render ederken ve `computed()` ile `watch()` fonksiyonlarında etkileri kullanır.

Vue, tepkisel bağımlılıkları yalnızca bir tepkisel etkinin içinde takip edebilir. Bir özelliğin değeri tepkisel etkinin dışında okunursa tepkiselliğini "kaybeder". Yani o özellik sonradan değişirse Vue ne yapacağını bilemez.

Terim "yan etki" (side effect) ifadesinden türemiştir. Etki fonksiyonunun çağrılması, özellik değerinin değişmesinin bir yan etkisidir.

Daha fazla ayrıntı için:
- [Rehber - Derinlemesine Tepkisellik](/guide/extras/reactivity-in-depth.html)

## tepkisellik {#reactivity}

*Tepkisellik* genel anlamıyla veriler değiştiğinde otomatik olarak işlem yapabilmeyi ifade eder. Örneğin bir veri değeri değiştiğinde DOM güncellenebilir veya bir ağ isteği gönderilebilir.

Vue bağlamında tepkisellik, bir özellikler bütününü tanımlamak için kullanılır. Bu özellikler birleşerek [Tepkisellik API'si](#reactivity-api) aracılığıyla dışa açılan bir *tepkisellik sistemi* oluşturur.

Tepkisellik sistemi çeşitli yollarla gerçekleştirilebilir. Örneğin, bağımlılıklarını belirlemek için kodun statik analizi yapılabilir. Ancak Vue bu tür bir tepkisellik sistemi kullanmaz.

Bunun yerine Vue'nun tepkisellik sistemi, özelliklere erişimi çalışma zamanında takip eder. Bunu hem Proxy sarmalayıcıları hem de özellikler için [getter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get#description)/[setter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/set#description) fonksiyonları kullanarak yapar.

Daha fazla ayrıntı için:
- [Rehber - Tepkiselliğin Temelleri](/guide/essentials/reactivity-fundamentals.html)
- [Rehber - Derinlemesine Tepkisellik](/guide/extras/reactivity-in-depth.html)

## Tepkisellik API'si {#reactivity-api}

*Tepkisellik API'si (Reactivity API)*, Vue'nun [tepkisellikle](#reactivity) ilgili temel fonksiyonlarından oluşur. Bu fonksiyonlar bileşenlerden bağımsız olarak kullanılabilir. Bu API `ref()`, `reactive()`, `computed()`, `watch()` ve `watchEffect()` gibi fonksiyonları içerir.

Tepkisellik API'si, Composition API'nin bir alt kümesidir.

Daha fazla ayrıntı için:
- [Tepkisellik: Çekirdek](/api/reactivity-core.html)
- [Tepkisellik: Yardımcılar](/api/reactivity-utilities.html)
- [Tepkisellik: İleri Düzey](/api/reactivity-advanced.html)

## ref {#ref}

> Bu madde, `ref`'in tepkisellik için kullanımıyla ilgilidir. Şablonlarda kullanılan `ref` niteliği için [şablon ref'i](#template-ref) maddesine bakın.

`ref`, Vue'nun tepkisellik sisteminin bir parçasıdır. `value` adında tek bir tepkisel özelliği olan bir nesnedir.

Çeşitli ref türleri vardır. Örneğin ref'ler `ref()`, `shallowRef()`, `computed()` ve `customRef()` kullanılarak oluşturulabilir. Bir nesnenin ref olup olmadığını denetlemek için `isRef()`, ref'in değerini doğrudan yeniden atamanın mümkün olup olmadığını denetlemek için `isReadonly()` fonksiyonu kullanılabilir.

Daha fazla ayrıntı için:
- [Rehber - Tepkiselliğin Temelleri](/guide/essentials/reactivity-fundamentals.html)
- [Tepkisellik: Çekirdek](/api/reactivity-core.html)
- [Tepkisellik: Yardımcılar](/api/reactivity-utilities.html)
- [Tepkisellik: İleri Düzey](/api/reactivity-advanced.html)

## render fonksiyonu {#render-function}

*Render fonksiyonu*, bir bileşenin render sırasında kullanılan VNode'ları üreten bölümüdür. Şablonlar render fonksiyonlarına derlenir.

Daha fazla ayrıntı için:
- [Rehber - Render Fonksiyonları ve JSX](/guide/extras/render-function.html)

## zamanlayıcı {#scheduler}

*Zamanlayıcı*, Vue'nun iç yapısında [tepkisel etkilerin](#reactive-effect) ne zaman çalıştırılacağını denetleyen bölümdür.

Tepkisel durum değiştiğinde Vue render güncellemelerini hemen tetiklemez. Güncellemeleri bir kuyruğa alıp topluca işler. Bu, temeldeki verilerde birden fazla değişiklik yapılsa bile bir bileşenin yalnızca bir kez yeniden render edilmesini sağlar.

Vue, [izleyicileri](/guide/essentials/watchers.html) de zamanlayıcı kuyruğuna alıp topluca çalıştırır. `flush: 'pre'` (varsayılan) kullanan izleyiciler (watcher) bileşen render edilmeden önce, `flush: 'post'` kullananlar ise bileşen render edildikten sonra çalışır.

Zamanlayıcıdaki işler, bazı [yaşam döngüsü kancalarını](#lifecycle-hooks) tetiklemek ve [şablon ref'lerini](#template-ref) güncellemek gibi çeşitli başka dahili görevleri yerine getirmek için de kullanılır.

## kapsamlı slot {#scoped-slot}

*Kapsamlı slot* terimi, [prop](#prop) alan bir [slot](#slot)'u ifade etmek için kullanılır.

Geçmişte Vue, kapsamlı slot'larla kapsamlı olmayan slot'lar arasında çok daha belirgin bir ayrım yapıyordu. Bir bakıma bunlar aynı şablon söz dizimini paylaşan iki ayrı özellik olarak görülebilirdi.

Vue 3'te slot API'leri, tüm slot'lar kapsamlı slot gibi davranacak şekilde sadeleştirildi. Ancak kapsamlı olan ve olmayan slot'ların kullanım senaryoları çoğu zaman farklıdır, bu nedenle terim prop'lu slot'ları belirtmek için hâlâ kullanışlıdır.

Bir slot'a aktarılan prop'lar, yalnızca üst bileşenin şablonunda slot içeriğinin tanımlandığı bölümde kullanılabilir. Şablonun bu bölgesi, prop'lar için bir değişken kapsamı gibi davranır. "Kapsamlı slot" adı buradan gelir.

Daha fazla ayrıntı için:
- [Rehber - Slot'lar - Kapsamlı Slot'lar](/guide/components/slots.html#scoped-slots)

## SFC {#sfc}

[Tek Dosyalı Bileşen](#single-file-component) maddesine bakın.

## yan etki {#side-effect}

*Yan etki* terimi Vue'ya özgü değildir. Kendi yerel kapsamlarının dışında da etkisi olan işlemleri veya fonksiyonları tanımlamak için kullanılır.

Örneğin `user.name = null` gibi bir özellik ataması yapıldığında, `user.name` değerinin değişmesi beklenir. Bu işlem, Vue'nun tepkisellik sistemini tetiklemek gibi başka bir şey de yaparsa bu bir yan etki olarak tanımlanır. Vue'daki [tepkisel etki](#reactive-effect) teriminin kökeni budur.

Bir fonksiyonun yan etkileri varsa fonksiyon, değer döndürmenin yanı sıra dışarıdan gözlemlenebilen bir işlem de yapıyor demektir. Örneğin durumdaki bir değeri güncelliyor veya bir ağ isteği tetikliyor olabilir.

Terim genellikle render işlemi veya hesaplanan özellikler (computed property) anlatılırken kullanılır. Render işleminin yan etki oluşturmaması en iyi uygulamalardan biri kabul edilir. Benzer şekilde, hesaplanan özelliğin getter fonksiyonunun da yan etkisi olmamalıdır.

## Tek Dosyalı Bileşen {#single-file-component}

*Tek Dosyalı Bileşen* veya kısaca SFC terimi, Vue bileşenleri için yaygın olarak kullanılan `.vue` dosya biçimini ifade eder.

Ayrıca bakınız:
- [Rehber - Tek Dosyalı Bileşenler](/guide/scaling-up/sfc.html)
- [Söz Dizimi Belirtimi](/api/sfc-spec.html)

## slot {#slot}

Slot'lar, alt bileşenlere içerik aktarmak için kullanılır. Prop'larla veri değerleri, slot'larla ise HTML elementlerinden ve diğer Vue bileşenlerinden oluşan daha zengin içerikler aktarılır.

Daha fazla ayrıntı için:
- [Rehber - Slot'lar](/guide/components/slots.html)

## şablon ref'i {#template-ref}

*Şablon ref'i (template ref)* terimi, şablondaki bir etikette `ref` niteliğinin kullanılmasını ifade eder. Bileşen render edildikten sonra Vue bu niteliği kullanarak ilgili özelliğe şablondaki etikete karşılık gelen HTML elementini veya bileşen örneğini atar.

Options API kullanıyorsanız ref'ler `$refs` nesnesinin özellikleri aracılığıyla dışa açılır.

Composition API'de şablon ref'lerinin değerleri aynı adı taşıyan tepkisel [ref](#ref)'lere atanır.

Şablon ref'leri, Vue'nun tepkisellik sistemindeki tepkisel ref'lerle karıştırılmamalıdır.

Daha fazla ayrıntı için:
- [Rehber - Şablon Ref'leri](/guide/essentials/template-refs.html)

## VDOM {#vdom}

[Sanal DOM](#virtual-dom) maddesine bakın.

## sanal DOM {#virtual-dom}

*Sanal DOM* (VDOM) terimi Vue'ya özgü değildir. Sanal DOM, birçok web framework'ünün kullanıcı arayüzündeki güncellemeleri yönetmek için kullandığı yaygın bir yaklaşımdır.

Tarayıcılar, sayfanın o anki durumunu temsil etmek için bir düğüm ağacı kullanır. Bu ağaca ve onunla etkileşim kurmak için kullanılan JavaScript API'lerine *belge nesne modeli (document object model)* veya *DOM* denir.

DOM'u değiştirmek performansı ciddi ölçüde sınırlar. Sanal DOM, bu darboğazı yönetmenin yollarından biridir.

Vue bileşenleri DOM düğümlerini doğrudan oluşturmak yerine, oluşturulacak DOM düğümlerini tanımlayan nesneler üretir. Bu tanımlayıcılar, VNode (sanal DOM düğümü) olarak bilinen düz JavaScript nesneleridir. VNode oluşturmanın maliyeti görece düşüktür.

Bir bileşen her yeniden render edildiğinde yeni VNode ağacı önceki VNode ağacıyla karşılaştırılır ve farklar gerçek DOM'a uygulanır. Hiçbir şey değişmediyse DOM'a dokunulması gerekmez.

Vue, [Derleyici Bilgisine Dayalı Sanal DOM](/guide/extras/rendering-mechanism.html#compiler-informed-virtual-dom) adını verdiğimiz hibrit bir yaklaşım kullanır. Vue'nun şablon derleyicisi, şablonun statik analizine dayanarak performans optimizasyonları uygulayabilir. Vue, bir bileşenin eski ve yeni VNode ağaçlarını çalışma zamanında baştan sona karşılaştırmak yerine, derleyicinin çıkardığı bilgileri kullanarak karşılaştırmayı ağacın yalnızca gerçekten değişebilecek bölümlerine indirebilir.

Daha fazla ayrıntı için:
- [Rehber - Render Mekanizması](/guide/extras/rendering-mechanism.html)
- [Rehber - Render Fonksiyonları ve JSX](/guide/extras/render-function.html)

## VNode {#vnode}

*VNode*, bir *sanal DOM düğümüdür*. VNode'lar [`h()`](/api/render-function.html#h) fonksiyonu kullanılarak oluşturulabilir.

Daha fazla bilgi için [sanal DOM](#virtual-dom) maddesine bakın.

## web bileşeni {#web-component}

*Web Bileşenleri* standardı, modern web tarayıcılarının uyguladığı özelliklerin bütünüdür.

Vue bileşenleri web bileşeni değildir, ancak bir Vue bileşeninden [custom element](#custom-element) oluşturmak için `defineCustomElement()` kullanılabilir. Vue, custom element'lerin Vue bileşenleri içinde kullanılmasını da destekler.

Daha fazla ayrıntı için:
- [Rehber - Vue ve Web Bileşenleri](/guide/extras/web-components.html)
