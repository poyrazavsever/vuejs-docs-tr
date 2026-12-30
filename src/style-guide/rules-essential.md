# A - Zorunlu {#priority-a-rules-essential}

Bu kurallar hataları önlemeye yardımcı olur. Bu nedenle kuralları öğrenin ve ne olursa olsun uygulayın. İstisnalar olabilir, ancak çok nadir olmalıdır. Yalnızca hem JavaScript hem de Vue konusunda uzman kişiler istisna yapmalıdır.

## Birden fazla kelimeden oluşan bileşen adları kullanın {#use-multi-word-component-names}

Kök `App` bileşenleri dışında, tanımladığınız bileşenlerin adları her zaman birden fazla kelimeden oluşmalıdır. Tüm HTML elementlerinin adları tek kelimeden oluştuğu için bu kural, bileşen adlarının mevcut ve gelecekteki HTML elementlerinin adlarıyla [çakışmasını önler](https://html.spec.whatwg.org/multipage/custom-elements.html#valid-custom-element-name).

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
<!-- önceden derlenmiş şablonlarda -->
<Item />

<!-- DOM içi şablonlarda -->
<item></item>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<!-- önceden derlenmiş şablonlarda -->
<TodoItem />

<!-- DOM içi şablonlarda -->
<todo-item></todo-item>
```

</div>

## Ayrıntılı prop tanımları kullanın {#use-detailed-prop-definitions}

Commit ettiğiniz kodda prop'ları her zaman olabildiğince ayrıntılı tanımlamalı, en azından her prop'un alabileceği türleri belirtmelisiniz.

::: details Ayrıntılı Açıklama
Ayrıntılı [prop tanımlarının](/guide/components/props#prop-validation) iki avantajı vardır:

- Bileşenin API'sini belgeleyerek bileşenin nasıl kullanılması gerektiğini açıkça gösterirler.
- Geliştirme sırasında bir bileşene yanlış biçimlendirilmiş prop'lar verilirse Vue sizi uyarır ve olası hata kaynaklarını yakalamanıza yardımcı olur.
  :::

<div class="options-api">

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```js
// Bu yalnızca prototip geliştirirken uygundur
props: ['status']
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```js
props: {
  status: String
}
```

```js
// Daha da iyi!
props: {
  status: {
    type: String,
    required: true,

    validator: value => {
      return [
        'syncing',
        'synced',
        'version-conflict',
        'error'
      ].includes(value)
    }
  }
}
```

</div>

</div>

<div class="composition-api">

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```js
// Bu yalnızca prototip geliştirirken uygundur
const props = defineProps(['status'])
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```js
const props = defineProps({
  status: String
})
```

```js
// Daha da iyi!

const props = defineProps({
  status: {
    type: String,
    required: true,

    validator: (value) => {
      return ['syncing', 'synced', 'version-conflict', 'error'].includes(
        value
      )
    }
  }
})
```

</div>

</div>

## `v-for`'u `key` ile kullanın {#use-keyed-v-for}

Alt ağaçtaki bileşenlerin iç durumunu (state) korumak için bileşenlerde `v-for` ile birlikte _her zaman_ `key` kullanmak gerekir. Elementlerin de öngörülebilir biçimde davranması için `key` kullanmak iyi bir uygulamadır. Örneğin animasyonlarda [nesne sürekliliğini](https://bost.ocks.org/mike/constancy/) (object constancy) korumaya yardımcı olur.

::: details Ayrıntılı Açıklama
Bir yapılacaklar listeniz olduğunu varsayalım:

<div class="options-api">

```js
data() {
  return {
    todos: [
      {
        id: 1,
        text: 'v-for kullanmayı öğren'
      },
      {
        id: 2,
        text: 'key kullanmayı öğren'
      }
    ]
  }
}
```

</div>

<div class="composition-api">

```js
const todos = ref([
  {
    id: 1,
    text: 'v-for kullanmayı öğren'
  },
  {
    id: 2,
    text: 'key kullanmayı öğren'
  }
])
```

</div>

Şimdi de listedeki işleri alfabetik olarak sıraladığınızı düşünün. Vue, DOM'u güncellerken değişikliklerin maliyetini en aza indirmek için render işlemini optimize eder. Bunun için listedeki ilk işi temsil eden elementi silip listenin sonuna yeniden ekleyebilir.

Ancak bazen DOM'da kalacak elementlerin silinmemesi önemlidir. Örneğin liste sıralanırken öğelerin yer değiştirmesini animasyonla göstermek için `<transition-group>` kullanmak veya render edilen element bir `<input>` ise odağı korumak isteyebilirsiniz. Bu durumlarda her öğeye benzersiz bir key ekleyerek (örneğin `:key="todo.id"`) Vue'nun daha öngörülebilir davranmasını sağlayabilirsiniz.

Deneyimlerimize göre _her zaman_ benzersiz bir key eklemek daha iyidir. Böylece siz ve ekibiniz bu uç durumları hiç düşünmek zorunda kalmazsınız. Nesne sürekliliğinin gerekmediği ve performansın kritik olduğu nadir durumlarda ise bilinçli olarak istisna yapabilirsiniz.
:::

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
<ul>
  <li v-for="todo in todos">
    {{ todo.text }}
  </li>
</ul>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<ul>
  <li
    v-for="todo in todos"
    :key="todo.id"
  >
    {{ todo.text }}
  </li>
</ul>
```

</div>

## `v-if`'i `v-for` ile birlikte kullanmaktan kaçının {#avoid-v-if-with-v-for}

**`v-if`'i asla `v-for` ile aynı elementte kullanmayın.**

Bunun cazip gelebileceği iki yaygın durum vardır:

- Bir listedeki öğeleri filtrelemek (örneğin `v-for="user in users" v-if="user.isActive"`). Bu durumlarda `users` yerine, filtrelenmiş listenizi döndüren yeni bir hesaplanan özellik (computed property) kullanın (örneğin `activeUsers`).

- Gizlenmesi gereken bir listeyi render etmekten kaçınmak (örneğin `v-for="user in users" v-if="shouldShowUsers"`). Bu durumlarda `v-if`'i kapsayıcı bir elemente (örneğin `ul`, `ol`) taşıyın.

::: details Ayrıntılı Açıklama
Vue, yönergeleri (directive) işlerken `v-if`'e `v-for`'dan daha yüksek öncelik verir. Bu nedenle aşağıdaki şablon hata verir:

```vue-html
<ul>
  <li
    v-for="user in users"
    v-if="user.isActive"
    :key="user.id"
  >
    {{ user.name }}
  </li>
</ul>
```

Vue önce `v-if` yönergesini değerlendirir ve o sırada `user` adlı yineleme değişkeni (iteration variable) henüz tanımlı değildir.

Sorunu çözmek için aşağıdaki gibi bir hesaplanan özelliğin döndürdüğü liste üzerinde yineleme yapabilirsiniz:

<div class="options-api">

```js
computed: {
  activeUsers() {
    return this.users.filter(user => user.isActive)
  }
}
```

</div>

<div class="composition-api">

```js
const activeUsers = computed(() => {
  return users.filter((user) => user.isActive)
})
```

</div>

```vue-html
<ul>
  <li
    v-for="user in activeUsers"
    :key="user.id"
  >
    {{ user.name }}
  </li>
</ul>
```

Alternatif olarak, `<li>` elementini sarmalamak için `v-for` içeren bir `<template>` etiketi kullanabiliriz:

```vue-html
<ul>
  <template v-for="user in users" :key="user.id">
    <li v-if="user.isActive">
      {{ user.name }}
    </li>
  </template>
</ul>
```

:::

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
<ul>
  <li
    v-for="user in users"
    v-if="user.isActive"
    :key="user.id"
  >
    {{ user.name }}
  </li>
</ul>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<ul>
  <li
    v-for="user in activeUsers"
    :key="user.id"
  >
    {{ user.name }}
  </li>
</ul>
```

```vue-html
<ul>
  <template v-for="user in users" :key="user.id">
    <li v-if="user.isActive">
      {{ user.name }}
    </li>
  </template>
</ul>
```

</div>

## Stillerin kapsamını bileşenle sınırlayın {#use-component-scoped-styling}

Uygulamalarda üst düzey `App` bileşenindeki ve düzen bileşenlerindeki (layout component) stiller global olabilir. Diğer tüm bileşenlerde ise stillerin kapsamını her zaman ilgili bileşenle sınırlamalısınız.

Bu kural yalnızca [Tek Dosyalı Bileşenler](/guide/scaling-up/sfc) (SFC) için geçerlidir. [`scoped` niteliğini](/api/sfc-css-features#scoped-css) kullanmanız _gerekmez_. Stillerin kapsamını [CSS modülleriyle](/api/sfc-css-features#css-modules), [BEM](https://getbem.com/) gibi sınıf tabanlı bir stratejiyle ya da başka bir kütüphane veya kuralla sınırlayabilirsiniz.

**Ancak bileşen kütüphaneleri, `scoped` niteliğini kullanmak yerine sınıf tabanlı bir stratejiyi tercih etmelidir.**

Bu yaklaşım, bileşenin kendi stillerini geçersiz kılmayı kolaylaştırır. Sınıf adları okunaklıdır ve seçicilerin özgüllüğü (specificity) çok yüksek değildir. Buna rağmen adların çakışma olasılığı çok düşüktür.

::: details Ayrıntılı Açıklama
Büyük bir proje geliştiriyorsanız, başka geliştiricilerle çalışıyorsanız veya zaman zaman üçüncü taraflardan (örneğin Auth0'dan) aldığınız HTML/CSS kodunu projenize ekliyorsanız stillerin kapsamını tutarlı bir şekilde sınırlamak, stillerinizin yalnızca hedeflediğiniz bileşenlere uygulanmasını sağlar.

`scoped` niteliğine ek olarak benzersiz sınıf adları kullanmak, üçüncü tarafların CSS kurallarının kendi HTML kodunuza uygulanmasını önlemeye yardımcı olabilir. Örneğin birçok proje `button`, `btn` veya `icon` sınıf adlarını kullanır. Bu nedenle BEM gibi bir strateji kullanmasanız bile uygulamaya, bileşene ya da her ikisine özgü bir ön ek kullanmak (örneğin `ButtonClose-icon`) bir ölçüde koruma sağlayabilir.
:::

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html
<template>
  <button class="btn btn-close">×</button>
</template>

<style>
.btn-close {
  background-color: red;
}
</style>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html
<template>
  <button class="button button-close">×</button>
</template>

<!-- `scoped` niteliğini kullanarak -->
<style scoped>
.button {
  border: none;
  border-radius: 2px;
}

.button-close {
  background-color: red;
}
</style>
```

```vue-html
<template>
  <button :class="[$style.button, $style.buttonClose]">×</button>
</template>

<!-- CSS modüllerini kullanarak -->
<style module>
.button {
  border: none;
  border-radius: 2px;
}

.buttonClose {
  background-color: red;
}
</style>
```

```vue-html
<template>
  <button class="c-Button c-Button--close">×</button>
</template>

<!-- BEM kuralını kullanarak -->
<style>
.c-Button {
  border: none;
  border-radius: 2px;
}

.c-Button--close {
  background-color: red;
}
</style>
```

</div>
