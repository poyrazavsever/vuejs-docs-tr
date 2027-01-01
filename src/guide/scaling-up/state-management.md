# Durum Yönetimi {#state-management}

## Durum Yönetimi Nedir? {#what-is-state-management}

Teknik olarak her Vue bileşen örneği (instance), kendi tepkisel durumunu (state) zaten "yönetir". Örnek olarak basit bir sayaç bileşenini ele alalım:

<div class="composition-api">

```vue
<script setup>
import { ref } from 'vue'

// durum
const count = ref(0)

// eylemler
function increment() {
  count.value++
}
</script>

<!-- görünüm -->
<template>{{ count }}</template>
```

</div>
<div class="options-api">

```vue
<script>
export default {
  // durum
  data() {
    return {
      count: 0
    }
  },
  // eylemler
  methods: {
    increment() {
      this.count++
    }
  }
}
</script>

<!-- görünüm -->
<template>{{ count }}</template>
```

</div>

Bu bileşen, aşağıdaki parçalardan oluşan, kendi kendine yeten bir birimdir:

- **Durum**, uygulamamızı yöneten tek doğruluk kaynağıdır;
- **Görünüm (view)**, **durumun** bildirimsel (declarative) bir yansımasıdır;
- **Eylemler (actions)**, **görünümden** gelen kullanıcı girdilerine tepki olarak durumun hangi yollarla değişebileceğini belirler.

Bu, "tek yönlü veri akışı" kavramının basit bir temsilidir:

<p style="text-align: center">
  <img alt="durum akışı diyagramı" src="./images/state-flow.png" width="252px" style="margin: 40px auto">
</p>

Ancak **ortak bir durumu paylaşan birden fazla bileşen** olduğunda bu sadelik bozulmaya başlar:

1. Birden fazla görünüm aynı durum parçasına bağımlı olabilir.
2. Farklı görünümlerden gelen eylemler aynı durum parçasını değiştirmek zorunda kalabilir.

Birinci senaryo için olası bir geçici çözüm, paylaşılan durumu ortak bir üst bileşene "yukarı taşımak" ve ardından prop olarak aşağı aktarmaktır. Ancak bu, derin hiyerarşilere sahip bileşen ağaçlarında hızla zahmetli hâle gelir ve [Prop Drilling](/guide/components/provide-inject#prop-drilling) olarak bilinen başka bir soruna yol açar.

İkinci senaryoda ise sıklıkla şablon ref'leri (template ref) aracılığıyla üst/alt bileşen örneklerine doğrudan erişiriz veya durumun birden fazla kopyasını emit edilen olaylarla değiştirip senkronize etmeye çalışırız. Bu kalıpların ikisi de kırılgandır ve hızla bakımı zor bir koda yol açar.

Daha sade ve doğrudan bir çözüm, paylaşılan durumu bileşenlerin dışına çıkarıp global bir singleton içinde yönetmektir. Böylece bileşen ağacımız büyük bir "görünüm" hâline gelir ve ağaçta nerede olursa olsun herhangi bir bileşen duruma erişebilir veya eylemleri tetikleyebilir!

## Tepkisellik API'si ile Basit Durum Yönetimi {#simple-state-management-with-reactivity-api}

<div class="options-api">

Options API'de tepkisel veri, `data()` seçeneği kullanılarak tanımlanır. İçeride, `data()` tarafından döndürülen nesne, herkese açık API olarak da kullanılabilen [`reactive()`](/api/reactivity-core#reactive) fonksiyonu aracılığıyla tepkisel hâle getirilir.

</div>

Birden fazla örnek tarafından paylaşılması gereken bir durum parçanız varsa, tepkisel bir nesne oluşturmak için [`reactive()`](/api/reactivity-core#reactive) kullanabilir ve ardından bunu birden fazla bileşene içe aktarabilirsiniz:

```js [store.js]
import { reactive } from 'vue'

export const store = reactive({
  count: 0
})
```

<div class="composition-api">

```vue [ComponentA.vue]
<script setup>
import { store } from './store.js'
</script>

<template>A bileşeninden: {{ store.count }}</template>
```

```vue [ComponentB.vue]
<script setup>
import { store } from './store.js'
</script>

<template>B bileşeninden: {{ store.count }}</template>
```

</div>
<div class="options-api">

```vue [ComponentA.vue]
<script>
import { store } from './store.js'

export default {
  data() {
    return {
      store
    }
  }
}
</script>

<template>A bileşeninden: {{ store.count }}</template>
```

```vue [ComponentB.vue]
<script>
import { store } from './store.js'

export default {
  data() {
    return {
      store
    }
  }
}
</script>

<template>B bileşeninden: {{ store.count }}</template>
```

</div>

Artık `store` nesnesi her değiştirildiğinde hem `<ComponentA>` hem de `<ComponentB>` görünümlerini otomatik olarak günceller. Böylece tek bir doğruluk kaynağımız olur.

Ancak bu aynı zamanda `store`'u içe aktaran herhangi bir bileşenin onu istediği gibi değiştirebileceği anlamına da gelir:

```vue-html{2}
<template>
  <button @click="store.count++">
    B bileşeninden: {{ store.count }}
  </button>
</template>
```

Bu, basit durumlarda işe yarasa da herhangi bir bileşenin gelişigüzel değiştirebildiği global durum uzun vadede pek sürdürülebilir olmaz. Durumu değiştiren mantığı da durumun kendisi gibi tek yerde toplamak için store üzerinde, eylemin amacını anlatan adlara sahip metotlar tanımlamanızı öneririz:

```js{5-7} [store.js]
import { reactive } from 'vue'

export const store = reactive({
  count: 0,
  increment() {
    this.count++
  }
})
```

```vue-html{2}
<template>
  <button @click="store.increment()">
    B bileşeninden: {{ store.count }}
  </button>
</template>
```

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNrNkkFqwzAQRa8yaJOEBKtr45jauYY2iTKlau2RkMamYHSWnqb3KrZcJ20I3XTRnebzZ/77oEFUzmV9hyIXRdDeOIaA3LlSkWmd9QwH2zpLSFzBk7ctrDJ5kcbV1a21vrXWs7WQKaZUpKhgbF1zZCwVARRXUfKHUk9KIZcFsRPfMe43GCCw9QhxoZrm7CX8wnM2/fQAKE4dsyV41I3Rr3sl0gVD2mOLxOuNErMVoIKTafDjHcnQGSmHYSbItO2IIcb5qExXU5hMaXcq1v+rYv13Fb9ARS6WMh6Pmk1/6ZP+jiJ8mxzaUuC58n5xr4cxZQLI4WE3Dlf0MCQkfjYhUW63oxIVxY2InzJjDeY=)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNrdU0tugzAQvcrImyRKBF0jggq5hjfETFS3MEZmiCohn6Wn6b0qMCZpkkpddNXlPL2Z95FmEHnbRuceRSLSTlndciZJN62xDAfTtIaQOIeTNQ2sovgCjUure2pxTy1mKoAkfJ/oFZ7KvmYYRlQFYpd4AK6UdzdAMc5OkpOUxothSSlj09YlYzYS0ivr8Q1STEgaLwtiJ77HetTFAB0bi+CWfNMcvXarUf5Rrqrkcr0JkSxybylM4M/5wf0uU6XPmV9Ijz2zIXhWtVZveym8F03KYoPE640UWRDK4ahr/PxA0lQhJTDMWSJlemJwbj4a+6teLPZqP9RU/L+air+rKUQWiVhqsVgq1udLM/4nlkqUoY7n8vYLez0/SE+cwNP0C1fuQ0v8ojvvcrsNHW2E+wK5UVMT)

</div>

:::tip
Tıklama işleyicisinde `store.increment()` metodunun parantezlerle çağrıldığına dikkat edin. Bu bir bileşen metodu olmadığı için doğru `this` bağlamıyla çağrılması ancak böyle sağlanır.
:::

Burada store olarak tek bir tepkisel nesne kullanıyor olsak da, `ref()` veya `computed()` gibi diğer [Tepkisellik API'leri](/api/reactivity-core) ile oluşturulan tepkisel durumu da paylaşabilir, hatta global durumu bir [Composable](/guide/reusability/composables) içinden döndürebilirsiniz:

```js
import { ref } from 'vue'

// global durum, modül kapsamında oluşturulur
const globalCount = ref(1)

export function useCount() {
  // yerel durum, her bileşen için ayrı oluşturulur
  const localCount = ref(1)

  return {
    globalCount,
    localCount
  }
}
```

Vue'nun tepkisellik (reactivity) sisteminin bileşen modelinden ayrılmış olması onu son derece esnek kılar.

## SSR ile İlgili Dikkat Edilmesi Gerekenler {#ssr-considerations}

[Sunucu tarafında render etmeden (SSR)](./ssr) yararlanan bir uygulama geliştiriyorsanız, yukarıdaki kalıp sorunlara yol açabilir çünkü store, birden fazla istek arasında paylaşılan bir singleton'dır. Bu konu SSR rehberinde [daha ayrıntılı](./ssr#cross-request-state-pollution) olarak ele alınır.

## Pinia {#pinia}

Kendi yazdığımız durum yönetimi (state management) çözümü basit senaryolarda yeterli olsa da, büyük ölçekli üretim uygulamalarında dikkate alınması gereken çok daha fazla şey vardır:

- Ekip iş birliği için daha güçlü kurallar
- Zaman çizelgesi, bileşen içi inceleme ve zamanda yolculukla hata ayıklama dahil Vue DevTools ile entegrasyon
- Hot Module Replacement
- Sunucu tarafında render etme desteği

[Pinia](https://pinia.vuejs.org), yukarıdakilerin tümünü uygulayan bir durum yönetimi kütüphanesidir. Vue çekirdek ekibi tarafından sürdürülür ve hem Vue 2 hem de Vue 3 ile çalışır.

Mevcut kullanıcılar, Vue'nun önceki resmî durum yönetimi kütüphanesi olan [Vuex'e](https://vuex.vuejs.org/) aşina olabilir. Pinia ekosistemde aynı rolü üstlendiği için Vuex artık bakım modundadır. Hâlâ çalışır, ancak artık yeni özellikler almayacaktır. Yeni uygulamalar için Pinia kullanılması önerilir.

Pinia, Vuex'in bir sonraki sürümünün nasıl görünebileceğini araştıran bir çalışma olarak başladı ve çekirdek ekibin Vuex 5 tartışmalarından birçok fikri içine aldı. Sonunda Pinia'nın Vuex 5'te istediğimiz şeylerin çoğunu zaten uyguladığını fark ettik ve Vuex 5 yerine Pinia'yı önermeye karar verdik.

Vuex ile karşılaştırıldığında Pinia, daha az kod kalabalığı gerektiren, daha sade bir API sunar, Composition API tarzı API'ler sağlar ve en önemlisi TypeScript ile kullanıldığında güçlü tür çıkarımı (type inference) desteğine sahiptir.
