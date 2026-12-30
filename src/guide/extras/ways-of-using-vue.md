# Vue Kullanım Yolları {#ways-of-using-vue}

Web için her duruma uyan tek bir yaklaşım olmadığına inanıyoruz. Bu nedenle Vue'yu esnek ve kademeli olarak benimsenebilecek şekilde tasarladık. Teknoloji yığınının karmaşıklığı, geliştirici deneyimi ve nihai performans arasında en uygun dengeyi kurmak için Vue'yu kullanım senaryonuza göre farklı şekillerde kullanabilirsiniz.

## Bağımsız Betik {#standalone-script}

Vue'yu derleme adımı (build step) olmadan, bağımsız bir betik dosyası olarak kullanabilirsiniz! HTML'in büyük bölümünü zaten bir backend framework'ü render ediyorsa veya frontend mantığınız derleme adımını gerektirecek kadar karmaşık değilse Vue'yu projenize eklemenin en kısa yolu budur. Bu tür durumlarda Vue'yu jQuery'nin daha bildirimsel (declarative) bir alternatifi olarak düşünebilirsiniz.

Daha önce [petite-vue](https://github.com/vuejs/petite-vue) adında alternatif bir dağıtım da sunuyorduk. Bu dağıtım, mevcut HTML'i aşamalı olarak geliştirmek için özel olarak optimize edilmişti. Ancak petite-vue'nun bakımı artık aktif olarak yapılmıyor. Son sürümü Vue 3.2.27 döneminde yayımlandı.

## Gömülü Web Bileşenleri {#embedded-web-components}

Vue ile [standart Web Bileşenleri oluşturabilirsiniz](/guide/extras/web-components). Bu bileşenler, nasıl render edildiğinden bağımsız olarak her HTML sayfasına gömülebilir. Böylece Vue'yu, bileşenlerin nerede kullanılacağını hiç düşünmeden kullanabilirsiniz. Ortaya çıkan web bileşenlerini eski uygulamalara, statik HTML'e, hatta başka framework'lerle oluşturulmuş uygulamalara gömebilirsiniz.

## Tek Sayfalık Uygulama (SPA) {#single-page-application-spa}

Bazı uygulamalar frontend'de zengin etkileşim, uzun ve çok adımlı oturumlar ve karmaşık durum (state) mantığı gerektirir. Bu tür uygulamalar için en iyi yol, sayfanın tamamını Vue'nun kontrol ettiği bir mimari kullanmaktır. Bu mimaride Vue, veri güncellemelerini ve sayfalar arası gezinmeyi de sayfayı yeniden yüklemeden yönetir. Bu tür uygulamalara genellikle Tek Sayfalık Uygulama (SPA) denir.

Vue, modern SPA'lar oluşturmak için çekirdek kütüphaneler ve harika bir geliştirici deneyimi sağlayan [kapsamlı araç desteği](/guide/scaling-up/tooling) sunar. Bunlardan bazıları şunlardır:

- İstemci tarafı router
- Son derece hızlı derleme araçları zinciri
- IDE desteği
- Tarayıcı devtools'u
- TypeScript entegrasyonları
- Test araçları

SPA'lar genellikle backend'in API uç noktaları sunmasını gerektirir. Ancak Vue'yu [Inertia.js](https://inertiajs.com) gibi çözümlerle birlikte kullanırsanız sunucu merkezli geliştirme modelini korurken SPA'ların avantajlarından da yararlanabilirsiniz.

## Fullstack / SSR {#fullstack-ssr}

SEO'nun ve içeriğin görünme süresinin önemli olduğu uygulamalarda, yalnızca istemci tarafında çalışan SPA'lar sorun yaratır. Çünkü tarayıcı büyük ölçüde boş bir HTML sayfası alır ve herhangi bir şeyi render etmeden önce JavaScript'in yüklenmesini beklemek zorunda kalır.

Vue, bir Vue uygulamasını sunucuda HTML dizelerine "render etmek" için birinci sınıf API'ler sağlar. Böylece sunucu, render edilmiş HTML'i gönderir ve son kullanıcılar daha JavaScript indirilirken içeriği hemen görür. Vue ardından uygulamayı istemci tarafında "hydrate" ederek etkileşimli hâle getirir. Buna [sunucu tarafında render etme (SSR)](/guide/scaling-up/ssr) denir. SSR, [Largest Contentful Paint (LCP)](https://web.dev/lcp/) gibi Core Web Vitals metriklerini büyük ölçüde iyileştirir.

Bu yaklaşımı temel alan daha üst düzey [Vue framework'leri](/guide/quick-start#frameworks) de vardır. Bunlar, fullstack uygulamalar geliştirmek için yerleşik SSR desteği sunar.

## JAMStack / SSG {#jamstack-ssg}

Gereken veriler statikse sunucu tarafında render etme işlemini önceden yapabiliriz. Yani uygulamanın tamamını önceden HTML olarak render edip (pre-render) statik dosyalar hâlinde sunabiliriz. Bu, site performansını artırır. Sayfaları her istekte dinamik olarak render etmemiz gerekmediği için dağıtımı da çok daha basit hâle getirir. Vue, istemcide zengin etkileşim sağlamak için bu tür uygulamaları yine hydrate edebilir. Bu tekniğe genellikle Statik Site Üretimi (SSG) denir. Teknik, [JAMStack](https://jamstack.org/what-is-jamstack/) adıyla da bilinir.

İki tür SSG vardır: tek sayfalı ve çok sayfalı. İkisi de siteyi önceden statik HTML olarak render eder. Aralarındaki fark şudur:

- Tek sayfalı SSG, ilk sayfa yüklendikten sonra sayfayı "hydrate" ederek bir SPA'ya dönüştürür. Bunun için başlangıçta daha fazla JS yüklemek ve hydration maliyetine katlanmak gerekir. Ancak sonraki gezinmeler daha hızlı olur, çünkü sayfanın tamamını yeniden yüklemek yerine içeriğinin yalnızca bir kısmını güncellemek yeterlidir.

- Çok sayfalı SSG, her gezinmede yeni bir sayfa yükler. Avantajı, çok az JS gönderebilmesidir. Sayfa hiç etkileşim gerektirmiyorsa hiç JS göndermeyebilir! [Astro](https://astro.build/) gibi bazı çok sayfalı SSG framework'leri "kısmi hydration" (partial hydration) yöntemini de destekler. Bu yöntemle Vue bileşenlerini kullanarak statik HTML içinde etkileşimli "adalar" oluşturabilirsiniz.

Karmaşık etkileşimlere, uzun ve çok adımlı oturumlara ya da gezinmeler arasında korunan elementlere / duruma ihtiyaç duyuyorsanız tek sayfalı SSG daha uygundur. Aksi hâlde çok sayfalı SSG daha iyi bir seçimdir.

Vue ekibi, [VitePress](https://vitepress.dev/) adlı bir statik site oluşturucu geliştirir. Şu anda okuduğunuz site de VitePress ile çalışır ve VitePress her iki SSG türünü de destekler! Genellikle SSG desteği de sunan diğer [Vue framework'lerine](/guide/quick-start#frameworks) de göz atmayı unutmayın.

## Web'in Ötesi {#beyond-the-web}

Vue öncelikle web uygulamaları oluşturmak için tasarlanmış olsa da kesinlikle tarayıcıyla sınırlı değildir. Vue ile şunları yapabilirsiniz:

- [Electron](https://www.electronjs.org/) veya [Wails](https://wails.io) ile masaüstü uygulamaları geliştirmek
- [Ionic Vue](https://ionicframework.com/docs/vue/overview) ile mobil uygulamalar geliştirmek
- Aynı kod tabanından [Quasar](https://quasar.dev/) veya [Tauri](https://tauri.app) ile masaüstü ve mobil uygulamalar geliştirmek
- [TresJS](https://tresjs.org/) ile 3 boyutlu WebGL deneyimleri oluşturmak
- Vue'nun [Özel Render Edici API'si](/api/custom-renderer) ile özel render ediciler oluşturmak, örneğin [terminal](https://github.com/vue-terminal/vue-termui) için!
