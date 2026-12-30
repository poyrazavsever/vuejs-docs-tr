# Bildirimsel Render Etme {#declarative-rendering}

<div class="sfc">

Düzenleyicide bir Vue Tek Dosyalı Bileşeni (SFC) görüyorsunuz. SFC, birbiriyle ilişkili HTML, CSS ve JavaScript kodunu bir `.vue` dosyasında kapsülleyen, kendi içinde bir bütün oluşturan ve yeniden kullanılabilen bir kod bloğudur.

</div>

**Bildirimsel (declarative) render etme**, Vue'nun temel özelliğidir. HTML'i genişleten bir şablon söz dizimiyle JavaScript durumuna (state) göre HTML'in nasıl görünmesi gerektiğini tarif edebiliriz. Durum değiştiğinde HTML otomatik olarak güncellenir.

<div class="composition-api">

Değiştiğinde güncellemeleri tetikleyebilen durum **tepkisel** kabul edilir. Tepkisel durumu Vue'nun `reactive()` API'siyle tanımlayabiliriz. `reactive()` ile oluşturulan nesneler, sıradan nesneler gibi çalışan JavaScript [proxy'leridir](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy):

```js
import { reactive } from 'vue'

const counter = reactive({
  count: 0
})

console.log(counter.count) // 0
counter.count++
```

`reactive()` yalnızca nesnelerle çalışır. Diziler ve `Map` ile `Set` gibi yerleşik türler de buna dahildir. `ref()` ise her türden değer alabilir ve bu değeri `.value` özelliği üzerinden dışa açan bir nesne oluşturur:

```js
import { ref } from 'vue'

const message = ref('Merhaba Dünya!')

console.log(message.value) // "Merhaba Dünya!"
message.value = 'Changed'
```

`reactive()` ve `ref()` hakkındaki ayrıntıları rehberin <a target="_blank" href="/guide/essentials/reactivity-fundamentals.html">Tepkiselliğin Temelleri</a> bölümünde bulabilirsiniz.

<div class="sfc">

Bileşenin `<script setup>` bloğunda tanımladığımız tepkisel durumu doğrudan şablonda kullanabiliriz. Aşağıdaki örnekte çift süslü parantez (mustache) söz dizimini kullanarak `counter` nesnesinin ve `message` ref'inin değerlerine göre dinamik metin render ediyoruz:

</div>

<div class="html">

`createApp()` fonksiyonuna aktarılan nesne bir Vue bileşenidir. Bileşenin durumunu `setup()` fonksiyonunda tanımlamalı ve bir nesne içinde döndürmelisiniz:

```js{2,5}
setup() {
  const counter = reactive({ count: 0 })
  const message = ref('Merhaba Dünya!')
  return {
    counter,
    message
  }
}
```

Döndürülen nesnenin özelliklerini şablonda kullanabiliriz. Aşağıdaki örnekte çift süslü parantez söz dizimini kullanarak `message` değerine göre dinamik metin render ediyoruz:

</div>

```vue-html
<h1>{{ message }}</h1>
<p>Sayaç: {{ counter.count }}</p>
```

Şablonlarda `message` ref'ine erişirken `.value` kullanmamız gerekmediğine dikkat edin. Vue, daha kısa bir yazım için ref'i otomatik olarak açar.

</div>

<div class="options-api">

Değiştiğinde güncellemeleri tetikleyebilen durum **tepkisel** kabul edilir. Vue'da tepkisel durum bileşenlerde tutulur. <span class="html">Örnek kodda `createApp()` fonksiyonuna aktarılan nesne bir bileşendir.</span>

Tepkisel durumu bileşenin `data` seçeneğiyle tanımlayabiliriz. Bu seçenek, nesne döndüren bir fonksiyon olmalıdır:

<div class="sfc">

```js{3-5}
export default {
  data() {
    return {
      message: 'Merhaba Dünya!'
    }
  }
}
```

</div>
<div class="html">

```js{3-5}
createApp({
  data() {
    return {
      message: 'Merhaba Dünya!'
    }
  }
})
```

</div>

`message` özelliğini şablonda kullanabiliriz. Aşağıdaki örnekte çift süslü parantez söz dizimini kullanarak `message` değerine göre dinamik metin render ediyoruz:

```vue-html
<h1>{{ message }}</h1>
```

</div>

Çift süslü parantezlerin içeriği tanımlayıcılarla ya da özellik erişim yollarıyla sınırlı değildir. Geçerli herhangi bir JavaScript ifadesi kullanabiliriz:

```vue-html
<h1>{{ message.split('').reverse().join('') }}</h1>
```

<div class="composition-api">

Şimdi kendiniz tepkisel bir durum oluşturup bu durumu kullanarak şablondaki `<h1>` elementinin dinamik metin içeriğini render etmeyi deneyin.

</div>

<div class="options-api">

Şimdi kendiniz bir veri özelliği oluşturmayı ve bu özelliği şablondaki `<h1>` elementinin metin içeriği olarak kullanmayı deneyin.

</div>
