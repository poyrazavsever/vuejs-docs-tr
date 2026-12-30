<script setup>
import Basic from './transition-demos/Basic.vue'
import SlideFade from './transition-demos/SlideFade.vue'
import CssAnimation from './transition-demos/CssAnimation.vue'
import NestedTransitions from './transition-demos/NestedTransitions.vue'
import JsHooks from './transition-demos/JsHooks.vue'
import BetweenElements from './transition-demos/BetweenElements.vue'
import BetweenComponents from './transition-demos/BetweenComponents.vue'
</script>

# Transition {#transition}

Vue, durum (state) değişikliklerine bağlı geçişler (transition) ve animasyonlar için iki yerleşik bileşen sunar:

- `<Transition>`, bir element veya bileşen DOM'a girerken ve DOM'dan çıkarken animasyon uygular. Bu sayfada bu bileşeni ele alıyoruz.

- `<TransitionGroup>`, bir element veya bileşen `v-for` listesine eklendiğinde, listeden çıkarıldığında veya liste içinde yeri değiştiğinde animasyon uygular. Bu bileşeni [bir sonraki bölümde](/guide/built-ins/transition-group) ele alıyoruz.

Bu iki bileşenin yanı sıra Vue'da CSS sınıflarını ekleyip kaldırma veya stil bağlamalarıyla duruma göre animasyon uygulama gibi teknikleri de kullanabiliriz. Bu ek teknikleri [Animasyon Teknikleri](/guide/extras/animation) bölümünde ele alıyoruz.

## `<Transition>` Bileşeni {#the-transition-component}

`<Transition>` yerleşik bir bileşendir. Kaydetmenize gerek kalmadan herhangi bir bileşenin şablonunda kullanabilirsiniz. Varsayılan slot'u üzerinden aldığı elementlere veya bileşenlere giriş ve çıkış animasyonları uygulayabilir. Aşağıdaki durumlardan herhangi biri girişi veya çıkışı tetikleyebilir:

- `v-if` ile koşullu render etme
- `v-show` ile koşullu gösterme
- Özel `<component>` elementiyle dinamik bileşenler arasında geçiş yapma
- Özel `key` niteliğini değiştirme

En temel kullanımı aşağıdaki örnekte görebilirsiniz:

```vue-html
<button @click="show = !show">Değiştir</button>
<Transition>
  <p v-if="show">merhaba</p>
</Transition>
```

```css
/* Bu sınıfların ne işe yaradığını birazdan açıklayacağız! */
.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
```

<Basic />

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNpVkE1qwzAQRq8y1SYt1FY23biKSaFH6FIbRYyJqD0S0lglGJ8ll2nvVVSZkK7mh+89hlnEWwhtnlF0QiUbXWBIyHPoNbkp+MiwQMQBVhiin2CXZ9xp0mQ9JYZ09l9wKIFHjjM+aVKyWvoSUoxTGA1jrwlAnWZmT3C0o7OfBy02+qFULfp3/L66nyu7qGSNVuwjGkqO3TYDqAC5ccNm0KKfMJ7NySgZKiH/IUrenaFJJb6MpW1zg8QYG2PZZXz+24xoMm4bWIqNb64OfDDW8QX27UsCNAlfNa1FenOVL92b2FfLRnawr4iS9Qyx/gKkQInN)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNpVkDFuwzAMRa/CamqB2s7SxVGMFugRMmphHBoRKkuCRCsNAp8ll2nvVdhyAnci+cH/8Mmr+PC+TAOJWsjYBu25UZa+vQsMR+pwMAxXZQGOyPj8knuAQDwEe58A4smda+AwUFbGqYzKjsrK6sFVVjL13iBTMy3Iw8DsLLy3RrdfOyUmDOzgaapKNJ/0c9O/N9ZBVnk12/YBbdSslxlAekiF7haCEk1P4YQHlJXPjuqfRVarGMrKyBcztWUqyDKFAlvWiV5nxRAmWpR8MD9YNTiPreYLbMq3CISRtvPRK1YXXL8mscuUxVnDZnv/0xxDjH8pNo2k)

</div>

:::tip
`<Transition>`, slot içeriği olarak yalnızca tek bir element veya bileşen kabul eder. İçerik bir bileşense bu bileşenin de tek bir kök elementi olması gerekir.
:::

`<Transition>` bileşenindeki bir elementi eklerken veya kaldırırken Vue aşağıdaki adımları izler:

1. Vue, hedef elemente CSS geçişleri veya animasyonları uygulanıp uygulanmadığını otomatik olarak saptar. Uygulanıyorsa uygun anlarda ilgili [CSS geçiş sınıflarını](#transition-classes) ekler veya kaldırır.

2. [JavaScript kancaları](#javascript-hooks) için dinleyiciler varsa Vue bu kancaları (hook) uygun anlarda çağırır.

3. Vue herhangi bir CSS geçişi veya animasyonu saptamazsa ve JavaScript kancaları da tanımlanmamışsa DOM'a ekleme işlemini, DOM'dan kaldırma işlemini veya her ikisini tarayıcının bir sonraki animasyon karesinde (animation frame) gerçekleştirir.

## CSS Tabanlı Geçişler {#css-based-transitions}

### Geçiş Sınıfları {#transition-classes}

Giriş ve çıkış geçişlerinde altı sınıf uygulanır.

![Geçiş Diyagramı](./images/transition-classes.png)

<!-- https://www.figma.com/file/rlOv0ZKJFFNA9hYmzdZv3S/Transition-Classes -->

1. `v-enter-from`: Girişin başlangıç durumu. Vue, elementi DOM'a eklemeden önce bu sınıfı uygular ve ekledikten bir kare sonra kaldırır.

2. `v-enter-active`: Girişin etkin durumu. Giriş aşamasının tamamında uygulanır. Vue, elementi DOM'a eklemeden önce bu sınıfı uygular ve geçiş veya animasyon bittiğinde kaldırır. Bu sınıfla giriş geçişinin süresini, gecikmesini ve zamanlama eğrisini (easing curve) tanımlayabilirsiniz.

3. `v-enter-to`: Girişin bitiş durumu. Element eklendikten bir kare sonra (`v-enter-from` kaldırılırken) eklenir ve geçiş veya animasyon bittiğinde kaldırılır.

4. `v-leave-from`: Çıkışın başlangıç durumu. Çıkış geçişi tetiklenir tetiklenmez eklenir ve bir kare sonra kaldırılır.

5. `v-leave-active`: Çıkışın etkin durumu. Çıkış aşamasının tamamında uygulanır. Çıkış geçişi tetiklenir tetiklenmez eklenir ve geçiş veya animasyon bittiğinde kaldırılır. Bu sınıfla çıkış geçişinin süresini, gecikmesini ve zamanlama eğrisini tanımlayabilirsiniz.

6. `v-leave-to`: Çıkışın bitiş durumu. Çıkış geçişi tetiklendikten bir kare sonra (`v-leave-from` kaldırılırken) eklenir ve geçiş veya animasyon bittiğinde kaldırılır.

`v-enter-active` ve `v-leave-active` ile giriş ve çıkış geçişleri için farklı zamanlama eğrileri belirleyebiliriz. İlerleyen bölümlerde bunun bir örneğini göreceğiz.

### İsimli Geçişler {#named-transitions}

`name` prop'uyla bir geçişe isim verebilirsiniz:

```vue-html
<Transition name="fade">
  ...
</Transition>
```

Bir geçişe isim verdiğinizde Vue, geçiş sınıflarında ön ek olarak `v` yerine bu ismi kullanır. Örneğin, yukarıdaki geçişte `v-enter-active` sınıfı `fade-enter-active` adını alır. Solma geçişinin CSS'i aşağıdaki gibi olmalıdır:

```css
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
```

### CSS Geçişleri {#css-transitions}

Yukarıdaki temel örnekte gördüğünüz gibi `<Transition>` en sık [yerleşik CSS geçişleriyle](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transitions/Using_CSS_transitions) birlikte kullanılır. CSS'teki `transition` özelliği, geçişin birden çok ayrıntısını tek seferde belirtmemizi sağlayan bir kısa yazımdır. Bunlar arasında animasyon uygulanacak özellikler, geçişin süresi ve [zamanlama eğrileri](https://developer.mozilla.org/en-US/docs/Web/CSS/easing-function) yer alır.

Aşağıdaki daha gelişmiş örnek, birden fazla özelliğe geçiş uygular ve giriş ile çıkış için farklı süreler ve zamanlama eğrileri kullanır:

```vue-html
<Transition name="slide-fade">
  <p v-if="show">merhaba</p>
</Transition>
```

```css
/*
  Giriş ve çıkış animasyonlarında farklı süreler
  ve zamanlama fonksiyonları kullanılabilir.
*/
.slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
  transition: all 0.8s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  transform: translateX(20px);
  opacity: 0;
}
```

<SlideFade />

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqFkb9OwzAQxl/lyNJWNH8KQqqCG8HEwMAAA4MXx72oFo5t2ZdAqPosjDwI4r2QSUU7VGLxnaXvft/n8za5dS7rO0zKhAXplSMISJ2ruFGts55gCx4b2EHjbQuTvsMJN9xIawJB2NhXWEXBlHyHM25YPlKqKGKErdOCMN6I1R2RNXAjtZIvK57sp89i5Ul1L4ZWwDk8Wt0KuMOvT/X9oYyCh8EIYvk4XnEDwJ68MEGRsgaMaDHCtFpj2og18uRXA8Ac9Klq9k48qVr0G1ELlruRkh8wVYx+HNewQIOObXZAp2gIfSokqR5hGyH0hyhBaA1FdhkARcDUdnTNzS6yjhEaRY//IJYBZFcrmdb4rtBPF3Mosqt4LOewmJ3CjsniJ81P+ZE98mqsb8uxjc99nl4U7i1SAawTUtFQQjGasHxcQ7L7AWzVwoQ=)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqFkU1OwzAQha8yZNWK5qcgpCp1I1ixYMECFiy8maYT1cKxLWcSWqqehSUHQdwLuaE/SJXYeGYs+XtvnjfRnXNJ11KUR6IpvXJcSEMrZz3DgipsNcNGGoAFMg6GfQ/giVtv9hNAs7RvObBvqb/ZhrKVZiuNSA9caQRT7TQyhYnFvGW2Bm5LrcrXmYwCBmZwEaqMigdc1wiX8GR1jXBPX5/q+0MZBY9rgyzS/nkRtMSzR9MoVtaAwZoCTKsFxRUuSEZFb0s46GJV/SrJqKjJL3GOInU9JT1iimD91K4RDa91aJMjOibD5GMsWXXU58EHRA6oNWTJdQOEDcW25ekuk78ITdjRP4hJA2U7V2U8p3dFfjAeQZbchGMygvHwHLZ3Vnlbj87psT3Rqqyv874N674MrjK3ClQA67BUvM4hm+7/cxdDtP0BdwHGWw==)

</div>

### CSS Animasyonları {#css-animations}

[Yerleşik CSS animasyonları](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations/Using_CSS_animations), CSS geçişleriyle aynı şekilde uygulanır. Ancak CSS animasyonlarında Vue, element eklenir eklenmez `*-enter-from` sınıfını kaldırmaz. Bu sınıfı `animationend` olayı gerçekleştiğinde kaldırır.

Aşağıdaki örnekte olduğu gibi çoğu CSS animasyonunu `*-enter-active` ve `*-leave-active` sınıfları altında tanımlayabiliriz:

```vue-html
<Transition name="bounce">
  <p v-if="show" style="text-align: center;">
    Merhaba, işte zıplayan bir metin!
  </p>
</Transition>
```

```css
.bounce-enter-active {
  animation: bounce-in 0.5s;
}
.bounce-leave-active {
  animation: bounce-in 0.5s reverse;
}
@keyframes bounce-in {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.25);
  }
  100% {
    transform: scale(1);
  }
}
```

<CssAnimation />

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqNkkFOwzAQRa8yWEKlEmnSSt2kaQQSW3YsvXGiSWsRjy17EihVzsIZuEO5F3JSQVcVG4+sef/PH8tH8ejcou9Q5KIItdeOISB3rpSkjbOe4QgeGxig8dbArO9wJklSbSkwhL19g20E7th3OJdUpJNLGaGC0bhWMcYbF1XHbAke6lbXr1spzuqbWKUon/D0qb8/WfsindBSEkDx4hUFzdoSkDK4laKyHdUoxdgHKBz0iW7OjlJA4EMbOaP8TlPC1uWwytz7BhjfOVGt3lEONRKj3/zaADyj36tK3UOMgfBx+nKtOiiCSnswyJpuzhNTN2VL/8KVcfnLhakYc5SSFlPgZByYqJp1j3CMBoq0UVGdw5nRBNliHTaShj9hi6rH/wnBY48+4GTw8IqHxiuD4QIbDbLbqQJwXKGx3uQQatXiXTbfxM4Qj/UVbrlYrS/QZXaN/QWH8ZOMLyOGH2/y3GA=)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqNksFuwjAMhl/FRJoE0goFiUspFZN23W3HXExnIKJ1o9TtYIhn4Rn2Duy9pjTAOKGdHEeff/92clAv1g7bhlSi0jp3xkqmmXa2cgIftMKmEDhoBvhAwf4gnAEcSeP4mgHUm+ozAXENhZujD0fNR83p6KarORUqbYFCPpN02YhUDIu8MPl2rpWXgTn0fNQqe6XzyfycxLh0FNDM66bvDrk2YioGxpLmWi2rhnPSKgvtUwttZFYXRa2gln3huRLd2nAklU1gEtvdDIR2EmFh1pxATizkZjcZgDdyG1ziM3gbBF/nb1vgHhmWxkFJYrh36Tiywdvoz1zmh78fmNPOR6Z5GAxHXcMIczEthW0imxJ9dQIXxjDEw2k967Z5LSwIW/pfIThqydUUBBZb2q8cllTfYZ1A/HR9T/EjrCpXJlDnWFA/HswuDwowfcCNh5PpHTqOH7E3MHySbjPq+AvAkOA3)

</div>

### Özel Geçiş Sınıfları {#custom-transition-classes}

`<Transition>` bileşenine aşağıdaki prop'ları vererek özel geçiş sınıfları da belirleyebilirsiniz:

- `enter-from-class`
- `enter-active-class`
- `enter-to-class`
- `leave-from-class`
- `leave-active-class`
- `leave-to-class`

Belirttiğiniz sınıf adları, standart sınıf adlarının yerini alır. Bu, özellikle Vue'nun geçiş sistemini [Animate.css](https://daneden.github.io/animate.css/) gibi mevcut bir CSS animasyon kütüphanesiyle birlikte kullanmak istediğinizde işe yarar:

```vue-html
<!-- Animate.css'in sayfaya dahil edildiği varsayılıyor -->
<Transition
  name="custom-classes"
  enter-active-class="animate__animated animate__tada"
  leave-active-class="animate__animated animate__bounceOutRight"
>
  <p v-if="show">merhaba</p>
</Transition>
```

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqVUcFOwzAM/ZWQy+CwRpM4jawaEnckxDHSlKYuzUicKHEKaNq37Gfgv1DXMrhyiv383nNsH/h9jNVQgK+5zCbZSCwDlVgrtD6GROzAEnTsyLoUPFsMBRYKFZqAmVjuwxvbjIRrSgVuFEoxudQjSRL46DTBmJFsClFAtjXOmteN4rP6anwVrx/g82S/TmSTFBO1VsiYfE4asyUbcEwZQ+1ho7gpmYJfGqdzhqz4VAQkSEttyA4w1TaKa7ReE+x2c9CyC0K61T9aB3qAf2ibUNDAY6En+9LT5FJPVjKyYWm7eUjFaw+p142WIk5Did+p6nFrfzeFMtOHG8PtfAPFe6KY10KYFve5Mi6UtnM6QWWCF3qv34WzTRbz3yqTs7itVtXqgniLI6r43flI5wb8+A2nqrc0)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqVUcFOwzAM/ZWQExzWaBKnkVZD4o6EOEaa3NSjGWkSJU4Zmvot+xn4L9RlG1w5+fk5fs6zD/wxhGrMyFdcJh1NoEY53AcfiXW4hWyJHZRjrAOC27uCGYtIObpLxljq/ceKUcxYmGkOk3KTclJcdZWThEOwQDhnJNtM5B1ba2v0e634LMNqdjNHxZsn/Dqa7yOZKEV52sy68jWCS4aMd2WagwFrxXVO5IeFtpASJsVLER1hXIAmM2Kp1YqDMwMQbjZn0LErQ9DBpdcijPiP3tZnp/E504t566moNEVKBjYuzPZsUvFmwNhDC1KEYkr8umrmrf3dlJOJPu0M12Y43UbxniiklRC6c7tUaetzt7UQsdJ+ELCDvbCmTeL8t0qnJO6rZbW8MoNxM6v4w+lIpwF8+gEMubsL)

</div>

### Geçişleri ve Animasyonları Birlikte Kullanma {#using-transitions-and-animations-together}

Vue'nun bir geçişin ne zaman bittiğini bilmesi için olay dinleyicileri eklemesi gerekir. Uygulanan CSS kurallarının türüne bağlı olarak dinlenen olay `transitionend` veya `animationend` olabilir. İkisinden yalnızca birini kullanıyorsanız Vue doğru türü otomatik olarak saptayabilir.

Ancak bazı durumlarda ikisini de aynı elementte kullanmak isteyebilirsiniz. Örneğin, bir elementte Vue'nun tetiklediği bir CSS animasyonu ve işaretçi elementin üzerine geldiğinde devreye giren bir CSS geçiş efekti olabilir. Bu durumlarda `type` prop'una `animation` veya `transition` değerini vererek Vue'nun hangi türü izleyeceğini açıkça belirtmeniz gerekir:

```vue-html
<Transition type="animation">...</Transition>
```

### İç İçe Geçişler ve Geçiş Süresini Açıkça Belirtme {#nested-transitions-and-explicit-transition-durations}

Geçiş sınıfları yalnızca `<Transition>` bileşeninin doğrudan altındaki elemente uygulanır. Ancak iç içe CSS seçicileri (CSS selector) kullanarak içteki elementlere de geçiş uygulayabiliriz:

```vue-html
<Transition name="nested">
  <div v-if="show" class="outer">
    <div class="inner">
      Merhaba
    </div>
  </div>
</Transition>
```

```css
/* İç içe elementleri hedefleyen kurallar */
.nested-enter-active .inner,
.nested-leave-active .inner {
  transition: all 0.3s ease-in-out;
}

.nested-enter-from .inner,
.nested-leave-to .inner {
  transform: translateX(30px);
  opacity: 0;
}

/* ... gereken diğer CSS kuralları gösterilmiyor */
```

Hatta içteki elementin giriş geçişini geciktirerek kademeli (staggered) bir giriş animasyonu dizisi oluşturabiliriz:

```css{3}
/* Kademeli bir etki için içteki elementin girişini geciktirin */
.nested-enter-active .inner {
  transition-delay: 0.25s;
}
```

Ancak bu, küçük bir soruna yol açar. `<Transition>` bileşeni varsayılan olarak geçişin kök elementindeki **ilk** `transitionend` veya `animationend` olayını dinleyerek geçişin ne zaman bittiğini otomatik olarak belirlemeye çalışır. İç içe geçişlerde ise içteki tüm elementlerin geçişleri bitene kadar beklenmelidir.

Böyle durumlarda `<Transition>` bileşeninin `duration` prop'uyla geçiş süresini milisaniye cinsinden açıkça belirtebilirsiniz. Toplam süre, içteki elementin gecikmesiyle geçiş süresinin toplamına eşit olmalıdır:

```vue-html
<Transition :duration="550">...</Transition>
```

<NestedTransitions />

[Playground'da Deneyin](https://play.vuejs.org/#eNqNVU2P2zYQ/StT9rDJ1pacLrZAVNlom+SQAv1Am0ML8MKVxvLEFCmQlLLehX+Lj3v2pSffpP1fBUXL9hqbIDAM0zNvZt57Q9n37OeqipoaWcJSmxmqHFh0dTXjispKGwf3YHAOa5gbXcJFU+MFV1xlWlkHdqE/wdQDXjhT40uu0jh0mXlQ6rCspHA44wogvamd0wp+yiRlyyln++pv/Cdns7fYbehx48ikcYCGsg9GKEuOtIIkr43wpyln19cTzkCJEqecKbQOc876CoA0pwaaMc33UziDTAprp5zp2qE5APfQIUlKHZPc+ddvaBbiRhzgcU7NMOVwTuMjyZk34UQ4V6l1K+mPUT98BFE/B+654u5GZMvC6FrlCXyLiD/6fpXIc1JFAleT6raPlKTGC6Ri4RJ4NQnRtU9wNXQD//VJuyzLTmDBozEqh2YsMkcNjmCIShQN7qOBmDsoSkBICZPoygIKi2NSY1270Dm+hHZnHaDEEpUjBe1Dt11228dNt1XdFgrMaOnIwGV85HA+DeA4bZyjFKsEJtH31zYMOSfvr+LovJvTJ53m2pRJOPo1/PvCG/myd1JXIiPnBwzN40ug9sG/ESy2D5SRRCPxGN2rk2gQcoTCgx43UK+KWoqVuCFJhu6eSDy1eb/w0WcMeLLAr7b9nBwpKMjQ44YUPe/6M5TOV/2V5n9OkNMnfZ9fxT8nq4gv+6vp3iyMLhFe/3CRiyUdle1XNfhNsBBO2G7rs15u2BW0D+1/d+2ujMJj+Za6DRpwwohVt826rRQmF9BgX666rYK83d2hzKnbEAzDX38Xym27M+2ulGhI9bs2uCzxrm/u3Ty9QdFk8iq4lMbhIWcj5mym1ZyK6KPViiWst4KzTJeVv1d/VN5oy1kSTPI5IaX+9Gsf87+joyGeLTBbPhP/aG99jLM/DVo0DXJ2yDlhCnQh/e7v3/HWnSRLndcSv5j8C62WtecYYL/UKpf+V3H0hO37/t+BVPHBvrt1qOwgyhP1yPUo6G5qfPMF6Ue6V9FVX8fVmq3/B/5gXKc=)

Gerekirse bir nesne kullanarak giriş ve çıkış süreleri için ayrı değerler de belirtebilirsiniz:

```vue-html
<Transition :duration="{ enter: 500, leave: 800 }">...</Transition>
```

### Performans Açısından Dikkat Edilmesi Gerekenler {#performance-considerations}

Yukarıdaki animasyonlarda çoğunlukla `transform` ve `opacity` gibi özelliklerin kullanıldığını fark edebilirsiniz. Bu özelliklere animasyon uygulamak iki nedenle verimlidir:

1. Animasyon sırasında belgenin yerleşimini (layout) etkilemezler. Böylece tarayıcının her animasyon karesinde maliyetli CSS yerleşim hesaplamaları yapması gerekmez.

2. Çoğu modern tarayıcı, `transform` özelliğine animasyon uygularken GPU donanım hızlandırmasından (hardware acceleration) yararlanabilir.

Buna karşılık `height` veya `margin` gibi özellikler CSS yerleşim hesaplamasını tetikler. Bu yüzden bu özelliklere animasyon uygulamanın maliyeti çok daha yüksektir ve bunları dikkatli kullanmalısınız.

## JavaScript Kancaları {#javascript-hooks}

`<Transition>` bileşenindeki olayları dinleyerek geçiş sürecine JavaScript ile müdahale edebilirsiniz:

```vue-html
<Transition
  @before-enter="onBeforeEnter"
  @enter="onEnter"
  @after-enter="onAfterEnter"
  @enter-cancelled="onEnterCancelled"
  @before-leave="onBeforeLeave"
  @leave="onLeave"
  @after-leave="onAfterLeave"
  @leave-cancelled="onLeaveCancelled"
>
  <!-- ... -->
</Transition>
```

<div class="composition-api">

```js
// Element DOM'a eklenmeden önce çağrılır.
// Elementin "enter-from" durumunu ayarlamak için kullanın.
function onBeforeEnter(el) {}

// Element eklendikten bir kare sonra çağrılır.
// Giriş animasyonunu başlatmak için kullanın.
function onEnter(el, done) {
  // Geçişin bittiğini bildirmek için done callback'ini çağırın.
  // CSS ile birlikte kullanıldığında isteğe bağlıdır.
  done()
}

// Giriş geçişi bittiğinde çağrılır.
function onAfterEnter(el) {}

// Giriş geçişi tamamlanmadan iptal edildiğinde çağrılır.
function onEnterCancelled(el) {}

// leave kancasından önce çağrılır.
// Çoğu durumda yalnızca leave kancasını kullanmalısınız.
function onBeforeLeave(el) {}

// Çıkış geçişi başladığında çağrılır.
// Çıkış animasyonunu başlatmak için kullanın.
function onLeave(el, done) {
  // Geçişin bittiğini bildirmek için done callback'ini çağırın.
  // CSS ile birlikte kullanıldığında isteğe bağlıdır.
  done()
}

// Çıkış geçişi bittiğinde ve element
// DOM'dan kaldırıldığında çağrılır.
function onAfterLeave(el) {}

// Yalnızca v-show geçişlerinde kullanılabilir.
function onLeaveCancelled(el) {}
```

</div>
<div class="options-api">

```js
export default {
  // ...
  methods: {
    // Element DOM'a eklenmeden önce çağrılır.
    // Elementin "enter-from" durumunu ayarlamak için kullanın.
    onBeforeEnter(el) {},

    // Element eklendikten bir kare sonra çağrılır.
    // Animasyonu başlatmak için kullanın.
    onEnter(el, done) {
      // Geçişin bittiğini bildirmek için done callback'ini çağırın.
      // CSS ile birlikte kullanıldığında isteğe bağlıdır.
      done()
    },

    // Giriş geçişi bittiğinde çağrılır.
    onAfterEnter(el) {},

    // Giriş geçişi tamamlanmadan iptal edildiğinde çağrılır.
    onEnterCancelled(el) {},

    // leave kancasından önce çağrılır.
    // Çoğu durumda yalnızca leave kancasını kullanmalısınız.
    onBeforeLeave(el) {},

    // Çıkış geçişi başladığında çağrılır.
    // Çıkış animasyonunu başlatmak için kullanın.
    onLeave(el, done) {
      // Geçişin bittiğini bildirmek için done callback'ini çağırın.
      // CSS ile birlikte kullanıldığında isteğe bağlıdır.
      done()
    },

    // Çıkış geçişi bittiğinde ve element
    // DOM'dan kaldırıldığında çağrılır.
    onAfterLeave(el) {},

    // Yalnızca v-show geçişlerinde kullanılabilir.
    onLeaveCancelled(el) {}
  }
}
```

</div>

Bu kancaları CSS geçişleriyle veya CSS animasyonlarıyla birlikte ya da tek başlarına kullanabilirsiniz.

Geçişlerde yalnızca JavaScript kullanıyorsanız genellikle `:css="false"` prop'unu eklemenizi öneririz. Bu ayar, Vue'nun CSS geçişlerini otomatik algılama adımını atlamasını sağlar. Performansı biraz artırmanın yanı sıra CSS kurallarının geçişi istemeden etkilemesini de önler:

```vue-html{3}
<Transition
  ...
  :css="false"
>
  ...
</Transition>
```

`:css="false"` kullandığımızda geçişin ne zaman biteceğini belirleme sorumluluğu da tamamen bize aittir. Bu durumda `@enter` ve `@leave` kancaları için `done` callback'lerini kullanmak gerekir. Aksi hâlde kancalar senkron olarak çağrılır ve geçiş hemen biter.

Aşağıdaki örnekte animasyonlar için [GSAP kütüphanesi](https://gsap.com/) kullanılır. Elbette [Anime.js](https://animejs.com/) veya [Motion One](https://motion.dev/) gibi istediğiniz başka bir animasyon kütüphanesini de kullanabilirsiniz:

<JsHooks />

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqNVMtu2zAQ/JUti8I2YEuy06ABI6vp61aglx5agBdaWttsKJIgV26CwN+Sn2n/q6AejdUATU4iZ8id4exCd+ydc8mhQcZZHkqvHEFAalwhjKqd9QR34HELR9h6W8Pk0ODkL7UL0vV4XE6EEaa0JhCEvf0J63hzSr7BWWS2jSlJWQPWvMet9fjJEPop6hncCQNttSQgTVHPOwQglFLjNw5Zsjqfn0DfR5B1slR0y2EZ98eZMMe4GEkOYnOorMFTSbKnilXjZbzCYTkfe1j+Y2D5SL0HUAbkMEEtA6kyUeZLQ9NVcj6H5WwyXDIfbO00EvLW0Inxke3PKA84ti3ov7az5M0zjd9wOMuy55ge3D2RWJas+moVankbgUctyp4OIE+7SSxiFjlh7bQkLOKJfNMQWQNXpVbl9VqwftBexK9gxUf8da9+35PyedodbYsA5F+9NEFFn53+1aadwQXGuVgLNhpKwfpDD+wY17EtLd42aMB5GcJasK3UoceKjsgrdYBSy5aOGS429kYwOCzUtn+FYEWeVurQvTN98FvERE5SECYPdKvjMhlKdb3YyPJ6521jKg4vX682FxdnlxGvpd8psyDrOKwyd9OCP1VF+zgB/X6ParenE2BjfYV+4WWlmsDhPHt1ObSnl2dz1v0JFrV0yY9gDeOsdSJ6IgjGhznpHh4BwfZELvA0bYy73iWlrdPIva1t1eg+uaMwR3b8A0AXgZE=)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqNVMtu2zAQ/JUti8I2IEuy06ABI7vp61aglx5agBdaWttsKFIgV46DwN+Sn2n/q6AeidQATS4iObvcGQ5XvGMfqio+1Mg4y3zuVEVrYVRZWUew87KCrbMlTMJ0IgyAMHhsggVuZa0J7gJaSJLTWTsHcEi1M/0KwO/tDQdyNbbIKQynKHxLpL0tPA/JggRZ8xG31uEXQ+iiNt2a8eorykNT6STMSRhhtrXJSVkDo91T1J2iID72SFPUUa/K51LjDw5pvDyPBtDPEWQrmSu65bBo+GYNYTBhQNmTRVBYg0NKskPGonYybOGwiMYaFv8IWDxh7wCUHjlMUEtPKo+V+VbTdBmfR7CYTR78+WTLSiMhbwQNhI9kNy6OZQv6r+w0fvdC4UcOZ2n6EtG9umccS+NlV61ALW8D8OSK0ucNyJKHFhcmIywrLQnXISPb1ETWwFWuVX69Eiw0LazgVRgFW3/G3/fqzz0plyVtalMEIPvupPEq6Gz5rzZND84x9MVKsFFTCtYlPUbHuA7X0uBtm3c4z71fCbaV2nfYug1khTpArmUTDh7ON/YoGBzmatudQrB1lhTq0J4zedS7Do4MXBAm83SrwzTuS7V3sZH59c7Z2hQcXr9dbi4uzi6b31e6nTJzshWHZVodG/BGFbQPHdCt96h2exoAG+sKdHMnC1V7Dufpm8v+ejp6FrH2DZqXsop/eWsYZ40S0QW8YLzvk/bgARBsT1R5niS1qa53cW7LJMTel7aodedceDbY6S/Pip0h)

</div>

## Yeniden Kullanılabilir Geçişler {#reusable-transitions}

Vue'nun bileşen sistemi sayesinde geçişleri yeniden kullanabiliriz. Yeniden kullanılabilir bir geçiş için `<Transition>` bileşenini sarmalayan ve slot içeriğini ona aktaran bir bileşen oluşturabiliriz:

```vue{6} [MyTransition.vue]
<script>
// JavaScript kancalarının mantığı...
</script>

<template>
  <!-- Yerleşik Transition bileşenini sarmalayın -->
  <Transition
    name="my-transition"
    @enter="onEnter"
    @leave="onLeave">
    <slot></slot> <!-- Slot içeriğini aktarın -->
  </Transition>
</template>

<style>
/*
  Gerekli CSS kuralları...
  Not: <style scoped> slot içeriğine uygulanmadığı için
  burada kullanmaktan kaçının.
*/
</style>
```

Artık `MyTransition` bileşenini içe aktarabilir ve yerleşik bileşen gibi kullanabilirsiniz:

```vue-html
<MyTransition>
  <div v-if="show">Merhaba</div>
</MyTransition>
```

## İlk Görünümde Geçiş {#transition-on-appear}

Bir düğüm ilk kez render edildiğinde de geçiş uygulamak istiyorsanız `appear` prop'unu ekleyebilirsiniz:

```vue-html
<Transition appear>
  ...
</Transition>
```

## Elementler Arasında Geçiş {#transition-between-elements}

Bir elementi `v-if` veya `v-show` ile gösterip gizlemenin yanı sıra `v-if`, `v-else` veya `v-else-if` kullanarak iki element arasında da geçiş yapabiliriz. Bunun için aynı anda yalnızca bir elementin görünmesini sağlamamız gerekir:

```vue-html
<Transition>
  <button v-if="docState === 'saved'">Düzenle</button>
  <button v-else-if="docState === 'edited'">Kaydet</button>
  <button v-else-if="docState === 'editing'">İptal</button>
</Transition>
```

<BetweenElements />

[Playground'da Deneyin](https://play.vuejs.org/#eNqdk8Fu2zAMhl+F8CUtMCdZh10c2diA3nbcLgN0YWwmFSJTgkQbzYI8T6/LfbfkwQbbSZp0HdBNJ8v8+f0iRW2Sz96P24aSLFGxDMYLRJLGF5pN7V0Q2ECgBWxhEVwNo7ahkWbNpeMoULnyq6AQ5J3oZhSxpWp0q1lNBljRaZVQ7S0KdTtR0SNDlLWlXCc1hqXhNJjlg2RwN/WPOinum9DUFgNgwHjYcYWwpP1TTSsw+yfDIIfdyuL6sONMTTpeoRlAVaaF0mKMuU7mwmnpWNAwBZ301lrUt4AcjRjHwFh3J4jWVJQ2vtdAv9S8EXEMbWoWuU6eq8xzONaok5P4tD6V1pSrKzmMqDLSq4v7/a8fxJbUZIC/YkY20muOZ8ibLQ0vO88vuK5I/tNxYLzJ8tSS4vDTC9oXhmry3PThniaVaYtuSC4Hg1U/E4Xm8dXdwabLqUz0FtcZGLaGKZ1bV65mXcS7AZ1BIItiWup/P9AwUu+pnmnedgbHsjfXWTiPzjZCJ9X4NBApsVBIseyY7y4DlrClY2DAybnCDNBamI7vPkYgjJS6Rv6G7p9Un+88lkbWGUxnZ9zChTobPrsefb/5MPWPt3+yhtOI+wdSeoFSk6HvyfY3A1Nldw==)

## Geçiş Modları {#transition-modes}

Önceki örnekte giriş ve çıkış yapan elementlerin animasyonları aynı anda çalışır. Her iki element de DOM'dayken oluşan yerleşim sorununu önlemek için elementlere `position: absolute` vermemiz gerekti.

Ancak kimi durumlarda bu yaklaşım uygulanamaz veya istenen davranışı vermez. Çıkış yapan elementin önce animasyonla kaybolmasını, giriş yapan elementin ise ancak çıkış animasyonu bittikten **sonra** eklenmesini isteyebiliriz. Bu tür animasyonları elle sıraya koymak çok karmaşık olurdu. Neyse ki `<Transition>` bileşenine `mode` prop'unu vererek bu davranışı etkinleştirebiliriz:

```vue-html
<Transition mode="out-in">
  ...
</Transition>
```

Önceki örneğin `mode="out-in"` ile nasıl çalıştığını aşağıda görebilirsiniz:

<BetweenElements mode="out-in" />

`<Transition>`, çok daha seyrek kullanılan `mode="in-out"` seçeneğini de destekler.

## Bileşenler Arasında Geçiş {#transition-between-components}

`<Transition>` ile [dinamik bileşenleri](/guide/essentials/component-basics#dynamic-components) de sarmalayabilirsiniz:

```vue-html
<Transition name="fade" mode="out-in">
  <component :is="activeComponent"></component>
</Transition>
```

<BetweenComponents />

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqtkkFOwzAQRa8y8gaQaMKGTXAjNdwAsfTGJFMxwhlb8SSoVD0Lp+FeyE1IQ0Fiw872fL//ZzR7tQkhG3pUhdKx7igIRJQ+lIapDb4T2EN8ts751wfcwgG2nW/hYujxYlbc+zZspkKWH2/ZD0H1TVBNAsN5Dk/k8OMdGRrsiB22GIkR6M0hH8/Q0A6XMV565ywbrj1HAVsLDZiwnpEF1gvp5THOlWGdj+2VyVQLtsFZwXQT7ewTutIwAIAmDr2A7AKujepsQ94oGFatb9CtjTozMwqKwbo+iY9WRpWwSSidn7D/6VAlh+qHw2NnOZKQZ2DbJvHWNmgUJOzaKN/LitiorxD1PK6C4m+upc5nzWiRnzzKNNDlEFlH2bl0zJLvClmwW43Q669Hh3bA6RH2iSkzsQAfbE2yg5vsNgLaiHeGDwm9JKYlOuOJH1nT/wJuxo86HyOpazXvZFrzRWwA3dAwjWQD1bSINLY7lhZ9TqTqL1L1N+nwCbW5NoQ=)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqtkktugzAQhq8y8iatREI23RAHKeQKXXrjwkSyZMYWDKhRxFl6mt6rMgbyaKVsugJ7fn//vC7i4P2m71BkQrZlYzznikztXcNwdLU/wKlxNaw26XgK0tWdoLgTFJNAEX6OkgpPurMMF0UApau9IyRuM7hEfDJBhiQIKs365TWKARrkrqH5BKBLNj0eZ0gGqxGxivEhfAZFgyKZLqUokoy1t5oxnFha/YE2j0+kId8x8NnjXolGV8YpAf26dhXavRIPhiGmbRe0o7ESORwCSaZX6j8aFMGg+GXw3mhqDRtHQLoO4pOuUAkI1L0SruO1ISXmHJauQ2bav0xzmS6aaJFePfLQztsWkmz5bMPvJviukRibdYQm86VF3eN0GQfICzED53Vp+AzbzVsLqFvcjWO7J4a1euCxi6zpfQbb3TzvMSWRiGVLw0LfpA0gK9NPLTlAYSx+fyGZWG4M3dQ5kYpnpOI5afgBkdIooA==)

</div>

## Dinamik Geçişler {#dynamic-transitions}

`<Transition>` bileşeninin `name` gibi prop'ları da dinamik olabilir! Böylece durum değiştikçe farklı geçişleri dinamik olarak uygulayabiliriz:

```vue-html
<Transition :name="transitionName">
  <!-- ... -->
</Transition>
```

Vue'nun geçiş sınıfı adlandırma kurallarına göre CSS geçişleri veya animasyonları tanımladıysanız ve bunlar arasında geçiş yapmak istiyorsanız bu özellik işinize yarayabilir.

JavaScript geçiş kancalarında bileşeninizin o anki durumuna göre farklı davranışlar da uygulayabilirsiniz. Dinamik geçişler oluşturmanın en esnek yolu, uygulanacak geçişlerin özelliklerini değiştirmek için prop alan [yeniden kullanılabilir geçiş bileşenleridir](#reusable-transitions). Kulağa klişe gelebilir ama gerçekten de tek sınır hayal gücünüzdür.

## `key` Niteliğiyle Geçişler {#transitions-with-the-key-attribute}

Bazen bir geçişin gerçekleşmesi için Vue'yu bir DOM elementini yeniden render etmeye zorlamanız gerekir.

Örnek olarak aşağıdaki sayaç bileşenine bakalım:

<div class="composition-api">

```vue
<script setup>
import { ref } from 'vue';
const count = ref(0);

setInterval(() => count.value++, 1000);
</script>

<template>
  <Transition>
    <span :key="count">{{ count }}</span>
  </Transition>
</template>
```

</div>
<div class="options-api">

```vue
<script>
export default {
  data() {
    return {
      count: 1,
      interval: null 
    }
  },
  mounted() {
    this.interval = setInterval(() => {
      this.count++;
    }, 1000)
  },
  beforeDestroy() {
    clearInterval(this.interval)
  }
}
</script>

<template>
  <Transition>
    <span :key="count">{{ count }}</span>
  </Transition>
</template>
```

</div>

`key` niteliğini kullanmasaydık yalnızca metin düğümü güncellenir ve geçiş gerçekleşmezdi. `key` niteliğiyle Vue, `count` her değiştiğinde yeni bir `span` elementi oluşturması gerektiğini bilir. Böylece `Transition` bileşeni iki farklı element arasında geçiş yapabilir.

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp9UsFu2zAM/RVCl6Zo4nhYd/GcAtvQQ3fYhq1HXTSFydTKkiDJbjLD/z5KMrKgLXoTHx/5+CiO7JNz1dAja1gbpFcuQsDYuxtuVOesjzCCxx1MsPO2gwuiXnzkhhtpTYggbW8ibBJlUV/mBJXfmYh+EHqxuITNDYzcQGFWBPZ4dUXEaQnv6jrXtOuiTJoUROycFhEpAmi3agCpRQgbzp68cA49ZyV174UJKiprckxIcMJA84hHImc9oo7jPOQ0kQ4RSvH6WXW7JiV6teszfQpDPGqEIK3DLSGpQbazsyaugvqLDVx77JIhbqp5wsxwtrRvPFI7NWDhEGtYYVrQSsgELzOiUQw4I2Vh8TRgA9YJqeIR6upDABQh9TpTAPE7WN3HlxLp084Foi3N54YN1KWEVpOMkkO2ZJHsmp3aVw/BGjqMXJE22jml0X93STRw1pReKSe0tk9fMxZ9nzwVXP5B+fgK/hAOCePsh8dAt4KcnXJR+D3S16X07a9veKD3KdnZba+J/UbyJ+Zl0IyF9rk3Wxr7jJenvcvnrcz+PtweItKuZ1Np0MScMp8zOvkvb1j/P+776jrX0UbZ9A+fYSTP)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp9U8tu2zAQ/JUFTwkSyw6aXlQ7QB85pIe2aHPUhZHWDhOKJMiVYtfwv3dJSpbbBgEMWJydndkdUXvx0bmi71CUYhlqrxzdVAa3znqCBtey0wT7ygA0kuTZeX4G8EidN+MJoLadoRKuLkdAGULfS12C6bSGDB/i3yFx2tiAzaRIjyoUYxesICDdDaczZq1uJrNETY4XFx8G5Uu4WiwW55PBA66txy8YyNvdZFNrlP4o/Jdpbq4M/5bzYxZ8IGydloR8Alg2qmcVGcKqEi9eOoe+EqnExXsvTVCkrBkQxoKTBspn3HFDmprp+32ODA4H9mLCKDD/R2E5Zz9+Ws5PpuBjoJ1GCLV12DASJdKGa2toFtRvLOHaY8vx8DrFMGdiOJvlS48sp3rMHGb1M4xRzGQdYU6REY6rxwHJGdJxwBKsk7WiHSyK9wFQhqh14gDyIVjd0f8Wa2/bUwOyWXwQLGGRWzicuChvKC4F8bpmrTbFU7CGL2zqiJm2Tmn03100DZUox5ddCam1ffmaMPJd3Cnj9SPWz6/gT2EbsUr88Bj4VmAljjWSfoP88mL59tc33PLzsdjaptPMfqP4E1MYPGOmfepMw2Of8NK0d238+JTZ3IfbLSFnPSwVB53udyX4q/38xurTuO+K6/Fqi8MffqhR/A==)

</div>

---

**İlgili Bağlantılar**

- [`<Transition>` API referansı](/api/built-in-components#transition)
