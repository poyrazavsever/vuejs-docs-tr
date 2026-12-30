# B - Şiddetle Önerilen {#priority-b-rules-strongly-recommended}

Bu kuralların çoğu projede okunabilirliği ve/veya geliştirici deneyimini iyileştirdiği görülmüştür. Bunları ihlal etseniz de kodunuz çalışır, ancak ihlaller nadir olmalı ve sağlam bir gerekçeye dayanmalıdır.

## Bileşen dosyaları {#component-files}

**Dosyaları birleştirecek bir derleme sistemi olduğunda her bileşen kendi dosyasında olmalıdır.**

Bu, bir bileşeni düzenlemeniz veya nasıl kullanıldığını incelemeniz gerektiğinde onu daha hızlı bulmanıza yardımcı olur.

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```js
app.component('TodoList', {
  // ...
})

app.component('TodoItem', {
  // ...
})
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```
components/
|- TodoList.js
|- TodoItem.js
```

```
components/
|- TodoList.vue
|- TodoItem.vue
```

</div>

## Tek Dosyalı Bileşenlerde dosya isimlendirme stili {#single-file-component-filename-casing}

**[Tek Dosyalı Bileşenlerin](/guide/scaling-up/sfc) (SFC) dosya adları ya her zaman PascalCase ya da her zaman kebab-case olmalıdır.**

Kod editörlerinde otomatik tamamlama en iyi PascalCase ile çalışır. Çünkü JS(X) kodunda ve şablonlarda mümkün olduğunca bileşenlere PascalCase ile başvururuz. Ancak büyük ve küçük harflerin karışık kullanıldığı dosya adları, büyük/küçük harf ayrımı yapmayan dosya sistemlerinde bazen sorun çıkarabilir. Bu nedenle kebab-case de tamamen kabul edilebilir.

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```
components/
|- mycomponent.vue
```

```
components/
|- myComponent.vue
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```
components/
|- MyComponent.vue
```

```
components/
|- my-component.vue
```

</div>

## Temel bileşen adları {#base-component-names}

**Uygulamaya özgü stilleri ve kuralları kullanan tüm temel bileşenlerin (base component) adları `Base`, `App` veya `V` gibi belirli bir ön ekle başlamalıdır. Bu bileşenler sunum bileşenleri (presentational component), "aptal" bileşenler (dumb component) veya saf bileşenler (pure component) olarak da bilinir.**

::: details Ayrıntılı Açıklama
Bu bileşenler, uygulamanızda tutarlı stil ve davranışın temelini oluşturur. **Yalnızca** şunları içerebilirler:

- HTML elementleri,
- diğer temel bileşenler ve
- üçüncü taraf arayüz bileşenleri.

Ancak **asla** global durum (state) içermezler (örneğin bir [Pinia](https://pinia.vuejs.org/) store'undan gelen durum).

Temel bileşenlerin adları genellikle sarmaladıkları elementin adını içerir (örneğin `BaseButton`, `BaseTable`). Bileşenin işlevine karşılık gelen bir element yoksa bu kural geçerli değildir (örneğin `BaseIcon`). Daha özel bir bağlam için oluşturduğunuz benzer bileşenler neredeyse her zaman bu temel bileşenleri kullanır (örneğin `ButtonSubmit` içinde `BaseButton` kullanılabilir).

Bu kuralın bazı avantajları:

- Editörlerde alfabetik olarak sıralandığında uygulamanızın temel bileşenlerinin tümü bir arada listelenir, bu da onları tanımayı kolaylaştırır.

- Bileşen adlarının her zaman birden fazla kelimeden oluşması gerektiğinden, bu kural sizi basit bileşen sarmalayıcıları için rastgele bir ön ek seçme zorunluluğundan kurtarır (örneğin `MyButton`, `VueButton`).

- Bu bileşenler çok sık kullanıldığından, her yerde içe aktarmak yerine bunları global olarak kaydetmek isteyebilirsiniz. Ön ek, Vite ile bunu mümkün kılar:

  ```js
  const modules = import.meta.glob('./src/**/Base*.vue', { eager: true })
  for (const path in modules) {
    const config = modules[path].default
    const name = config.name || path.match(/Base[A-Z]\w+/)[0]
    app.component(name, config)
  }
  ```

  :::

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```
components/
|- MyButton.vue
|- VueTable.vue
|- Icon.vue
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```
components/
|- BaseButton.vue
|- BaseTable.vue
|- BaseIcon.vue
```

```
components/
|- AppButton.vue
|- AppTable.vue
|- AppIcon.vue
```

```
components/
|- VButton.vue
|- VTable.vue
|- VIcon.vue
```

</div>

## Birbirine sıkı sıkıya bağlı bileşenlerin adları {#tightly-coupled-component-names}

**Üst bileşenine sıkı sıkıya bağlı bir alt bileşenin adı, üst bileşenin adıyla başlamalıdır.**

Bir bileşen yalnızca tek bir üst bileşen bağlamında anlamlıysa bu ilişki adından anlaşılmalıdır. Editörler dosyaları genellikle alfabetik olarak düzenlediğinden ilişkili dosyalar da yan yana görünür.

::: details Ayrıntılı Açıklama
Bu sorunu, alt bileşenleri üst bileşenlerinin adını taşıyan dizinlerin içine yerleştirerek çözmek cazip gelebilir. Örneğin:

```
components/
|- TodoList/
   |- Item/
      |- index.vue
      |- Button.vue
   |- index.vue
```

veya:

```
components/
|- TodoList/
   |- Item/
      |- Button.vue
   |- Item.vue
|- TodoList.vue
```

Bu önerilmez, çünkü şunlara yol açar:

- Benzer adlara sahip çok sayıda dosya oluşur, bu da kod editörlerinde dosyalar arasında hızlı geçişi zorlaştırır.
- İç içe çok sayıda alt dizin oluşur. Bu yüzden editörün kenar çubuğunda bileşenlere göz atmak daha uzun sürer.
  :::

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```
components/
|- TodoList.vue
|- TodoItem.vue
|- TodoButton.vue
```

```
components/
|- SearchSidebar.vue
|- NavigationForSearchSidebar.vue
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```
components/
|- TodoList.vue
|- TodoListItem.vue
|- TodoListItemButton.vue
```

```
components/
|- SearchSidebar.vue
|- SearchSidebarNavigation.vue
```

</div>

## Bileşen adlarında kelime sırası {#order-of-words-in-component-names}

**Bileşen adları en üst düzey (genellikle en genel) kelimelerle başlamalı ve tanımlayıcı, niteleyici kelimelerle bitmelidir.**

::: details Ayrıntılı Açıklama
Şunu merak ediyor olabilirsiniz:

> "Bileşen adlarında neden kulağa daha az doğal gelen bir kelime sırasını zorunlu tutalım?"

İngilizcede sıfatlar ve diğer niteleyiciler genellikle isimlerden önce gelir. Bu sıralamanın dışına çıkıldığında bağlayıcı kelimeler gerekir. Örneğin:

- Coffee _with_ milk (sütlü kahve)
- Soup _of the_ day (günün çorbası)
- Visitor _to the_ museum (müze ziyaretçisi)

İsterseniz bu bağlayıcı kelimeleri bileşen adlarına elbette ekleyebilirsiniz, ancak sıra yine de önemlidir.

Ayrıca **neyin "en üst düzey" sayılacağının uygulamanızın bağlamına göre değişeceğini** unutmayın. Örneğin arama formu olan bir uygulama düşünün. Bu uygulamada şu tür bileşenler olabilir:

```
components/
|- ClearSearchButton.vue
|- ExcludeFromSearchInput.vue
|- LaunchOnStartupCheckbox.vue
|- RunSearchButton.vue
|- SearchInput.vue
|- TermsCheckbox.vue
```

Gördüğünüz gibi, hangi bileşenlerin aramaya özgü olduğunu anlamak oldukça zordur. Şimdi bileşenleri kurala göre yeniden adlandıralım:

```
components/
|- SearchButtonClear.vue
|- SearchButtonRun.vue
|- SearchInputExcludeGlob.vue
|- SearchInputQuery.vue
|- SettingsCheckboxLaunchOnStartup.vue
|- SettingsCheckboxTerms.vue
```

Editörler dosyaları genellikle alfabetik olarak düzenlediğinden, bileşenler arasındaki tüm önemli ilişkiler artık bir bakışta anlaşılır.

Bu sorunu farklı biçimde çözmek, yani tüm arama bileşenlerini bir "search" dizinine, tüm ayar bileşenlerini de bir "settings" dizinine yerleştirmek cazip gelebilir. Bu yaklaşımı yalnızca çok büyük uygulamalarda (örneğin en az 100 bileşeni olanlarda) değerlendirmenizi öneririz. Nedenleri şunlardır:

- İç içe alt dizinler arasında gezinmek, genellikle tek bir `components` dizinindeki dosya listesini kaydırmaktan daha fazla zaman alır.
- Ad çakışmaları (örneğin birden fazla `ButtonDelete.vue` bileşeni), kod editöründe belirli bir bileşene hızlıca gitmeyi zorlaştırır.
- Kodu yeniden düzenlemek (refactoring) zorlaşır, çünkü taşınan bir bileşene yapılan göreli başvuruları güncellemek için çoğu zaman "bul ve değiştir" işlemi yeterli olmaz.
  :::

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```
components/
|- ClearSearchButton.vue
|- ExcludeFromSearchInput.vue
|- LaunchOnStartupCheckbox.vue
|- RunSearchButton.vue
|- SearchInput.vue
|- TermsCheckbox.vue
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```
components/
|- SearchButtonClear.vue
|- SearchButtonRun.vue
|- SearchInputQuery.vue
|- SearchInputExcludeGlob.vue
|- SettingsCheckboxTerms.vue
|- SettingsCheckboxLaunchOnStartup.vue
```

</div>

## Kendiliğinden kapanan bileşenler {#self-closing-components}

**İçeriği olmayan bileşenler [Tek Dosyalı Bileşenlerde](/guide/scaling-up/sfc), dize şablonlarında ve [JSX'te](/guide/extras/render-function#jsx-tsx) kendiliğinden kapanmalı, ancak DOM içi şablonlarda asla böyle yazılmamalıdır.**

Bir bileşenin kendiliğinden kapanması, bileşenin içeriği olmadığını ve **bilerek** boş bırakıldığını gösterir. Bu, bir kitaptaki boş sayfa ile üzerinde "Bu sayfa bilerek boş bırakılmıştır." yazan sayfa arasındaki farktır. Gereksiz kapanış etiketi olmadığında kodunuz da daha temiz olur.

Ne yazık ki HTML, custom element'lerin kendiliğinden kapanmasına izin vermez. Yalnızca [HTML standardında "void" olarak tanımlanan elementler](https://html.spec.whatwg.org/multipage/syntax.html#void-elements) kendiliğinden kapanabilir. Bu nedenle bu yaklaşımın işe yaraması için Vue'nun şablon derleyicisinin şablonu DOM'dan önce işleyip DOM'a standarda uygun HTML sunabilmesi gerekir.

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
<!-- Tek Dosyalı Bileşenlerde, dize şablonlarında ve JSX'te -->
<MyComponent></MyComponent>
```

```vue-html
<!-- DOM içi şablonlarda -->
<my-component/>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<!-- Tek Dosyalı Bileşenlerde, dize şablonlarında ve JSX'te -->
<MyComponent/>
```

```vue-html
<!-- DOM içi şablonlarda -->
<my-component></my-component>
```

</div>

## Şablonlarda bileşen isimlendirme stili {#component-name-casing-in-templates}

**Çoğu projede bileşen adları [Tek Dosyalı Bileşenlerde](/guide/scaling-up/sfc) ve dize şablonlarında her zaman PascalCase, DOM içi şablonlarda ise kebab-case olmalıdır.**

PascalCase'in kebab-case'e göre birkaç avantajı vardır:

- PascalCase JavaScript'te de kullanıldığından editörler şablonlardaki bileşen adlarını otomatik tamamlayabilir.
- `<MyComponent>` etiketini tek kelimelik bir HTML elementinden ayırt etmek `<my-component>` etiketine göre daha kolaydır. İlkinde iki karakter (iki büyük harf), ikincisinde ise yalnızca bir karakter (kısa çizgi) fark yaratır.
- Şablonlarınızda web bileşeni (web component) gibi Vue'ya ait olmayan custom element'ler kullanıyorsanız PascalCase sayesinde Vue bileşenlerini yine bir bakışta ayırt edebilirsiniz.

Ne yazık ki HTML büyük/küçük harf ayrımı yapmadığından, DOM içi şablonlarda yine kebab-case kullanılması gerekir.

Ayrıca projelerinizde zaten yaygın olarak kebab-case kullanıyorsanız, HTML kurallarıyla tutarlılığın ve tüm projelerinizde aynı isimlendirme stilini kullanabilmenin yukarıdaki avantajlardan daha önemli olabileceğini unutmayın. Bu durumlarda **her yerde kebab-case kullanmak da kabul edilebilir.**

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
<!-- Tek Dosyalı Bileşenlerde ve dize şablonlarında -->
<mycomponent/>
```

```vue-html
<!-- Tek Dosyalı Bileşenlerde ve dize şablonlarında -->
<myComponent/>
```

```vue-html
<!-- DOM içi şablonlarda -->
<MyComponent></MyComponent>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<!-- Tek Dosyalı Bileşenlerde ve dize şablonlarında -->
<MyComponent/>
```

```vue-html
<!-- DOM içi şablonlarda -->
<my-component></my-component>
```

VEYA

```vue-html
<!-- Her yerde -->
<my-component></my-component>
```

</div>

## JS/JSX'te bileşen isimlendirme stili {#component-name-casing-in-js-jsx}

**JS/[JSX](/guide/extras/render-function#jsx-tsx) içinde bileşen adları her zaman PascalCase olmalıdır. Ancak bileşenleri yalnızca `app.component` ile global olarak kaydeden daha basit uygulamalarda dize içindeki bileşen adları kebab-case ile yazılabilir.**

::: details Ayrıntılı Açıklama
JavaScript'te sınıflar ve prototype constructor'ları, yani ayrı ayrı örnekleri (instance) olabilen her şey için geleneksel olarak PascalCase kullanılır. Vue bileşenlerinin de örnekleri vardır, bu yüzden onlarda da PascalCase kullanmak mantıklıdır. Ayrıca JSX'te (ve şablonlarda) PascalCase kullanmak, kodu okuyanların bileşenleri HTML elementlerinden ayırt etmesini kolaylaştırır.

Ancak **yalnızca** `app.component` ile yapılan global bileşen tanımlarını kullanan uygulamalar için kebab-case öneririz. Nedenleri şunlardır:

- Global bileşenlere JavaScript'te nadiren başvurulur, bu yüzden JavaScript'e yönelik bir kurala uymak daha az anlamlıdır.
- Bu uygulamalar her zaman çok sayıda DOM içi şablon içerir ve bunlarda [kebab-case kullanılması **gerekir**](#component-name-casing-in-templates).
  :::

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```js
app.component('myComponent', {
  // ...
})
```

```js
import myComponent from './MyComponent.vue'
```

```js
export default {
  name: 'myComponent'
  // ...
}
```

```js
export default {
  name: 'my-component'
  // ...
}
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```js
app.component('MyComponent', {
  // ...
})
```

```js
app.component('my-component', {
  // ...
})
```

```js
import MyComponent from './MyComponent.vue'
```

```js
export default {
  name: 'MyComponent'
  // ...
}
```

</div>

## Kısaltmasız bileşen adları {#full-word-component-names}

**Bileşen adlarında kısaltmalar yerine tam kelimeler tercih edilmelidir.**

Editörlerdeki otomatik tamamlama sayesinde uzun adlar yazmak çok az ek çaba gerektirir. Bu adların sağladığı netlik ise paha biçilmezdir. Özellikle yaygın olmayan kısaltmalardan her zaman kaçınılmalıdır.

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```
components/
|- SdSettings.vue
|- UProfOpts.vue
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```
components/
|- StudentDashboardSettings.vue
|- UserProfileOptions.vue
```

</div>

## Prop isimlendirme stili {#prop-name-casing}

**Prop adları tanımlanırken her zaman camelCase kullanılmalıdır. DOM içi şablonlarda kullanılan prop'lar kebab-case olmalıdır. Tek Dosyalı Bileşen şablonlarında ve [JSX'te](/guide/extras/render-function#jsx-tsx) prop'lar kebab-case veya camelCase olabilir. İsimlendirme stili tutarlı olmalıdır: camelCase prop'lar kullanmayı seçerseniz uygulamanızda kebab-case prop'lar kullanmadığınızdan emin olun**

<div class="style-example style-example-bad">
<h3>Kötü</h3>

<div class="options-api">

```js
props: {
  'greeting-text': String
}
```

</div>

<div class="composition-api">

```js
const props = defineProps({
  'greeting-text': String
})
```

</div>

```vue-html
// DOM içi şablonlar için
<welcome-message greetingText="hi"></welcome-message>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

<div class="options-api">

```js
props: {
  greetingText: String
}
```

</div>

<div class="composition-api">

```js
const props = defineProps({
  greetingText: String
})
```

</div>

```vue-html
// SFC için - lütfen isimlendirme stilinizin proje genelinde tutarlı olduğundan emin olun
// iki kuraldan birini kullanabilirsiniz, ancak iki farklı stili karıştırmanızı önermeyiz
<WelcomeMessage greeting-text="hi"/>
// veya
<WelcomeMessage greetingText="hi"/>
```

```vue-html
// DOM içi şablonlar için
<welcome-message greeting-text="hi"></welcome-message>
```

</div>

## Birden fazla niteliği olan elementler {#multi-attribute-elements}

**Birden fazla niteliği olan elementler, her satırda bir nitelik olacak şekilde birden fazla satıra yayılmalıdır.**

JavaScript'te birden fazla özelliği olan nesneleri birden fazla satıra bölmek, okumayı çok kolaylaştırdığı için yaygın olarak iyi bir kural kabul edilir. Şablonlarımız ve [JSX](/guide/extras/render-function#jsx-tsx) de aynı özeni hak eder.

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
<img src="https://vuejs.org/images/logo.png" alt="Vue Logosu">
```

```vue-html
<MyComponent foo="a" bar="b" baz="c"/>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<img
  src="https://vuejs.org/images/logo.png"
  alt="Vue Logosu"
>
```

```vue-html
<MyComponent
  foo="a"
  bar="b"
  baz="c"
/>
```

</div>

## Şablonlarda basit ifadeler {#simple-expressions-in-templates}

**Bileşen şablonları yalnızca basit ifadeler içermeli, daha karmaşık ifadeler hesaplanan özelliklere (computed property) veya metotlara taşınmalıdır.**

Karmaşık ifadeler şablonların bildirimsel (declarative) niteliğini zayıflatır. Bir değeri _nasıl_ hesapladığımızı değil, ekranda _neyin_ görünmesi gerektiğini anlatmaya çalışmalıyız. Hesaplanan özellikler ve metotlar kodun yeniden kullanılmasını da sağlar.

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
{{
  fullName.split(' ').map((word) => {
    return word[0].toUpperCase() + word.slice(1)
  }).join(' ')
}}
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<!-- Bir şablonda -->
{{ normalizedFullName }}
```

<div class="options-api">

```js
// Karmaşık ifade bir hesaplanan özelliğe taşındı
computed: {
  normalizedFullName() {
    return this.fullName.split(' ')
      .map(word => word[0].toUpperCase() + word.slice(1))
      .join(' ')
  }
}
```

</div>

<div class="composition-api">

```js
// Karmaşık ifade bir hesaplanan özelliğe taşındı
const normalizedFullName = computed(() =>
  fullName.value
    .split(' ')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(' ')
)
```

</div>

</div>

## Basit hesaplanan özellikler {#simple-computed-properties}

**Karmaşık hesaplanan özellikler, mümkün olduğunca çok sayıda daha basit özelliğe bölünmelidir.**

::: details Ayrıntılı Açıklama
Daha basit ve iyi adlandırılmış hesaplanan özellikler:

- **Daha kolay test edilir**

  Her hesaplanan özellik çok az bağımlılığı olan çok basit tek bir ifade içerdiğinde, özelliğin doğru çalıştığını doğrulayan testler yazmak çok daha kolaydır.

- **Daha kolay okunur**

  Hesaplanan özellikleri basitleştirmek, yeniden kullanılmasa bile her değere açıklayıcı bir ad vermenizi zorunlu kılar. Böylece hem diğer geliştiriciler hem de ileride siz, ilgilendiğiniz koda çok daha rahat odaklanıp kodun ne yaptığını anlayabilirsiniz.

- **Değişen gereksinimlere daha iyi uyum sağlar**

  Adlandırılabilen her değer görünüm için yararlı olabilir. Örneğin kullanıcıya ne kadar tasarruf ettiğini söyleyen bir mesaj göstermeye karar verebiliriz. Satış vergisini de hesaplamaya karar verebiliriz. Vergiyi nihai fiyatın bir parçası olarak göstermek yerine ayrı göstermeyi tercih edebiliriz.

  Her biri tek bir işe odaklanan küçük hesaplanan özellikler, bilginin nasıl kullanılacağına ilişkin daha az varsayıma dayanır. Bu yüzden gereksinimler değiştiğinde kodda daha az düzenleme yapmanız gerekir.
  :::

<div class="style-example style-example-bad">
<h3>Kötü</h3>

<div class="options-api">

```js
computed: {
  price() {
    const basePrice = this.manufactureCost / (1 - this.profitMargin)
    return (
      basePrice -
      basePrice * (this.discountPercent || 0)
    )
  }
}
```

</div>

<div class="composition-api">

```js
const price = computed(() => {
  const basePrice = manufactureCost.value / (1 - profitMargin.value)
  return basePrice - basePrice * (discountPercent.value || 0)
})
```

</div>

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

<div class="options-api">

```js
computed: {
  basePrice() {
    return this.manufactureCost / (1 - this.profitMargin)
  },

  discount() {
    return this.basePrice * (this.discountPercent || 0)
  },

  finalPrice() {
    return this.basePrice - this.discount
  }
}
```

</div>

<div class="composition-api">

```js
const basePrice = computed(
  () => manufactureCost.value / (1 - profitMargin.value)
)

const discount = computed(
  () => basePrice.value * (discountPercent.value || 0)
)

const finalPrice = computed(() => basePrice.value - discount.value)
```

</div>

</div>

## Tırnak içinde nitelik değerleri {#quoted-attribute-values}

**Boş olmayan HTML nitelik değerleri her zaman tırnak içinde olmalıdır (tek veya çift, JS'te hangisi kullanılmıyorsa).**

HTML'de boşluk içermeyen nitelik değerlerinin tırnak içinde olması gerekmez. Ancak tırnak kullanmamak çoğu zaman boşluklardan _kaçınmaya_ yol açar ve nitelik değerlerini daha az okunabilir kılar.

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
<input type=text>
```

```vue-html
<AppSidebar :style={width:sidebarWidth+'px'}>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<input type="text">
```

```vue-html
<AppSidebar :style="{ width: sidebarWidth + 'px' }">
```

</div>

## Yönerge kısa yazımları {#directive-shorthands}

**Yönerge (directive) kısa yazımları (`v-bind:` için `:`, `v-on:` için `@` ve `v-slot` için `#`) ya her zaman kullanılmalı ya da hiç kullanılmamalıdır.**

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
<input
  v-bind:value="newTodoText"
  :placeholder="newTodoInstructions"
>
```

```vue-html
<input
  v-on:input="onInput"
  @focus="onFocus"
>
```

```vue-html
<template v-slot:header>
  <h1>Burada bir sayfa başlığı olabilir</h1>
</template>

<template #footer>
  <p>Burada iletişim bilgileri var</p>
</template>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<input
  :value="newTodoText"
  :placeholder="newTodoInstructions"
>
```

```vue-html
<input
  v-bind:value="newTodoText"
  v-bind:placeholder="newTodoInstructions"
>
```

```vue-html
<input
  @input="onInput"
  @focus="onFocus"
>
```

```vue-html
<input
  v-on:input="onInput"
  v-on:focus="onFocus"
>
```

```vue-html
<template v-slot:header>
  <h1>Burada bir sayfa başlığı olabilir</h1>
</template>

<template v-slot:footer>
  <p>Burada iletişim bilgileri var</p>
</template>
```

```vue-html
<template #header>
  <h1>Burada bir sayfa başlığı olabilir</h1>
</template>

<template #footer>
  <p>Burada iletişim bilgileri var</p>
</template>
```

</div>
