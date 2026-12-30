<script setup>
import { onMounted } from 'vue'

if (typeof window !== 'undefined') {
  const hash = window.location.hash

  // The docs for v-model used to be part of this page. Attempt to redirect outdated links.
  if ([
    '#usage-with-v-model',
    '#v-model-arguments',
    '#multiple-v-model-bindings',
    '#handling-v-model-modifiers'
  ].includes(hash)) {
    onMounted(() => {
      window.location = './v-model.html' + hash
    })
  }
}
</script>

# Bileşen Olayları {#component-events}

> Bu sayfa, [Bileşenlerin Temelleri](/guide/essentials/component-basics) sayfasını okuduğunuzu varsayar. Bileşenlerle yeni tanışıyorsanız önce o sayfayı okuyun.

<div class="options-api">
  <VueSchoolLink href="https://vueschool.io/lessons/defining-custom-events-emits" title="Ücretsiz Vue.js Özel Olay Tanımlama Dersi"/>
</div>

## Olayları Emit Etme ve Dinleme {#emitting-and-listening-to-events}

Bir bileşen, yerleşik `$emit` metoduyla özel olayları doğrudan şablon ifadelerinde (örneğin bir `v-on` işleyicisinde) emit edebilir:

```vue-html
<!-- MyComponent -->
<button @click="$emit('someEvent')">Click Me</button>
```

<div class="options-api">

`$emit()` metodu, bileşen örneğinde (instance) `this.$emit()` olarak da kullanılabilir:

```js
export default {
  methods: {
    submit() {
      this.$emit('someEvent')
    }
  }
}
```

</div>

Üst bileşen de bu olayı `v-on` ile dinleyebilir:

```vue-html
<MyComponent @some-event="callback" />
```

Bileşenlerin olay dinleyicileri `.once` değiştiricisini (modifier) de destekler:

```vue-html
<MyComponent @some-event.once="callback" />
```

Bileşenlerde ve prop'larda olduğu gibi olay adlarında da büyük/küçük harf dönüşümü otomatik yapılır. Olayı camelCase bir adla emit ettiğimize ancak üst bileşende kebab-case bir dinleyiciyle dinleyebildiğimize dikkat edin. [Prop adlarında](/guide/components/props#prop-name-casing) olduğu gibi, şablonlarda olay dinleyicilerini de kebab-case ile yazmanızı öneririz.

:::tip
Yerleşik DOM olaylarının aksine, bileşenlerin emit ettiği olaylar üst elementlere **yayılmaz (bubble)**. Yalnızca doğrudan alt bileşenin emit ettiği olayları dinleyebilirsiniz. Kardeş bileşenlerin veya derin şekilde iç içe geçmiş bileşenlerin iletişim kurması gerekiyorsa harici bir olay veri yolu (event bus) veya [global bir durum yönetimi çözümü](/guide/scaling-up/state-management) (state management) kullanın.
:::

## Olay Argümanları {#event-arguments}

Bazen bir olayla birlikte belirli bir değer emit etmek faydalıdır. Örneğin metnin ne kadar büyütüleceğini `<BlogPost>` bileşeninin belirlemesini isteyebiliriz. Bu durumda değeri `$emit` metoduna ek argüman olarak geçirebiliriz:

```vue-html
<button @click="$emit('increaseBy', 1)">
  Increase by 1
</button>
```

Ardından olayı üst bileşende dinlerken satır içi bir ok fonksiyonu kullanabiliriz. Bu fonksiyon olay argümanına erişmemizi sağlar:

```vue-html
<MyButton @increase-by="(n) => count += n" />
```

Olay işleyicisi bir metotsa şöyle yazabiliriz:

```vue-html
<MyButton @increase-by="increaseCount" />
```

Bu durumda değer, metodun ilk parametresi olarak geçirilir:

<div class="options-api">

```js
methods: {
  increaseCount(n) {
    this.count += n
  }
}
```

</div>
<div class="composition-api">

```js
function increaseCount(n) {
  count.value += n
}
```

</div>

:::tip
`$emit()` metoduna olay adından sonra geçirilen tüm ek argümanlar dinleyiciye iletilir. Örneğin `$emit('foo', 1, 2, 3)` çağrısında dinleyici fonksiyon üç argüman alır.
:::

## Emit Edilen Olayları Bildirme {#declaring-emitted-events}

Bir bileşen, emit edeceği olayları <span class="composition-api">[`defineEmits()`](/api/sfc-script-setup#defineprops-defineemits) makrosuyla</span><span class="options-api">[`emits`](/api/options-state#emits) seçeneğiyle</span> açıkça bildirebilir:

<div class="composition-api">

```vue
<script setup>
defineEmits(['inFocus', 'submit'])
</script>
```

`<template>` içinde kullandığımız `$emit` metoduna bileşenin `<script setup>` bölümünden erişilemez. Ancak `defineEmits()`, bunun yerine kullanabileceğimiz eşdeğer bir fonksiyon döndürür:

```vue
<script setup>
const emit = defineEmits(['inFocus', 'submit'])

function buttonClick() {
  emit('submit')
}
</script>
```

`defineEmits()` makrosu bir fonksiyonun içinde **kullanılamaz**. Yukarıdaki örnekte olduğu gibi doğrudan `<script setup>` içine yazılmalıdır.

`<script setup>` yerine açıkça bir `setup` fonksiyonu kullanıyorsanız olayları [`emits`](/api/options-state#emits) seçeneğiyle bildirmelisiniz. `emit` fonksiyonuna ise `setup()` bağlamı üzerinden erişebilirsiniz:

```js
export default {
  emits: ['inFocus', 'submit'],
  setup(props, ctx) {
    ctx.emit('submit')
  }
}
```

`setup()` bağlamının diğer özelliklerinde olduğu gibi `emit` için de yapı bozumunu (destructure) güvenle kullanabilirsiniz:

```js
export default {
  emits: ['inFocus', 'submit'],
  setup(props, { emit }) {
    emit('submit')
  }
}
```

</div>
<div class="options-api">

```js
export default {
  emits: ['inFocus', 'submit']
}
```

</div>

`emits` seçeneği ve `defineEmits()` makrosu nesne söz dizimini de destekler. TypeScript kullanıyorsanız argümanların türünü belirtebilirsiniz. Nesne söz dizimi, emit edilen olayların taşıdığı veriyi (payload) çalışma zamanında doğrulamamızı sağlar:

<div class="composition-api">

```vue
<script setup lang="ts">
const emit = defineEmits({
  submit(payload: { email: string, password: string }) {
    // doğrulamanın geçip geçmediğini belirtmek için
    // `true` veya `false` döndürün
  }
})
</script>
```

`<script setup>` ile TypeScript kullanıyorsanız emit edilen olayları yalnızca tür anotasyonlarıyla da bildirebilirsiniz:

```vue
<script setup lang="ts">
const emit = defineEmits<{
  (e: 'change', id: number): void
  (e: 'update', value: string): void
}>()
</script>
```

Daha fazla ayrıntı: [Bileşenin Emit Ettiği Olayların Türlerini Belirtme](/guide/typescript/composition-api#typing-component-emits) <sup class="vt-badge ts" />

</div>
<div class="options-api">

```ts
export default {
  emits: {
    submit(payload: { email: string, password: string }) {
      // doğrulamanın geçip geçmediğini belirtmek için
      // `true` veya `false` döndürün
    }
  }
}
```

Ayrıca bakınız: [Bileşenin Emit Ettiği Olayların Türlerini Belirtme](/guide/typescript/options-api#typing-component-emits) <sup class="vt-badge ts" />

</div>

Zorunlu olmasa da bir bileşenin nasıl çalışması gerektiğini daha iyi belgelemek için emit edilen tüm olayları tanımlamanız önerilir. Bu, Vue'nun bilinen dinleyicileri [aktarılan niteliklerin](/guide/components/attrs#v-on-listener-inheritance) (fallthrough attribute) dışında tutmasını da sağlar. Böylece üçüncü taraf kodların elle gönderdiği DOM olaylarından kaynaklanan uç durumlar önlenir.

:::tip
`emits` seçeneğinde yerleşik bir olay (örneğin `click`) tanımlanmışsa dinleyici artık yalnızca bileşenin emit ettiği `click` olaylarını dinler ve yerleşik `click` olaylarına yanıt vermez.
:::

## Olayları Doğrulama {#events-validation}

Prop'ların tür doğrulamasına benzer şekilde, emit edilen bir olay da dizi söz dizimi yerine nesne söz dizimiyle tanımlanmışsa doğrulanabilir.

Doğrulama eklemek için olaya bir fonksiyon atanır. Bu fonksiyon, <span class="options-api">`this.$emit`</span><span class="composition-api">`emit`</span> çağrısına geçirilen argümanları alır ve olayın geçerli olup olmadığını belirten bir boolean döndürür.

<div class="composition-api">

```vue
<script setup>
const emit = defineEmits({
  // Doğrulama yok
  click: null,

  // submit olayını doğrula
  submit: ({ email, password }) => {
    if (email && password) {
      return true
    } else {
      console.warn('Invalid submit event payload!')
      return false
    }
  }
})

function submitForm(email, password) {
  emit('submit', { email, password })
}
</script>
```

</div>
<div class="options-api">

```js
export default {
  emits: {
    // Doğrulama yok
    click: null,

    // submit olayını doğrula
    submit: ({ email, password }) => {
      if (email && password) {
        return true
      } else {
        console.warn('Invalid submit event payload!')
        return false
      }
    }
  },
  methods: {
    submitForm(email, password) {
      this.$emit('submit', { email, password })
    }
  }
}
```

</div>
