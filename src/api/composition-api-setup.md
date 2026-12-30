# Composition API: setup() {#composition-api-setup}

## Temel Kullanım {#basic-usage}

Aşağıdaki durumlarda bir bileşende Composition API'yi kullanmaya `setup()` kancasıyla başlarsınız:

1. Composition API'yi derleme adımı (build step) olmadan kullanırken.
2. Bir Options API bileşenine Composition API tabanlı kod entegre ederken.

:::info Not
Composition API'yi Tek Dosyalı Bileşenlerle (SFC) kullanıyorsanız daha kısa ve kullanışlı bir söz dizimi için [`<script setup>`](/api/sfc-script-setup) kullanmanızı özellikle öneririz.
:::

[Tepkisellik API'lerini](./reactivity-core) kullanarak tepkisel durum (state) tanımlayabilir ve `setup()` fonksiyonundan bir nesne döndürerek bu durumu şablonun kullanımına açabiliriz. Başka seçenekler de kullanıyorsanız döndürülen nesnenin özelliklerine bileşen örneği (instance) üzerinden de erişebilirsiniz:

```vue
<script>
import { ref } from 'vue'

export default {
  setup() {
    const count = ref(0)

    // şablonun ve diğer Options API kancalarının kullanımına açın
    return {
      count
    }
  },

  mounted() {
    console.log(this.count) // 0
  }
}
</script>

<template>
  <button @click="count++">{{ count }}</button>
</template>
```

`setup` fonksiyonunun döndürdüğü [ref'lere](/api/reactivity-core#ref) şablonda eriştiğinizde [yalnızca üst düzeydeki ref'ler otomatik olarak açılır](/guide/essentials/reactivity-fundamentals#deep-reactivity). Bu nedenle bu ref'lere erişirken `.value` kullanmanız gerekmez. `this` üzerinden eriştiğinizde de aynı şekilde açılırlar.

`setup()` fonksiyonunun kendisi bileşen örneğine erişemez: `this`, `setup()` içinde `undefined` değerindedir. Composition API'nin dışa açtığı değerlere Options API'den erişebilirsiniz, ancak bunun tersi mümkün değildir.

`setup()` bir nesneyi _senkron olarak_ döndürmelidir. `async setup()` yalnızca bileşen bir [Suspense](../guide/built-ins/suspense) bileşeninin alt ağacında yer alıyorsa kullanılabilir.

## Prop'lara Erişme {#accessing-props}

`setup` fonksiyonunun ilk argümanı `props` nesnesidir. Standart bir bileşende olduğu gibi `setup` fonksiyonu içinde de `props` tepkiseldir ve yeni prop'lar aktarıldığında güncellenir.

```js
export default {
  props: {
    title: String
  },
  setup(props) {
    console.log(props.title)
  }
}
```

`props` nesnesine yapı bozumu (destructure) uygularsanız elde edilen değişkenlerin tepkiselliğini (reactivity) kaybedeceğini unutmayın. Bu nedenle prop'lara her zaman `props.xxx` biçiminde erişmeniz önerilir.

Prop'lara gerçekten yapı bozumu uygulamanız veya bir prop'u tepkiselliğini koruyarak harici bir fonksiyona aktarmanız gerekiyorsa bunu [toRefs()](./reactivity-utilities#torefs) ve [toRef()](/api/reactivity-utilities#toref) yardımcı API'leriyle yapabilirsiniz:

```js
import { toRefs, toRef } from 'vue'

export default {
  setup(props) {
    // `props`'u ref'lerden oluşan bir nesneye dönüştürün, ardından yapı bozumu uygulayın
    const { title } = toRefs(props)
    // `title`, `props.title` değerini takip eden bir ref'tir
    console.log(title.value)

    // VEYA `props` üzerindeki tek bir özelliği ref'e dönüştürün
    const title = toRef(props, 'title')
  }
}
```

## Setup Bağlamı {#setup-context}

`setup` fonksiyonuna aktarılan ikinci argüman bir **setup bağlamı (setup context)** nesnesidir. Bağlam nesnesi, `setup` içinde yararlı olabilecek diğer değerleri dışa açar:

```js
export default {
  setup(props, context) {
    // Nitelikler (tepkisel olmayan nesne, $attrs ile eş değer)
    console.log(context.attrs)

    // Slot'lar (tepkisel olmayan nesne, $slots ile eş değer)
    console.log(context.slots)

    // Olay emit etme (fonksiyon, $emit ile eş değer)
    console.log(context.emit)

    // Herkese açık özellikleri dışa açma (fonksiyon)
    console.log(context.expose)
  }
}
```

Bağlam nesnesi tepkisel olmadığı için bu nesneye güvenle yapı bozumu uygulayabilirsiniz:

```js
export default {
  setup(props, { attrs, slots, emit, expose }) {
    ...
  }
}
```

`attrs` ve `slots` durum tutan nesnelerdir. Bileşen her güncellendiğinde bu nesneler de güncellenir. Bu nedenle bu nesnelere yapı bozumu uygulamaktan kaçınmalı ve özelliklerine her zaman `attrs.x` veya `slots.x` biçiminde erişmelisiniz. Şunu da unutmayın: `props` nesnesinin özellikleri tepkiseldir, ancak `attrs` ve `slots` nesnelerinin özellikleri tepkisel **değildir**. `attrs` veya `slots` nesnesindeki değişikliklere bağlı olarak bir yan etki (side effect) oluşturmak istiyorsanız bunu `onBeforeUpdate` yaşam döngüsü kancası (lifecycle hook) içinde yapmalısınız.

### Herkese Açık Özellikleri Dışa Açma {#exposing-public-properties}

Üst bileşen, bileşen örneğine [şablon ref'leri](/guide/essentials/template-refs#ref-on-component) aracılığıyla eriştiğinde hangi özellikleri görebileceğini `expose` fonksiyonuyla açıkça sınırlayabilirsiniz:

```js{5,10}
export default {
  setup(props, { expose }) {
    // örneği "kapalı" hâle getirin,
    // yani hiçbir özelliği üst bileşenin kullanımına açmayın
    expose()

    const publicCount = ref(0)
    const privateCount = ref(0)
    // yerel durumun yalnızca seçtiğiniz kısmını dışa açın
    expose({ count: publicCount })
  }
}
```

## Render Fonksiyonlarıyla Kullanım {#usage-with-render-functions}

`setup`, aynı kapsamda tanımlanan tepkisel durumu doğrudan kullanabilen bir [render fonksiyonu](/guide/extras/render-function) da döndürebilir:

```js{6}
import { h, ref } from 'vue'

export default {
  setup() {
    const count = ref(0)
    return () => h('div', count.value)
  }
}
```

Bir render fonksiyonu (render function) döndürdüğümüzde başka bir şey döndüremeyiz. Bu durum bileşenin kendi içinde sorun yaratmamalıdır. Ancak bileşenin metotlarını şablon ref'leri (template ref) aracılığıyla üst bileşenin kullanımına açmak istiyorsak sorun yaratabilir.

Bu sorunu [`expose()`](#exposing-public-properties) fonksiyonunu çağırarak çözebiliriz:

```js{8-10}
import { h, ref } from 'vue'

export default {
  setup(props, { expose }) {
    const count = ref(0)
    const increment = () => ++count.value

    expose({
      increment
    })

    return () => h('div', count.value)
  }
}
```

Böylece `increment` metodu, üst bileşende bir şablon ref'i aracılığıyla kullanılabilir.
