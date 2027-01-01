<script setup>
import ElasticHeader from './demos/ElasticHeader.vue'
import DisabledButton from './demos/DisabledButton.vue'
import Colors from './demos/Colors.vue'
import AnimateWatcher from './demos/AnimateWatcher.vue'
</script>

# Animasyon Teknikleri {#animation-techniques}

Vue, giriş ve çıkış geçişleri ile liste geçişleri için [`<Transition>`](/guide/built-ins/transition) ve [`<TransitionGroup>`](/guide/built-ins/transition-group) bileşenlerini sunar. Ancak web'de, Vue uygulamalarında bile, animasyon kullanmanın daha pek çok yolu vardır. Burada bunlardan birkaçını ele alacağız.

## Sınıf Tabanlı Animasyonlar {#class-based-animations}

DOM'da kalan bir elemente dinamik olarak bir CSS sınıfı ekleyerek animasyon tetikleyebiliriz:

<div class="composition-api">

```js
const disabled = ref(false)

function warnDisabled() {
  disabled.value = true
  setTimeout(() => {
    disabled.value = false
  }, 1500)
}
```

</div>
<div class="options-api">

```js
export default {
  data() {
    return {
      disabled: false
    }
  },
  methods: {
    warnDisabled() {
      this.disabled = true
      setTimeout(() => {
        this.disabled = false
      }, 1500)
    }
  }
}
```

</div>

```vue-html
<div :class="{ shake: disabled }">
  <button @click="warnDisabled">Bana tıkla</button>
  <span v-if="disabled">Bu özellik devre dışı!</span>
</div>
```

```css
.shake {
  animation: shake 0.82s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  transform: translate3d(0, 0, 0);
}

@keyframes shake {
  10%,
  90% {
    transform: translate3d(-1px, 0, 0);
  }

  20%,
  80% {
    transform: translate3d(2px, 0, 0);
  }

  30%,
  50%,
  70% {
    transform: translate3d(-4px, 0, 0);
  }

  40%,
  60% {
    transform: translate3d(4px, 0, 0);
  }
}
```

<DisabledButton />

## Duruma Bağlı Animasyonlar {#state-driven-animations}

Duruma (state) bağlı animasyonlarda bazı geçiş efektlerini değerler arasında interpolasyon (interpolation) yaparak uygulayabiliriz. Aşağıdaki örnekte olduğu gibi, etkileşim sırasında bir elemente stil bağlayabiliriz:

<div class="composition-api">

```js
const x = ref(0)

function onMousemove(e) {
  x.value = e.clientX
}
```

</div>
<div class="options-api">

```js
export default {
  data() {
    return {
      x: 0
    }
  },
  methods: {
    onMousemove(e) {
      this.x = e.clientX
    }
  }
}
```

</div>

```vue-html
<div
  @mousemove="onMousemove"
  :style="{ backgroundColor: `hsl(${x}, 80%, 50%)` }"
  class="movearea"
>
  <p>Farenizi bu div üzerinde gezdirin...</p>
  <p>x: {{ x }}</p>
</div>
```

```css
.movearea {
  transition: 0.3s background-color ease;
}
```

<Colors />

Stil bağlamalarıyla rengin yanı sıra dönüşümü (transform), genişliği veya yüksekliği de animasyonla değiştirebilirsiniz. Yay fiziğini (spring physics) kullanarak SVG yollarını (SVG path) bile hareketlendirebilirsiniz. Sonuçta tüm bu örneklerde niteliklere veri bağlıyoruz:

<ElasticHeader />

## İzleyicilerle Animasyon Oluşturma {#animating-with-watchers}

Biraz yaratıcılıkla izleyicileri (watcher) kullanarak sayısal bir duruma göre dilediğimiz her şeye animasyon uygulayabiliriz. Örneğin, sayının kendisini animasyonla değiştirebiliriz:

<div class="composition-api">

```js
import { ref, reactive, watch } from 'vue'
import gsap from 'gsap'

const number = ref(0)
const tweened = reactive({
  number: 0
})

// Not: Number.MAX_SAFE_INTEGER (9007199254740991) değerini aşan girdilerde
// JavaScript'in sayı hassasiyeti sınırlı olduğundan sonuç hatalı olabilir.
watch(number, (n) => {
  gsap.to(tweened, { duration: 0.5, number: Number(n) || 0 })
})
```

```vue-html
Bir sayı yazın: <input v-model.number="number" />
<p>{{ tweened.number.toFixed(0) }}</p>
```

</div>
<div class="options-api">

```js
import gsap from 'gsap'

export default {
  data() {
    return {
      number: 0,
      tweened: 0
    }
  },
  // Not: Number.MAX_SAFE_INTEGER (9007199254740991) değerini aşan girdilerde
  // JavaScript'in sayı hassasiyeti sınırlı olduğundan sonuç hatalı olabilir.
  watch: {
    number(n) {
      gsap.to(this, { duration: 0.5, tweened: Number(n) || 0 })
    }
  }
}
```

```vue-html
Bir sayı yazın: <input v-model.number="number" />
<p>{{ tweened.toFixed(0) }}</p>
```

</div>

<AnimateWatcher />

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNpNkcFuozAQhl9l5EtAIoAq9eISVruHPfYJ5uLAJPEuHlvYkKaUh+o79MFWBpLuyaN/PN8/+mcSP53Lx4GEFJVveu0CeAqDq5G1cbYPMEFPpwx6Uk3QI2VwVaG5wAyn3hrYjQPtHn/PXrlNj+UOGbmx7APwYI7UwyHCkjK9y+FKxNQu+spPJmTYvksokec0UhbT5LuVxTLhFA41LBOwmOfBJhszgwnaoVdBW5ZQ5s/Zg/q6vHH64wNKiA4AM3KKXBVrCnU0rQIZ16lAdfxQtXqEplPeH1C0ZCyKenX+pXvw6vb1CTf1/vXJEirNbggw7o1tqctX4wOKtUABxTZauQfyqM/7e7+epns223Ae7G/9Rm1SpjDPVeHWnYpWj3Vc+79VkSsfbl0s82/oGtPJcthfSZ8vQcLRdu3LQ/X6nSQ8kXlBnpckNojIxHrfvVEu/+MtCykWGm4Nj0Lez4AiHiIKKC4hOC+LYmD395w31hSx98PYdugIxRb7LOZ/ttje3g==)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNpNUctuwjAQ/JWVLw0SeahSLyZQtYce+wW+GGKC23htxWteIR/FP/BhlZMGOHl3RjM7u+7Yh3PZPijGWek3rXa0EqiNsy1B7aWDbWsNvMTyRaBAdRyoSm1laAg6gQCVJJnMxhqgVRRanDoADGatWg7FfELooBSqikMxIn18+oE+SNrs+CQepQnOHm4xSEY2oZ32c+igCq0kbZFDkb3NH9bfd+nlAgX0s+dRAnuBZX7fV2BJyrhGkoodfeoWvDzdrnCS59sVOZQaXSDYp8ZWqsnGYEvBxkIwyAdh6WDTSO+Xgq11nU7squumZBnZL31UVVLMoO/L3K1ikufpWHo6NbHMHh7jAbYWKT0oXe+Iw9o21eKOen1WHF6VWUzLDSZszsbPTI102Y+3yDgbvMQ/4QW731uweN4ICLYjcp7neUD3W2cba/LIvRtbhUYJNt2R9X8xgMP7)

</div>
