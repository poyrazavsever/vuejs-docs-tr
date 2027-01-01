<script setup>
import ListBasic from './transition-demos/ListBasic.vue'
import ListMove from './transition-demos/ListMove.vue'
import ListStagger from './transition-demos/ListStagger.vue'
</script>

# TransitionGroup {#transitiongroup}

`<TransitionGroup>`, bir listede render edilen elementler veya bileşenler eklendiğinde, kaldırıldığında ya da sıraları değiştiğinde bu değişiklikleri animasyonla göstermek için tasarlanmış yerleşik bir bileşendir.

## `<Transition>` ile Farkları {#differences-from-transition}

`<TransitionGroup>`, `<Transition>` ile aynı prop'ları, CSS geçiş sınıflarını ve JavaScript kancaları için aynı dinleyicileri destekler. İki bileşen şu noktalarda farklılık gösterir:

- `tag` prop'unu kabul eder. Bu prop, listenin çevresinde sarmalayıcı (wrapper) olarak hangi elementin render edileceğini belirtir. Varsayılan olarak, `<Transition>` gibi, sarmalayıcı bir element render etmez.

- [Geçiş modları](./transition#transition-modes) kullanılamaz çünkü burada elementleri sırayla birbirinin yerine göstermeyiz.

- Listedeki her elementin benzersiz bir `key` niteliğine sahip olması **her zaman gerekir**.

- CSS geçiş sınıfları listedeki her bir elemente uygulanır, grubun veya kapsayıcının kendisine **uygulanmaz**.

:::tip
[DOM içi şablonlarda](/guide/essentials/component-basics#in-dom-template-parsing-caveats) bu bileşeni `<transition-group>` adıyla kullanmalısınız.
:::

## Giriş ve Çıkış Geçişleri {#enter-leave-transitions}

Bu örnekte `<TransitionGroup>` kullanarak bir `v-for` listesine giriş ve çıkış geçişleri uyguluyoruz:

```vue-html
<TransitionGroup name="list" tag="ul">
  <li v-for="item in items" :key="item">
    {{ item }}
  </li>
</TransitionGroup>
```

```css
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
```

<ListBasic />

## Hareket Geçişleri {#move-transitions}

Yukarıdaki örneğin göze çarpan kusurları var. Bir öğe eklendiğinde veya kaldırıldığında çevresindeki öğeler yeni konumlarına akıcı bir hareketle gitmek yerine bir anda "sıçrar". Hareket geçişi (move transition) için birkaç CSS kuralı daha ekleyerek bu sorunu giderebiliriz:

```css{1,13-17}
.list-move, /* hareket eden elementlere geçiş uygula */
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

/* hareket animasyonlarının doğru hesaplanabilmesi için listeden çıkan
   öğeleri yerleşim akışından çıkar. */
.list-leave-active {
  position: absolute;
}
```

Artık çok daha iyi görünüyor. Tüm liste karıştırıldığında bile öğeler akıcı bir şekilde hareket ediyor:

<ListMove />

[Tam Örnek](/examples/#list-transition)

### TransitionGroup İçin Özel Sınıflar {#custom-transitiongroup-classes}

[`<Transition>` bileşenindeki özel geçiş sınıflarında](/guide/built-ins/transition.html#custom-transition-classes) olduğu gibi, hareket eden element için de özel geçiş sınıfları belirleyebilirsiniz. Bunun için `<TransitionGroup>` bileşenine `moveClass` prop'unu verin.

## Liste Geçişlerini Kademeli Uygulama {#staggering-list-transitions}

Veri nitelikleri (data attribute) aracılığıyla JavaScript geçişlerine bilgi aktararak listedeki öğelere kademeli geçiş (staggered transition) de uygulayabiliriz. Önce bir öğenin indeksini DOM elementinde bir veri niteliği olarak render ederiz:

```vue-html{11}
<TransitionGroup
  tag="ul"
  :css="false"
  @before-enter="onBeforeEnter"
  @enter="onEnter"
  @leave="onLeave"
>
  <li
    v-for="(item, index) in computedList"
    :key="item.msg"
    :data-index="index"
  >
    {{ item.msg }}
  </li>
</TransitionGroup>
```

Ardından JavaScript kancalarında, elementin animasyonunu veri niteliğinin değerine göre geciktiririz. Bu örnekte animasyon için [GSAP kütüphanesini](https://gsap.com/) kullanıyoruz:

```js{5}
function onEnter(el, done) {
  gsap.to(el, {
    opacity: 1,
    height: '1.6em',
    delay: el.dataset.index * 0.15,
    onComplete: done
  })
}
```

<ListStagger />

<div class="composition-api">

[Oyun Alanında Tam Örnek](https://play.vuejs.org/#eNqlVMuu0zAQ/ZVRNklRm7QLWETtBW4FSFCxYkdYmGSSmjp28KNQVfl3xk7SFyvEponPGc+cOTPNOXrbdenRYZRHa1Nq3lkwaF33VEjedkpbOIPGeg6lajtnsYIeaq1aiOlSfAlqDOtG3L8SUchSSWNBcPrZwNdCAqVqTZND/KxdibBDjKGf3xIfWXngCNs9k4/Udu/KA3xWWnPz1zW0sOOP6CcnG3jv9ImIQn67SvrpUJ9IE/WVxPHsSkw97gbN0zFJZrB5grNPrskcLUNXac2FRZ0k3GIbIvxLSsVTq3bqF+otM5jMUi5L4So0SSicHplwOKOyfShdO1lariQo+Yy10vhO+qwoZkNFFKmxJ4Gp6ljJrRe+vMP3yJu910swNXqXcco1h0pJHDP6CZHEAAcAYMydwypYCDAkJRdX6Sts4xGtUDAKotIVs9Scpd4q/A0vYJmuXo5BSm7JOIEW81DVo77VR207ZEf8F23LB23T+X9VrbNh82nn6UAz7ASzSCeANZe0AnBctIqqbIoojLCIIBvoL5pJw31DH7Ry3VDKsoYinSii4ZyXxhBQM2Fwwt58D7NeoB8QkXfDvwRd2XtceOsCHkwc8KCINAk+vADJppQUFjZ0DsGVGT3uFn1KSjoPeKLoaYtvCO/rIlz3vH9O5FiU/nXny/pDT6YGKZngg0/Zg1GErrMbp6N5NHxJFi3N/4dRkj5IYf5ULxCmiPJpI4rIr4kHimhvbWfyLHOyOzQpNZZ57jXNy4nRGFLTR/0fWBqe7w==)

</div>
<div class="options-api">

[Oyun Alanında Tam Örnek](https://play.vuejs.org/#eNqtVE2P0zAQ/SujXNqgNmkPcIjaBbYCJKg4cSMcTDJNTB07+KNsVfW/M3aabNpyQltViT1vPPP8Zian6H3bJgeHURatTKF5ax9yyZtWaQuVYS3stGpg4peTXOayUNJYEJwea/ieS4ATNKbKYPKoXYGwRZzAeTYGPrNizxE2NZO30KZ2xR6+Kq25uTuGFrb81vrFyQo+On0kIJc/PCV8CmxL3DEnLJy8e8ksm8bdGkCjdVr2O4DfDvWRgtGN/JYC0SOkKVTTOotl1jv3hi3d+DngENILkey4sKinU26xiWH9AH6REN/Eqq36g3rDDE7jhMtCuBLN1NbcJIFEHN9RaNDWqjQDAyUfcac0fpA+CYoRCRSJsUeBiWpZwe2RSrK4w2rkVe2rdYG6LD5uH3EGpZI4iuurTdwDNBjpRJclg+UlhP914UnMZfIGm8kIKVEwciYivhoGLQlQ4hO8gkWyfD1yVHJDKgu0mAUmPXLuxRkYb5Ed8H8YL/7BeGx7Oa6hkLmk/yodBoo21BKtYBZpB7DikroKDvNGUeZ1HoVmyCNIO/ibZtJwy5X8pJVru9CWVeTpRB51+6wwhgw7Jgz2tnc/Q6/M0ZeWwKvmGZye0Wu78PIGexC6swdGxEnw/q6HOYUkt9DwMwhKxfS6GpY+KPHc45G8+6EYAV7reTjucf/uwUtSmvvTME1wDuISlVTwTqf0RiiyrtKR0tEs6r5l84b645dRkr5zoT8oXwBMHg2Tlke+jbwhj2prW5OlqZPtvkroYqnH3lK9nLgI46scnf8Cn22kBA==)

</div>

---

**İlgili Bağlantılar**

- [`<TransitionGroup>` API referansı](/api/built-in-components#transitiongroup)
