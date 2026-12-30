# Yerleşik Yönergeler {#built-in-directives}

## v-text {#v-text}

Elementin metin içeriğini günceller.

- **Beklenen değer:** `string`

- **Ayrıntılar**

  `v-text`, elementin [textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent) özelliğini ayarlar. Böylece elementin mevcut içeriğinin üzerine yazar. `textContent` değerinin yalnızca bir bölümünü güncellemeniz gerekiyorsa bunun yerine [çift süslü parantez](/guide/essentials/template-syntax#text-interpolation) (mustache) ile interpolasyon (interpolation) kullanmalısınız (örneğin <span v-pre>`<span>Keep this but update a {{dynamicPortion}}</span>`</span>).

- **Örnek**

  ```vue-html
  <span v-text="msg"></span>
  <!-- şununla aynıdır -->
  <span>{{msg}}</span>
  ```

- **Ayrıca bakınız** [Şablon Söz Dizimi - Metin İnterpolasyonu](/guide/essentials/template-syntax#text-interpolation)

## v-html {#v-html}

Elementin [innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML) değerini günceller.

- **Beklenen değer:** `string`

- **Ayrıntılar**

  `v-html` içeriği düz HTML olarak eklenir. Vue şablon söz dizimi işlenmez. `v-html` ile şablon parçalarını birleştirmeye çalışıyorsanız aynı işi bileşenlerle nasıl yapabileceğinizi düşünün.

  ::: warning Güvenlik Notu
  Web sitenizde herhangi bir HTML içeriğini dinamik olarak render etmek, [XSS saldırılarına](https://en.wikipedia.org/wiki/Cross-site_scripting) zemin hazırlayabileceği için çok tehlikeli olabilir. `v-html`'i yalnızca güvenilir içerikte kullanın ve kullanıcıdan gelen içerikte **asla** kullanmayın.
  :::

  [Tek Dosyalı Bileşenlerde](/guide/scaling-up/sfc) (SFC) Vue'nun şablon derleyicisi `v-html` ile eklenen HTML'i işlemediği için `scoped` stiller bu içeriğe uygulanmaz. `v-html` içeriğini kapsamlı CSS ile hedeflemek istiyorsanız bunun yerine [CSS modüllerini](./sfc-css-features#css-modules) kullanabilir ya da ek bir global `<style>` elementiyle stillerin kapsamını BEM gibi bir stratejiyle kendiniz belirleyebilirsiniz.

- **Örnek**

  ```vue-html
  <div v-html="html"></div>
  ```

- **Ayrıca bakınız** [Şablon Söz Dizimi - Ham HTML](/guide/essentials/template-syntax#raw-html)

## v-show {#v-show}

İfadenin doğru değerli (truthy) olup olmamasına göre elementi gösterir veya gizler.

- **Beklenen değer:** `any`

- **Ayrıntılar**

  `v-show`, satır içi stiller aracılığıyla `display` CSS özelliğini ayarlayarak çalışır ve element görünür olduğunda başlangıçtaki `display` değerini korumaya çalışır. Koşulu değiştiğinde geçişleri de tetikler.

- **Ayrıca bakınız** [Koşullu Render Etme - v-show](/guide/essentials/conditional#v-show)

## v-if {#v-if}

İfadenin doğru değerli olup olmamasına göre bir elementi veya şablon parçasını koşullu olarak render eder.

- **Beklenen değer:** `any`

- **Ayrıntılar**

  `v-if` koşulu yanlış değerli (falsy) hâle geldiğinde element, içerdiği yönergeler (directive) ve bileşenlerle birlikte yok edilir. Koşul yeniden doğru değerli olduğunda hepsi yeniden oluşturulur. Koşul başlangıçta yanlış değerliyse elementin içeriği hiç render edilmez.

  Yalnızca metin veya birden fazla element içeren koşullu bir blok belirtmek için `<template>` üzerinde kullanılabilir.

  Bu yönerge, koşulu değiştiğinde geçişleri tetikler.

  Birlikte kullanıldıklarında `v-if`, `v-for`'dan daha yüksek önceliğe sahiptir. Bu iki yönergeyi aynı elementte birlikte kullanmanızı önermeyiz. Ayrıntılar için [liste render etme rehberine](/guide/essentials/list#v-for-with-v-if) bakın.

- **Ayrıca bakınız** [Koşullu Render Etme - v-if](/guide/essentials/conditional#v-if)

## v-else {#v-else}

`v-if` veya bir `v-if` / `v-else-if` zinciri için "else bloğunu" belirtir.

- **İfade beklemez**

- **Ayrıntılar**

  - Kısıtlama: Hemen önceki kardeş elementte `v-if` veya `v-else-if` bulunması gerekir.

  - Yalnızca metin veya birden fazla element içeren koşullu bir blok belirtmek için `<template>` üzerinde kullanılabilir.

- **Örnek**

  ```vue-html
  <div v-if="Math.random() > 0.5">
    Now you see me
  </div>
  <div v-else>
    Now you don't
  </div>
  ```

- **Ayrıca bakınız** [Koşullu Render Etme - v-else](/guide/essentials/conditional#v-else)

## v-else-if {#v-else-if}

`v-if` için "else if bloğunu" belirtir. Zincirlenebilir.

- **Beklenen değer:** `any`

- **Ayrıntılar**

  - Kısıtlama: Hemen önceki kardeş elementte `v-if` veya `v-else-if` bulunması gerekir.

  - Yalnızca metin veya birden fazla element içeren koşullu bir blok belirtmek için `<template>` üzerinde kullanılabilir.

- **Örnek**

  ```vue-html
  <div v-if="type === 'A'">
    A
  </div>
  <div v-else-if="type === 'B'">
    B
  </div>
  <div v-else-if="type === 'C'">
    C
  </div>
  <div v-else>
    Not A/B/C
  </div>
  ```

- **Ayrıca bakınız** [Koşullu Render Etme - v-else-if](/guide/essentials/conditional#v-else-if)

## v-for {#v-for}

Elementi veya şablon bloğunu kaynak veriye göre birden çok kez render eder.

- **Beklenen değer:** `Array | Object | number | string | Iterable`

- **Ayrıntılar**

  Döngünün her adımında işlenen öğeye bir takma ad (alias) vermek için yönergenin değerini `alias in expression` biçimindeki özel söz dizimiyle yazmanız gerekir:

  ```vue-html
  <div v-for="item in items">
    {{ item.text }}
  </div>
  ```

  İndeks (index) için de bir takma ad belirtebilirsiniz. Bir nesnenin özellikleri üzerinde döngü kuruyorsanız anahtara takma ad verebilirsiniz:

  ```vue-html
  <div v-for="(item, index) in items"></div>
  <div v-for="(value, key) in object"></div>
  <div v-for="(value, name, index) in object"></div>
  ```

  `v-for` varsayılan olarak elementleri taşımadan yerinde patch etmeye (in-place patch) çalışır. `v-for`'u elementleri yeniden sıralamaya zorlamak için özel `key` niteliğiyle sıralama hakkında ipucu vermelisiniz:

  ```vue-html
  <div v-for="item in items" :key="item.id">
    {{ item.text }}
  </div>
  ```

  `v-for`, JavaScript'in yerleşik `Map` ve `Set` türleri de dahil olmak üzere [Iterable Protocol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols#The_iterable_protocol) kurallarını uygulayan değerlerle de çalışabilir.

- **Ayrıca bakınız**
  - [Liste Render Etme](/guide/essentials/list)

## v-on {#v-on}

Elemente bir olay dinleyicisi ekler.

- **Kısa yazım:** `@`

- **Beklenen değer:** `Function | Inline Statement | Object (without argument)`

- **Argüman:** `event` (nesne söz dizimi kullanılıyorsa isteğe bağlıdır)

- **Değiştiriciler**

  - `.stop` - `event.stopPropagation()` metodunu çağırır.
  - `.prevent` - `event.preventDefault()` metodunu çağırır.
  - `.capture` - olay dinleyicisini capture modunda ekler.
  - `.self` - işleyiciyi yalnızca olay bu elementten gönderildiyse tetikler.
  - `.{keyAlias}` - işleyiciyi yalnızca belirli tuşlarda tetikler.
  - `.once` - işleyiciyi en fazla bir kez tetikler.
  - `.left` - işleyiciyi yalnızca sol fare düğmesi olaylarında tetikler.
  - `.right` - işleyiciyi yalnızca sağ fare düğmesi olaylarında tetikler.
  - `.middle` - işleyiciyi yalnızca orta fare düğmesi olaylarında tetikler.
  - `.passive` - DOM olayını `{ passive: true }` ile ekler.

- **Ayrıntılar**

  Olay türü argümanla belirtilir. İfade bir metot adı veya satır içi bir deyim olabilir. Değiştirici (modifier) varsa ifade yazılmayabilir.

  Normal bir elementte kullanıldığında yalnızca [**yerel DOM olaylarını**](https://developer.mozilla.org/en-US/docs/Web/Events) dinler. Custom element bileşeninde kullanıldığında o alt bileşenin emit ettiği **özel olayları** dinler.

  Yerel DOM olayları dinlenirken metot, tek argüman olarak yerel olayı alır. Satır içi deyim kullanılıyorsa deyim özel `$event` özelliğine erişebilir: `v-on:click="handle('ok', $event)"`.

  `v-on` ile argüman vermeden olay ve dinleyici çiftlerinden oluşan bir nesneyi de bağlayabilirsiniz. Nesne söz diziminin hiçbir değiştiriciyi desteklemediğini unutmayın.

- **Örnek**

  ```vue-html
  <!-- metot işleyicisi -->
  <button v-on:click="doThis"></button>

  <!-- dinamik olay -->
  <button v-on:[event]="doThis"></button>

  <!-- satır içi deyim -->
  <button v-on:click="doThat('hello', $event)"></button>

  <!-- kısa yazım -->
  <button @click="doThis"></button>

  <!-- dinamik olayın kısa yazımı -->
  <button @[event]="doThis"></button>

  <!-- yayılmayı durdurma -->
  <button @click.stop="doThis"></button>

  <!-- varsayılan davranışı engelleme -->
  <button @click.prevent="doThis"></button>

  <!-- ifade olmadan varsayılan davranışı engelleme -->
  <form @submit.prevent></form>

  <!-- değiştiricileri zincirleme -->
  <button @click.stop.prevent="doThis"></button>

  <!-- keyAlias kullanan tuş değiştiricisi -->
  <input @keyup.enter="onEnter" />

  <!-- click olayı en fazla bir kez tetiklenir -->
  <button v-on:click.once="doThis"></button>

  <!-- nesne söz dizimi -->
  <button v-on="{ mousedown: doThis, mouseup: doThat }"></button>
  ```

  Bir alt bileşendeki özel olayları dinleme (alt bileşen "my-event" olayını emit ettiğinde işleyici çağrılır):

  ```vue-html
  <MyComponent @my-event="handleThis" />

  <!-- satır içi deyim -->
  <MyComponent @my-event="handleThis(123, $event)" />
  ```

- **Ayrıca bakınız**
  - [Olay İşleme](/guide/essentials/event-handling)
  - [Bileşenler - Özel Olaylar](/guide/essentials/component-basics#listening-to-events)

## v-bind {#v-bind}

Bir veya daha fazla niteliği ya da bir bileşen prop'unu dinamik olarak bir ifadeye bağlar.

- **Kısa yazım:**
  - `:` veya `.` (`.prop` değiştiricisi kullanılırken)
  - Niteliğin adı ile bağlanan değerin adı aynıysa değeri yazmayabilirsiniz (3.4+ gerekir).

- **Beklenen değer:** `any (with argument) | Object (without argument)`

- **Argüman:** `attrOrProp (optional)`

- **Değiştiriciler**

  - `.camel` - kebab-case nitelik adını camelCase'e dönüştürür.
  - `.prop` - bağlamanın DOM özelliği olarak ayarlanmasını zorunlu kılar (3.2+).
  - `.attr` - bağlamanın DOM niteliği olarak ayarlanmasını zorunlu kılar (3.2+).

- **Kullanım**

  `v-bind`, `class` veya `style` niteliğini bağlarken dizi ve nesne gibi ek değer türlerini destekler. Daha fazla ayrıntı için aşağıda bağlantısı verilen rehber bölümüne bakın.

  Bir elemente bir değer bağladığınızda Vue varsayılan olarak `in` operatörüyle ilgili anahtarın elementte bir özellik olarak tanımlı olup olmadığını denetler. Özellik tanımlıysa Vue değeri nitelik yerine DOM özelliği olarak ayarlar. Bu davranış çoğu durumda işe yarar. Ancak `.prop` veya `.attr` değiştiricilerini açıkça belirterek bu davranışı değiştirebilirsiniz. Özellikle [custom element'lerle çalışırken](/guide/extras/web-components#passing-dom-properties) bazen bunu yapmanız gerekir.

  Bir bileşen prop'unu `v-bind` ile bağlamak için prop'un alt bileşende doğru biçimde bildirilmiş olması gerekir.

  Argüman vermeden `v-bind` ile nitelik adlarını ve değerlerini çiftler hâlinde içeren bir nesneyi bağlayabilirsiniz.

- **Örnek**

  ```vue-html
  <!-- nitelik bağlama -->
  <img v-bind:src="imageSrc" />

  <!-- dinamik nitelik adı -->
  <button v-bind:[key]="value"></button>

  <!-- kısa yazım -->
  <img :src="imageSrc" />

  <!-- aynı adla kısa yazım (3.4+), :src="src" biçimine genişler -->
  <img :src />

  <!-- dinamik nitelik adının kısa yazımı -->
  <button :[key]="value"></button>

  <!-- satır içinde dizeleri birleştirerek -->
  <img :src="'/path/to/images/' + fileName" />

  <!-- sınıf bağlama -->
  <div :class="{ red: isRed }"></div>
  <div :class="[classA, classB]"></div>
  <div :class="[classA, { classB: isB, classC: isC }]"></div>

  <!-- stil bağlama -->
  <div :style="{ fontSize: size + 'px' }"></div>
  <div :style="[styleObjectA, styleObjectB]"></div>

  <!-- niteliklerden oluşan bir nesneyi bağlama -->
  <div v-bind="{ id: someProp, 'other-attr': otherProp }"></div>

  <!-- prop bağlama. "prop", alt bileşende bildirilmelidir. -->
  <MyComponent :prop="someThing" />

  <!-- üst ve alt bileşenin ortak prop'larını alt bileşene geçirme -->
  <MyComponent v-bind="$props" />

  <!-- XLink -->
  <svg><a :xlink:special="foo"></a></svg>
  ```

  `.prop` değiştiricisinin kendine özgü kısa yazımı da vardır (`.`):

  ```vue-html
  <div :someProperty.prop="someObject"></div>

  <!-- şuna eşdeğerdir -->
  <div .someProperty="someObject"></div>
  ```

  `.camel` değiştiricisi, DOM içi şablonlar kullanılırken bir `v-bind` nitelik adının camelCase'e dönüştürülmesini sağlar. Örneğin SVG `viewBox` niteliği:

  ```vue-html
  <svg :view-box.camel="viewBox"></svg>
  ```

  Dize şablonları kullanıyorsanız veya şablonu bir derleme adımıyla (build step) önceden derliyorsanız `.camel` gerekmez.

- **Ayrıca bakınız**
  - [Sınıf ve Stil Bağlamaları](/guide/essentials/class-and-style)
  - [Bileşenler - Prop Geçirmenin Ayrıntıları](/guide/components/props#prop-passing-details)

## v-model {#v-model}

Bir form girdisi elementinde veya bileşende çift yönlü bağlama (two-way binding) oluşturur.

- **Beklenen değer:** form girdisi elementinin değerine veya bileşenlerin çıktısına göre değişir

- **Kullanılabildiği yerler:**

  - `<input>`
  - `<select>`
  - `<textarea>`
  - bileşenler

- **Değiştiriciler**

  - [`.lazy`](/guide/essentials/forms#lazy) - `input` yerine `change` olaylarını dinler
  - [`.number`](/guide/essentials/forms#number) - geçerli bir girdi dizesini (string) sayıya dönüştürür
  - [`.trim`](/guide/essentials/forms#trim) - girdinin başındaki ve sonundaki boşlukları kırpar

- **Ayrıca bakınız**

  - [Form Girdisi Bağlamaları](/guide/essentials/forms)
  - [Bileşen Olayları - `v-model` ile Kullanım](/guide/components/v-model)

## v-slot {#v-slot}

İsimli slot'ları veya prop almayı bekleyen kapsamlı slot'ları (scoped slot) belirtir.

- **Kısa yazım:** `#`

- **Beklenen değer:** Fonksiyon argümanı olarak kullanılabilen bir JavaScript ifadesi. Yapı bozumu (destructure) da desteklenir. İfade isteğe bağlıdır ve yalnızca slot'a prop geçirilmesi bekleniyorsa gerekir.

- **Argüman:** slot adı (isteğe bağlıdır, varsayılanı `default`)

- **Kullanılabildiği yerler:**

  - `<template>`
  - [bileşenler](/guide/components/slots#scoped-slots) (prop alan tek bir varsayılan slot için)

- **Örnek**

  ```vue-html
  <!-- İsimli slot'lar -->
  <BaseLayout>
    <template v-slot:header>
      Header content
    </template>

    <template v-slot:default>
      Default slot content
    </template>

    <template v-slot:footer>
      Footer content
    </template>
  </BaseLayout>

  <!-- Prop alan isimli slot -->
  <InfiniteScroll>
    <template v-slot:item="slotProps">
      <div class="item">
        {{ slotProps.item.text }}
      </div>
    </template>
  </InfiniteScroll>

  <!-- Yapı bozumuyla prop alan varsayılan slot -->
  <Mouse v-slot="{ x, y }">
    Mouse position: {{ x }}, {{ y }}
  </Mouse>
  ```

- **Ayrıca bakınız**
  - [Bileşenler - Slot'lar](/guide/components/slots)

## v-pre {#v-pre}

Bu elementin ve tüm alt öğelerinin derlenmesini atlar.

- **İfade beklemez**

- **Ayrıntılar**

  `v-pre` bulunan elementin içindeki tüm Vue şablon söz dizimi korunur ve olduğu gibi render edilir. En yaygın kullanım senaryosu, çift süslü parantezli etiketleri ham hâlleriyle göstermektir.

- **Örnek**

  ```vue-html
  <span v-pre>{{ this will not be compiled }}</span>
  ```

## v-once {#v-once}

Elementi ve bileşeni yalnızca bir kez render eder, sonraki güncellemeleri atlar.

- **İfade beklemez**

- **Ayrıntılar**

  Sonraki yeniden render işlemlerinde element/bileşen ve tüm alt öğeleri statik içerik olarak değerlendirilip atlanır. Bu, güncelleme performansını iyileştirmek için kullanılabilir.

  ```vue-html
  <!-- tek element -->
  <span v-once>This will never change: {{msg}}</span>
  <!-- alt öğeleri olan element -->
  <div v-once>
    <h1>Comment</h1>
    <p>{{msg}}</p>
  </div>
  <!-- bileşen -->
  <MyComponent v-once :comment="msg"></MyComponent>
  <!-- `v-for` yönergesi -->
  <ul>
    <li v-for="i in list" v-once>{{i}}</li>
  </ul>
  ```

  3.2 sürümünden itibaren [`v-memo`](#v-memo) ile şablonun bir bölümünü memoize edebilir ve hangi koşullarda geçersiz sayılacağını belirleyebilirsiniz.

- **Ayrıca bakınız**
  - [Veri Bağlama Söz Dizimi - interpolasyonlar](/guide/essentials/template-syntax#text-interpolation)
  - [v-memo](#v-memo)

## v-memo {#v-memo}

- Yalnızca 3.2+ sürümlerinde desteklenir

- **Beklenen değer:** `any[]`

- **Ayrıntılar**

  Şablonun bir alt ağacını memoize eder. Hem elementlerde hem de bileşenlerde kullanılabilir. Yönerge, memoization için karşılaştırılacak bağımlılık değerlerinden oluşan sabit uzunlukta bir dizi bekler. Önceki render işleminden bu yana dizideki hiçbir değer değişmemişse alt ağacın tamamı için güncellemeler atlanır. Örneğin:

  ```vue-html
  <div v-memo="[valueA, valueB]">
    ...
  </div>
  ```

  Bileşen yeniden render edilirken hem `valueA` hem de `valueB` aynı kalırsa bu `<div>` ve alt öğeleri için tüm güncellemeler atlanır. Alt ağacın memoize edilmiş kopyası yeniden kullanılabildiği için sanal DOM'da sanal düğüm (vnode) oluşturma adımı bile atlanır.

  Memoization dizisini doğru belirtmek önemlidir. Aksi hâlde uygulanması gereken güncellemeleri atlayabiliriz. Boş bir bağımlılık dizisiyle kullanılan `v-memo` (`v-memo="[]"`), işlev açısından `v-once` ile eşdeğerdir.

  **`v-for` ile kullanım**

  `v-memo` yalnızca performansın kritik olduğu senaryolardaki mikro optimizasyonlar için sunulur ve nadiren gerekir. Yararlı olabileceği en yaygın durum, büyük `v-for` listelerini (`length > 1000` olduğunda) render etmektir:

  ```vue-html
  <div v-for="item in list" :key="item.id" v-memo="[item.id === selected]">
    <p>ID: {{ item.id }} - selected: {{ item.id === selected }}</p>
    <p>...more child nodes</p>
  </div>
  ```

  Bileşenin `selected` durumu (state) değiştiğinde öğelerin çoğu aynı kalsa bile çok sayıda sanal düğüm oluşturulur. Burada `v-memo` ile şunu söylüyoruz: "Bu öğeyi yalnızca seçildiğinde veya seçimi kaldırıldığında güncelle." Böylece değişiklikten etkilenmeyen her öğe önceki sanal düğümünü yeniden kullanabilir ve farkları belirleme (diffing) adımını tamamen atlayabilir. Vue, `item.id` değerini öğenin `:key` değerinden otomatik olarak çıkarabildiği için burada `item.id` değerini bağımlılık dizisine eklememiz gerekmez.

  :::warning
  `v-memo`'yu `v-for` ile kullanırken ikisinin de aynı elementte olduğundan emin olun. **`v-memo`, `v-for` içinde çalışmaz.**
  :::

  Bazı uç durumlarda alt bileşenin güncellenip güncellenmeyeceğine ilişkin denetim artık optimize edilmez. Böyle durumlarda istenmeyen güncellemeleri elle önlemek için bileşenlerde de `v-memo` kullanabilirsiniz. Ancak gerekli güncellemelerin atlanmaması için doğru bağımlılık dizilerini belirtmek yine geliştiricinin sorumluluğundadır.

- **Ayrıca bakınız**
  - [v-once](#v-once)

## v-cloak {#v-cloak}

Derlenmemiş şablonu hazır olana kadar gizlemek için kullanılır.

- **İfade beklemez**

- **Ayrıntılar**

  **Bu yönerge yalnızca derleme adımı olmayan kurulumlarda gerekir.**

  DOM içi şablonlar kullanıldığında derlenmemiş şablonlar bir anlığına görünebilir. Mount edilen bileşen çift süslü parantezli etiketleri render edilmiş içerikle değiştirene kadar kullanıcı bu etiketleri ham hâlleriyle görebilir.

  `v-cloak`, ilişkili bileşen örneği (instance) mount edilene kadar elementte kalır. `[v-cloak] { display: none }` gibi CSS kurallarıyla birlikte, bileşen hazır olana kadar ham şablonları gizlemek için kullanılabilir.

- **Örnek**

  ```css
  [v-cloak] {
    display: none;
  }
  ```

  ```vue-html
  <div v-cloak>
    {{ message }}
  </div>
  ```

  `<div>`, derleme tamamlanana kadar görünmez.
