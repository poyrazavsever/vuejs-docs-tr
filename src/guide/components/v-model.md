# Bileşende v-model {#component-v-model}

<ScrimbaLink href="https://scrimba.com/links/vue-component-v-model" title="Ücretsiz Vue.js Bileşende v-model Dersi" type="scrimba">
  Scrimba'da etkileşimli video dersini izleyin
</ScrimbaLink>

## Temel Kullanım {#basic-usage}

`v-model`, bir bileşende çift yönlü bağlama (two-way binding) kurmak için kullanılabilir.

<div class="composition-api">

Vue 3.4'ten itibaren bunun için önerilen yaklaşım [`defineModel()`](/api/sfc-script-setup#definemodel) makrosunu kullanmaktır:

```vue [Child.vue]
<script setup>
const model = defineModel()

function update() {
  model.value++
}
</script>

<template>
  <div>Üst bileşenin bağladığı v-model: {{ model }}</div>
  <button @click="update">Artır</button>
</template>
```

Üst bileşen de `v-model` ile bir değer bağlayabilir:

```vue-html [Parent.vue]
<Child v-model="countModel" />
```

`defineModel()` bir ref döndürür. Bu ref'e diğer ref'ler gibi erişebilir ve değerini değiştirebilirsiniz. Tek farkı, üst bileşendeki bir değer ile yerel değer arasında çift yönlü bağlama kurmasıdır:

- `.value` değeri, üst bileşenin `v-model` ile bağladığı değerle eşitlenir.
- Alt bileşen bu değeri değiştirdiğinde üst bileşende bağlanan değer de güncellenir.

Bu sayede ref'i `v-model` ile yerleşik bir input elementine de bağlayabilirsiniz. Böylece yerleşik input elementlerini sarmalarken aynı `v-model` kullanımını doğrudan sunabilirsiniz:

```vue
<script setup>
const model = defineModel()
</script>

<template>
  <input v-model="model" />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqFUs1qGzEQfpXJXOyC68X4ZtYLbRpCAklDmqMu6u54V6k0EpLWcVj2WfIMvffW5L2Kdh3XhZCexHw/0jd86vCTc/NtS7jCPJReuQiBYusKwco46yOcNkpXsPHWwGSeDVMyTA6CDjxtoN9LRkpwaTlEMKGGdeKnkyvyjfwu4cvvX/woTyYfBOfZ+GSRDHkk47SMVAgGyJtF0XWDv+/zrFmM6Bhm+9HYivRaoAm1QMiKdNeRH2cYQ2l5o+r5fbCMK+ySX2BpjVOa/FcXleUgcAUDkziptX24HLDoW5q94mVD5Y838PuwS5jAG0+B/JYEHrgofU1xpM++XdMuHpHGVq2md8lbCla3KeMo+9xypckf6Ya0F0MFiuu7cLaLxOF1qRQ0KfvZuPe2pdN3Vv8bdzlfDj7BPc7wUPcb/2PfcGoC1lDRRjFdpWn6n2qDk1ycK69enkBqyc8/TZ4NIOSKXRuPC06nwH8Lxv4PgIfrVA==)

### Arka Planda {#under-the-hood}

`defineModel`, işinizi kolaylaştıran bir makrodur. Derleyici bu makroyu şunlara dönüştürür:

- Yerel ref'in değerinin eşitlendiği `modelValue` adlı bir prop.
- Yerel ref'in değeri değiştirildiğinde emit edilen `update:modelValue` adlı bir olay.

Yukarıdaki alt bileşeni 3.4 öncesinde şöyle yazardınız:

```vue [Child.vue]
<script setup>
const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <input
    :value="props.modelValue"
    @input="emit('update:modelValue', $event.target.value)"
  />
</template>
```

Üst bileşendeki `v-model="foo"` ise şuna derlenir:

```vue-html [Parent.vue]
<Child
  :modelValue="foo"
  @update:modelValue="$event => (foo = $event)"
/>
```

Gördüğünüz gibi bu kod çok daha uzundur. Yine de arka planda neler olduğunu anlamak faydalıdır.

`defineModel` bir prop tanımladığı için bu prop'un seçeneklerini `defineModel`'e aktararak belirleyebilirsiniz:

```js
// v-model'i zorunlu kılar
const model = defineModel({ required: true })

// varsayılan değer belirler
const model = defineModel({ default: 0 })
```

:::warning
`defineModel` prop'una bir `default` değeri verir ancak üst bileşenden bu prop için değer aktarmazsanız üst ve alt bileşen arasındaki eşitleme bozulabilir. Aşağıdaki örnekte üst bileşendeki `myRef` undefined, alt bileşendeki `model` ise 1'dir:

```vue [Child.vue]
<script setup>
const model = defineModel({ default: 1 })
</script>
```

```vue [Parent.vue]
<script setup>
const myRef = ref()
</script>

<template>
  <Child v-model="myRef"></Child>
</template>
```

Ayrıca `defineProps` ile `withDefaults` kullanırken, diziler ve nesneler gibi değiştirilebilir referans türlerinin varsayılan değerleri `defineModel` içinde fonksiyonla sarmalanmalıdır. Bu, yanlışlıkla yapılan değişiklikleri ve dışarıya yansıyan yan etkileri (side effect) önler.
:::

</div>

<div class="options-api">

Önce `v-model`'in yerleşik bir elementte nasıl kullanıldığını hatırlayalım:

```vue-html
<input v-model="searchText" />
```

Şablon derleyicisi arka planda `v-model`'i bizim için daha uzun olan eş değerine dönüştürür. Yani yukarıdaki kod şununla aynı işi yapar:

```vue-html
<input
  :value="searchText"
  @input="searchText = $event.target.value"
/>
```

`v-model` bir bileşende kullanıldığında ise şuna dönüşür:

```vue-html
<CustomInput
  :model-value="searchText"
  @update:model-value="newValue => searchText = newValue"
/>
```

Ancak bunun gerçekten çalışması için `<CustomInput>` bileşeninin iki şey yapması gerekir:

1. Yerleşik `<input>` elementinin `value` niteliğini `modelValue` prop'una bağlamak
2. Yerleşik `input` olayı tetiklendiğinde yeni değerle birlikte `update:modelValue` özel olayını emit etmek

Bunu uygulamada görelim:

```vue [CustomInput.vue]
<script>
export default {
  props: ['modelValue'],
  emits: ['update:modelValue']
}
</script>

<template>
  <input
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
  />
</template>
```

Artık `v-model` bu bileşenle sorunsuz çalışır:

```vue-html
<CustomInput v-model="searchText" />
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqFkM1qwzAQhF9lEQElkNp34ZiGnvoCvVQ9qPEmNVg/SCtTMHr3Irkxdgn0JKSZndlPEzs7V40RmWBNuPjeUStNr531BC8xkNWvxkWCq7caeFWv3vIYl0Ya/C72Dq8qDgSTNAAXq501aCgImDZJ6Zj1TpHaH2YvgEeK3txvABpDUDcUwDX6L/Wp+KykfCRpkjRNvawrTUOo3aAI22xo1nXjk7YdDifJfkMlg7qFabqXQCppSwI7sj+Qm795BOu8dUHAOy9Vb2qIyD8KJuqeihJdpwjF2vAvRp8XmMHFmGcyxBIg2Sw9F9tJsl0u2z9oOsIORzRUkfI3pKpkHeb5ut3Cpx8oJ7lH)

Bu bileşende `v-model`'i uygulamanın bir başka yolu, hem getter'ı hem de setter'ı olan yazılabilir bir `computed` özelliği kullanmaktır. `get` metodu `modelValue` özelliğini döndürmeli, `set` metodu ise ilgili olayı emit etmelidir:

```vue [CustomInput.vue]
<script>
export default {
  props: ['modelValue'],
  emits: ['update:modelValue'],
  computed: {
    value: {
      get() {
        return this.modelValue
      },
      set(value) {
        this.$emit('update:modelValue', value)
      }
    }
  }
}
</script>

<template>
  <input v-model="value" />
</template>
```

</div>

## `v-model` Argümanları {#v-model-arguments}

Bir bileşendeki `v-model` argüman da alabilir:

```vue-html
<MyComponent v-model:title="bookTitle" />
```

<div class="composition-api">

Bu argümanı alt bileşende desteklemek için `defineModel()` makrosuna ilk argüman olarak bir dize aktarabiliriz:

```vue [MyComponent.vue]
<script setup>
const title = defineModel('title')
</script>

<template>
  <input type="text" v-model="title" />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqFkkFOwzAQRa9ieZMilVSouyqNBBULkAoIuvQmJNPWkIwtexxaRTkLZ2DDil17MOSkDRUqZfv/98z7I1f8UuuwdMBHPLKpkZqYBXI6FigLrQyxihmYs5rNjSpYUDoIOmu6nqhCKwSknR0ODrSwDTMmMFVoiT0r9TqTlAMb+6G9oDwvVAY5S8xi81UkuP1gm0+DsH2XwZnAaNAixQIFRgSFzhOC2I+MlhdxVR1MrOtosLxovUOu3YoR+dRY8O6F4GwQ+x3dXN7nv+iPXKVtQrsWGcwlwtRv6AWN+B+3RO2I0Vp7GIIVCb5n9MKfZGRThXO5CF+sQj7iVXNYnqpCyxzMvSap0Ao+Yo3jvSTP1dtto5Fx0N/r6RLS1yP6i115TfAHAxZMCYJ3HiVmAdTa1093DXdnFipzHvuE+QhW5c4ztrErh1kO5iDX0N40H0viYmavVwRo96U8qE/W/bZ36WByovoP7jAcNu8E1rz+BjK6AjQ=)

Prop seçenekleri de gerekiyorsa bunlar model adından sonra aktarılmalıdır:

```js
const title = defineModel('title', { required: true })
```

<details>
<summary>3.4 Öncesi Kullanım</summary>

```vue [MyComponent.vue]
<script setup>
defineProps({
  title: {
    required: true
  }
})
defineEmits(['update:title'])
</script>

<template>
  <input
    type="text"
    :value="title"
    @input="$emit('update:title', $event.target.value)"
  />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp9kE1qwzAQha8yiIBsSG2yNY5pKV0Wuq+6MPE4EVg/yCPTYHyWnqGbrrpLDlZsuakbSlcS7818ek89u7M26TyyjOXtzklL0CJ5WwgtlTWOoAeHNQxQO6OAdx75xXo83htljUZNs52kCy0JwwBC74xuCUhSg7AdgRHvbpSpsIHS7U+fqtTndzh9OI3nN8ljofM0xCmEFjonVLYpCYsRlx82Rd/PtGHI08Mm6Ms8Mz6bpraCTadgkBYj+8Jja3aV+I+fqLCWGp+csW30zCcSf4m/9QcladS9rUrC7Mf+r4LU1tN4A6CjnQLiKwkWpKwrG79IHdTbaWkr2AqVpOj3g2tYYTdWoNLtkZKJEIfV687DF+hVsp8=)

</details>
</div>
<div class="options-api">

Bu durumda alt bileşen, varsayılan `modelValue` prop'u ve `update:modelValue` olayı yerine bir `title` prop'u beklemeli ve üst bileşendeki değeri güncellemek için `update:title` olayını emit etmelidir:

```vue [MyComponent.vue]
<script>
export default {
  props: ['title'],
  emits: ['update:title']
}
</script>

<template>
  <input
    type="text"
    :value="title"
    @input="$emit('update:title', $event.target.value)"
  />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqFUEFqwzAQ/MoiAk4gjclVOKal576g6kHEm8RgrYWyNglGb+kbeumpt+RhRVISnFDoadnZ2dmdGcSLtYu+QyFFsV+72nKpqDa2dQxvx9fW2JaQGDauNZAt8hEW1jJFivAQ6RVudNcwDIoA1lfWXsJwp+TnYV5p1tNZ4gI45M7RtQPgmhuUkPVPpq2wAe22px+j6fwFp29HeP6ss8T1oXhFXlGR3wwoKhiNbTRjGQjFblkOQ5IF74t8t0z4+LHLMRlZKyViVQLyMmjf9MRcPIRwl91fYVjX2r2E9yxKZh8xATQ1R7CzlWaUl9m/VmqyHSfzfLTxUTywEgmSvW660fcJfY5LKyUm4er0/uQcJtgHK6zdFnkRFWZp9dG7/wW9Z8Sx)

</div>

## Birden Fazla `v-model` Bağlaması {#multiple-v-model-bindings}

[`v-model` argümanlarında](#v-model-arguments) öğrendiğimiz gibi belirli bir prop'u ve olayı hedefleyebiliriz. Bu sayede tek bir bileşen örneğinde (instance) birden fazla `v-model` bağlaması oluşturabiliriz.

Her `v-model`, bileşende ek seçenek gerekmeden farklı bir prop ile eşitlenir:

```vue-html
<UserName
  v-model:first-name="first"
  v-model:last-name="last"
/>
```

<div class="composition-api">

```vue
<script setup>
const firstName = defineModel('firstName')
const lastName = defineModel('lastName')
</script>

<template>
  <input type="text" v-model="firstName" />
  <input type="text" v-model="lastName" />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqFkstuwjAQRX/F8iZUAqKKHQpIfbAoUmnVx86bKEzANLEt26FUkf+9Y4MDSAg2UWbu9fjckVv6oNRw2wAd08wUmitLDNhGTZngtZLakpZoKIkjpZY1SdCadNK3Ab3IazhowzQ2/ES0MVFIYSwpucbvxA/qJXO5FsldlKr8qDxL8EKW7kEQAQsLtapyC1gRkq3vp217mOccwf8wwLksRSlYIoMvCNkOarmEahyODAT2J4yGgtFzhx8UDf5/r6c4NEs7CNqnpxkvbO0kcVjNhCyh5AJe/SW9pBPOV3DJGvu3dsKFaiyxf8qTW9gheQwVs4Z90BDm5oF47cF/Ht4aZC75argxUmD61g9ktJC14hXoN2U5ZmJ0TILitbyq5O889KxuoB/7xRqKnwv9jdn5HqPvGnDVWwTpNJvrFSCul2efi4DeiRigqdB9RfwAI6vGM+5tj41YIvaJL9C+hOfNxerLzHYWhImhPKh3uuBnFJ/A05XoR9zRcBTOMeGo+wcs+yse)

<details>
<summary>3.4 Öncesi Kullanım</summary>

```vue
<script setup>
defineProps({
  firstName: String,
  lastName: String
})

defineEmits(['update:firstName', 'update:lastName'])
</script>

<template>
  <input
    type="text"
    :value="firstName"
    @input="$emit('update:firstName', $event.target.value)"
  />
  <input
    type="text"
    :value="lastName"
    @input="$emit('update:lastName', $event.target.value)"
  />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqNUc1qwzAMfhVjCk6hTdg1pGWD7bLDGIydlh1Cq7SGxDaOEjaC332yU6cdFNpLsPRJ348y8idj0qEHnvOi21lpkHWAvdmWSrZGW2Qjs1Azx2qrWyZoVMzQZwf2rWrhhKVZbHhGGivVTqsOWS0tfTeeKBGv+qjEMkJNdUaeNXigyCYjZIEKhNY0FQJVjBXHh+04nvicY/QOBM4VGUFhJHrwBWPDutV7aPKwslbU35Q8FCX/P+GJ4oB/T3hGpEU2m+ArfpnxytX2UEsF71abLhk9QxDzCzn7QCvVYeW7XuGyWSpH0eP6SyuxS75Eb/akOpn302LFYi8SiO8bJ5PK9DhFxV/j0yH8zOnzoWr6+SbhbifkMSwSsgByk1zzsoABFKZY2QNgGpiW57Pdrx2z3JCeI99Svvxh7g8muf2x)

</details>
</div>
<div class="options-api">

```vue
<script>
export default {
  props: {
    firstName: String,
    lastName: String
  },
  emits: ['update:firstName', 'update:lastName']
}
</script>

<template>
  <input
    type="text"
    :value="firstName"
    @input="$emit('update:firstName', $event.target.value)"
  />
  <input
    type="text"
    :value="lastName"
    @input="$emit('update:lastName', $event.target.value)"
  />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqNkk1rg0AQhv/KIAETSJRexYYWeuqhl9JTt4clmSSC7i7rKCnif+/ObtYkELAiujPzztejQ/JqTNZ3mBRJ2e5sZWgrVNUYbQm+WrQfskE4WN1AmuXRwQmpUELh2Qv3eJBdTTAIBbDTLluhoraA4VpjXHNwL0kuV0EIYJE6q6IFcKhsSwWk7/qkUq/nq5be+aa5JztGfrmHu8t8GtoZhI2pJaGzAMrT03YYQk0YR3BnruSOZe5CXhKnC3X7TaP3WBc+ZaOc/1kk3hDJvYILRQGfQzx3Rct8GiJZJ7fA7gg/AmesNszMrUIXFpxbwCfZSh09D0Hc7tbN6sAWm4qZf6edcZgxrMHSdA3RF7PTn1l8lTIdhbXp1/CmhOeJRNHLupv4eIaXyItPdJEFD7R8NM0Ce/d/ZCTtESnzlVZXhP/vHbeZaT0tPdf59uONfx7mDVM=)

</div>

## `v-model` Değiştiricilerini İşleme {#handling-v-model-modifiers}

Form girdisi bağlamalarını öğrenirken `v-model`'in [yerleşik değiştiricileri](/guide/essentials/forms#modifiers) (modifier) olduğunu görmüştük: `.trim`, `.number` ve `.lazy`. Bazı durumlarda özel input bileşeninizdeki `v-model`'in özel değiştiricileri desteklemesini de isteyebilirsiniz.

Örnek olarak `capitalize` adlı özel bir değiştirici oluşturalım. Bu değiştirici, `v-model` bağlamasının sağladığı dizenin ilk harfini büyük harfe çevirsin:

```vue-html
<MyComponent v-model.capitalize="myText" />
```

<div class="composition-api">

Bileşendeki `v-model`'e eklenen değiştiricilere alt bileşende erişmek için `defineModel()` dönüş değerinde yapı bozumunu (destructure) şöyle kullanabilirsiniz:

```vue{4}
<script setup>
const [model, modifiers] = defineModel()

console.log(modifiers) // { capitalize: true }
</script>

<template>
  <input type="text" v-model="model" />
</template>
```

Değerin nasıl okunacağını ve yazılacağını değiştiricilere göre koşullu olarak ayarlamak için `defineModel()` makrosuna `get` ve `set` seçeneklerini aktarabiliriz. Bu iki seçenek, model ref'i okunurken veya yazılırken değeri alır ve dönüştürülmüş bir değer döndürmelidir. `set` seçeneğiyle `capitalize` değiştiricisini şöyle uygulayabiliriz:

```vue{4-6}
<script setup>
const [model, modifiers] = defineModel({
  set(value) {
    if (modifiers.capitalize) {
      return value.charAt(0).toUpperCase() + value.slice(1)
    }
    return value
  }
})
</script>

<template>
  <input type="text" v-model="model" />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp9Uktu2zAQvcqAG8uoK7fIzpANJEYWLZC2aNNV2AUrjWwmFEmQQ9Uf+Cw9g/fe2QcrKNmqEAReEXpvhu9DbdmttWkdkE1Y5nMnLYFHCnbGtayscQRbcFjCDkpnKhjUAQcd9bCem8oajZrOdDruYWk7DMB1brQnqNaPuCKYxhuTwWDIdTZuRWdcc50RVlYJwllcugsglNAjWItNcdqf/p72+rTfgFQvsBSulPD7eFgfD3Q8uElcyPp26veVKVClubCShJIbnHLW6nMG41mU7uTYiL2yfa2O3FQ2EBavOrmEfGqER1CZQpYSnf8FUyiwlBofIpNso1mPlNRCBRxC8w0gS0i6nZ7vbgDAIQWnodlL86Vwt5R8GKZkflqLbi48JkN4d+a9kjkmH4ft8q49+jdEZMf17vozZFLbQEBrGxuktr9zu7HSeL7ZKPnc6FIu0mdvNJuwJgVnsT2p0H21JI32nE0u+TgTSpk/nxuMXMDRBc+XmL+8gT/7VcQ4++bQo6uRs44j4RZILX3/40vjuyMrUwSFV8nv6I0K0WM7dhd0odD15hq3n5q/QurFo79fEWp/CRWNNg2P2tx1wPmV6P/t3qQ3l5dhu3/GlUAr)

<details>
<summary>3.4 Öncesi Kullanım</summary>

```vue{11-13}
<script setup>
const props = defineProps({
  modelValue: String,
  modelModifiers: { default: () => ({}) }
})

const emit = defineEmits(['update:modelValue'])

function emitValue(e) {
  let value = e.target.value
  if (props.modelModifiers.capitalize) {
    value = value.charAt(0).toUpperCase() + value.slice(1)
  }
  emit('update:modelValue', value)
}
</script>

<template>
  <input type="text" :value="props.modelValue" @input="emitValue" />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp9UrFu2zAQ/ZWDFlGoS6erIAlNg44BAqTtUnZgpVNMVCIJ6iREFvQtGTt7z2b3vwpShuoWRhcSvHfv3rs7TtGttXzoMUqjrCudsgQdUm8LoVVrjSOYwGENM9TOtBAPPcYrdD/emdYajZrOMN9exPiSDCB0aXRH0I6f8Jkg9xVZHCdCZ9tFtBBa6IywtY0kLDzpQw+ykXoDo9xXp8Pp5XTQp8Medujg1wuOCr4fX8fj6w/YSVcjHH/ioJxyqSdnl9aGt62psOGltIpko/aYi2jxIiLYFt7GKh1ton9auDKapR3rjO0ghwprpfHBv9jk1YPcF9n0mMIjOaWfNmv43lSqVui6FCbPlH1DKbAE8gLYNCcwCz0nfhyLCLaKVo2PraKOfY17W0nC9I9O/C1Q6l6XpIwOrAAwTCB4apBg8BHIATlJ94TEQ8CjqgYW2uF/m7yY2bkOrFXCzcuddLfEbhJO5rO16O5khyyBN2e8a1SJ7F3iubM/vDV2pYPNQkiEnv/7LzKlbU9Ao/VrpGWJaeD6ta4FRQTvQ2ouonUcV/Y9/wYd2BV1)

</details>
</div>

<div class="options-api">

Bileşendeki `v-model`'e eklenen değiştiriciler, bileşene `modelModifiers` prop'u üzerinden sağlanır. Aşağıdaki örnekte, varsayılan değeri boş bir nesne olan `modelModifiers` prop'una sahip bir bileşen oluşturduk:

```vue{11}
<script>
export default {
  props: {
    modelValue: String,
    modelModifiers: {
      default: () => ({})
    }
  },
  emits: ['update:modelValue'],
  created() {
    console.log(this.modelModifiers) // { capitalize: true }
  }
}
</script>

<template>
  <input
    type="text"
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
  />
</template>
```

Bileşenin `modelModifiers` prop'unun `capitalize` içerdiğine ve değerinin `true` olduğuna dikkat edin. Bunun nedeni, değiştiricinin `v-model.capitalize="myText"` bağlamasında belirtilmiş olmasıdır.

Prop'umuz hazır olduğuna göre `modelModifiers` nesnesinin anahtarlarını kontrol edip emit edilen değeri değiştiren bir işleyici yazabiliriz. Aşağıdaki kodda `<input />` elementi her `input` olayı tetiklediğinde dizenin ilk harfini büyük harfe çeviriyoruz.

```vue{13-15}
<script>
export default {
  props: {
    modelValue: String,
    modelModifiers: {
      default: () => ({})
    }
  },
  emits: ['update:modelValue'],
  methods: {
    emitValue(e) {
      let value = e.target.value
      if (this.modelModifiers.capitalize) {
        value = value.charAt(0).toUpperCase() + value.slice(1)
      }
      this.$emit('update:modelValue', value)
    }
  }
}
</script>

<template>
  <input type="text" :value="modelValue" @input="emitValue" />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqVUj1v2zAQ/SsHooAkVJHbVZCNJpkz9WMpO7DSKSIqkQR1MiIb+i0ZO3vPZvd/FaQiWQ68ZKJ09967x3fcs1tjkm2HLGVZm1tpaMOVbIy2BA/9vW6MVqgISqsbCJLVouZoAVcAXOGTJxRYiq4m2LtqPuHaFPYXWkPs+oUgEUYjFsAidVZNfwBN/w2fKIUgGCuDOwauBq6y1WyUq4ywMbUg3DjAXQeiFiqGXuyK0+H0fDqo02EHFVr494y9hN/Hl/748gcqYUuE41/cSitt6sjZ0uP2ptEF1kkujCRRyx2uORtNcQarjbMxj2Yxe5PLRZzX0jFWGxfMeDs/64eoO0zhK1mpHuNF40EXspRoz3iYxFIII1hvINwP0TIoT8dGuvB/Bp0pBGF6nhL88oAGqdLFWdYRfD/E6DyqRoKtq8IaMCFhH5ESX5gQsoSQKtkml3YX4S3kYBbzZ5JXwt5S+ClKSH83Bu29aDGM4ONrv61ljuHnaOIP04ef+MF5Dq/cMB7p0XueTyaV6QioN27bNO469Tpu+7M4Z/DFQ9eczZldeRbDfw1MKCo=)

</div>

### Argümanlı `v-model` İçin Değiştiriciler {#modifiers-for-v-model-with-arguments}

<div class="options-api">

Hem argüman hem de değiştirici içeren `v-model` bağlamalarında üretilen prop'un adı `arg + "Modifiers"` olur. Örneğin:

```vue-html
<MyComponent v-model:title.capitalize="myText" />
```

Buna karşılık gelen tanımlar şöyle olmalıdır:

```js
export default {
  props: ['title', 'titleModifiers'],
  emits: ['update:title'],
  created() {
    console.log(this.titleModifiers) // { capitalize: true }
  }
}
```

</div>

Farklı argümanlara sahip birden fazla `v-model` ile değiştirici kullanımına bir örnek daha:

```vue-html
<UserName
  v-model:first-name.capitalize="first"
  v-model:last-name.uppercase="last"
/>
```

<div class="composition-api">

```vue
<script setup>
const [firstName, firstNameModifiers] = defineModel('firstName')
const [lastName, lastNameModifiers] = defineModel('lastName')

console.log(firstNameModifiers) // { capitalize: true }
console.log(lastNameModifiers) // { uppercase: true }
</script>
```

<details>
<summary>3.4 Öncesi Kullanım</summary>

```vue{5,6,10,11}
<script setup>
const props = defineProps({
  firstName: String,
  lastName: String,
  firstNameModifiers: { default: () => ({}) },
  lastNameModifiers: { default: () => ({}) }
})
defineEmits(['update:firstName', 'update:lastName'])

console.log(props.firstNameModifiers) // { capitalize: true }
console.log(props.lastNameModifiers) // { uppercase: true }
</script>
```

</details>
</div>
<div class="options-api">

```vue{15,16}
<script>
export default {
  props: {
    firstName: String,
    lastName: String,
    firstNameModifiers: {
      default: () => ({})
    },
    lastNameModifiers: {
      default: () => ({})
    }
  },
  emits: ['update:firstName', 'update:lastName'],
  created() {
    console.log(this.firstNameModifiers) // { capitalize: true }
    console.log(this.lastNameModifiers) // { uppercase: true }
  }
}
</script>
```

</div>
