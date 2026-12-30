# Güvenlik {#security}

## Güvenlik Açıklarını Bildirme {#reporting-vulnerabilities}

Bir güvenlik açığı (vulnerability) bildirildiğinde bu açık hemen en öncelikli konumuz olur. Tam zamanlı çalışan katkıcılarımızdan biri diğer tüm işlerini bırakıp açığı gidermeye odaklanır. Bir güvenlik açığını bildirmek için lütfen [security@vuejs.org](mailto:security@vuejs.org) adresine e-posta gönderin.

Yeni güvenlik açıkları nadiren keşfedilse de uygulamanızın olabildiğince güvenli kalması için Vue'nun ve onu tamamlayan resmî kütüphanelerin her zaman en güncel sürümlerini kullanmanızı öneririz.

## Birinci Kural: Güvenilmeyen Şablonları Asla Kullanmayın {#rule-no-1-never-use-non-trusted-templates}

Vue kullanırken uymanız gereken en temel güvenlik kuralı, **güvenilmeyen içeriği bileşen şablonunuz olarak asla kullanmamaktır**. Böyle bir içerik kullanmak, uygulamanızda herhangi bir JavaScript kodunun çalıştırılmasına izin vermekle eşdeğerdir. Daha da kötüsü, kod sunucu tarafında render etme (SSR) sırasında çalıştırılırsa sunucunun güvenliği ihlal edilebilir. Aşağıdaki örnek böyle bir kullanımı gösterir.

```js
Vue.createApp({
  template: `<div>` + userProvidedString + `</div>` // BUNU ASLA YAPMAYIN
}).mount('#app')
```

Vue şablonları JavaScript'e derlenir ve şablonlardaki ifadeler render işleminin bir parçası olarak çalıştırılır. İfadeler belirli bir render bağlamında (rendering context) değerlendirilir. Ancak kodun çalışabileceği global ortamlar o kadar karmaşıktır ki Vue gibi bir framework'ün kötü amaçlı kodların çalıştırılmasını tamamen önlemesi pratikte çok yüksek bir performans maliyeti doğurur. Bu tür sorunların tümüyle önüne geçmenin en doğrudan yolu, Vue şablonlarınızın içeriğinin her zaman güvenilir ve bütünüyle sizin kontrolünüzde olmasını sağlamaktır.

## Vue Sizi Nasıl Korur? {#what-vue-does-to-protect-you}

### HTML İçeriği {#html-content}

Vue, hem şablonlarda hem de render fonksiyonlarında (render function) içeriği otomatik olarak kaçış dizileriyle kodlar (escaping). Aşağıdaki şablonu ele alalım.

```vue-html
<h1>{{ userProvidedString }}</h1>
```

`userProvidedString` aşağıdaki değeri içeriyorsa

```js
'<script>alert("hi")</script>'
```

Vue bu değeri kaçış dizileriyle kodlayarak aşağıdaki HTML'i üretir.

```vue-html
&lt;script&gt;alert(&quot;hi&quot;)&lt;/script&gt;
```

Böylece betik enjeksiyonu (script injection) engellenir. Vue bu işlem için `textContent` gibi tarayıcının yerleşik API'lerini kullanır. Dolayısıyla burada bir güvenlik açığı ancak tarayıcının kendisinde bir açık varsa ortaya çıkabilir.

### Nitelik Bağlamaları {#attribute-bindings}

Vue benzer şekilde dinamik nitelik bağlamalarının değerlerini de otomatik olarak kaçış dizileriyle kodlar. Aşağıdaki şablonu ele alalım.

```vue-html
<h1 :title="userProvidedString">
  hello
</h1>
```

`userProvidedString` aşağıdaki değeri içeriyorsa

```js
'" onclick="alert(\'hi\')'
```

Vue bu değeri kaçış dizileriyle kodlayarak aşağıdaki HTML'i üretir.

```vue-html
&quot; onclick=&quot;alert('hi')
```

Böylece saldırganın `title` niteliğini kapatıp istediği HTML kodunu eklemesi engellenir. Vue bu işlem için `setAttribute` gibi tarayıcının yerleşik API'lerini kullanır. Dolayısıyla burada bir güvenlik açığı ancak tarayıcının kendisinde bir açık varsa ortaya çıkabilir.

## Olası Tehlikeler {#potential-dangers}

Bir web uygulamasında, kullanıcının sağladığı içeriğin arındırma (sanitization) işleminden geçirilmeden HTML, CSS veya JavaScript olarak çalıştırılmasına izin vermek tehlikeli olabilir. Bu nedenle mümkün olan her durumda bundan kaçınmalısınız. Yine de kimi durumlarda bir miktar risk kabul edilebilir.

Örneğin CodePen ve JSFiddle gibi hizmetler, kullanıcıların sağladığı içeriğin çalıştırılmasına izin verir. Bu hizmetlerde içeriğin çalıştırılması beklenir ve içerik bir ölçüde yalıtılmış iframe'lerde (sandboxed iframe) çalıştırılır. Önemli bir özellik doğası gereği bir ölçüde güvenlik açığı yaratıyorsa özelliğin önemini bu açığın yol açabileceği en kötü senaryolarla birlikte değerlendirmek ekibinize düşer.

### HTML Enjeksiyonu {#html-injection}

Yukarıda gördüğünüz gibi Vue, HTML içeriğini otomatik olarak kaçış dizileriyle kodlayarak uygulamanıza yanlışlıkla çalıştırılabilir HTML enjekte etmenizi engeller. Ancak **HTML'in güvenli olduğunu bildiğiniz durumlarda** HTML içeriğini aşağıdaki yollarla açıkça render edebilirsiniz.

- Şablon kullanarak

  ```vue-html
  <div v-html="userProvidedHtml"></div>
  ```

- Render fonksiyonu kullanarak

  ```js
  h('div', {
    innerHTML: this.userProvidedHtml
  })
  ```

- JSX ile bir render fonksiyonu kullanarak

  ```jsx
  <div innerHTML={this.userProvidedHtml}></div>
  ```

:::warning
Kullanıcının sağladığı HTML, yalıtılmış bir iframe'de veya uygulamanın yalnızca içeriği yazan kullanıcının o içerikten etkilenebileceği bir bölümünde değilse asla %100 güvenli sayılamaz. Kullanıcıların kendi Vue şablonlarını yazmalarına izin vermek de benzer tehlikeler doğurur.
:::

### URL Enjeksiyonu {#url-injection}

Aşağıdaki gibi bir URL bağlamasını ele alalım.

```vue-html
<a :href="userProvidedUrl">
  click me
</a>
```

URL, `javascript:` kullanılarak JavaScript çalıştırılmasını önleyecek biçimde "arındırılmadıysa" bir güvenlik sorunu ortaya çıkabilir. [sanitize-url](https://www.npmjs.com/package/@braintree/sanitize-url) gibi kütüphaneler bu konuda yardımcı olur. Ancak URL'yi frontend'de arındırıyorsanız zaten bir güvenlik sorununuz var demektir. **Backend'iniz, kullanıcıların sağladığı URL'leri veritabanına kaydetmeden önce her zaman arındırmalıdır.** Böylece yerel mobil uygulamalar da dahil olmak üzere API'nize bağlanan _her_ istemci için bu sorun önlenir. Ayrıca Vue'nun, arındırılmış URL'lerin bile güvenli hedeflere yöneldiğini garanti etmenize yardımcı olamayacağını unutmayın.

### Stil Enjeksiyonu {#style-injection}

Aşağıdaki örneği ele alalım.

```vue-html
<a
  :href="sanitizedUrl"
  :style="userProvidedStyles"
>
  click me
</a>
```

`sanitizedUrl` değerinin arındırıldığını, dolayısıyla JavaScript kodu içermediğinden ve gerçek bir URL olduğundan emin olduğumuzu varsayalım. Kötü niyetli kullanıcılar yine de `userProvidedStyles` üzerinden CSS kullanarak tıklama kaçırma (clickjacking) saldırısı düzenleyebilir. Örneğin bağlantıyı "Oturum aç" düğmesinin üzerinde duran saydam bir kutu olarak biçimlendirebilirler. `https://user-controlled-website.com/` uygulamanızın oturum açma sayfasına benzeyecek biçimde hazırlanmışsa bir kullanıcının gerçek oturum açma bilgilerini ele geçirmiş olabilirler.

Kullanıcının bir `<style>` elementinin içeriğini belirlemesine izin verirseniz tüm sayfayı dilediği gibi biçimlendirebilir. Bunun daha da büyük bir güvenlik açığı yaratacağını tahmin edebilirsiniz. Bu nedenle Vue, aşağıdaki gibi stil etiketlerinin şablon içinde render edilmesini engeller.

```vue-html
<style>{{ userProvidedStyles }}</style>
```

Kullanıcılarınızı tıklama kaçırma saldırılarından tamamen korumak için CSS üzerinde tam denetimi yalnızca yalıtılmış bir iframe içinde vermenizi öneririz. Kullanıcılara stil bağlamasıyla denetim vermeyi seçerseniz [nesne söz dizimini](/guide/essentials/class-and-style#binding-to-objects-1) kullanmanızı öneririz. Aşağıdaki örnekte olduğu gibi, kullanıcıların yalnızca değiştirmelerinde sakınca olmayan belirli özelliklere değer atamalarına izin vermenizi öneririz.

```vue-html
<a
  :href="sanitizedUrl"
  :style="{
    color: userProvidedColor,
    background: userProvidedBackground
  }"
>
  click me
</a>
```

### JavaScript Enjeksiyonu {#javascript-injection}

Şablonlar ve render fonksiyonları asla yan etki (side effect) oluşturmamalıdır. Bu nedenle Vue ile bir `<script>` elementi render etmekten kesinlikle kaçınmanızı öneririz. Ancak çalışma zamanında JavaScript olarak değerlendirilecek dizeler (string) uygulamaya başka yollarla da dahil edilebilir.

Her HTML elementinin `onclick`, `onfocus` ve `onmouseenter` gibi, değer olarak JavaScript kodu içeren dizeleri kabul eden nitelikleri vardır. Kullanıcının sağladığı JavaScript'i bu olay niteliklerinden herhangi birine bağlamak güvenlik riski doğurabilir. Bu nedenle bundan kaçınmalısınız.

:::warning
Kullanıcının sağladığı JavaScript, yalıtılmış bir iframe'de veya uygulamanın yalnızca içeriği yazan kullanıcının o içerikten etkilenebileceği bir bölümünde değilse asla %100 güvenli sayılamaz.
:::

Zaman zaman Vue şablonlarında siteler arası betik çalıştırmanın (XSS) nasıl mümkün olduğunu gösteren güvenlik açığı bildirimleri alıyoruz. Genellikle bu durumları gerçek birer güvenlik açığı olarak değerlendirmiyoruz. Çünkü geliştiricileri XSS'e olanak tanıyan aşağıdaki iki senaryodan korumanın pratik bir yolu yoktur.

1. Geliştirici, Vue'dan kullanıcının sağladığı arındırılmamış içeriği bir Vue şablonu olarak render etmesini açıkça ister. Bu, doğası gereği güvenli değildir ve Vue'nun içeriğin kaynağını bilmesinin bir yolu yoktur.

2. Geliştirici Vue'yu, kullanıcıların sağladığı ve sunucuda render edilmiş içeriğin de yer aldığı HTML sayfasının tamamına mount eder. Bu, temelde \#1'dekiyle aynı sorundur, ancak geliştiriciler bazen bunu fark etmeden yapabilir. Saldırgan, düz HTML olarak güvenli olsa da Vue şablonu olarak güvenli olmayan bir HTML sağladığında güvenlik açıkları ortaya çıkabilir. En iyi uygulama, **kullanıcıların sağladığı ve sunucuda render edilmiş içerik barındırabilecek düğümlere Vue'yu asla mount etmemektir**.

## En İyi Uygulamalar {#best-practices}

Genel kural olarak, kullanıcının sağladığı içeriğin arındırılmadan HTML, JavaScript, hatta CSS olarak çalıştırılmasına izin verirseniz saldırılara açık hâle gelebilirsiniz. Bu tavsiye Vue'yla, başka bir framework'le ve hatta framework kullanmadan geliştirdiğiniz uygulamalar için de geçerlidir.

[Olası Tehlikeler](#potential-dangers) bölümündeki önerilere ek olarak aşağıdaki kaynakları da incelemenizi öneririz.

- [HTML5 Güvenliği Hızlı Başvuru Kılavuzu](https://html5sec.org/)
- [OWASP'ın Siteler Arası Betik Çalıştırmayı Önleme Hızlı Başvuru Kılavuzu](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)

Bağımlılıklarınızdan herhangi biri üçüncü taraf bileşenler içeriyorsa veya DOM'a neyin render edildiğini başka bir biçimde etkiliyorsa öğrendiklerinizden yararlanarak bu bağımlılıkların kaynak kodunda tehlike yaratabilecek örüntüler olup olmadığını da kontrol edin.

## Backend ile Koordinasyon {#backend-coordination}

Siteler arası istek sahteciliği (CSRF/XSRF) ve siteler arası betik dahil etme (XSSI) gibi HTTP güvenlik açıkları öncelikle backend'de ele alınır. Bu nedenle bu açıklar Vue'nun sorumluluk alanı dışındadır. Yine de backend ekibinizle görüşüp API'leriyle en iyi nasıl etkileşim kuracağınızı öğrenmeniz yerinde olur. Örneğin form gönderirken CSRF belirteçlerini (CSRF token) de gönderebilirsiniz.

## Sunucu Tarafında Render Etme {#server-side-rendering-ssr}

SSR kullanırken dikkat edilmesi gereken ek güvenlik konuları vardır. Güvenlik açıklarından kaçınmak için [Sunucu Tarafında Render Etme](/guide/scaling-up/ssr) dokümantasyonumuzun çeşitli bölümlerinde açıklanan en iyi uygulamaları izlediğinizden emin olun.
