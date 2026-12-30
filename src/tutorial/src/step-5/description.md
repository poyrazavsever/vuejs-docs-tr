# Form Bağlamaları {#form-bindings}

`v-bind` ve `v-on`'u birlikte kullanarak formlardaki girdi elementlerinde çift yönlü bağlama (two-way binding) kurabiliriz:

```vue-html
<input :value="text" @input="onInput">
```

<div class="options-api">

```js
methods: {
  onInput(e) {
    // Bir v-on olay işleyicisi, native DOM olayını
    // argüman olarak alır.
    this.text = e.target.value
  }
}
```

</div>

<div class="composition-api">

```js
function onInput(e) {
  // Bir v-on olay işleyicisi, native DOM olayını
  // argüman olarak alır.
  text.value = e.target.value
}
```

</div>

Giriş alanına bir şeyler yazmayı deneyin. Yazdıkça `<p>` içindeki metnin güncellendiğini görmelisiniz.

Vue, çift yönlü bağlamayı sadeleştirmek için `v-model` yönergesini (directive) sunar. Bu yönerge, özünde yukarıdaki kodu daha kısa yazmanızı sağlayan bir söz dizimi kolaylığıdır:

```vue-html
<input v-model="text">
```

`v-model`, `<input>` elementinin değerini bağlı olduğu durumla (state) otomatik olarak eşitler. Böylece bu işlem için artık bir olay işleyicisi kullanmamız gerekmez.

`v-model`, metin giriş alanlarının yanı sıra onay kutuları (checkbox), radyo düğmeleri (radio button) ve seçim listeleri (select) gibi diğer girdi türlerinde de çalışır. Ayrıntıları rehberin <a target="_blank" href="/guide/essentials/forms.html">Form Girdisi Bağlamaları</a> bölümünde ele alıyoruz.

Şimdi kodu `v-model` kullanacak şekilde yeniden düzenlemeyi deneyin.
