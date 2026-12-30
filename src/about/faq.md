# SSS {#frequently-asked-questions}

## Vue'nun bakımını kim yapıyor? {#who-maintains-vue}

Vue, bağımsız ve topluluk odaklı bir projedir. [Evan You](https://x.com/evanyou), 2014'te Vue'yu kişisel bir yan proje olarak başlattı. Bugün Vue'nun bakımını, [dünyanın dört bir yanındaki tam zamanlı çalışanlardan ve gönüllülerden oluşan bir ekip](/about/team) etkin olarak yürütüyor. Projenin liderliğini Evan üstleniyor. Vue'nun hikâyesi hakkında daha fazla bilgiyi bu [belgeselde](https://www.youtube.com/watch?v=OrxmtDw4pVI) bulabilirsiniz.

Vue'nun geliştirilmesini büyük ölçüde sponsorluklarla finanse ediyoruz. 2016'dan beri projenin mali sürdürülebilirliğini sağlıyoruz. Siz veya işletmeniz Vue'dan yararlanıyorsanız, Vue'nun geliştirilmesini desteklemek için [sponsorumuz olmayı](/sponsor/) düşünün!

## Vue 2 ile Vue 3 arasındaki fark nedir? {#what-s-the-difference-between-vue-2-and-vue-3}

Vue 3, Vue'nun en son majör sürümüdür. Teleport, Suspense ve bir şablonda birden fazla kök element kullanabilme gibi Vue 2'de bulunmayan yeni özellikler içerir. Bazı değişiklikler ise Vue 2 ile geriye dönük uyumluluğu bozar. Tüm ayrıntılar [Vue 3 Geçiş Rehberi](https://v3-migration.vuejs.org/)'nde belgelenmiştir.

Farklara rağmen Vue API'lerinin büyük bölümü iki majör sürümde ortaktır. Bu nedenle Vue 2 hakkında bildiklerinizin çoğu Vue 3'te de geçerlidir. Bunun dikkat çekici bir örneği Composition API'dir. Başlangıçta yalnızca Vue 3'te bulunan bu özellik daha sonra Vue 2'ye de aktarıldı ve [Vue 2.7](https://github.com/vuejs/vue/blob/main/CHANGELOG.md#270-2022-07-01)'de kullanılabilir.

Genel olarak Vue 3 daha küçük bundle'lar, daha iyi performans, daha iyi ölçeklenebilirlik ve daha iyi TypeScript / IDE desteği sunar. Bugün yeni bir projeye başlıyorsanız Vue 3'ü öneririz. Şu an itibarıyla Vue 2'yi düşünmeniz için yalnızca birkaç neden vardır:

- IE11'i desteklemeniz gerekiyor. Vue 3 modern JavaScript özelliklerinden yararlanır ve IE11'i desteklemez.

Mevcut bir Vue 2 uygulamasını Vue 3'e geçirmeyi düşünüyorsanız [geçiş rehberine](https://v3-migration.vuejs.org/) başvurun.

## Vue 2 hâlâ destekleniyor mu? {#is-vue-2-still-supported}

Temmuz 2022'de yayımlanan Vue 2.7, Vue 2 serisinin son minör sürümüdür. Vue 2 bakım moduna geçti. Artık Vue 2'ye yeni özellik eklenmeyecek, ancak 2.7'nin yayımlandığı tarihten itibaren 18 ay boyunca kritik hatalar giderilecek ve güvenlik güncellemeleri yayımlanacak. Bu, **Vue 2'nin 31 Aralık 2023'te kullanım ömrünün sonuna (end of life) ulaştığı** anlamına gelir.

Bu sürenin ekosistemin büyük bölümüne Vue 3'e geçmek için bolca zaman tanıyacağına inanıyoruz. Ancak bazı ekiplerin veya projelerin bu süre içinde yeni sürüme geçemeyebileceğini ve yine de güvenlik ve uyumluluk gereksinimlerini karşılamak zorunda olduğunu anlıyoruz. Bu tür ihtiyaçları olan ekiplere Vue 2 için uzatılmış destek sağlamak üzere sektör uzmanlarıyla iş birliği yapıyoruz. Ekibiniz 2023 sonrasında da Vue 2 kullanmayı öngörüyorsa mutlaka önceden plan yapın ve [Vue 2 Uzatılmış LTS](https://v2.vuejs.org/lts/) hakkında daha fazla bilgi edinin.

## Vue hangi lisansı kullanıyor? {#what-license-does-vue-use}

Vue, [MIT Lisansı](https://opensource.org/licenses/MIT) altında yayımlanan özgür ve açık kaynaklı bir projedir.

## Vue hangi tarayıcıları destekliyor? {#what-browsers-does-vue-support}

Vue'nun en son sürümü (3.x) yalnızca [native ES2016 desteği olan tarayıcıları](https://caniuse.com/es2016) destekler. IE11 bunların dışındadır. Vue 3.x, eski tarayıcılarda polyfill ile sağlanamayan ES2016 özelliklerini kullanır. Bu nedenle eski tarayıcıları desteklemeniz gerekiyorsa bunun yerine Vue 2.x kullanmanız gerekir.

## Vue güvenilir mi? {#is-vue-reliable}

Vue olgun ve sahada kendini kanıtlamış bir framework'tür. Dünya genelinde 1,5 milyonu aşkın kullanıcısıyla bugün üretimde en yaygın kullanılan JavaScript framework'lerinden biridir ve npm'den ayda 10 milyona yakın kez indirilir.

Wikimedia Vakfı, NASA, Apple, Google, Microsoft, GitLab, Zoom, Tencent, Weibo, Bilibili ve Kuaishou gibi dünyanın dört bir yanından tanınmış pek çok kuruluş, Vue'yu üretim ortamlarında farklı ölçeklerde kullanır.

## Vue hızlı mı? {#is-vue-fast}

Vue 3, yaygın olarak kullanılan frontend framework'leri arasında en yüksek performansı sunanlardan biridir. Elle optimizasyona gerek kalmadan web uygulamalarındaki çoğu kullanım senaryosunun rahatlıkla üstesinden gelir.

Stres testi (stress test) senaryolarında Vue, [js-framework-benchmark](https://krausest.github.io/js-framework-benchmark/current.html)'ta React ve Angular'ı kayda değer bir farkla geride bırakır. Aynı karşılaştırmada, sanal DOM kullanmayan ve üretimde kullanılabilecek düzeydeki en hızlı framework'lerden bazılarıyla da başa baş gider.

Yukarıdaki gibi sentetik performans testlerinin (synthetic benchmark) özel optimizasyonlarla ham render performansına odaklandığını ve gerçek dünyadaki performans sonuçlarını tam olarak temsil etmeyebileceğini unutmayın. Sayfa yükleme performansıyla daha çok ilgileniyorsanız bu web sitesini [WebPageTest](https://www.webpagetest.org/lighthouse) veya [PageSpeed Insights](https://pagespeed.web.dev/) ile inceleyebilirsiniz. Bu site de Vue ile çalışır. Her sayfa statik site üretimi (SSG) ile önceden render edilir ve ardından tümüyle hydrate edilir. Site, tek sayfalık uygulama (SPA) olarak istemci tarafında gezinme sağlar. Yavaş bir 4G bağlantısında, işlemcinin dört kat yavaşlatıldığı bir Moto G4 emülasyonunda site 100 performans puanı alır.

Vue'nun çalışma zamanı performansını otomatik olarak nasıl optimize ettiğini [Render Mekanizması](/guide/extras/rendering-mechanism) bölümünde, özellikle zorlu koşullarda bir Vue uygulamasını nasıl optimize edebileceğinizi ise [Performans](/guide/best-practices/performance) rehberinde öğrenebilirsiniz.

## Vue hafif mi? {#is-vue-lightweight}

Derleme aracıyla (build tool) çalıştığınızda, kullanmadığınız Vue API'lerinin birçoğu ["tree-shaking"](https://developer.mozilla.org/en-US/docs/Glossary/Tree_shaking) ile bundle'dan çıkarılabilir. Örneğin yerleşik `<Transition>` bileşenini kullanmazsanız bu bileşen üretim bundle'ına dahil edilmez.

Yalnızca en temel API'leri kullanan bir "Merhaba Dünya" Vue uygulamasının başlangıç boyutu, kod küçültme (minification) ve Brotli sıkıştırmasından sonra **16kb** civarındadır. Uygulamanın gerçek boyutu, framework'ün isteğe bağlı özelliklerinden kaçını kullandığınıza bağlıdır. Pek olası olmasa da bir uygulama Vue'nun sunduğu tüm özellikleri kullanırsa toplam çalışma zamanı boyutu **27kb** civarındadır.

Vue'yu derleme aracı olmadan kullandığımızda hem tree-shaking'den yararlanamayız hem de şablon derleyicisini tarayıcıya göndermek zorunda kalırız. Bu, boyutu **41kb** civarına çıkarır. Bu nedenle Vue'yu derleme adımı (build step) olmadan, öncelikle aşamalı geliştirme (progressive enhancement) için kullanıyorsanız bunun yerine [petite-vue](https://github.com/vuejs/petite-vue) (yalnızca **6kb**) kullanmayı düşünün.

Svelte gibi bazı framework'ler, tek bileşenli senaryolarda son derece hafif çıktı üreten bir derleme stratejisi kullanır. Ancak [araştırmamız](https://github.com/yyx990803/vue-svelte-size-analysis), boyut farkının büyük ölçüde uygulamadaki bileşen sayısına bağlı olduğunu gösteriyor. Vue'nun başlangıç boyutu daha büyük olsa da bileşen başına daha az kod üretir. Gerçek dünya senaryolarında bir Vue uygulaması pekâlâ daha hafif olabilir.

## Vue ölçeklenebilir mi? {#does-vue-scale}

Evet. Vue'nun yalnızca basit kullanım senaryolarına uygun olduğu yönündeki yaygın yanılgıya karşın Vue, büyük ölçekli uygulamaların üstesinden gelebilir:

- [Tek Dosyalı Bileşenler](/guide/scaling-up/sfc) (SFC), bir uygulamanın farklı bölümlerini birbirinden bağımsız olarak geliştirebileceğiniz modüler bir geliştirme modeli sunar.

- [Composition API](/guide/reusability/composables), birinci sınıf TypeScript entegrasyonu sağlar ve karmaşık mantığı düzenlemek, bağımsız birimlere ayırmak ve yeniden kullanmak için anlaşılır kalıplar sunar.

- [Kapsamlı araç desteği](/guide/scaling-up/tooling), uygulama büyüdükçe sorunsuz bir geliştirme deneyimi sağlar.

- Vue'yu kullanmaya başlamanın görece kolay olması ve dokümantasyonun kalitesi, yeni geliştiricilerin uyum ve eğitim maliyetlerini düşürür.

## Vue'ya nasıl katkıda bulunurum? {#how-do-i-contribute-to-vue}

İlginiz için teşekkür ederiz! Lütfen [Topluluk Rehberimize](/about/community-guide) göz atın.

## Options API mi yoksa Composition API mi kullanmalıyım? {#should-i-use-options-api-or-composition-api}

Vue'da yeniyseniz iki stilin genel bir karşılaştırmasını [burada](/guide/introduction#which-to-choose) sunuyoruz.

Daha önce Options API kullandıysanız ve şu anda Composition API'yi değerlendiriyorsanız [Composition API SSS sayfasına](/guide/extras/composition-api-faq) göz atın.

## Vue ile JavaScript mi yoksa TypeScript mi kullanmalıyım? {#should-i-use-javascript-or-typescript-with-vue}

Vue'nun kendisi TypeScript ile yazılmıştır ve birinci sınıf TypeScript desteği sunar. Ancak TypeScript kullanıp kullanmama kararını size bırakır.

Vue'ya yeni özellikler eklenirken TypeScript desteği önemli bir ölçüttür. TypeScript göz önünde bulundurularak tasarlanan API'leri, siz TypeScript kullanmasanız bile IDE'lerin ve linter'ların anlaması genellikle daha kolaydır. Herkes kazanır. Vue API'leri ayrıca JavaScript'te ve TypeScript'te mümkün olduğunca aynı şekilde çalışacak biçimde tasarlanır.

TypeScript'e geçerken başlangıçtaki öğrenme güçlüğü ile uzun vadede bakımın kolaylaşması arasında bir ödünleşim söz konusudur. Bakım kolaylığının başlangıçtaki zorluğa değip değmeyeceği ekibinizin deneyimine ve projenizin ölçeğine göre değişebilir. Vue'nun bu karar üzerinde pek etkisi yoktur.

## Vue ile Web Bileşenleri arasında ne gibi farklar var? {#how-does-vue-compare-to-web-components}

Vue geliştirildiğinde tarayıcılar henüz Web Bileşenlerini (Web Components) yerel olarak desteklemiyordu. Vue'nun slot'lar gibi bazı özellikleri tasarlanırken Web Bileşenleri modelinden esinlenildi.

Web Bileşenleri belirtimleri, custom element tanımlamaya odaklandığı için görece düşük düzeylidir. Vue bir framework olarak DOM'u verimli biçimde render etme, tepkisel durum yönetimi (state management), geliştirme araçları, istemci tarafında yönlendirme ve sunucu tarafında render etme (SSR) gibi daha üst düzey konuları da ele alır.

Vue ayrıca native custom element'leri kullanmayı ve bileşenleri native custom element olarak dışa aktarmayı tam olarak destekler. Daha fazla ayrıntı için [Vue ve Web Bileşenleri](/guide/extras/web-components) rehberine göz atın.

<!-- ## TODO How does Vue compare to React? -->

<!-- ## TODO How does Vue compare to Angular? -->
