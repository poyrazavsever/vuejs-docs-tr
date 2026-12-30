---
outline: deep
---

# Aktarılan Nitelikler {#fallthrough-attributes}

> Bu sayfa, [Bileşenlerin Temelleri](/guide/essentials/component-basics) bölümünü okuduğunuzu varsayar. Bileşenlerle yeni tanışıyorsanız önce o bölümü okuyun.

## Nitelik Kalıtımı {#attribute-inheritance}

Bir bileşene verilen ancak o bileşenin [props](./props) veya [emits](./events#declaring-emitted-events) bildirimlerinde açıkça yer almayan niteliklere ya da `v-on` olay dinleyicilerine aktarılan nitelik (fallthrough attribute) denir. `class`, `style` ve `id` nitelikleri sık karşılaşılan örneklerdir.

Bir bileşen tek bir kök element render ettiğinde Vue, aktarılan nitelikleri otomatik olarak kök elementin niteliklerine ekler. Örneğin `<MyButton>` bileşeninin şablonu şöyle olsun:

```vue-html
<!-- <MyButton> bileşeninin şablonu -->
<button>Bana Tıkla</button>
```

Üst bileşen de bu bileşeni şöyle kullansın:

```vue-html
<MyButton class="large" />
```

Bu durumda Vue'nun render ettiği DOM şöyle olur:

```html
<button class="large">Bana Tıkla</button>
```

Bu örnekte `<MyButton>`, `class` niteliğini kabul ettiği prop'lar arasında bildirmez. Bu nedenle Vue, `class` niteliğini aktarılan nitelik olarak ele alır ve otomatik olarak `<MyButton>` bileşeninin kök elementine ekler.

### `class` ve `style` Değerlerini Birleştirme {#class-and-style-merging}

Alt bileşenin kök elementinde `class` veya `style` nitelikleri zaten varsa Vue bunları üst bileşenden devralınan `class` ve `style` değerleriyle birleştirir. Önceki örnekteki `<MyButton>` şablonunu şöyle değiştirdiğimizi varsayalım:

```vue-html
<!-- <MyButton> bileşeninin şablonu -->
<button class="btn">Bana Tıkla</button>
```

Bu değişiklikle Vue'nun render ettiği DOM şöyle olur:

```html
<button class="btn large">Bana Tıkla</button>
```

### `v-on` Dinleyicilerinin Kalıtımı {#v-on-listener-inheritance}

Aynı kural `v-on` olay dinleyicileri için de geçerlidir:

```vue-html
<MyButton @click="onClick" />
```

Vue, `click` dinleyicisini `<MyButton>` bileşeninin kök elementine, yani tarayıcının kendi `<button>` elementine ekler. Bu `<button>` elementine tıkladığınızda üst bileşenin `onClick` metodu tetiklenir. `<button>` elementinde `v-on` ile bağlanmış bir `click` dinleyicisi zaten varsa iki dinleyici de tetiklenir.

### İç İçe Bileşenlerde Kalıtım {#nested-component-inheritance}

Bir bileşen kök düğümü olarak başka bir bileşen render edebilir. Örneğin `<MyButton>` bileşenini, kökünde `<BaseButton>` render edecek biçimde yeniden düzenlediğimizi düşünelim:

```vue-html
<!-- Yalnızca başka bir bileşeni render eden <MyButton/> şablonu -->
<BaseButton />
```

Bu durumda Vue, `<MyButton>` bileşenine aktarılan nitelikleri otomatik olarak `<BaseButton>` bileşenine iletir.

Şu noktalara dikkat edin:

1. Vue, `<MyButton>` bileşeninin prop olarak bildirdiği nitelikleri veya bildirdiği olayların `v-on` dinleyicilerini iletmez. Başka bir deyişle, `<MyButton>` bildirilen prop'ları ve dinleyicileri "tüketir".

2. `<BaseButton>`, iletilen nitelikleri kendi prop'ları arasında bildirmişse bunları prop olarak kabul edebilir.

## Nitelik Kalıtımını Devre Dışı Bırakma {#disabling-attribute-inheritance}

Bir bileşenin nitelikleri otomatik olarak devralmasını **istemiyorsanız** bileşenin seçeneklerinde `inheritAttrs: false` ayarını yapabilirsiniz.

<div class="composition-api">

 3.3 sürümünden itibaren [`defineOptions`](/api/sfc-script-setup#defineoptions) makrosunu da doğrudan `<script setup>` içinde kullanabilirsiniz:

```vue
<script setup>
defineOptions({
  inheritAttrs: false
})
// ...kurulum mantığı
</script>
```

</div>

Nitelik kalıtımını (attribute inheritance) devre dışı bırakmak, genellikle nitelikleri kök düğüm dışındaki elementlere uygulamak gerektiğinde işe yarar. `inheritAttrs` seçeneğini `false` olarak ayarladığınızda, aktarılan niteliklerin nereye uygulanacağını tümüyle siz belirleyebilirsiniz.

Şablon ifadelerinde aktarılan niteliklere doğrudan `$attrs` üzerinden erişebilirsiniz:

```vue-html
<span>Aktarılan nitelikler: {{ $attrs }}</span>
```

`$attrs` nesnesi, bileşenin `props` veya `emits` seçeneklerinde bildirmediği tüm nitelikleri içerir (`class`, `style`, `v-on` dinleyicileri vb.).

Birkaç not:

- Prop'ların aksine aktarılan nitelikler JavaScript'te özgün büyük ve küçük harf kullanımını korur. Bu nedenle `foo-bar` gibi bir niteliğe `$attrs['foo-bar']` biçiminde erişmeniz gerekir.

- Vue, `@click` gibi bir `v-on` olay dinleyicisini nesnede `$attrs.onClick` adıyla bir fonksiyon olarak dışa açar.

[Nitelik Kalıtımı](#attribute-inheritance) bölümündeki `<MyButton>` örneğine dönelim. Bazen stil uygulamak için asıl `<button>` elementini ek bir `<div>` ile sarmalamamız gerekebilir:

```vue-html
<div class="btn-wrapper">
  <button class="btn">Bana Tıkla</button>
</div>
```

Aktarılan tüm nitelikleri (`class` niteliği ve `v-on` dinleyicileri gibi) dıştaki `<div>` yerine içteki `<button>` elementine uygulamak istiyoruz. Bunu `inheritAttrs: false` ve `v-bind="$attrs"` ile yapabiliriz:

```vue-html{2}
<div class="btn-wrapper">
  <button class="btn" v-bind="$attrs">Bana Tıkla</button>
</div>
```

[Argümansız `v-bind`](/guide/essentials/template-syntax#dynamically-binding-multiple-attributes) kullanımının, bir nesnenin tüm özelliklerini hedef elemente nitelik olarak bağladığını unutmayın.

## Birden Çok Kök Düğümde Nitelik Kalıtımı {#attribute-inheritance-on-multiple-root-nodes}

Tek kök düğümlü bileşenlerin aksine, birden çok kök düğümü olan bileşenlerde nitelikler otomatik olarak aktarılmaz. `$attrs` nesnesini açıkça bağlamazsanız Vue çalışma zamanında bir uyarı verir.

```vue-html
<CustomLayout id="custom-layout" @click="changeValue" />
```

`<CustomLayout>` bileşeninin şablonunda aşağıdaki gibi birden çok kök düğüm varsa Vue, aktarılan nitelikleri nereye uygulayacağını belirleyemediği için uyarı verir:

```vue-html
<header>...</header>
<main>...</main>
<footer>...</footer>
```

`$attrs` nesnesini açıkça bağlarsanız Vue bu uyarıyı göstermez:

```vue-html{2}
<header>...</header>
<main v-bind="$attrs">...</main>
<footer>...</footer>
```

## JavaScript'te Aktarılan Niteliklere Erişme {#accessing-fallthrough-attributes-in-javascript}

<div class="composition-api">

Gerektiğinde bir bileşenin aktarılan niteliklerine `<script setup>` içinde `useAttrs()` API'si ile erişebilirsiniz:

```vue
<script setup>
import { useAttrs } from 'vue'

const attrs = useAttrs()
</script>
```

`<script setup>` kullanmıyorsanız Vue, `attrs` nesnesini `setup()` bağlamının bir özelliği olarak dışa açar:

```js
export default {
  setup(props, ctx) {
    // Vue, aktarılan nitelikleri ctx.attrs olarak dışa açar
    console.log(ctx.attrs)
  }
}
```

Buradaki `attrs` nesnesi aktarılan niteliklerin her zaman en güncel hâlini yansıtır. Ancak performans nedeniyle tepkisel değildir. Bu nesnedeki değişiklikleri izleyici (watcher) ile takip edemezsiniz. Tepkiselliğe (reactivity) ihtiyacınız varsa bir prop kullanın. Alternatif olarak her güncellemede `attrs` nesnesinin güncel değerleriyle bir yan etki (side effect) çalıştırmak için `onUpdated()` kullanabilirsiniz.

</div>

<div class="options-api">

Gerektiğinde bir bileşenin aktarılan niteliklerine, bileşen örneğinin (instance) `$attrs` özelliği üzerinden erişebilirsiniz:

```js
export default {
  created() {
    console.log(this.$attrs)
  }
}
```

</div>
