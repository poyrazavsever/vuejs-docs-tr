# Koşullu Render Etme {#conditional-rendering}

<div class="options-api">
  <VueSchoolLink href="https://vueschool.io/lessons/conditional-rendering-in-vue-3" title="Ücretsiz Vue.js Koşullu Render Etme Dersi"/>
</div>

<div class="composition-api">
  <VueSchoolLink href="https://vueschool.io/lessons/vue-fundamentals-capi-conditionals-in-vue" title="Ücretsiz Vue.js Koşullu Render Etme Dersi"/>
</div>

<script setup>
import { ref } from 'vue'
const awesome = ref(true)
</script>

## `v-if` {#v-if}

`v-if` yönergesi (directive), bir bloğu koşula bağlı olarak render eder. Vue, bloğu yalnızca yönergenin ifadesi doğru değerli (truthy) bir sonuç döndürdüğünde render eder.

```vue-html
<h1 v-if="awesome">Vue harika!</h1>
```

## `v-else` {#v-else}

`v-if` için bir "else bloğu" belirtmek üzere `v-else` yönergesini kullanabilirsiniz:

```vue-html
<button @click="awesome = !awesome">Değiştir</button>

<h1 v-if="awesome">Vue harika!</h1>
<h1 v-else>Olamaz 😢</h1>
```

<div class="demo">
  <button @click="awesome = !awesome">Değiştir</button>
  <h1 v-if="awesome">Vue harika!</h1>
  <h1 v-else>Olamaz 😢</h1>
</div>

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNpFjjsOwjAQRK+yuAEKiNIiY8EJ6Ki2MdGGWPgnex0kUO5Bh8QJOQLiI9KNNG+e5iq2MS77QmIlZG6SiQyZuESF3rgYEsMVErUwQJuCg2lfaIoefRN8ZtBnysERrN/MjFOhOXpZfUXqzUkmF61mUugB5KEwBw+bxprmtEYxCia/iEJxOB4tyeoLfzTIsquhX5h2HKFQ+0LQ6WROeiKrrlYjSDaT2lnt9AWe99vjV8vq/0cML7byWiI=)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNpFjjEOwjAMRa/iZoIBKlYUIjgBG5MX0xpaNU2j1AEE6j3YkDghR0ClFd2+9d9/8kPtvF9eIqu10m0WSi8GHd98EwRyPlG0Ag90ADkJzeZDRgksMbj+QgEAoCu3Tc1rkBB5QLq+69B16HT6V6PTwrW3JGx6Th+jSONgm9kyqzaoRhNsIBkjKiPN+WxZpwP806DoYgWXRXmaRqjMITIUFMqKEp0WKzOBbFs2e0s13eHzer7HWqf/f1T3BfFTYDk=)

</div>

`v-else` kullandığınız elementin hemen öncesinde `v-if` veya `v-else-if` kullandığınız bir element olması gerekir. Aksi hâlde Vue, `v-else` yönergesini tanımaz.

## `v-else-if` {#v-else-if}

`v-else-if`, adından da anlaşılacağı gibi, `v-if` için bir "else if bloğu" görevi görür. Birden fazla `v-else-if` bloğunu art arda kullanabilirsiniz:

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

`v-else` için olduğu gibi, `v-else-if` kullandığınız elementin de hemen öncesinde `v-if` veya `v-else-if` kullandığınız bir element olması gerekir.

## `<template>` Üzerinde `v-if` {#v-if-on-template}

`v-if` bir yönerge olduğu için tek bir elemente uygulanması gerekir. Peki birden fazla elementi birlikte gösterip gizlemek istersek ne yaparız? Bu durumda `v-if` yönergesini görünmez bir sarmalayıcı (wrapper) görevi gören `<template>` elementi üzerinde kullanabiliriz. Render edilen son çıktıda `<template>` elementi yer almaz.

```vue-html
<template v-if="ok">
  <h1>Başlık</h1>
  <p>1. Paragraf</p>
  <p>2. Paragraf</p>
</template>
```

`v-else` ve `v-else-if` yönergelerini de `<template>` üzerinde kullanabilirsiniz.

## `v-show` {#v-show}

Bir elementi koşula bağlı olarak göstermek için bir diğer seçenek `v-show` yönergesidir. `v-show`, büyük ölçüde `v-if` gibi kullanılır:

```vue-html
<h1 v-show="ok">Merhaba!</h1>
```

Aralarındaki fark, `v-show` kullanılan elementin her zaman render edilmesi ve DOM'da kalmasıdır. `v-show`, elementi gösterip gizlemek için yalnızca elementin `display` CSS özelliğini değiştirir.

`v-show`, `<template>` elementini desteklemez ve `v-else` ile birlikte çalışmaz.

## `v-if` ve `v-show` Karşılaştırması {#v-if-vs-v-show}

`v-if` bir bloğu "gerçek" anlamda koşullu olarak render eder. Çünkü blok gizlenip gösterilirken içindeki olay dinleyicilerinin ve alt bileşenlerin gerektiği gibi yok edilip yeniden oluşturulmasını sağlar.

`v-if` aynı zamanda **tembel** (lazy) çalışır. İlk render sırasında koşul yanlışsa `v-if` hiçbir işlem yapmaz. Koşul ilk kez doğru olana kadar koşullu blok render edilmez.

`v-show` ise çok daha sade çalışır. Başlangıçtaki koşul ne olursa olsun element her zaman render edilir, gösterip gizleme işlemi CSS ile yapılır.

Genel olarak gösterip gizleme maliyeti `v-if` için, ilk render maliyeti ise `v-show` için daha yüksektir. Bu nedenle bir elementi çok sık gösterip gizlemeniz gerekiyorsa `v-show`, koşulun çalışma zamanında değişme olasılığı düşükse `v-if` kullanmayı tercih edin.

## `v-if` ve `v-for`'u Birlikte Kullanma {#v-if-with-v-for}

`v-if` ve `v-for` aynı elementte kullanıldığında önce `v-if` değerlendirilir. Ayrıntılar için [Liste Render Etme](list#v-for-with-v-if) rehberine bakın.

::: warning Not
Örtük öncelik (implicit precedence) nedeniyle `v-if` ve `v-for` yönergelerini aynı elementte kullanmanızı **önermeyiz**. Ayrıntılar için [Liste Render Etme](list#v-for-with-v-if) rehberine bakın.
:::
