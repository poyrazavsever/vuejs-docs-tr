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

1. **Satır içi işleyiciler:** Olay tetiklendiğinde çalıştırılacak satır içi JavaScript (native `onclick` niteliğine benzer).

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
<button @click="count++">1 Ekle</button>
<p>Sayaç: {{ count }}</p>
```

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNo9jkEKwjAURK/yyUal0OhW0qILDyFkU9NfKGmTkP4UNOQsnqF7d/ZgUipdDryZN5FdncvHgOzMxKB86wgGpOBKadreWU8QwWMDCRpve9iNAXfSSKOsGQiUDYbQQ7Ew++NBGsHXlXKBBGHvuopwSSQegcgauKiuVbqQ7N/OMsnKE9x0h4KvzMq78h505eeprnQL9fczv3t8IsS4iVMCjS+gedJdZep5ygVfvgu+qVn6AWGcVZY=)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNo9jkFqwzAQRa/y0aolEKfboJp20UMEZqNaEzBSxkIdlbZGZ+kZvO+uPlgQDtnN/P/m/5nNa0r7z8LmaOzHkMekPQl/pSkrPJ9diYqZBPBO3cNjm0mBzFqybA5AOkxFlPMRh6aQ1oZVkkpiu3suiVW+pOiU26b2vahOgpchjkN4JnOL2e3I9E94C5FttzEbn/pTCS6vi3dhhP//W38v/M2YZ9xOUSsC/0DXJUQnfl32tkt9e+NebeoVBABbrQ==)

</div>

## Metot İşleyicileri {#method-handlers}

Ancak birçok olay işleyicisinin mantığı daha karmaşıktır ve satır içi işleyiciler buna genellikle uygun olmaz. Bu nedenle `v-on`, çağırmak istediğiniz bileşen metodunun adını veya yolunu da kabul eder.

Örneğin:

<div class="composition-api">

```js
const name = ref('Vue.js')

function greet(event) {
  alert(`Merhaba ${name.value}!`)
  // `event`, native DOM olayıdır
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
    alert(`Merhaba ${this.name}!`)
    // `event`, native DOM olayıdır
    if (event) {
      alert(event.target.tagName)
    }
  }
}
```

</div>

```vue-html
<!-- `greet`, yukarıda tanımlanan metodun adıdır -->
<button @click="greet">Selamla</button>
```

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNpVj8FKxEAMhl8lDkJbkPYu3aLgdfUgeJpDszWtozOZYZopSOlD7Tvsg8l0UfAUknz5+LOqxxDqJZG6V+08RBMEZpIUOs3GBR8FVog0wgZj9A6KJVGhWfPgeRZgdASHDJTFW6L6cy6qvB0TD2I8wxSJpKSFWCpYNQOgpShlf6T4gSeE2zU76gVtou2mrzLSNNDvJ/0dMIpZCJ5ejuAtfl/O75dzzJAZ4Z/317zPasE4US7TMzrarZvmTXPbXL/scsxWyAWLQrmT9pREPMPDYM3wddBqD69V90oWncW2uQJdtvxdqu0HuFVziA==)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNplkLFqw0AMhl9FNYUkEOw9uKGFrmmHQqcbrMSKo+Ysm7NsWoKfJWNnL3mBuO9VLsFuoMvpJKTv//kPwVNZhk1NwSKIq43jUpdG6LMsnEJKW6ytwsEIQIqK09n1D+BIaydDByCY0wIm7zWFH9XkOm19aef+zUl3RVothoPMEemUGhKd/UGiyC8WatH1nQCfv1lS2jMkuuMqmQPpngXWbOnnSALnkxPqjywM2flUKTl2AwstOZ0mK3I7XCPcHzwi9Dbbu2R2o5hcXCRzEFRuCJ5fV1BY/Oq7tO9GHG/hn91B5DIPFV1GvmQvmNOo0N5mYaQ1EkdjzkZipby0qOQ7jde1aiHwuLG82T+Y4JKTCZZvZDG3GEfXhaWnjJdB+wvIOJt2)

</div>

Metot işleyicisi, kendisini tetikleyen native DOM Event nesnesini otomatik olarak alır. Yukarıdaki örnekte olayı gönderen elemente `event.target` üzerinden erişebiliyoruz.

<div class="composition-api">

Ayrıca bakınız: [Olay İşleyicilerine Tür Verme](/guide/typescript/composition-api#typing-event-handlers) <sup class="vt-badge ts" />

</div>
<div class="options-api">

Ayrıca bakınız: [Olay İşleyicilerine Tür Verme](/guide/typescript/options-api#typing-event-handlers) <sup class="vt-badge ts" />

</div>

### Metot ve Satır İçi İşleyici Ayrımı {#method-vs-inline-detection}

Şablon derleyicisi, `v-on` değerinin geçerli bir JavaScript tanımlayıcısı veya özellik erişim yolu olup olmadığına bakarak metot işleyicilerini tespit eder. Örneğin `foo`, `foo.bar` ve `foo['bar']` metot işleyicisi, `foo()` ve `count++` ise satır içi işleyici olarak değerlendirilir.

## Satır İçi İşleyicilerde Metot Çağırma {#calling-methods-in-inline-handlers}

Doğrudan bir metot adına bağlamak yerine, satır içi işleyicide metot da çağırabiliriz. Böylece metoda native olay yerine kendi argümanlarımızı aktarabiliriz:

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
<button @click="say('merhaba')">Merhaba de</button>
<button @click="say('hoşça kal')">Hoşça kal de</button>
```

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp9jrEOgkAQRH9lcw3SSG9Oop2Nf7DNgqsQjuXC7ZkYwrdY+iHG/zJIgrGxm5nMm8xg9t6vr5HNxthQ9rVXCKzR5yjnKKXWnUCg26rlEOjCKQwoAOS41yVDGVFsNuM5CopVbr0j5cmpLaJqJ7ArXV02WzTTYNJyX1FBSYomP84aTmyzufwHrLrX/fkgaMh94MPX/w7YbLlhxjchrlX2)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNptjUEKwjAQRa8yZFO7sfsSi17AjdvZxHbUYjINzbQoJXeXsVAQ3M3/vD9vMacY9/NEpjY2tWMfpUGmVxxGgY5ubvICCzJAIHkMXao1oQAk994FSsndqVwJABTnaZSt1xYl6yAjZ2RbbQ5kKxSid0KaxF4nkYHh2Pq+fR7QqKBI5F0oSjTNRS/oyFYr2Ojz/yOm7+JMv7itNqHJHyEvV2o=)

</div>

## Satır İçi İşleyicilerde Olay Argümanına Erişim {#accessing-event-argument-in-inline-handlers}

Bazen satır içi işleyicide özgün DOM olayına da erişmemiz gerekir. Olayı özel `$event` değişkeniyle bir metoda aktarabilir veya satır içi bir ok fonksiyonu kullanabilirsiniz:

```vue-html
<!-- özel $event değişkenini kullanarak -->
<button @click="warn('Form cannot be submitted yet.', $event)">
  Gönder
</button>

<!-- satır içi ok fonksiyonu kullanarak -->
<button @click="(event) => warn('Form cannot be submitted yet.', event)">
  Gönder
</button>
```

<div class="composition-api">

```js
function warn(message, event) {
  // artık native olaya erişebiliyoruz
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
    // artık native olaya erişebiliyoruz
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

`.capture`, `.once` ve `.passive` değiştiricileri, [native `addEventListener` metodunun seçeneklerine](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener#options) karşılık gelir:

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
Macintosh klavyelerinde meta, command tuşudur (⌘). Windows klavyelerinde meta, Windows tuşudur (⊞). Sun Microsystems klavyelerinde meta, içi dolu bir elmasla (◆) işaretlenir. Bazı klavyelerde, özellikle MIT ve Lisp makinesi klavyeleri ile Knight klavyesi ve space-cadet klavyesi gibi ardıllarında meta tuşunun üzerinde "META" yazar. Symbolics klavyelerinde ise "META" veya "Meta" yazar.
:::

Örneğin:

```vue-html
<!-- Alt + Enter -->
<input @keyup.alt.enter="clear" />

<!-- Ctrl + Tıklama -->
<div @click.ctrl="doSomething">Bir şey yap</div>
```

::: tip
Değiştirici tuşların normal tuşlardan farklı olduğunu unutmayın. `keyup` olaylarıyla kullanıldıklarında, olay emit edildiği anda basılı olmaları gerekir. Başka bir deyişle `keyup.ctrl`, yalnızca `ctrl` tuşunu basılı tutarken başka bir tuşu bıraktığınızda tetiklenir. Yalnızca `ctrl` tuşunu bırakırsanız tetiklenmez.
:::

### `.exact` Değiştiricisi {#exact-modifier}

`.exact` değiştiricisi, bir olayı tetiklemek için gereken sistem değiştiricilerinin tam kombinasyonunu belirlemenizi sağlar.

```vue-html
<!-- Alt veya Shift tuşu da basılı olsa bile tetiklenir -->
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
