# Liste Render Etme {#list-rendering}

<div class="options-api">
  <VueSchoolLink href="https://vueschool.io/lessons/list-rendering-in-vue-3" title="Ücretsiz Vue.js Liste Render Etme Dersi"/>
</div>

<div class="composition-api">
  <VueSchoolLink href="https://vueschool.io/lessons/vue-fundamentals-capi-list-rendering-in-vue" title="Ücretsiz Vue.js Liste Render Etme Dersi"/>
</div>

## `v-for` {#v-for}

Bir dizideki öğeleri liste olarak render etmek için `v-for` yönergesini (directive) kullanabiliriz. `v-for` yönergesi, `item in items` biçiminde özel bir söz dizimi gerektirir. Bu yazımda `items`, kaynak veri dizisidir. `item` ise döngünün o adımında işlenen dizi öğesinin **takma adıdır** (alias):

<div class="composition-api">

```js
const items = ref([{ message: 'Foo' }, { message: 'Bar' }])
```

</div>

<div class="options-api">

```js
data() {
  return {
    items: [{ message: 'Foo' }, { message: 'Bar' }]
  }
}
```

</div>

```vue-html
<li v-for="item in items">
  {{ item.message }}
</li>
```

`v-for` kapsamındaki şablon ifadeleri, üst kapsamdaki tüm özelliklere erişebilir. İsterseniz `v-for`'da o anda işlenen öğenin indeksi (index) için ikinci bir takma ad da kullanabilirsiniz:

<div class="composition-api">

```js
const parentMessage = ref('Parent')
const items = ref([{ message: 'Foo' }, { message: 'Bar' }])
```

</div>
<div class="options-api">

```js
data() {
  return {
    parentMessage: 'Parent',
    items: [{ message: 'Foo' }, { message: 'Bar' }]
  }
}
```

</div>

```vue-html
<li v-for="(item, index) in items">
  {{ parentMessage }} - {{ index }} - {{ item.message }}
</li>
```

<script setup>
const parentMessage = 'Parent'
const items = [{ message: 'Foo' }, { message: 'Bar' }]
</script>
<div class="demo">
  <li v-for="(item, index) in items">
    {{ parentMessage }} - {{ index }} - {{ item.message }}
  </li>
</div>

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNpdTsuqwjAQ/ZVDNlFQu5d64bpwJ7g3LopOJdAmIRlFCPl3p60PcDWcM+eV1X8Iq/uN1FrV6RxtYCTiW/gzzvbBR0ZGpBYFbfQ9tEi1ccadvUuM0ERyvKeUmithMyhn+jCSev4WWaY+vZ7HjH5Sr6F33muUhTR8uW0ThTuJua6mPbJEgGSErmEaENedxX3Z+rgxajbEL2DdhR5zOVOdUSIEDOf8M7IULCHsaPgiMa1eK4QcS6rOSkhdfapVeQLQEWnH)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNpVTssKwjAQ/JUllyr0cS9V0IM3wbvxEOxWAm0a0m0phPy7m1aqhpDsDLMz48XJ2nwaUZSiGp5OWzpKg7PtHUGNjRpbAi8NQK1I7fbrLMkhjc5EJAn4WOXQ0BWHQb2whOS24CSN6qjXhN1Qwt1Dt2kufZ9ASOGXOyvH3GMNCdGdH75VsZVjwGa2VYQRUdVqmLKmdwcpdjEnBW1qnPf8wZIrBQujoff/RSEEyIDZZeGLeCn/dGJyCSlazSZVsUWL8AYme21i)

</div>

`v-for`'da değişken kapsamı (variable scope), aşağıdaki JavaScript örneğindekine benzer biçimde belirlenir:

```js
const parentMessage = 'Parent'
const items = [
  /* ... */
]

items.forEach((item, index) => {
  // Dış kapsamdaki `parentMessage` değişkenine erişilebilir.
  // Ancak `item` ve `index` değişkenlerine yalnızca burada erişilebilir.
  console.log(parentMessage, item.message, index)
})
```

`v-for` değerinin `forEach` callback'inin fonksiyon imzasıyla (function signature) nasıl örtüştüğüne dikkat edin. Hatta fonksiyon argümanlarında olduğu gibi `v-for`'da da öğeye takma ad verirken yapı bozumu (destructure) kullanabilirsiniz:

```vue-html
<li v-for="{ message } in items">
  {{ message }}
</li>

<!-- indeks için de takma ad kullanıldığında -->
<li v-for="({ message }, index) in items">
  {{ message }} {{ index }}
</li>
```

İç içe `v-for` kullanımlarında kapsam, iç içe fonksiyonlardakine benzer biçimde işler. Her `v-for` kapsamı, üst kapsamlara erişebilir:

```vue-html
<li v-for="item in items">
  <span v-for="childItem in item.children">
    {{ item.message }} {{ childItem }}
  </span>
</li>
```

JavaScript'te yineleyiciler (iterator) için kullanılan söz dizimine daha yakın bir yazım isterseniz ayırıcı (delimiter) olarak `in` yerine `of` da kullanabilirsiniz:

```vue-html
<div v-for="item of items"></div>
```

## Nesneyle `v-for` Kullanımı {#v-for-with-an-object}

`v-for` ile bir nesnenin özelliklerini de tek tek dolaşabilirsiniz. Özellikler, `Object.values()` metodunun o nesne için döndürdüğü değerlerle aynı sırada işlenir:

<div class="composition-api">

```js
const myObject = reactive({
  title: 'Vue ile liste yapmak',
  author: 'Jane Doe',
  publishedAt: '2016-04-10'
})
```

</div>
<div class="options-api">

```js
data() {
  return {
    myObject: {
      title: 'Vue ile liste yapmak',
      author: 'Jane Doe',
      publishedAt: '2016-04-10'
    }
  }
}
```

</div>

```vue-html
<ul>
  <li v-for="value in myObject">
    {{ value }}
  </li>
</ul>
```

Özelliğin adı (yani anahtarı) için ikinci bir takma ad da verebilirsiniz:

```vue-html
<li v-for="(value, key) in myObject">
  {{ key }}: {{ value }}
</li>
```

İndeks için de bir takma ad verebilirsiniz:

```vue-html
<li v-for="(value, key, index) in myObject">
  {{ index }}. {{ key }}: {{ value }}
</li>
```

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNo9jsFqwzAQRH9l0EUJOLFTSg9GMQR66qW3nnRRnA1RLcvCXpkao38vtsG3nd3ZmTeLWwjnMZIohRrq3gbGQBxDpb1tQ9czZvRkarYjIeHZdy3kGElqr33d+YHRTt/3X6oZ1915mLUH2LKjEvInEqwjODswYTKhNY3MFoeJ/Or6EvLLeMJnR9s6xLuzw4seNy4h34rLx6l4P10KqX06aq/yjbRaGBRTG5xhWhSr6KolAVDOYjw9u/6qxWE0LlKGhqYM1j/o7wjrd3At1l/NwDxvd6R0XkRDE1Iql3HNQEqbVeXOrk0qXytVvnOI9A+2RnSk)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNo9T0FqwzAQ/MrgixNwYqeUHowaCPTUS2896aLEG6JaloW9MjFGfy+yiG87OzM7s0t2ce44ecrqTIy3QTs+S0tP1w+Mhu7KG8YiLdAoVrt9miUPxH6wEUkGgG7+uf7RjeuXIC5Zs6Ea+a8naEMwemTCrFyn2rx4WQHl+dEPNfJvZQlfPUUyUZKdvxo9Pqi5cI38rTp9HKr3w6nKk0RySIEh3gvSBmlFuX0irWDqnFFMEbHw5pyMwmhMh3s/fMpsNynjqUBLcwFtG3ruoe32lMxWb6y7LIlHCMcIWpoRQh3H9QZCSFJRGr0miXKNFOXWIwv/5+J7zw==)

</div>

## Sayı Aralığıyla `v-for` Kullanımı {#v-for-with-a-range}

`v-for` bir tam sayı da alabilir. Bu durumda şablonu `1...n` aralığına göre, verilen sayı kadar tekrarlar.

```vue-html
<span v-for="n in 10">{{ n }}</span>
```

Burada `n` değerinin `0` yerine `1`'den başladığına dikkat edin.

## `<template>` Üzerinde `v-for` Kullanımı {#v-for-on-template}

`<template>` üzerinde `v-if` kullanımına benzer biçimde, birden fazla elementi tek bir blok olarak render etmek için `<template>` etiketini `v-for` ile de kullanabilirsiniz. Örneğin:

```vue-html
<ul>
  <template v-for="item in items">
    <li>{{ item.msg }}</li>
    <li class="divider" role="presentation"></li>
  </template>
</ul>
```

## `v-for` ve `v-if`'i Birlikte Kullanma {#v-for-with-v-if}

Aynı düğümde kullanıldıklarında `v-if`, `v-for`'dan önce değerlendirilir. Bu nedenle `v-if` koşulu, `v-for` kapsamındaki değişkenlere erişemez:

```vue-html
<!--
"todo" özelliği bileşen örneğinde tanımlı olmadığı için
bu kod hata verir.
-->
<li v-for="todo in todos" v-if="!todo.isComplete">
  {{ todo.name }}
</li>
```

`v-for`'u kapsayıcı bir `<template>` etiketine taşıyarak bu hatayı giderebilirsiniz. Bu yazım aynı zamanda daha açıktır:

```vue-html
<template v-for="todo in todos">
  <li v-if="!todo.isComplete">
    {{ todo.name }}
  </li>
</template>
```

:::warning Not
Aralarındaki öncelik sırası örtük olduğu için `v-if` ve `v-for`'u aynı elementte kullanmanızı **önermeyiz**.

Bu iki yönergeyi aynı elementte kullanmak genellikle şu iki durumda cazip gelebilir:

- Listedeki öğeleri filtrelemek için (ör. `v-for="user in users" v-if="user.isActive"`). Bu durumda `users` yerine filtrelenmiş listeyi döndüren yeni bir hesaplanan özellik (computed property) kullanın (ör. `activeUsers`).

- Gizli kalması gereken bir listenin render edilmesini önlemek için (ör. `v-for="user in users" v-if="shouldShowUsers"`). Bu durumda `v-if`'i kapsayıcı bir elemente taşıyın (ör. `ul`, `ol`).
:::

## `key` ile Durumu Koruma {#maintaining-state-with-key}

Vue, `v-for` ile render edilen bir element listesini güncellerken varsayılan olarak "yerinde patch etme" (in-place patch) stratejisini kullanır. Veri öğelerinin sırası değiştiğinde Vue, DOM elementlerini öğelerin sırasına göre taşımak yerine her elementi yerinde patch eder. Böylece her element, bulunduğu indekste render edilmesi gereken öğeyi yansıtır.

Bu varsayılan çalışma biçimi verimlidir ancak **yalnızca listenin render çıktısı alt bileşenlerin durumuna (state) veya geçici DOM durumuna (ör. form girdilerinin değerlerine) bağlı olmadığında uygundur**.

Vue'nun her düğümün kimliğini takip edebilmesi için her öğeye benzersiz bir `key` niteliği vermeniz gerekir. Bu ipucu sayesinde Vue mevcut elementleri yeniden kullanabilir ve sıralarını değiştirebilir:

```vue-html
<div v-for="item in items" :key="item.id">
  <!-- içerik -->
</div>
```

`<template v-for>` kullanırken `key` niteliğini kapsayıcı `<template>` etiketine eklemelisiniz:

```vue-html
<template v-for="todo in todos" :key="todo.name">
  <li>{{ todo.name }}</li>
</template>
```

:::tip Not
Buradaki `key`, `v-bind` ile bağlanan özel bir niteliktir. Bu niteliği, [`v-for`'u bir nesneyle kullanırken](#v-for-with-an-object) özellik anahtarını tutan değişkenle karıştırmayın.
:::

Mümkün olduğunda `v-for` ile birlikte `key` niteliğini kullanmanızı öneririz. Döngüde tekrarlanan DOM içeriği basitse (yani bileşen veya durum tutan DOM elementi içermiyorsa) ya da performansı artırmak için bilinçli olarak varsayılan davranışı tercih ediyorsanız bu öneri geçerli değildir.

`key` bağlaması ilkel türde değerler, yani dizeler ve sayılar bekler. Nesneleri `v-for` anahtarı olarak kullanmayın. `key` niteliğinin kullanımıyla ilgili ayrıntılar için [`key` API dokümantasyonuna](/api/built-in-special-attributes#key) bakın.

## Bileşenle `v-for` Kullanımı {#v-for-with-a-component}

> Bu bölüm, [Bileşenlerin Temelleri](/guide/essentials/component-basics) sayfasındaki konuları bildiğinizi varsayar. İsterseniz bu bölümü atlayıp daha sonra dönebilirsiniz.

Sıradan bir elementte olduğu gibi `v-for`'u doğrudan bir bileşen üzerinde kullanabilirsiniz (`key` vermeyi unutmayın):

```vue-html
<MyComponent v-for="item in items" :key="item.id" />
```

Ancak bileşenlerin kendilerine ait yalıtılmış kapsamları olduğundan, bu kullanım bileşene otomatik olarak veri aktarmaz. Döngüde işlenen veriyi bileşene aktarmak için prop'ları da kullanmalısınız:

```vue-html
<MyComponent
  v-for="(item, index) in items"
  :item="item"
  :index="index"
  :key="item.id"
/>
```

`item` bileşene otomatik olarak inject edilseydi bileşen, `v-for`'un çalışma biçimine sıkı sıkıya bağlı olurdu. Verinin nereden geldiğini açıkça belirtmek, bileşeni başka durumlarda da yeniden kullanılabilir kılar.

<div class="composition-api">

Her bileşen örneğine (instance) farklı veri aktararak `v-for` ile bir bileşen listesinin nasıl render edildiğini görmek için [bu basit yapılacaklar listesi örneğine](https://play.vuejs.org/#eNp1Uz1v2zAQ/SsHoYAkxJaQtpMhGWmBoCgCFB2yhR1k8YQQpkiCohQbhub+g64dM3vJ1E3u/ypIWv5KuhDke/fu3vHITfBJqaRrMZgFWVNqpgw0aFo1J4LVSmoDG9BYQQ+VljWEXYvhgbqXVH41WO+5JB2BxIcBEFFK0RgQ+GS5e1wZyG3CKAzjkTSSymYPP1jVxi4AjM7geuL3hhmOMwg/t7z4+3u3XfJC77aw3m2XhavUTy6U7y+Uw8/hRQ1/YHi2Gv226MMrEas5agYLNjx7CRE/YiKI4GjbWhnXM4UcPlq0akVpmBRQUPrNNx3FvoJrM+kK3mKi2uYxOql7THR1dW7h5Oa81pmI7fqKghzCkIieiCz1w5xbT5nBWvHCoD2ZrJK6hm4qxaxpFzUzidLYoTA5CY6mSTD3NjJeLJBDJXVOAoFPU+PZL8OLxg5wyTFLXcwoYEK1xu8BumktKXKvHd2SYKQZPcs6wooXJT5KTtFWHX5pkcAdUrZmsMCG4xiZjjUXrTFSzG+dm/3BUllqu/Xb9uDQFpsyg/XRpe8vsswEmKC4ioEJP7Ojr9kS1zkJLJoweoK7YY2MOxzJG4217Ea2SRrFWYmRKzKB63iMnGfpwdjevLOcpYf5BZPg9Iu98WkpVkzgdy1VEz2Ezklo36vHb2tmLO4dOeK/L8WOnu1vbLPxzxH6/uzC4abkrFzmJHiHNTPRmDgmwfyu4HS31RfjcClPO+r/ASoKhwQ=) göz atın.

</div>
<div class="options-api">

Her bileşen örneğine farklı veri aktararak `v-for` ile bir bileşen listesinin nasıl render edildiğini görmek için [bu basit yapılacaklar listesi örneğine](https://play.vuejs.org/#eNqNVD1v2zAQ/SsHoYBsRJaQtpMgG2mBoigCdMpWZpDNM0yYIgmKchwYmvsPunbM7CVTN7n/qyBpSnI/gmoi7z2+e3c88RC9UyrdNRjlUVGvNFNmQQSrlNQG7iSVnwxWsNaygjjNQsAeiIkAIAL3jkpxXTbcwMFGV7JSUqAwdQ6HQaVNLEhLU06mngig0TRahB2AwAfLv8O9ySGOkxA3kso6hy9hD8MR+zGaw3UyjhhmOOYQv294+fP76bjlpT4d4fF03JbxQGyTFxRf/1Wx+9o9q+4HdE9WS/+v2Jt/iLGKo2awZN3TWCos75OhNXvjeklzeOuDjuWzVmg2ktqGe6ik9LPv5dBsALNhdep6maqm3kxGLq1HBw95rq5Gns+Oz5T+lgKhnV7kGDFgDnE89ktES0SR9dNGRGGwUrw0aHemWEtdwW4mRV43y4qZVGncoTBzEg1lkWjhRQteLpHDWuo5iQQ+zIxHP3bPGneAW45F5jjhABOq6Y3vZpWkyP3ZvqoowIxeqIaw4uUKN5JTtFm7b1qkcIuUPTJYYs0xMLOQc9kYI8Xig3Nz3lioyGy1ftn0Dm2yGTNYDS59fROLJMAExf0UmPA/xuAr3+LjnEQ2mjI6irvrC4jbDOCNxkruAlqnteJshROXJIHraWAuiqw3djbvLBdZf39REo0fiYtX5c+nghilpbL/dewsxX7asWLGBb2v+P7libEjwM6dOxz8oELbXjQeblacrbZzEr2y6pMgPSXR4rbk9HTUv12LkxxX1v4COFWkTQ==) göz atın.

</div>

## Dizi Değişikliklerini Algılama {#array-change-detection}

### Diziyi Değiştiren Metotlar {#mutation-methods}

Vue, tepkisel bir diziyi değiştiren metotların (mutation method) çağrıldığını algılayabilir ve gerekli güncellemeleri tetikleyebilir. Bu metotlar şunlardır:

- `push()`
- `pop()`
- `shift()`
- `unshift()`
- `splice()`
- `sort()`
- `reverse()`

### Diziyi Yenisiyle Değiştirme {#replacing-an-array}

Adından da anlaşılacağı gibi, diziyi değiştiren bir metot üzerinde çağrıldığı diziyi değiştirir. `filter()`, `concat()` ve `slice()` gibi özgün diziyi değiştirmeyen metotlar (non-mutating method) ise **her zaman yeni bir dizi döndürür**. Bu metotları kullanırken eski dizinin yerine yeni diziyi koymalısınız:

<div class="composition-api">

```js
// `items`, değeri bir dizi olan ref'tir
items.value = items.value.filter((item) => item.message.match(/Foo/))
```

</div>
<div class="options-api">

```js
this.items = this.items.filter((item) => item.message.match(/Foo/))
```

</div>

Bu durumda Vue'nun mevcut DOM'u atıp tüm listeyi yeniden render edeceğini düşünebilirsiniz. Neyse ki böyle olmaz. Vue, mümkün olduğunca çok DOM elementini yeniden kullanmak için bazı akıllı sezgisel kurallar (heuristic) uygular. Bu sayede bir diziyi, onunla ortak nesneler içeren başka bir diziyle değiştirmek çok verimli bir işlemdir.

## Filtrelenmiş veya Sıralanmış Sonuçları Gösterme {#displaying-filtered-sorted-results}

Bazen özgün veriyi değiştirmeden veya sıfırlamadan dizinin filtrelenmiş ya da sıralanmış hâlini göstermek isteriz. Bu durumda filtrelenmiş ya da sıralanmış diziyi döndüren bir hesaplanan özellik oluşturabilirsiniz.

Örneğin:

<div class="composition-api">

```js
const numbers = ref([1, 2, 3, 4, 5])

const evenNumbers = computed(() => {
  return numbers.value.filter((n) => n % 2 === 0)
})
```

</div>
<div class="options-api">

```js
data() {
  return {
    numbers: [1, 2, 3, 4, 5]
  }
},
computed: {
  evenNumbers() {
    return this.numbers.filter(n => n % 2 === 0)
  }
}
```

</div>

```vue-html
<li v-for="n in evenNumbers">{{ n }}</li>
```

Hesaplanan özelliklerin kullanıma uygun olmadığı durumlarda (ör. iç içe `v-for` döngülerinde) bir metot kullanabilirsiniz:

<div class="composition-api">

```js
const sets = ref([
  [1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10]
])

function even(numbers) {
  return numbers.filter((number) => number % 2 === 0)
}
```

</div>
<div class="options-api">

```js
data() {
  return {
    sets: [[ 1, 2, 3, 4, 5 ], [6, 7, 8, 9, 10]]
  }
},
methods: {
  even(numbers) {
    return numbers.filter(number => number % 2 === 0)
  }
}
```

</div>

```vue-html
<ul v-for="numbers in sets">
  <li v-for="n in even(numbers)">{{ n }}</li>
</ul>
```

Hesaplanan bir özellikte `reverse()` ve `sort()` kullanırken dikkatli olun! Bu iki metot özgün diziyi değiştirir. Hesaplanan özelliklerin getter'larında bundan kaçınmalısınız. Bu metotları çağırmadan önce özgün dizinin bir kopyasını oluşturun:

```diff
- return numbers.reverse()
+ return [...numbers].reverse()
```
