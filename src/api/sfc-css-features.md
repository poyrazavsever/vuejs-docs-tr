# CSS Özellikleri {#sfc-css-features}

## Kapsamlı CSS {#scoped-css}

Bir `<style>` etiketinde `scoped` niteliği varsa içindeki CSS yalnızca geçerli bileşenin elementlerine uygulanır. Bu, Shadow DOM'daki stil kapsüllemesine (style encapsulation) benzer. Dikkat edilmesi gereken bazı noktalar olsa da bu özellik herhangi bir polyfill gerektirmez. Örneğin şu kodu ele alalım:

```vue
<style scoped>
.example {
  color: red;
}
</style>

<template>
  <div class="example">selam</div>
</template>
```

Vue, PostCSS kullanarak bu kodu şu hâle getirir:

```vue
<style>
.example[data-v-f3f3eg9] {
  color: red;
}
</style>

<template>
  <div class="example" data-v-f3f3eg9>selam</div>
</template>
```

### Alt Bileşenin Kök Elementleri {#child-component-root-elements}

`scoped` kullanıldığında üst bileşenin stilleri alt bileşenlere sızmaz. Ancak alt bileşenin kök düğümü hem üst bileşenin hem de alt bileşenin kapsamlı CSS'inden etkilenir. Bu davranış, üst bileşenin sayfa düzenini belirlerken alt bileşenin kök elementine stil verebilmesi için özellikle tasarlanmıştır.

### Derin Seçiciler {#deep-selectors}

`scoped` stillerde bir seçicinin alt bileşenleri de etkilemesini istiyorsanız `:deep()` sözde sınıfıyla bir derin seçici (deep selector) oluşturabilirsiniz:

```vue
<style scoped>
.a :deep(.b) {
  /* ... */
}
</style>
```

Derleyici yukarıdaki kodu şu hâle getirir:

```css
.a[data-v-f3f3eg9] .b {
  /* ... */
}
```

:::tip
`v-html` ile oluşturulan DOM içeriği kapsamlı stillerden etkilenmez, ancak derin seçiciler kullanarak bu içeriğe yine de stil verebilirsiniz.
:::

### Slot Seçicileri {#slotted-selectors}

`<slot/>` ile render edilen içeriğin, onu aktaran üst bileşene ait olduğu kabul edilir. Bu nedenle kapsamlı stiller varsayılan olarak bu içeriği etkilemez. Slot içeriğini açıkça hedeflemek için `:slotted` sözde sınıfını kullanın:

```vue
<style scoped>
:slotted(div) {
  color: red;
}
</style>
```

### Global Seçiciler {#global-selectors}

Yalnızca bir kuralın global olarak uygulanmasını istiyorsanız ayrı bir `<style>` bloğu oluşturmak yerine `:global` sözde sınıfını kullanabilirsiniz (aşağıya bakın):

```vue
<style scoped>
:global(.red) {
  color: red;
}
</style>
```

### Yerel ve Global Stilleri Birlikte Kullanma {#mixing-local-and-global-styles}

Aynı bileşende hem kapsamlı hem de kapsamlı olmayan stillere yer verebilirsiniz:

```vue
<style>
/* global stiller */
</style>

<style scoped>
/* yerel stiller */
</style>
```

### Kapsamlı Stil İpuçları {#scoped-style-tips}

- **Kapsamlı stiller, sınıflara duyulan ihtiyacı ortadan kaldırmaz**. Tarayıcıların farklı CSS seçicilerini işleme biçimi nedeniyle `p { color: red }` kuralı, kapsamı bileşenle sınırlandığında (yani `p` seçicisi bir nitelik seçicisiyle birleştirildiğinde) kat kat daha yavaş çalışır. Bunun yerine `.example { color: red }` örneğindeki gibi sınıf veya id kullanırsanız bu performans kaybını neredeyse tamamen ortadan kaldırırsınız.

- **Özyinelemeli bileşenlerde alt soy seçicilerine (descendant selector) dikkat edin!** Bir CSS kuralının seçicisi `.a .b` ise ve `.a` ile eşleşen element özyinelemeli bir alt bileşen içeriyorsa kural, o alt bileşende `.b` ile eşleşen tüm elementlere de uygulanır.

## CSS Modülleri {#css-modules}

Derleyici, `<style module>` etiketini [CSS Modülleri](https://github.com/css-modules/css-modules) olarak derler ve ortaya çıkan CSS sınıflarını `$style` anahtarı altında bir nesne olarak bileşenin erişimine açar:

```vue
<template>
  <p :class="$style.red">Bu kırmızı olmalı</p>
</template>

<style module>
.red {
  color: red;
}
</style>
```

Çakışmaları önlemek için sınıf adları hash'lenir. Böylece CSS yine yalnızca geçerli bileşene uygulanır.

[Global istisnalar](https://github.com/css-modules/css-modules/blob/master/docs/composition.md#exceptions) ve [birleştirme](https://github.com/css-modules/css-modules/blob/master/docs/composition.md#composition) gibi konularda daha fazla ayrıntı için [CSS Modülleri belirtimine](https://github.com/css-modules/css-modules) bakın.

### Özel Inject Adı {#custom-inject-name}

`module` niteliğine bir değer vererek inject edilen CSS sınıflarını içeren nesneye hangi özellik anahtarıyla erişeceğinizi belirleyebilirsiniz:

```vue
<template>
  <p :class="classes.red">kırmızı</p>
</template>

<style module="classes">
.red {
  color: red;
}
</style>
```

### Composition API ile Kullanım {#usage-with-composition-api}

Inject edilen sınıflara `setup()` ve `<script setup>` içinde `useCssModule` API'siyle erişebilirsiniz. Bir `<style module>` bloğu için özel bir inject adı belirlediyseniz o bloğun `module` niteliğinin değerini `useCssModule` fonksiyonuna ilk argüman olarak verebilirsiniz:

```js
import { useCssModule } from 'vue'

// setup() kapsamının içinde...
// varsayılan, <style module> sınıflarını döndürür
useCssModule()

// isimli, <style module="classes"> sınıflarını döndürür
useCssModule('classes')
```

- **Örnek**

```vue
<script setup lang="ts">
import { useCssModule } from 'vue'

const classes = useCssModule()
</script>

<template>
  <p :class="classes.red">kırmızı</p>
</template>

<style module>
.red {
  color: red;
}
</style>
```

## CSS'te `v-bind()` {#v-bind-in-css}

Tek Dosyalı Bileşenlerde (SFC) `<style>` etiketleri içinde `v-bind` CSS fonksiyonunu kullanarak CSS değerlerini bileşenin dinamik durumuna (state) bağlayabilirsiniz:

```vue
<template>
  <div class="text">merhaba</div>
</template>

<script>
export default {
  data() {
    return {
      color: 'red'
    }
  }
}
</script>

<style>
.text {
  color: v-bind(color);
}
</style>
```

Bu söz dizimi [`<script setup>`](./sfc-script-setup) ile çalışır ve JavaScript ifadelerini destekler (ifadeleri tırnak içine almanız gerekir):

```vue
<script setup>
import { ref } from 'vue'
const theme = ref({
    color: 'red',
})
</script>

<template>
  <p>merhaba</p>
</template>

<style scoped>
p {
  color: v-bind('theme.color');
}
</style>
```

Derleyici, asıl değeri adı hash'lenmiş bir özel CSS özelliğine (custom property) dönüştürür. Böylece CSS statik kalır. Vue bu özelliği bileşenin kök elementine satır içi stillerle uygular ve kaynak değer değişirse tepkisel olarak günceller.
