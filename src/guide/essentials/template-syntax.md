# Şablon Söz Dizimi {#template-syntax}

<ScrimbaLink href="https://scrimba.com/links/vue-template-syntax" title="Ücretsiz Vue.js Şablon Söz Dizimi Dersi" type="scrimba">
  Scrimba'da etkileşimli video dersini izleyin
</ScrimbaLink>

Vue, render edilen DOM'u ilgili bileşen örneğinin (instance) verilerine bildirimsel (declarative) olarak bağlamanızı sağlayan HTML tabanlı bir şablon söz dizimi kullanır. Tüm Vue şablonları söz dizimi açısından geçerli HTML'dir. Standartlara uyan tarayıcılar ve HTML ayrıştırıcıları bu şablonları ayrıştırabilir.

Vue, arka planda şablonları yüksek düzeyde optimize edilmiş JavaScript koduna derler. Uygulamanın durumu (state) değiştiğinde Vue, derlenen kod ve tepkisellik (reactivity) sistemi sayesinde hangi bileşenlerin yeniden render edilmesi gerektiğini belirleyebilir. Böylece yeniden render edilen bileşen sayısını ve DOM'da yapılan değişiklikleri en aza indirebilir.

Sanal DOM kavramlarına aşinaysanız ve JavaScript'in sunduğu olanaklardan doğrudan yararlanmayı tercih ediyorsanız [Render Fonksiyonları ve JSX](/guide/extras/render-function) bölümünde anlatıldığı gibi şablonlar yerine doğrudan render fonksiyonları (render function) yazabilir, isterseniz JSX de kullanabilirsiniz. Ancak render fonksiyonlarının derleme zamanında şablonlar kadar optimize edilmediğini unutmayın.

## Metin İnterpolasyonu {#text-interpolation}

Veri bağlamanın en temel biçimi olan metin interpolasyonu (interpolation), aşağıdaki gibi çift süslü parantez (mustache) söz dizimini kullanır:

```vue-html
<span>Message: {{ msg }}</span>
```

Vue, çift süslü parantezli etiketin yerine [ilgili bileşen örneğindeki](/guide/essentials/reactivity-fundamentals#declaring-reactive-state) `msg` özelliğinin değerini koyar. `msg` özelliği her değiştiğinde gösterilen değeri de günceller.

## Ham HTML {#raw-html}

Vue, çift süslü parantezlerin içindeki veriyi HTML olarak yorumlamaz, düz metin olarak gösterir. Veriyi HTML olarak göstermek için aşağıdaki gibi [`v-html` yönergesini](/api/built-in-directives#v-html) kullanmanız gerekir:

```vue-html
<p>Using text interpolation: {{ rawHtml }}</p>
<p>Using v-html directive: <span v-html="rawHtml"></span></p>
```

<script setup>
  const rawHtml = '<span style="color: red">This should be red.</span>'
</script>

<div class="demo">
  <p>Using text interpolation: {{ rawHtml }}</p>
  <p>Using v-html directive: <span v-html="rawHtml"></span></p>
</div>

Burada yeni bir kavramla karşılaşıyoruz. Gördüğünüz `v-html` niteliğine **yönerge** (directive) denir. `v-` ön eki, yönergelerin Vue'nun sağladığı özel nitelikler olduğunu gösterir. Tahmin edebileceğiniz gibi yönergeler, render edilen DOM'a özel tepkisel davranışlar uygular. Bu örnekte Vue'ya "Bu elementin iç HTML'ini şu anda etkin olan örneğin `rawHtml` özelliğiyle uyumlu tut" diyoruz.

Vue, `span` elementinin içeriğini `rawHtml` özelliğinin değeriyle değiştirir, değeri düz HTML olarak yorumlar ve veri bağlamalarını yok sayar. Vue, dizelerle (string) çalışan bir şablon motoru olmadığı için `v-html` ile şablon parçalarını birleştiremezsiniz. Kullanıcı arayüzünü oluşturmak ve arayüzün parçalarını yeniden kullanmak için temel birim olarak bileşenler tercih edilir.

:::warning Güvenlik Uyarısı
Web sitenizde herhangi bir HTML içeriğini dinamik olarak render etmek, [XSS açıklarına](https://en.wikipedia.org/wiki/Cross-site_scripting) yol açabileceği için çok tehlikeli olabilir. `v-html`'i yalnızca güvenilir içerikte kullanın ve kullanıcıların sağladığı içerikte **asla** kullanmayın.
:::

## Nitelik Bağlamaları {#attribute-bindings}

HTML niteliklerinin içinde çift süslü parantez kullanamazsınız. Aşağıdaki gibi [`v-bind` yönergesini](/api/built-in-directives#v-bind) kullanın:

```vue-html
<div v-bind:id="dynamicId"></div>
```

`v-bind` yönergesi, Vue'ya elementin `id` niteliğini bileşenin `dynamicId` özelliğiyle uyumlu tutmasını söyler. Bağlanan değer `null` veya `undefined` ise Vue, niteliği render edilen elementten kaldırır.

### Kısa Yazım {#shorthand}

`v-bind` çok sık kullanıldığı için aşağıdaki gibi kendine özgü bir kısa yazımı vardır:

```vue-html
<div :id="dynamicId"></div>
```

`:` ile başlayan nitelikler alıştığınız HTML'den biraz farklı görünebilir. Yine de `:` nitelik adlarında geçerli bir karakterdir ve Vue'nun desteklediği tüm tarayıcılar bu karakteri doğru ayrıştırabilir. Ayrıca bu nitelikler, render sonucunda oluşan HTML'de görünmez. Kısa yazımı kullanmak isteğe bağlıdır. İleride kullanımını daha ayrıntılı öğrendiğinizde muhtemelen kısa yazımı yararlı bulacaksınız.

> Vue geliştiricileri en çok kısa yazımı tercih ettiği için rehberin geri kalanındaki kod örneklerinde kısa yazım kullanacağız.

### Aynı Adla Kısa Yazım {#same-name-shorthand}

- Yalnızca 3.4+ sürümlerinde desteklenir

Niteliğin adı, değerini bağladığınız JavaScript değişkeninin adıyla aynıysa nitelik değerini yazmayarak söz dizimini daha da kısaltabilirsiniz:

```vue-html
<!-- :id="id" ile aynı -->
<div :id></div>

<!-- bu da çalışır -->
<div v-bind:id></div>
```

Bu söz dizimi, JavaScript'te nesne tanımlarken özellikler için kullanılan kısa yazıma benzer. Bu özelliğin yalnızca Vue 3.4 ve üzeri sürümlerde kullanılabildiğini unutmayın.

### Boolean Nitelikleri {#boolean-attributes}

[Boolean nitelikleri](https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#boolean-attributes), bir elementte bulunup bulunmadıklarına göre doğru veya yanlış değerini belirtebilen niteliklerdir. Örneğin [`disabled`](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/disabled), en sık kullanılan Boolean niteliklerinden biridir.

Bu durumda `v-bind` biraz farklı çalışır. Aşağıdaki örneğe bakalım:

```vue-html
<button :disabled="isButtonDisabled">Button</button>
```

`isButtonDisabled` [doğru değerliyse](https://developer.mozilla.org/en-US/docs/Glossary/Truthy) (truthy) Vue, `disabled` niteliğini ekler. Değer boş dizeyse Vue, `<button disabled="">` ile tutarlılığı korumak için niteliği yine ekler. `isButtonDisabled` [yanlış değerliyse](https://developer.mozilla.org/en-US/docs/Glossary/Falsy) (falsy) ve boş dize değilse Vue niteliği eklemez.

### Birden Çok Niteliği Dinamik Olarak Bağlama {#dynamically-binding-multiple-attributes}

Birden çok niteliği temsil eden aşağıdaki gibi bir JavaScript nesneniz olduğunu varsayalım:

<div class="composition-api">

```js
const objectOfAttrs = {
  id: 'container',
  class: 'wrapper',
  style: 'background-color:green'
}
```

</div>
<div class="options-api">

```js
data() {
  return {
    objectOfAttrs: {
      id: 'container',
      class: 'wrapper'
    }
  }
}
```

</div>

Bu nitelikleri tek bir elemente bağlamak için `v-bind`'i aşağıdaki gibi argüman vermeden kullanabilirsiniz:

```vue-html
<div v-bind="objectOfAttrs"></div>
```

## JavaScript İfadelerini Kullanma {#using-javascript-expressions}

Şimdiye kadar şablonlarımızdaki bağlamalarda yalnızca basit özellik anahtarları kullandık. Oysa aşağıdaki örneklerde görüldüğü gibi Vue'daki tüm veri bağlamalarında JavaScript ifadelerinin sunduğu olanakların tamamından yararlanabilirsiniz:

```vue-html
{{ number + 1 }}

{{ ok ? 'YES' : 'NO' }}

{{ message.split('').reverse().join('') }}

<div :id="`list-${id}`"></div>
```

Vue, bu ifadeleri mevcut bileşen örneğinin veri kapsamında JavaScript olarak değerlendirir.

Vue şablonlarında JavaScript ifadelerini şu yerlerde kullanabilirsiniz:

- Metin interpolasyonlarında (çift süslü parantezlerin içinde)
- Herhangi bir Vue yönergesinin (`v-` ile başlayan özel bir niteliğin) değerinde

### Yalnızca İfadeler {#expressions-only}

Her bağlama **yalnızca tek bir ifade** içerebilir. İfade, değerlendirildiğinde bir değer üreten kod parçasıdır. Bir kod parçasının ifade olup olmadığını anlamanın bir yolu, `return`'den sonra kullanılıp kullanılamadığına bakmaktır.

Bu nedenle aşağıdaki örnekler **çalışmaz**:

```vue-html
<!-- bu kod parçası bir deyimdir, ifade değildir: -->
{{ var a = 1 }}

<!-- akış denetimi de çalışmaz, üçlü ifadeler kullanın -->
{{ if (ok) { return message } }}
```

### Fonksiyon Çağırma {#calling-functions}

Bir bileşenin dışa açtığı metodu aşağıdaki gibi bağlama ifadesi içinde çağırabilirsiniz:

```vue-html
<time :title="toTitleDate(date)" :datetime="date">
  {{ formatDate(date) }}
</time>
```

:::tip
Vue, bağlama ifadelerindeki fonksiyonları bileşen her güncellendiğinde çağırır. Bu yüzden bu fonksiyonların verileri değiştirmek veya asenkron işlemleri tetiklemek gibi yan etkileri (side effect) **olmamalıdır**.
:::

### Global Değerlere Sınırlı Erişim {#restricted-globals-access}

Şablon ifadeleri yalıtılmış bir ortamda (sandbox) değerlendirilir ve yalnızca [sınırlı bir listedeki global değerlere](https://github.com/vuejs/core/blob/main/packages/shared/src/globalsAllowList.ts#L3) erişebilir. Bu liste, `Math` ve `Date` gibi sık kullanılan yerleşik global değerleri dışa açar.

Şablon ifadeleri, kullanıcıların `window` nesnesine eklediği özellikler gibi listede açıkça yer almayan global değerlere erişemez. Ancak ek global değerleri [`app.config.globalProperties`](/api/application#app-config-globalproperties) üzerinden açıkça tanımlayıp tüm Vue ifadelerinin kullanımına sunabilirsiniz.

## Yönergeler {#directives}

Yönergeler, `v-` ön eki taşıyan özel niteliklerdir. Vue, yukarıda tanıttığımız `v-html` ve `v-bind` dahil olmak üzere bir dizi [yerleşik yönerge](/api/built-in-directives) sağlar.

Vue, her yönergenin nitelik değerinin tek bir JavaScript ifadesi olmasını bekler. İleride kendi bölümlerinde ele alacağımız `v-for`, `v-on` ve `v-slot` bunun istisnalarıdır. Bir yönergenin görevi, ifadesinin değeri değiştiğinde DOM'u tepkisel olarak güncellemektir. Örnek olarak [`v-if`](/api/built-in-directives#v-if) yönergesine bakalım:

```vue-html
<p v-if="seen">Now you see me</p>
```

Burada `seen` ifadesi doğru değerliyse `v-if` yönergesi `<p>` elementini DOM'a ekler, aksi hâlde DOM'dan kaldırır.

### Argümanlar {#arguments}

Bazı yönergeler bir "argüman" alabilir. Argüman, yönergenin adından sonra iki nokta konarak belirtilir. Örneğin `v-bind` yönergesi, aşağıdaki gibi bir HTML niteliğini tepkisel olarak güncellemek için kullanılır:

```vue-html
<a v-bind:href="url"> ... </a>

<!-- kısa yazım -->
<a :href="url"> ... </a>
```

Buradaki `href` argümanı, `v-bind` yönergesine elementin `href` niteliğini `url` ifadesinin değerine bağlamasını söyler. Kısa yazımda argümandan önce gelen kısmın tamamı (`v-bind:`) tek bir karaktere (`:`) iner.

Bir başka örnek, DOM olaylarını dinleyen `v-on` yönergesidir:

```vue-html
<a v-on:click="doSomething"> ... </a>

<!-- kısa yazım -->
<a @click="doSomething"> ... </a>
```

Burada `click` argümanı, dinlenecek olayın adıdır. `v-on` yönergesinin kısa yazımı `@` karakteridir. Olay işlemeyi de daha ayrıntılı ele alacağız.

### Dinamik Argümanlar {#dynamic-arguments}

Köşeli parantez içine alarak bir JavaScript ifadesini de yönerge argümanı olarak kullanabilirsiniz:

```vue-html
<!--
Argüman ifadesi bazı kısıtlamalara tabidir.
Aşağıdaki "Dinamik Argüman Değeri Kısıtlamaları" ve "Dinamik Argüman Söz Dizimi Kısıtlamaları" bölümlerinde bu kısıtlamalar açıklanır.
-->
<a v-bind:[attributeName]="url"> ... </a>

<!-- kısa yazım -->
<a :[attributeName]="url"> ... </a>
```

Vue, burada `attributeName`'i bir JavaScript ifadesi olarak dinamik biçimde değerlendirir ve elde ettiği değeri argümanın son değeri olarak kullanır. Örneğin bileşen örneğinizde `"href"` değerine sahip `attributeName` adlı bir veri özelliği varsa bu bağlama `v-bind:href` ile eş değer olur.

Benzer biçimde, bir olay işleyicisini dinamik bir olay adına bağlamak için de aşağıdaki gibi dinamik argüman kullanabilirsiniz:

```vue-html
<a v-on:[eventName]="doSomething"> ... </a>

<!-- kısa yazım -->
<a @[eventName]="doSomething"> ... </a>
```

Bu örnekte `eventName`'in değeri `"focus"` olduğunda `v-on:[eventName]`, `v-on:focus` ile eş değer olur.

#### Dinamik Argüman Değeri Kısıtlamaları {#dynamic-argument-value-constraints}

Dinamik bir argüman değerlendirildiğinde sonucun bir dize olması beklenir. Tek istisna `null` değeridir. Bağlamayı açıkça kaldırmak için `null` özel değerini kullanabilirsiniz. Dize olmayan diğer tüm değerler uyarıya yol açar.

#### Dinamik Argüman Söz Dizimi Kısıtlamaları {#dynamic-argument-syntax-constraints}

Boşluk ve tırnak işareti gibi bazı karakterler HTML nitelik adlarında geçersiz olduğu için dinamik argüman ifadelerinin söz diziminde bazı kısıtlamalar vardır. Örneğin aşağıdaki kullanım geçersizdir:

```vue-html
<!-- Bu kullanım derleyici uyarısına yol açar. -->
<a :['foo' + bar]="value"> ... </a>
```

Karmaşık bir dinamik argüman vermeniz gerekiyorsa bir [hesaplanan özellik](./computed) (computed property) kullanmak muhtemelen daha iyi olur. Hesaplanan özellikleri birazdan ele alacağız.

DOM içi şablonlar (doğrudan bir HTML dosyasına yazılan şablonlar) kullanırken anahtar adlarında büyük harf kullanmaktan da kaçınmalısınız. Tarayıcılar nitelik adlarını küçük harfe dönüştürür:

```vue-html
<a :[someAttr]="value"> ... </a>
```

DOM içi şablonlarda yukarıdaki nitelik adı `:[someattr]` biçimine dönüşür. Bileşeninizde `someattr` yerine `someAttr` adlı bir özellik varsa kodunuz çalışmaz. Tek Dosyalı Bileşenlerdeki (SFC) şablonlar bu kısıtlamaya tabi **değildir**.

### Değiştiriciler {#modifiers}

Değiştiriciler (modifier), noktayla başlayan ve bir yönergenin özel bir biçimde bağlanması gerektiğini belirten son eklerdir. Örneğin `.prevent` değiştiricisi, `v-on` yönergesine tetiklenen olay üzerinde `event.preventDefault()` metodunu çağırmasını söyler:

```vue-html
<form @submit.prevent="onSubmit">...</form>
```

İleride [`v-on`](./event-handling#event-modifiers) ve [`v-model`](./forms#modifiers) özelliklerini incelerken başka değiştirici örnekleri de göreceksiniz.

Son olarak aşağıdaki şema, yönerge söz diziminin tamamını gösterir:

![Yönerge adı, argüman, değiştiriciler ve değer dahil olmak üzere yönerge söz diziminin tamamını gösteren şema](./images/directive.png)

<!-- https://www.figma.com/file/BGWUknIrtY9HOmbmad0vFr/Directive -->
