# Koşullu Render Etme {#conditional-rendering}

Bir elementi koşula bağlı olarak render etmek için `v-if` yönergesini (directive) kullanabiliriz:

```vue-html
<h1 v-if="awesome">Vue is awesome!</h1>
```

Bu `<h1>` elementi, yalnızca `awesome` [doğru değerli](https://developer.mozilla.org/en-US/docs/Glossary/Truthy) olduğunda render edilir. `awesome` [yanlış değerli](https://developer.mozilla.org/en-US/docs/Glossary/Falsy) olursa `<h1>` elementi DOM'dan kaldırılır.

Koşulun diğer dallarını belirtmek için `v-else` ve `v-else-if` de kullanabiliriz:

```vue-html
<h1 v-if="awesome">Vue is awesome!</h1>
<h1 v-else>Oh no 😢</h1>
```

Şu anda örnekte iki `<h1>` elementi de aynı anda görünüyor ve düğme hiçbir şey yapmıyor. Bu elementlere `v-if` ve `v-else` yönergelerini eklemeyi ve düğmeyle aralarında geçiş yapabilmek için `toggle()` metodunu yazmayı deneyin.

`v-if` hakkındaki ayrıntıları rehberin <a target="_blank" href="/guide/essentials/conditional.html">Koşullu Render Etme</a> bölümünde bulabilirsiniz.
