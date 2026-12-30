# Olay İşleme {#event-handling}

<div class="options-api">
  <VueSchoolLink href="https://vueschool.io/lessons/user-events-in-vue-3" title="Ücretsiz Vue.js Olaylar Dersi"/>
</div>

<div class="composition-api">
  <VueSchoolLink href="https://vueschool.io/lessons/vue-fundamentals-capi-user-events-in-vue-3" title="Ücretsiz Vue.js Olaylar Dersi"/>
</div>

## Olayları Dinleme {#listening-to-events}

DOM olaylarını dinlemek ve tetiklendiklerinde JavaScript çalıştırmak için genellikle `@` sembolüyle kısalttığımız `v-on` yönergesini (directive) kullanabiliriz. Kullanımı `v-on:click="handler"` ya da kısa yazımıyla `@click="handler"` şeklindedir.

İşleyici değeri aşağıdakilerden biri olabilir:

1. **Satır içi işleyiciler:** Olay tetiklendiğinde çalıştırılacak satır içi JavaScript (yerel `onclick` niteliğine benzer).

2. **Metot işleyicileri:** Bileşende tanımlı bir metoda işaret eden özellik adı veya yolu.

## Satır İçi İşleyiciler {#inline-handlers}

Satır içi işleyiciler genellikle basit durumlarda kullanılır. Örneğin:

<div class="composition-api">

```js
const count = ref(0)
```

</div>
<div class="options-api">

```js
data() {
  return {
    count: 0
  }
}
```

</div>

```vue-html
<button @click="count++">Add 1</button>
<p>Count is: {{ count }}</p>
```

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNo9jssKgzAURH/lko0tgrbbEqX+Q5fZaLxiqHmQ3LgJ+fdqFZcD58xMYp1z1RqRvRgP0itHEJCia4VR2llPkMDjBBkmbzUUG1oII4y0JhBIGw2hh2Znbo+7MLw+WjZ/C4TaLT3hnogPkcgaeMtFyW8j2GmXpWBtN47w5PWBHLhrPzPCKfWDXRHmPsCAaOBfgSOkdH3IGUhpDBWv9/e8vsZZ/gFFhFJN)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNo9jcEKgzAQRH9lyKlF0PYqqdR/6DGXaLYo1RjiRgrivzepIizLzu7sm1XUzuVLIFEKObe+d1wpS183eYahtw4DY1UWMJr15ZpmxYAnDt7uF0BxOwXL5Evc0kbxlmyxxZLFyY2CaXSDZkqKZROYJ4tnO/Tt56HEgckyJaraGNxlsVt2u6teHeF40s20EDo9oyGy+CPIYF1xULBt4H6kOZeFiwBZnOFi+wH0B1hk)

</div>

## Metot İşleyicileri {#method-handlers}

Ancak birçok olay işleyicisinin mantığı daha karmaşıktır ve satır içi işleyiciler buna genellikle uygun olmaz. Bu nedenle `v-on`, çağırmak istediğiniz bileşen metodunun adını veya yolunu da kabul eder.

Örneğin:

<div class="composition-api">

```js
const name = ref('Vue.js')

function greet(event) {
  alert(`Hello ${name.value}!`)
  // `event`, yerel DOM olayıdır
  if (event) {
    alert(event.target.tagName)
  }
}
```

</div>
<div class="options-api">

```js
data() {
  return {
    name: 'Vue.js'
  }
},
methods: {
  greet(event) {
    // metotların içindeki `this`, o anda etkin olan örneği işaret eder
    alert(`Hello ${this.name}!`)
    // `event`, yerel DOM olayıdır
    if (event) {
      alert(event.target.tagName)
    }
  }
}
```

</div>

```vue-html
<!-- `greet`, yukarıda tanımlanan metodun adıdır -->
<button @click="greet">Greet</button>
```

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNpVj0FLxDAQhf/KMwjtXtq7dBcFQS/qzVMOrWFao2kSkkkvpf/dJIuCEBgm771vZnbx4H23JRJ3YogqaM+IxMlfpNWrd4GxI9CMA3NwK5psbaSVVjkbGXZaCediaJv3RN1XbE5FnZNVrJ3FEoi4pY0sn7BLC0yGArfjMxnjcLsXQrdNJtFxM+Ys0PcYa2CEjuBPylNYb4THtxdUobj0jH/YX3D963gKC5WyvGZ+xR7S5jf01yPzeblhWr2ZmErHw0dizivfK6PV91mKursUl6dSh/4qZ+vQ/+XE8QODonDi)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNplUE1LxDAQ/StjEbYL0t5LXRQEvag3Tz00prNtNE1CMilC6X83SUkRhJDJfLz3Jm8tHo2pFo9FU7SOW2Ho0in8MdoSDHhlXhKsnQIYGLHyvL8BLJK3KmcAis3YwOnDY/XlTnt1i2G7i/eMNOnBNRkwWkQqcUFFByVAXUNPk3A9COXEgBkGRgtFDkgDTQjcWxuAwDiJBeMsMcUxszCJlsr+BaXUcLtGwiqut930579KST1IBd5Aqlgie3p/hdTIk+IK//bMGqleEbMjxjC+BZVDIv0+m9CpcNr6MDgkhLORjDBm1H56Iq3ggUvBv++7IhnUFZfnGNt6b4fRtj5wxfYL9p+Sjw==)

</div>

Metot işleyicisi, kendisini tetikleyen yerel DOM Event nesnesini otomatik olarak alır. Yukarıdaki örnekte olayı gönderen elemente `event.target` üzerinden erişebiliyoruz.

<div class="composition-api">

Ayrıca bakınız: [Olay İşleyicilerinin Türlerini Belirtme](/guide/typescript/composition-api#typing-event-handlers) <sup class="vt-badge ts" />

</div>
<div class="options-api">

Ayrıca bakınız: [Olay İşleyicilerinin Türlerini Belirtme](/guide/typescript/options-api#typing-event-handlers) <sup class="vt-badge ts" />

</div>

### Metot ve Satır İçi İşleyici Ayrımı {#method-vs-inline-detection}

Şablon derleyicisi, `v-on` değerinin geçerli bir JavaScript tanımlayıcısı veya özellik erişim yolu olup olmadığına bakarak metot işleyicilerini tespit eder. Örneğin `foo`, `foo.bar` ve `foo['bar']` metot işleyicisi, `foo()` ve `count++` ise satır içi işleyici olarak değerlendirilir.

## Satır İçi İşleyicilerde Metot Çağırma {#calling-methods-in-inline-handlers}

Doğrudan bir metot adına bağlamak yerine, satır içi işleyicide metot da çağırabiliriz. Böylece metoda yerel olay yerine kendi argümanlarımızı geçirebiliriz:

<div class="composition-api">

```js
function say(message) {
  alert(message)
}
```

</div>
<div class="options-api">

```js
methods: {
  say(message) {
    alert(message)
  }
}
```

</div>

```vue-html
<button @click="say('hello')">Say hello</button>
<button @click="say('bye')">Say bye</button>
```

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp9jTEOwjAMRa8SeSld6I5CBWdg9ZJGBiJSN2ocpKjq3UmpFDGx+Vn//b/ANYTjOxGcQEc7uyAqkqTQI98TW3ETq2jyYaQYzYNatSArZTzNUn/IK7Ludr2IBYTG4I3QRqKHJFJ6LtY7+zojbIXNk7yfmhahv5msvqS7PfnHGjJVp9w/hu7qKKwfEd1NSg==)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNptjUEKwjAQRa8yZFO7sfsSi57B7WzGdjTBtA3NVC2ldzehEFwIw8D7vM9f1cX742tmVSsd2sl6aXDgjx8ngY7vNDuBFQeAnsWMXagToQAEWg49h0APLncDAIUcT5LzlKJsqRBfPF3ljQjCvXcknEj0bRYZBzi3zrbPE6o0UBhblKiaKy1grK52J/oA//23IcmNBD8dXeVBtX0BF0pXsg==)

</div>

## Satır İçi İşleyicilerde Olay Argümanına Erişim {#accessing-event-argument-in-inline-handlers}

Bazen satır içi işleyicide özgün DOM olayına da erişmemiz gerekir. Olayı özel `$event` değişkeniyle bir metoda geçirebilir veya satır içi bir ok fonksiyonu kullanabilirsiniz:

```vue-html
<!-- özel $event değişkenini kullanarak -->
<button @click="warn('Form cannot be submitted yet.', $event)">
  Submit
</button>

<!-- satır içi ok fonksiyonu kullanarak -->
<button @click="(event) => warn('Form cannot be submitted yet.', event)">
  Submit
</button>
```

<div class="composition-api">

```js
function warn(message, event) {
  // artık yerel olaya erişebiliyoruz
  if (event) {
    event.preventDefault()
  }
  alert(message)
}
```

</div>
<div class="options-api">

```js
methods: {
  warn(message, event) {
    // artık yerel olaya erişebiliyoruz
    if (event) {
      event.preventDefault()
    }
    alert(message)
  }
}
```

</div>

## Olay Değiştiricileri {#event-modifiers}

Olay işleyicilerinde `event.preventDefault()` veya `event.stopPropagation()` çağırmak çok yaygın bir ihtiyaçtır. Bunu metotların içinde rahatça yapabilsek de metotların DOM olayı ayrıntılarıyla uğraşmak yerine yalnızca veri mantığıyla ilgilenmesi daha iyi olur.

Vue bu sorunu çözmek için `v-on` ile kullanılan **olay değiştiricileri** sağlar. Değiştiricilerin (modifier), yönergelerin sonuna nokta ile eklenen son ekler olduğunu hatırlayın.

- `.stop`
- `.prevent`
- `.self`
- `.capture`
- `.once`
- `.passive`

```vue-html
<!-- tıklama olayının yayılması durdurulur -->
<a @click.stop="doThis"></a>

<!-- submit olayı artık sayfayı yeniden yüklemez -->
<form @submit.prevent="onSubmit"></form>

<!-- değiştiriciler zincirlenebilir -->
<a @click.stop.prevent="doThat"></a>

<!-- yalnızca değiştirici -->
<form @submit.prevent></form>

<!-- işleyiciyi yalnızca event.target elementin kendisiyse tetikler -->
<!-- yani olay bir alt elementten geliyorsa tetiklemez -->
<div @click.self="doThat">...</div>
```

::: tip
Değiştiricileri kullanırken sıra önemlidir, çünkü ilgili kod aynı sırayla üretilir. Bu nedenle `@click.prevent.self`, **elementin kendisinde ve alt elementlerinde tıklamanın varsayılan davranışını** engeller. `@click.self.prevent` ise yalnızca elementin kendisinde tıklamanın varsayılan davranışını engeller.
:::

`.capture`, `.once` ve `.passive` değiştiricileri, [yerel `addEventListener` metodunun seçeneklerine](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener#options) karşılık gelir:

```vue-html
<!-- olay dinleyicisini eklerken capture modunu kullanır -->
<!-- yani içteki bir elementi hedefleyen olay, o element -->
<!-- tarafından işlenmeden önce burada işlenir -->
<div @click.capture="doThis">...</div>

<!-- tıklama olayı en fazla bir kez tetiklenir -->
<a @click.once="doThis"></a>

<!-- scroll olayının varsayılan davranışı (kaydırma), -->
<!-- `event.preventDefault()` içerme ihtimaline karşı `onScroll`'un -->
<!-- tamamlanmasını beklemek yerine hemen gerçekleşir -->
<div @scroll.passive="onScroll">...</div>
```

`.passive` değiştiricisi genellikle [mobil cihazlarda performansı artırmak](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener#improving_scroll_performance_using_passive_listeners) için dokunma olayı dinleyicileriyle kullanılır.

::: tip
`.passive` ve `.prevent` değiştiricilerini birlikte kullanmayın. `.passive`, olayın varsayılan davranışını engelleme niyetinizin _olmadığını_ tarayıcıya zaten bildirir. İkisini birlikte kullanırsanız büyük olasılıkla tarayıcıdan bir uyarı alırsınız.
:::

## Tuş Değiştiricileri {#key-modifiers}

Klavye olaylarını dinlerken genellikle belirli tuşları kontrol etmemiz gerekir. Vue, tuş olaylarını dinlerken `v-on` veya `@` için tuş değiştiricileri eklemeye izin verir:

```vue-html
<!-- `submit`, yalnızca `key` değeri `Enter` olduğunda çağrılır -->
<input @keyup.enter="submit" />
```

[`KeyboardEvent.key`](https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values) üzerinden sunulan geçerli tuş adlarını kebab-case biçimine dönüştürerek doğrudan değiştirici olarak kullanabilirsiniz.

```vue-html
<input @keyup.page-down="onPageDown" />
```

Yukarıdaki örnekte işleyici yalnızca `$event.key` değeri `'PageDown'` olduğunda çağrılır.

### Tuş Takma Adları {#key-aliases}

Vue, en sık kullanılan tuşlar için takma adlar sağlar:

- `.enter`
- `.tab`
- `.delete` (hem "Delete" hem de "Backspace" tuşunu yakalar)
- `.esc`
- `.space`
- `.up`
- `.down`
- `.left`
- `.right`

### Sistem Değiştirici Tuşları {#system-modifier-keys}

Fare veya klavye olay dinleyicilerini yalnızca ilgili değiştirici tuş basılıyken tetiklemek için aşağıdaki değiştiricileri kullanabilirsiniz:

- `.ctrl`
- `.alt`
- `.shift`
- `.meta`

::: tip Not
Macintosh klavyelerinde meta, command tuşudur (⌘). Windows klavyelerinde meta, Windows tuşudur (⊞). Sun Microsystems klavyelerinde meta, içi dolu bir elmasla (◆) işaretlenir. Bazı klavyelerde, özellikle MIT ve Lisp makinesi klavyeleri ile Knight klavyesi ve space-cadet klavyesi gibi ardıllarında meta tuşunun üzerinde “META” yazar. Symbolics klavyelerinde ise “META” veya “Meta” yazar.
:::

Örneğin:

```vue-html
<!-- Alt + Enter -->
<input @keyup.alt.enter="clear" />

<!-- Ctrl + Tıklama -->
<div @click.ctrl="doSomething">Do something</div>
```

::: tip
Değiştirici tuşların normal tuşlardan farklı olduğunu unutmayın. `keyup` olaylarıyla kullanıldıklarında, olay emit edildiği anda basılı olmaları gerekir. Başka bir deyişle `keyup.ctrl`, yalnızca `ctrl` tuşunu basılı tutarken başka bir tuşu bıraktığınızda tetiklenir. Yalnızca `ctrl` tuşunu bırakırsanız tetiklenmez.
:::

### `.exact` Değiştiricisi {#exact-modifier}

`.exact` değiştiricisi, bir olayı tetiklemek için gereken sistem değiştiricilerinin tam kombinasyonunu belirlemenizi sağlar.

```vue-html
<!-- Alt veya Shift tuşuna da basılı olsa bile tetiklenir -->
<button @click.ctrl="onClick">A</button>

<!-- yalnızca Ctrl basılıyken ve başka hiçbir tuş basılı değilken tetiklenir -->
<button @click.ctrl.exact="onCtrlClick">A</button>

<!-- yalnızca hiçbir sistem değiştirici tuşu basılı değilken tetiklenir -->
<button @click.exact="onClick">A</button>
```

## Fare Düğmesi Değiştiricileri {#mouse-button-modifiers}

- `.left`
- `.right`
- `.middle`

Bu değiştiriciler, işleyiciyi belirli bir fare düğmesinin tetiklediği olaylarla sınırlar.

Ancak `.left`, `.right` ve `.middle` adlarının sağ elle kullanılan tipik fare düzenine dayandığını unutmayın. Bu adlar aslında fiziksel düğmeleri değil, sırasıyla "ana", "ikincil" ve "yardımcı" işaretleme aygıtı olay tetikleyicilerini temsil eder. Bu nedenle sol elle kullanılan bir fare düzeninde "ana" düğme fiziksel olarak sağdaki düğme olabilir ama yine de `.left` değiştiricili işleyiciyi tetikler. Bir dokunmatik yüzey de tek parmakla dokunuşta `.left`, iki parmakla dokunuşta `.right`, üç parmakla dokunuşta `.middle` işleyicisini tetikleyebilir. Benzer şekilde "fare" olayları üreten diğer cihazların ve olay kaynaklarının, "sol" ve "sağ" ile hiçbir ilgisi olmayan tetikleme biçimleri olabilir.
