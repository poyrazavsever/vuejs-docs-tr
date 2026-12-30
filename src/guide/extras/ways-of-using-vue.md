# Vue Kullanım Yolları {#ways-of-using-vue}

Web için her duruma uyan tek bir yaklaşım olmadığına inanıyoruz. Bu nedenle Vue, esnek ve kademeli olarak benimsenebilir şekilde tasarlanmıştır. Kullanım senaryonuza bağlı olarak Vue, teknoloji yığınının karmaşıklığı, geliştirici deneyimi ve nihai performans arasında en uygun dengeyi kurmak için farklı şekillerde kullanılabilir.

## Bağımsız Betik {#standalone-script}

Vue, bağımsız bir betik dosyası olarak kullanılabilir ve derleme adımı (build step) gerektirmez! HTML'in büyük bir kısmını render eden bir backend framework'ünüz varsa veya frontend mantığınız derleme adımını gerektirecek kadar karmaşık değilse, Vue'yu projenize eklemenin en kısa yolu budur. Bu tür durumlarda Vue'yu jQuery'nin daha bildirimsel (declarative) bir alternatifi olarak düşünebilirsiniz.

Daha önce, mevcut HTML'i aşamalı olarak geliştirmek için özel olarak optimize edilmiş [petite-vue](https://github.com/vuejs/petite-vue) adında alternatif bir dağıtım sunuyorduk. Ancak, petite-vue artık aktif olarak geliştirilmiyor; son sürümü Vue 3.2.27 döneminde yayınlandı.

## Gömülü Web Bileşenleri {#embedded-web-components}

Vue'yu, nasıl render edildiklerine bakılmaksızın herhangi bir HTML sayfasına gömülebilen [standart Web Bileşenleri oluşturmak](/guide/extras/web-components) için kullanabilirsiniz. Bu seçenek, Vue'yu, bileşenleri kullanan uygulamadan tamamen bağımsız bir şekilde kullanmanıza olanak tanır: ortaya çıkan web bileşenleri eski uygulamalara, statik HTML'e ve hatta diğer framework'lerle oluşturulmuş uygulamalara gömülebilir.

## Tek Sayfalık Uygulama (SPA) {#single-page-application-spa}

Bazı uygulamalar frontend'de zengin etkileşim, çok adımlı oturumlar ve karmaşık durum (state) mantığı gerektirir. Bu tür uygulamaları oluşturmanın en iyi yolu, Vue'nun yalnızca tüm sayfayı kontrol etmekle kalmayıp, aynı zamanda sayfayı yeniden yüklemeye gerek kalmadan veri güncellemelerini ve gezinmeyi de işlediği bir mimari kullanmaktır. Bu tür uygulamalar genellikle Tek Sayfalık Uygulama (SPA) olarak adlandırılır.

Vue, modern SPA'lar oluşturmak için harika bir geliştirici deneyimiyle birlikte çekirdek kütüphaneler ve [kapsamlı araç desteği](/guide/scaling-up/tooling) sunar, bunlara şunlar dahildir:

- İstemci tarafı router
- İnanılmaz hızlı derleme araç zinciri
- IDE desteği
- Tarayıcı devtools'u
- TypeScript entegrasyonları
- Test araçları

SPA'lar genellikle backend'in API uç noktalarını sunmasını gerektirir; ancak sunucu merkezli bir geliştirme modelini korurken SPA avantajlarını elde etmek için Vue'yu [Inertia.js](https://inertiajs.com) gibi çözümlerle de eşleştirebilirsiniz.

## Fullstack / SSR {#fullstack-ssr}

Tamamen istemci tarafı olan SPA'lar, uygulamanın SEO'ya ve içeriğin görünme süresine duyarlı olduğu durumlarda sorunludur. Bunun nedeni, tarayıcının büyük ölçüde boş bir HTML sayfası alması ve herhangi bir şeyi render etmeden önce JavaScript'in yüklenmesini beklemek zorunda kalmasıdır.

Vue, bir Vue uygulamasını sunucuda HTML dizelerine "render etmek" için birinci sınıf API'ler sağlar. Bu, sunucunun önceden render edilmiş HTML'i geri göndermesine olanak tanıyarak son kullanıcıların JavaScript indirilirken içeriği anında görmelerini sağlar. Vue daha sonra uygulamayı istemci tarafında etkileşimli hale getirir, yani "hydrate" eder. Buna [sunucu tarafında render etme (SSR)](/guide/scaling-up/ssr) denir ve [Largest Contentful Paint (LCP)](https://web.dev/lcp/) gibi Core Web Vitals metriklerini büyük ölçüde iyileştirir.

Bu yaklaşım üzerine inşa edilmiş, fullstack uygulamalar geliştirmek için yerleşik SSR desteği sunan daha üst düzey [Vue framework'leri](/guide/quick-start#frameworks) de vardır.

## JAMStack / SSG {#jamstack-ssg}

Gerekli veriler statik ise, sunucu tarafı render işlemi önceden yapılabilir. Bu, uygulamanın tamamını önceden HTML olarak render edip (pre-render) statik dosyalar halinde sunabileceğimiz anlamına gelir. Bu işlem, site performansını artırır ve artık her istekte sayfaları dinamik olarak render etmemize gerek kalmadığından dağıtımı çok daha basit hale getirir. Vue, istemcide zengin bir etkileşim sağlamak için bu tür uygulamaları yine hydrate edebilir. Bu teknik genellikle statik site üretimi (SSG) olarak adlandırılır ve [JAMStack](https://jamstack.org/what-is-jamstack/) olarak da bilinir.

İki tür SSG vardır: tek sayfalı ve çok sayfalı. Her iki tür de siteyi statik HTML'e önceden render eder, fark şudur:

- İlk sayfa yüklendikten sonra, tek sayfalı bir SSG sayfayı "hydrate" ederek bir SPA'ya dönüştürür. Bu, başlangıçta daha fazla JS yükü ve hydration maliyeti gerektirir, ancak sayfayı tamamen yeniden yüklemek yerine yalnızca sayfa içeriğini kısmen güncellemesi gerektiğinden sonraki gezinmeler daha hızlı olacaktır.

- Çok sayfalı bir SSG, her gezinmede yeni bir sayfa yükler. Avantajı, sayfa herhangi bir etkileşim gerektirmiyorsa çok az JS gönderebilmesi veya hiç JS göndermemesidir! [Astro](https://astro.build/) gibi bazı çok sayfalı SSG framework'leri, statik HTML içinde etkileşimli "adalar" oluşturmak için Vue bileşenlerini kullanmanıza olanak tanıyan "kısmi hydration" (partial hydration) yöntemini de destekler.

Karmaşık etkileşimler, çok adımlı oturumlar veya gezinmeler arasında korunan öğeler / durum bekliyorsanız tek sayfalı SSG'ler daha uygundur. Aksi takdirde, çok sayfalı SSG daha iyi bir seçim olacaktır.

Vue ekibi, şu anda okuduğunuz bu web sitesinin de altyapısı olan [VitePress](https://vitepress.dev/) adlı statik site oluşturucuyu geliştirir ve VitePress her iki SSG türünü de destekler! Ayrıca genellikle SSG desteği de sunan diğer [Vue framework'lerine](/guide/quick-start#frameworks) göz atın.

## Web'in Ötesi {#beyond-the-web}

Vue, öncelikli olarak web uygulamaları oluşturmak için tasarlanmış olsa da, yalnızca tarayıcıyla sınırlı değildir. Şunları yapabilirsiniz:

- [Electron](https://www.electronjs.org/) veya [Wails](https://wails.io) ile masaüstü uygulamaları geliştirmek
- [Ionic Vue](https://ionicframework.com/docs/vue/overview) ile mobil uygulamalar geliştirmek
- Aynı kod tabanından [Quasar](https://quasar.dev/) veya [Tauri](https://tauri.app) ile masaüstü ve mobil uygulamalar geliştirmek
- [TresJS](https://tresjs.org/) ile 3 boyutlu WebGL deneyimleri oluşturmak
- Vue'nun [Özel Render Edici API'si](/api/custom-renderer) ile [terminal](https://github.com/vue-terminal/vue-termui) için olanlar gibi özel render ediciler oluşturmak!
