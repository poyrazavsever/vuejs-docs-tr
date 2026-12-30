# Erişilebilirlik {#accessibility}

Web erişilebilirliği (accessibility), a11y olarak da bilinir ve herkesin kullanabileceği web siteleri oluşturmayı ifade eder. Buna engelli kullanıcılar, bağlantısı yavaş olanlar, eski veya arızalı donanım kullananlar ve elverişsiz bir ortamda bulunanlar da dahildir. Örneğin bir videoya altyazı eklemek hem sağır veya işitme güçlüğü çeken kullanıcılara hem de gürültülü bir ortamda telefonlarının sesini duyamayanlara yardımcı olur. Benzer şekilde, metnin kontrastını yeterince yüksek tutmak hem az gören kullanıcılara hem de parlak güneş ışığında telefonunu kullanmaya çalışanlara yardımcı olur.

Başlamaya hazırsınız ama nereden başlayacağınızı bilmiyor musunuz?

[World Wide Web Konsorsiyumunun (W3C)](https://www.w3.org/) hazırladığı [Web Erişilebilirliğini Planlama ve Yönetme Rehberi'ne](https://www.w3.org/WAI/planning-and-managing/) göz atın.

## Atlama Bağlantısı {#skip-link}

Kullanıcıların birden çok web sayfasında tekrarlanan içeriği atlayabilmesi için her sayfanın başına doğrudan ana içerik alanına götüren bir atlama bağlantısı (skip link) eklemelisiniz.

Bu bağlantıyı genellikle `App.vue` dosyasının en üstüne eklersiniz. Böylece bağlantı tüm sayfalarınızda odaklanılabilen ilk element olur:

```vue-html
<span ref="backToTop" tabindex="-1" />
<ul class="skip-links">
  <li>
    <a href="#main" ref="skipLink" class="skip-link">Ana içeriğe geç</a>
  </li>
</ul>
```

Bağlantının yalnızca odak aldığında görünmesi için aşağıdaki stili ekleyebilirsiniz:

```css
.skip-links {
  list-style: none;
}
.skip-link {
  white-space: nowrap;
  margin: 1em auto;
  top: 0;
  position: fixed;
  left: 50%;
  margin-left: -72px;
  opacity: 0;
}
.skip-link:focus {
  opacity: 1;
  background-color: white;
  padding: 0.5em;
  border: 1px solid black;
}
```

Kullanıcı rota değiştirdiğinde odağı sayfanın en başına, atlama bağlantısının hemen önüne geri getirin. `vue-router` kullanıyorsanız bunu `backToTop` şablon ref'inin (template ref) `focus()` metodunu çağırarak yapabilirsiniz:

<div class="options-api">

```vue
<script>
export default {
  watch: {
    $route() {
      this.$refs.backToTop.focus()
    }
  }
}
</script>
```

</div>
<div class="composition-api">

```vue
<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const backToTop = ref()

watch(
  () => route.path,
  () => {
    backToTop.value.focus()
  }
)
</script>
```

</div>

[Ana içeriğe atlama bağlantısıyla ilgili dokümantasyonu okuyun](https://www.w3.org/WAI/WCAG21/Techniques/general/G1.html)

## İçerik Yapısı {#content-structure}

Erişilebilirlik açısından en önemli noktalardan biri, tasarımın erişilebilir bir uygulama geliştirmeye elverişli olmasıdır. Tasarımda renk kontrastını (color contrast), yazı tipi seçimini, metin boyutlarını, dili ve uygulamadaki içeriğin nasıl düzenlendiğini göz önünde bulundurmalısınız.

### Başlıklar {#headings}

Kullanıcılar başlıklar aracılığıyla uygulama içinde gezinebilir. Uygulamanızın her bölümünde açıklayıcı bir başlık kullanırsanız kullanıcılar o bölümde ne bulacaklarını daha rahat tahmin eder. Başlıklarda erişilebilirlik için şu uygulamalar önerilir:

- Başlıkları `<h1>`'den `<h6>`'ya doğru seviyelerine göre iç içe yerleştirin
- Bir bölüm içinde başlık seviyesi atlamayın
- Başlık görünümü vermek için metni biçimlendirmek yerine başlık etiketlerini kullanın

[Başlıklar hakkında daha fazla bilgi edinin](https://www.w3.org/TR/UNDERSTANDING-WCAG20/navigation-mechanisms-descriptive.html)

```vue-html
<main role="main" aria-labelledby="main-title">
  <h1 id="main-title">Ana başlık</h1>
  <section aria-labelledby="section-title-1">
    <h2 id="section-title-1"> Bölüm Başlığı </h2>
    <h3>Bölüm Alt Başlığı</h3>
    <!-- İçerik -->
  </section>
  <section aria-labelledby="section-title-2">
    <h2 id="section-title-2"> Bölüm Başlığı </h2>
    <h3>Bölüm Alt Başlığı</h3>
    <!-- İçerik -->
    <h3>Bölüm Alt Başlığı</h3>
    <!-- İçerik -->
  </section>
</main>
```

### Yer İşaretleri {#landmarks}

[Yer işaretleri](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/landmark_role), uygulamanın bölümlerine program aracılığıyla erişim sağlar. Yardımcı teknoloji (assistive technology) kullanan kişiler, yer işaretleri (landmark) sayesinde uygulamanın her bölümüne gidebilir ve içeriği atlayabilir. Bunun için [ARIA rollerinden](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles) yararlanabilirsiniz.

| HTML            | ARIA Rolü            | Yer İşaretinin Amacı                                                                                             |
| --------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| header          | role="banner"        | Ana başlık, yani sayfanın başlığı                                                                                |
| nav             | role="navigation"    | Belgede veya ilgili belgelerde gezinmek için kullanılabilecek bağlantılar                                        |
| main            | role="main"          | Belgenin ana veya merkezi içeriği.                                                                               |
| footer          | role="contentinfo"   | Üst belgeye ilişkin dipnotlar, telif hakkı bilgileri ve gizlilik bildirimine giden bağlantılar                    |
| aside           | role="complementary" | Ana içeriği destekleyen, ondan ayrı ve kendi başına anlamlı içerik                                               |
| search          | role="search"        | Uygulamanın arama işlevini içeren bölüm                                                                          |
| form            | role="form"          | Formla ilişkili elementlerin bütünü                                                                              |
| section         | role="region"        | Kullanıcıları ilgilendiren ve büyük olasılıkla gitmek isteyecekleri içerik. Bu elemente bir etiket vermek gerekir. |

[Yer işaretleri hakkında daha fazla bilgi edinin](https://www.w3.org/TR/wai-aria-1.2/#landmark_roles)

## Anlamsal Formlar {#semantic-forms}

Form oluştururken `<form>`, `<label>`, `<input>`, `<textarea>` ve `<button>` elementlerini kullanabilirsiniz.

Etiketler genellikle form alanlarının üstüne veya soluna yerleştirilir:

```vue-html
<form action="/dataCollectionLocation" method="post" autocomplete="on">
  <div v-for="item in formItems" :key="item.id" class="form-item">
    <label :for="item.id">{{ item.label }}: </label>
    <input
      :type="item.type"
      :id="item.id"
      :name="item.id"
      v-model="item.value"
    />
  </div>
  <button type="submit">Gönder</button>
</form>
```

Form elementine `autocomplete='on'` eklediğinizde bu ayar formunuzdaki tüm giriş alanlarına uygulanır. Ayrıca her giriş alanı için [`autocomplete` niteliğine farklı bir değer](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) verebilirsiniz.

### Etiketler {#labels}

Her form denetiminin (form control) amacını açıklayan bir etiket ekleyin. `for` ve `id` niteliklerini eşleştirerek etiketi denetime bağlayın:

```vue-html
<label for="name">Name: </label>
<input type="text" name="name" id="name" v-model="name" />
```

Bu elementi Chrome DevTools'ta inceleyip Elements sekmesinin içindeki Accessibility sekmesini açarsanız giriş alanının adını etiketten nasıl aldığını görebilirsiniz:

![Chrome Geliştirici Araçları, giriş alanının etiketten aldığı erişilebilir adı gösteriyor](./images/AccessibleLabelChromeDevTools.png)

:::warning Uyarı:
Giriş alanlarını aşağıdaki gibi sarmalayan etiketler görmüş olabilirsiniz:

```vue-html
<label>
  Name:
  <input type="text" name="name" id="name" v-model="name" />
</label>
```

Ancak etiketin `for` değerini giriş alanının kimliğiyle eşleştirerek bu ilişkiyi açıkça belirttiğinizde yardımcı teknolojiler etiketi daha iyi destekler.
:::

#### `aria-label` {#aria-label}

Giriş alanına [`aria-label`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-label) ile de erişilebilir bir ad (accessible name) verebilirsiniz.

```vue-html
<label for="name">Name: </label>
<input
  type="text"
  name="name"
  id="name"
  v-model="name"
  :aria-label="nameLabel"
/>
```

Erişilebilir adın nasıl değiştiğini görmek için bu elementi Chrome DevTools'ta inceleyebilirsiniz:

![Chrome Geliştirici Araçları, giriş alanının aria-label niteliğinden aldığı erişilebilir adı gösteriyor](./images/AccessibleARIAlabelDevTools.png)

#### `aria-labelledby` {#aria-labelledby}

[`aria-labelledby`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-labelledby) ile `aria-label` benzer şekilde kullanılır. Aralarındaki fark, etiket metni ekranda görünüyorsa `aria-labelledby` kullanılmasıdır. Bu nitelikle giriş alanını diğer elementlere `id` değerleri üzerinden bağlayabilirsiniz. Birden fazla `id` değeri belirtebilirsiniz:

```vue-html
<form
  class="demo"
  action="/dataCollectionLocation"
  method="post"
  autocomplete="on"
>
  <h1 id="billing">Billing</h1>
  <div class="form-item">
    <label for="name">Name: </label>
    <input
      type="text"
      name="name"
      id="name"
      v-model="name"
      aria-labelledby="billing name"
    />
  </div>
  <button type="submit">Gönder</button>
</form>
```

![Chrome Geliştirici Araçları, giriş alanının aria-labelledby niteliğinden aldığı erişilebilir adı gösteriyor](./images/AccessibleARIAlabelledbyDevTools.png)

Bu kalıbı yeniden kullanılabilir bir bileşende uygularken kimlikleri doğrudan
koda yazmak yerine [`useId()`](/api/composition-api-helpers.html#useid) ile oluşturun.
Böylece görünür metni form denetimine bağlarken her bileşen örneğinin (instance)
`id` değerlerini benzersiz tutarsınız:

```vue
<script setup>
import { useId } from 'vue'

const sectionId = useId()
const nameId = useId()
</script>

<template>
  <section class="form-section">
    <h2 :id="sectionId">Billing</h2>

    <label :id="nameId" :for="`${nameId}-input`">Name: </label>
    <input
      :id="`${nameId}-input`"
      type="text"
      name="name"
      :aria-labelledby="`${sectionId} ${nameId}`"
    />
  </section>
</template>
```

#### `aria-describedby` {#aria-describedby}

[aria-describedby](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-describedby) niteliği `aria-labelledby` ile aynı şekilde kullanılır. Farkı, kullanıcının ihtiyaç duyabileceği ek bilgileri içeren bir açıklama sağlamasıdır. Bu nitelikle herhangi bir giriş alanına girilecek değerin hangi ölçütleri karşılaması gerektiğini açıklayabilirsiniz:

```vue-html
<form
  class="demo"
  action="/dataCollectionLocation"
  method="post"
  autocomplete="on"
>
  <h1 id="billing">Billing</h1>
  <div class="form-item">
    <label for="name">Full Name: </label>
    <input
      type="text"
      name="name"
      id="name"
      v-model="name"
      aria-labelledby="billing name"
      aria-describedby="nameDescription"
    />
    <p id="nameDescription">Please provide first and last name.</p>
  </div>
  <button type="submit">Gönder</button>
</form>
```

Chrome DevTools'ta inceleme yaparak açıklamayı görebilirsiniz:

![Chrome Geliştirici Araçları, giriş alanının aria-labelledby ile aldığı erişilebilir adı ve aria-describedby ile aldığı açıklamayı gösteriyor](./images/AccessibleARIAdescribedby.png)

### Yer Tutucu {#placeholder}

Yer tutucular (placeholder) pek çok kullanıcının kafasını karıştırabilir. Bunları kullanmaktan kaçının.

Yer tutucularla ilgili sorunlardan biri, varsayılan olarak [renk kontrastı ölçütlerini](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) karşılamamalarıdır. Renk kontrastını düzelttiğinizde ise yer tutucu, giriş alanına önceden girilmiş veri gibi görünür. Aşağıdaki örnekte renk kontrastı ölçütlerini karşılayan "Last Name" yer tutucusunun önceden girilmiş veri gibi göründüğünü görebilirsiniz:

![Erişilebilir yer tutucu](./images/AccessiblePlaceholder.png)

```vue-html
<form
  class="demo"
  action="/dataCollectionLocation"
  method="post"
  autocomplete="on"
>
  <div v-for="item in formItems" :key="item.id" class="form-item">
    <label :for="item.id">{{ item.label }}: </label>
    <input
      type="text"
      :id="item.id"
      :name="item.id"
      v-model="item.value"
      :placeholder="item.placeholder"
    />
  </div>
  <button type="submit">Gönder</button>
</form>
```

```css
/* https://www.w3schools.com/howto/howto_css_placeholder.asp */

#lastName::placeholder {
  /* Chrome, Firefox, Opera, Safari 10.1+ */
  color: black;
  opacity: 1; /* Firefox */
}

#lastName:-ms-input-placeholder {
  /* Internet Explorer 10-11 */
  color: black;
}

#lastName::-ms-input-placeholder {
  /* Microsoft Edge */
  color: black;
}
```

Kullanıcının formları doldurmak için ihtiyaç duyduğu tüm bilgileri giriş alanlarının dışında vermek en iyisidir.

### Talimatlar {#instructions}

Giriş alanlarına talimat eklerken her talimatı ilgili alana doğru şekilde bağladığınızdan emin olun.
Ek talimatlar verebilir ve [`aria-labelledby`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-labelledby) niteliğinde birden çok kimlik belirterek bu talimatları giriş alanına bağlayabilirsiniz. Böylece tasarımda daha fazla esneklik kazanırsınız.

```vue-html
<fieldset>
  <legend>aria-labelledby kullanımı</legend>
  <label id="date-label" for="date">Bugünün Tarihi: </label>
  <input
    type="date"
    name="date"
    id="date"
    aria-labelledby="date-label date-instructions"
  />
  <p id="date-instructions">AA/GG/YYYY</p>
</fieldset>
```

Talimatları giriş alanına [`aria-describedby`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-describedby) ile de bağlayabilirsiniz:

```vue-html
<fieldset>
  <legend>aria-describedby kullanımı</legend>
  <label id="dob" for="dob">Doğum Tarihi: </label>
  <input type="date" name="dob" id="dob" aria-describedby="dob-instructions" />
  <p id="dob-instructions">AA/GG/YYYY</p>
</fieldset>
```

### İçeriği Gizleme {#hiding-content}

Giriş alanının erişilebilir bir adı olsa bile etiketi görsel olarak gizlemek genellikle önerilmez. Ancak giriş alanının işlevi çevresindeki içerikten anlaşılabiliyorsa görünür etiketi gizleyebiliriz.

Şu arama alanına bakalım:

```vue-html
<form role="search">
  <label for="search" class="hidden-visually">Arama: </label>
  <input type="text" name="search" id="search" v-model="search" />
  <button type="submit">Arama</button>
</form>
```

Etiketi gizleyebiliriz çünkü arama düğmesi, ekranı görebilen kullanıcıların giriş alanının amacını anlamasına yardımcı olur.

CSS ile elementleri görsel olarak gizleyip yardımcı teknolojiler için erişilebilir tutabiliriz:

```css
.hidden-visually {
  position: absolute;
  overflow: hidden;
  white-space: nowrap;
  margin: 0;
  padding: 0;
  height: 1px;
  width: 1px;
  clip: rect(0 0 0 0);
  clip-path: inset(100%);
}
```

#### `aria-hidden="true"` {#aria-hidden-true}

`aria-hidden="true"` eklemek elementi yardımcı teknolojilerden gizler, ancak element diğer kullanıcılar için görünür kalır. Bu niteliği odaklanılabilen elementlerde kullanmayın. Kullanımını dekoratif, tekrarlanan veya ekran dışındaki içerikle sınırlayın.

```vue-html
<p>Bu metin ekran okuyuculardan gizlenmez.</p>
<p aria-hidden="true">Bu metin ekran okuyuculardan gizlenir.</p>
```

### Düğmeler {#buttons}

Form içinde düğme kullanırken formun gönderilmesini önlemek için düğmenin türünü belirtmeniz gerekir.
Düğme oluşturmak için bir giriş elementi de kullanabilirsiniz:

```vue-html
<form action="/dataCollectionLocation" method="post" autocomplete="on">
  <!-- Düğmeler -->
  <button type="button">İptal</button>
  <button type="submit">Gönder</button>

  <!-- Giriş elementleriyle oluşturulan düğmeler -->
  <input type="button" value="Cancel" />
  <input type="submit" value="Submit" />
</form>
```

### İşlevsel Görseller {#functional-images}

İşlevsel görseller (functional image) oluşturmak için bu tekniği kullanabilirsiniz.

- Giriş alanları

  - Bu görseller formlarda gönderme düğmesi işlevi görür

  ```vue-html
  <form role="search">
    <label for="search" class="hidden-visually">Arama: </label>
    <input type="text" name="search" id="search" v-model="search" />
    <input
      type="image"
      class="btnImg"
      src="https://img.icons8.com/search"
      alt="Search"
    />
  </form>
  ```

- Simgeler

```vue-html
<form role="search">
  <label for="searchIcon" class="hidden-visually">Arama: </label>
  <input type="text" name="searchIcon" id="searchIcon" v-model="searchIcon" />
  <button type="submit">
    <i class="fas fa-search" aria-hidden="true"></i>
    <span class="hidden-visually">Arama</span>
  </button>
</form>
```

## Standartlar {#standards}

World Wide Web Konsorsiyumunun (W3C) Web Erişilebilirliği Girişimi (WAI), farklı bileşenlere yönelik web erişilebilirliği standartları geliştirir:

- [Kullanıcı Aracısı Erişilebilirlik Yönergeleri (UAAG)](https://www.w3.org/WAI/standards-guidelines/uaag/)
  - Web tarayıcılarını, medya oynatıcılarını ve yardımcı teknolojilerin bazı yönlerini kapsar
- [İçerik Oluşturma Aracı Erişilebilirlik Yönergeleri (ATAG)](https://www.w3.org/WAI/standards-guidelines/atag/)
  - İçerik oluşturma araçlarını kapsar
- [Web İçeriği Erişilebilirlik Yönergeleri (WCAG)](https://www.w3.org/WAI/standards-guidelines/wcag/)
  - Web içeriğini kapsar. Geliştiriciler, içerik oluşturma araçları ve erişilebilirlik değerlendirme araçları bu yönergeleri kullanır

### Web İçeriği Erişilebilirlik Yönergeleri (WCAG) {#web-content-accessibility-guidelines-wcag}

[WCAG 2.1](https://www.w3.org/TR/WCAG21/), [WCAG 2.0](https://www.w3.org/TR/WCAG20/)'ı genişletir ve web'deki değişiklikleri ele alarak yeni teknolojilerin uygulanmasına olanak tanır. W3C, web erişilebilirliği politikaları geliştirilirken veya güncellenirken WCAG'nin en güncel sürümünün kullanılmasını teşvik eder.

#### WCAG 2.1'in Dört Temel İlkesi (Kısaca POUR) {#wcag-2-1-four-main-guiding-principles-abbreviated-as-pour}

- [Algılanabilir](https://www.w3.org/TR/WCAG21/#perceivable)
  - Kullanıcıların sunulan bilgiyi algılayabilmesi gerekir
- [Kullanılabilir](https://www.w3.org/TR/WCAG21/#operable)
  - Arayüzdeki formlar, denetimler ve gezinme işlevleri kullanılabilir
- [Anlaşılabilir](https://www.w3.org/TR/WCAG21/#understandable)
  - Tüm kullanıcıların bilgiyi ve kullanıcı arayüzünün nasıl çalıştığını anlayabilmesi gerekir
- [Sağlam](https://www.w3.org/TR/WCAG21/#robust)
  - Teknolojiler geliştikçe kullanıcıların içeriğe erişmeye devam edebilmesi gerekir

#### Web Erişilebilirliği Girişimi – Erişilebilir Zengin İnternet Uygulamaları (WAI-ARIA) {#web-accessibility-initiative-–-accessible-rich-internet-applications-wai-aria}

W3C'nin WAI-ARIA standardı, dinamik içeriğin ve gelişmiş kullanıcı arayüzü denetimlerinin nasıl oluşturulacağı konusunda yol gösterir.

- [Erişilebilir Zengin İnternet Uygulamaları (WAI-ARIA) 1.2](https://www.w3.org/TR/wai-aria-1.2/)
- [WAI-ARIA İçerik Oluşturma Uygulamaları 1.2](https://www.w3.org/TR/wai-aria-practices-1.2/)

## Kaynaklar {#resources}

### Dokümantasyon {#documentation}

- [WCAG 2.0](https://www.w3.org/TR/WCAG20/)
- [WCAG 2.1](https://www.w3.org/TR/WCAG21/)
- [Erişilebilir Zengin İnternet Uygulamaları (WAI-ARIA) 1.2](https://www.w3.org/TR/wai-aria-1.2/)
- [WAI-ARIA İçerik Oluşturma Uygulamaları 1.2](https://www.w3.org/TR/wai-aria-practices-1.2/)

### Yardımcı Teknolojiler {#assistive-technologies}

- Ekran okuyucular (screen reader)
  - [NVDA](https://www.nvaccess.org/download/)
  - [VoiceOver](https://www.apple.com/accessibility/mac/vision/)
  - [JAWS](https://www.freedomscientific.com/products/software/jaws/?utm_term=jaws%20screen%20reader&utm_source=adwords&utm_campaign=All+Products&utm_medium=ppc&hsa_tgt=kwd-394361346638&hsa_cam=200218713&hsa_ad=296201131673&hsa_kw=jaws%20screen%20reader&hsa_grp=52663682111&hsa_net=adwords&hsa_mt=e&hsa_src=g&hsa_acc=1684996396&hsa_ver=3&gclid=Cj0KCQjwnv71BRCOARIsAIkxW9HXKQ6kKNQD0q8a_1TXSJXnIuUyb65KJeTWmtS6BH96-5he9dsNq6oaAh6UEALw_wcB)
  - [ChromeVox](https://chrome.google.com/webstore/detail/chromevox-classic-extensi/kgejglhpjiefppelpmljglcjbhoiplfn?hl=en)
- Büyütme araçları
  - [MAGic](https://www.freedomscientific.com/products/software/magic/)
  - [ZoomText](https://www.freedomscientific.com/products/software/zoomtext/)
  - [Büyüteç](https://support.microsoft.com/en-us/help/11542/windows-use-magnifier-to-make-things-easier-to-see)

### Test {#testing}

- Otomatik test araçları
  - [Lighthouse](https://chrome.google.com/webstore/detail/lighthouse/blipmdconlkpinefehnmjammfjpmpbjk)
  - [WAVE](https://chrome.google.com/webstore/detail/wave-evaluation-tool/jbbplnpkjmmeebjpijfedlgcdilocofh)
  - [ARC Toolkit](https://chrome.google.com/webstore/detail/arc-toolkit/chdkkkccnlfncngelccgbgfmjebmkmce?hl=en-US)
- Renk araçları
  - [WebAim Renk Kontrastı](https://webaim.org/resources/contrastchecker/)
  - [WebAim Bağlantı Rengi Kontrastı](https://webaim.org/resources/linkcontrastchecker)
- Diğer yardımcı araçlar
  - [HeadingMap](https://chrome.google.com/webstore/detail/headingsmap/flbjommegcjonpdmenkdiocclhjacmbi?hl=en…)
  - [Color Oracle](https://colororacle.org)
  - [NerdeFocus](https://chrome.google.com/webstore/detail/nerdefocus/lpfiljldhgjecfepfljnbjnbjfhennpd?hl=en-US…)
  - [Visual Aria](https://chrome.google.com/webstore/detail/visual-aria/lhbmajchkkmakajkjenkchhnhbadmhmk?hl=en-US)
  - [Silktide Web Sitesi Erişilebilirlik Simülatörü](https://chrome.google.com/webstore/detail/silktide-website-accessib/okcpiimdfkpkjcbihbmhppldhiebhhaf?hl=en-US)

### Kullanıcılar {#users}

Dünya Sağlık Örgütü, dünya nüfusunun %15'inin bir tür engeli olduğunu ve bu kişilerin %2–4'ünün ağır engelli olduğunu tahmin ediyor. Bu, dünya genelinde yaklaşık 1 milyar kişiye karşılık gelir. Engelli kişiler bu sayıyla dünyanın en büyük azınlık grubunu oluşturur.

Engellilik çok farklı biçimlerde karşımıza çıkar ve kabaca dört kategoriye ayrılabilir:

- _[Görme](https://webaim.org/articles/visual/)_ - Bu kullanıcılar ekran okuyuculardan, ekran büyütmeden, ekran kontrastını ayarlama olanağından veya Braille ekranlardan yararlanabilir.
- _[İşitme](https://webaim.org/articles/auditory/)_ - Bu kullanıcılar açıklamalı altyazılardan, yazılı dökümlerden veya işaret dili içeren videolardan yararlanabilir.
- _[Motor](https://webaim.org/articles/motor/)_ - Bu kullanıcılar [motor beceri kısıtlılıklarına yönelik yardımcı teknolojilerden](https://webaim.org/articles/motor/assistive) yararlanabilir. Bunlar arasında ses tanıma yazılımı, göz takibi, tek bir anahtarla erişim, başa takılan işaret çubuğu, emme ve üflemeyle çalışan anahtar, büyük iz topu olan fare, uyarlanabilir klavye ve diğer yardımcı teknolojiler bulunur.
- _[Bilişsel](https://webaim.org/articles/cognitive/)_ - Bu kullanıcılar destekleyici medya içeriklerinden, içeriğin yapılandırılmasından ve açık, sade bir anlatımdan yararlanabilir.

Kullanıcıların deneyimlerini anlamak için WebAim'in aşağıdaki bağlantılarına göz atın:

- [Web Erişilebilirliğine Bakış: Herkes İçin Etkilerini ve Faydalarını Keşfedin](https://www.w3.org/WAI/perspective-videos/)
- [Web Kullanıcılarının Hikâyeleri](https://www.w3.org/WAI/people-use-web/user-stories/)
