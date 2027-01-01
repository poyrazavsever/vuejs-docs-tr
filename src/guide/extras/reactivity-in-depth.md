---
outline: deep
---

<script setup>
import SpreadSheet from './demos/SpreadSheet.vue'
</script>

# Derinlemesine Tepkisellik {#reactivity-in-depth}

Vue'nun en ayırt edici özelliklerinden biri, arka planda işleyen tepkisellik (reactivity) sistemidir. Bileşen durumu (state), tepkisel JavaScript nesnelerinden oluşur. Bu nesneleri değiştirdiğinizde görünüm güncellenir. Bu sistem, durum yönetimini (state management) sade ve sezgisel kılar. Sık karşılaşılan bazı sorunlardan kaçınmak için sistemin nasıl çalıştığını anlamak da önemlidir. Bu bölümde Vue'nun tepkisellik sisteminin iç işleyişine dair bazı ayrıntıları inceleyeceğiz.

## Tepkisellik Nedir? {#what-is-reactivity}

Bu terim bugünlerde programlamada sık karşımıza çıkıyor. Peki bu terimle ne kastediliyor? Tepkisellik, değişikliklere bildirimsel (declarative) biçimde uyum sağlamamıza olanak tanıyan bir programlama paradigmasıdır. Tepkiselliği çok iyi gösterdiği için genellikle Excel çalışma sayfası örnek verilir:

<SpreadSheet />

Burada A2 hücresi `= A0 + A1` formülüyle tanımlanır (formülü görmek veya düzenlemek için A2'ye tıklayabilirsiniz). Çalışma sayfası bu yüzden 3 sonucunu verir. Buraya kadar her şey beklendiği gibi. A0 veya A1'i güncellerseniz A2'nin de kendiliğinden güncellendiğini görürsünüz.

JavaScript genellikle böyle çalışmaz. JavaScript'te benzer bir örnek şöyle görünür:

```js
let A0 = 1
let A1 = 2
let A2 = A0 + A1

console.log(A2) // 3

A0 = 2
console.log(A2) // Hâlâ 3
```

`A0`'ı değiştirdiğimizde `A2` kendiliğinden değişmez.

Peki bunu JavaScript'te nasıl yaparız? Önce `A2`'yi güncelleyen kodu yeniden çalıştırabilmek için bir fonksiyon içine alalım:

```js
let A2

function update() {
  A2 = A0 + A1
}
```

Ardından birkaç terimi tanımlamamız gerekir:

- `update()` fonksiyonu programın durumunu değiştirdiği için bir **yan etki** (side effect), kısaca **etki** (effect) oluşturur.

- Etki, `A0` ve `A1` değerlerini kullandığı için bu iki değişken etkinin **bağımlılıkları** (dependency) sayılır. Etki de bu bağımlılıkların **abonesidir** (subscriber).

İhtiyacımız olan, `A0` veya `A1` (**bağımlılıklar**) her değiştiğinde `update()`'i (**etkiyi**) çağırabilen sihirli bir fonksiyon:

```js
whenDepsChange(update)
```

Bu `whenDepsChange()` fonksiyonunun görevleri şunlardır:

1. Bir değişkenin ne zaman okunduğunu takip etmek. Örneğin, `A0 + A1` ifadesini değerlendirirken hem `A0` hem de `A1` okunur.

2. Bir etki çalışırken bir değişken okunursa o etkiyi değişkene abone etmek. Örneğin, `update()` çalışırken `A0` ve `A1` okunduğu için `update()` ilk çağrıdan sonra hem `A0`'a hem de `A1`'e abone olur.

3. Bir değişkenin ne zaman değiştirildiğini saptamak. Örneğin, `A0`'a yeni bir değer atandığında ona abone olan tüm etkilere yeniden çalışmaları için bildirim göndermek.

## Vue'da Tepkisellik Nasıl Çalışır? {#how-reactivity-works-in-vue}

Örnekteki gibi yerel değişkenlerin okunmasını ve yazılmasını takip edemeyiz. JavaScript'in kendi başına sunduğu böyle bir mekanizma yoktur. Ancak **nesne özellikleri** okunurken ve yazılırken araya **girebiliriz**.

JavaScript'te özelliklere erişim sırasında araya girmenin iki yolu vardır. Bunlar [getter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get#description) / [setter'lar](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/set#description) ve [proxy'lerdir](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy). Vue 2, tarayıcı desteğindeki sınırlamalar nedeniyle yalnızca getter / setter kullanıyordu. Vue 3, tepkisel nesneler için proxy, ref'ler için getter / setter kullanır. Aşağıdaki sözde kod (pseudocode) bunların nasıl çalıştığını gösterir:

```js{4,9,17,22}
function reactive(obj) {
  return new Proxy(obj, {
    get(target, key) {
      track(target, key)
      return target[key]
    },
    set(target, key, value) {
      target[key] = value
      trigger(target, key)
    }
  })
}

function ref(value) {
  const refObject = {
    get value() {
      track(refObject, 'value')
      return value
    },
    set value(newValue) {
      value = newValue
      trigger(refObject, 'value')
    }
  }
  return refObject
}
```

:::tip
Buradaki ve aşağıdaki kod parçaları temel kavramları olabildiğince yalın biçimde açıklamayı amaçlar. Bu yüzden birçok ayrıntı ve uç durum kapsam dışında kalır.
:::

Bu işleyiş, Tepkiselliğin Temelleri bölümünde ele aldığımız bazı [`reactive()` sınırlamalarını](/guide/essentials/reactivity-fundamentals#limitations-of-reactive) açıklar:

- Tepkisel bir nesnenin özelliğini doğrudan veya yapı bozumu (destructure) yoluyla yerel bir değişkene atadığınızda, o değişkene erişmek veya değer atamak tepkisel değildir. Çünkü bu işlemler artık kaynak nesnedeki proxy'nin get / set tuzaklarını (proxy trap) tetiklemez. Bu bağın kopması yalnızca değişken bağlamasını etkiler. Değişken, nesne gibi ilkel olmayan bir değeri (non-primitive value) gösteriyorsa nesneyi değiştirmek hâlâ tepkisel bir işlemdir.

- `reactive()`'in döndürdüğü proxy özgün nesneyle aynı şekilde davranır. Ancak `===` operatörüyle karşılaştırdığımızda bu iki nesnenin farklı kimliklere (object identity) sahip olduğunu görürüz.

`track()` içinde o anda çalışan bir etki olup olmadığına bakarız. Varsa takip edilen özelliğe abone olan etkileri buluruz. Bu etkiler bir Set'te saklanır. Çalışan etkiyi de o Set'e ekleriz:

```js
// Bu değişkene, etki çalıştırılmadan hemen önce değer atanır.
// Buna daha sonra değineceğiz.
let activeEffect

function track(target, key) {
  if (activeEffect) {
    const effects = getSubscribersForProperty(target, key)
    effects.add(activeEffect)
  }
}
```

Etki aboneliklerini global bir `WeakMap<target, Map<key, Set<effect>>>` veri yapısında saklarız. Bir özelliğe abone olan etkileri tutan bir Set bulamazsak (yani özelliği ilk kez takip ediyorsak) bir tane oluştururuz. `getSubscribersForProperty()` fonksiyonu kısaca bu işi yapar. Örneği yalın tutmak için fonksiyonun ayrıntılarına girmeyeceğiz.

`trigger()` içinde yine özelliğe abone olan etkileri buluruz. Bu kez onları çağırırız:

```js
function trigger(target, key) {
  const effects = getSubscribersForProperty(target, key)
  effects.forEach((effect) => effect())
}
```

Şimdi `whenDepsChange()` fonksiyonuna dönelim:

```js
function whenDepsChange(update) {
  const effect = () => {
    activeEffect = effect
    update()
    activeEffect = null
  }
  effect()
}
```

`whenDepsChange()`, özgün `update` fonksiyonunu bir etkinin içine alır. Bu etki, güncellemeyi başlatmadan önce kendisini o anda çalışan etki olarak kaydeder. Bu sayede güncelleme sırasında `track()` çağrıları çalışan etkiyi bulabilir.

Böylece bağımlılıklarını otomatik olarak takip eden ve bağımlılıklarından herhangi biri değiştiğinde yeniden çalışan bir etki oluşturduk. Buna **tepkisel etki** (reactive effect) deriz.

Vue, tepkisel etkiler oluşturmanız için [`watchEffect()`](/api/reactivity-core#watcheffect) API'sini sunar. Bunun örnekteki sihirli `whenDepsChange()` fonksiyonuna benzer biçimde çalıştığını fark etmiş olabilirsiniz. Artık ilk örneği Vue'nun gerçek API'leriyle yeniden yazabiliriz:

```js
import { ref, watchEffect } from 'vue'

const A0 = ref(0)
const A1 = ref(1)
const A2 = ref()

watchEffect(() => {
  // A0 ve A1'i takip eder
  A2.value = A0.value + A1.value
})

// etkiyi tetikler
A0.value = 2
```

Bir ref'i değiştirmek, tepkisel etkinin en ilgi çekici kullanım senaryosu sayılmaz. Hatta hesaplanan özellik (computed property) kullanmak örneği daha bildirimsel kılar:

```js
import { ref, computed } from 'vue'

const A0 = ref(0)
const A1 = ref(1)
const A2 = computed(() => A0.value + A1.value)

A0.value = 2
```

`computed`, arka planda değerin geçersiz kılınmasını ve yeniden hesaplanmasını bir tepkisel etkiyle yönetir.

Peki, sık kullanılan ve işe yarayan bir tepkisel etki örneği nedir? DOM'u güncellemek! Basit bir "tepkisel render etme" örneğini şöyle yazabiliriz:

```js
import { ref, watchEffect } from 'vue'

const count = ref(0)

watchEffect(() => {
  document.body.innerHTML = `Sayaç: ${count.value}`
})

// DOM'u günceller
count.value++
```

Bu örnek, bir Vue bileşeninin DOM'u durumla uyumlu tutma biçimine oldukça yakındır. Her bileşen örneği (instance), DOM'u render etmek ve güncellemek için bir tepkisel etki oluşturur. Elbette Vue bileşenleri DOM'u güncellemek için `innerHTML`'den çok daha verimli yollar kullanır. Bu konu [Render Mekanizması](./rendering-mechanism) bölümünde ele alınır.

<div class="options-api">

`ref()`, `computed()` ve `watchEffect()` API'lerinin tümü Composition API'nin parçasıdır. Vue ile şimdiye kadar yalnızca Options API'yi kullandıysanız Composition API'nin Vue'nun tepkisellik sisteminin arka plandaki işleyişine daha yakın olduğunu fark edeceksiniz. Nitekim Vue 3'te Options API, Composition API üzerine kuruludur. Bileşen örneğindeki (`this`) özelliklere her erişim, tepkisellik takibi için getter / setter'ları tetikler. `watch` ve `computed` gibi seçenekler ise arka planda Composition API'deki karşılıklarını çağırır.

</div>

## Çalışma Zamanında ve Derleme Zamanında Tepkisellik {#runtime-vs-compile-time-reactivity}

Vue'nun tepkisellik sistemi ağırlıklı olarak çalışma zamanında işler. Takip ve tetikleme işlemlerinin tümü, kod doğrudan tarayıcıda çalışırken gerçekleşir. Çalışma zamanı tepkiselliği, derleme adımı (build step) olmadan çalışabilir ve daha az uç durum içerir. Öte yandan bu yaklaşım JavaScript'in söz dizimiyle sınırlıdır. Dolayısıyla Vue ref'leri gibi değer kapsayıcılarına (value container) ihtiyaç duyar.

[Svelte](https://svelte.dev/) gibi bazı framework'ler, tepkiselliği derleme zamanında (compile-time) uygulayarak bu tür sınırlamaları aşmayı seçer. Svelte, tepkiselliği taklit etmek için kodu analiz eder ve dönüştürür. Framework, derleme adımında JavaScript'in kendi anlam kurallarını değiştirebilir. Örneğin, yerel değişkenlere erişildiği noktalara bağımlılık analizi yapan ve etkileri tetikleyen kodu örtük olarak ekleyebilir. Bu dönüşümlerin sakıncası, bir derleme adımı gerektirmeleridir. Ayrıca JavaScript'in anlam kurallarını değiştirmek, özünde JavaScript'e benzeyen ama derlendiğinde başka bir şeye dönüşen bir dil oluşturmak demektir.

Vue ekibi [Tepkisellik Dönüşümü](/guide/extras/reactivity-transform) adlı deneysel bir özellikle bu yaklaşımı inceledi. Ekip sonunda [burada açıklanan gerekçelerle](https://github.com/vuejs/rfcs/discussions/369#discussioncomment-5059028) yaklaşımın projeye uygun olmadığına karar verdi.

## Tepkisellikte Hata Ayıklama {#reactivity-debugging}

Vue'nun tepkisellik sisteminin bağımlılıkları otomatik olarak takip etmesi işimize yarar. Yine de bazı durumlarda tam olarak neyin takip edildiğini veya bir bileşenin neden yeniden render edildiğini anlamak isteyebiliriz.

### Bileşenlerde Hata Ayıklama Kancaları {#component-debugging-hooks}

<span class="options-api">`renderTracked`</span><span class="composition-api">`onRenderTracked`</span> ve <span class="options-api">`renderTriggered`</span><span class="composition-api">`onRenderTriggered`</span> yaşam döngüsü kancaları (lifecycle hook) sayesinde bir bileşen render edilirken hangi bağımlılıkların kullanıldığını ve güncellemeyi hangi bağımlılığın tetiklediğini inceleyebiliriz. Her iki kanca da ilgili bağımlılık hakkında bilgi içeren bir hata ayıklama olayı (debugger event) alır. Bağımlılığı etkileşimli olarak incelemek için callback'lere bir `debugger` deyimi yerleştirmenizi öneririz:

<div class="composition-api">

```vue
<script setup>
import { onRenderTracked, onRenderTriggered } from 'vue'

onRenderTracked((event) => {
  debugger
})

onRenderTriggered((event) => {
  debugger
})
</script>
```

</div>
<div class="options-api">

```js
export default {
  renderTracked(event) {
    debugger
  },
  renderTriggered(event) {
    debugger
  }
}
```

</div>

:::tip
Bileşenlerin hata ayıklama kancaları yalnızca geliştirme modunda çalışır.
:::

Hata ayıklama olayı nesnelerinin türü şöyledir:

<span id="debugger-event"></span>

```ts
type DebuggerEvent = {
  effect: ReactiveEffect
  target: object
  type:
    | TrackOpTypes /* 'get' | 'has' | 'iterate' */
    | TriggerOpTypes /* 'set' | 'add' | 'delete' | 'clear' */
  key: any
  newValue?: any
  oldValue?: any
  oldTarget?: Map<any, any> | Set<any>
}
```

### Hesaplanan Özelliklerde Hata Ayıklama {#computed-debugging}

<div class="composition-api">

Hesaplanan özelliklerde hata ayıklamak için `computed()` fonksiyonuna ikinci argüman olarak `onTrack` ve `onTrigger` callback'lerini içeren bir seçenek nesnesi verebiliriz:

- `onTrack`, tepkisel bir özellik veya ref bağımlılık olarak takip edildiğinde çağrılır.
- `onTrigger`, bir bağımlılığın değiştirilmesi izleyicinin (watcher) callback'ini tetiklediğinde çağrılır.

Her iki callback'in aldığı hata ayıklama olayları, bileşenlerin hata ayıklama kancalarının aldığı olaylarla [aynı biçimdedir](#debugger-event):

```js
const plusOne = computed(() => count.value + 1, {
  onTrack(e) {
    // count.value bağımlılık olarak takip edildiğinde tetiklenir
    debugger
  },
  onTrigger(e) {
    // count.value değiştirildiğinde tetiklenir
    debugger
  }
})

// plusOne'a erişim, onTrack'i tetiklemeli
console.log(plusOne.value)

// count.value değişikliği, onTrigger'ı tetiklemeli
count.value++
```

:::tip
Hesaplanan özelliklerin `onTrack` ve `onTrigger` seçenekleri yalnızca geliştirme modunda çalışır.
:::

</div>

<div class="options-api">

Hesaplanan özelliklerde hata ayıklama seçenekleri yalnızca Composition API'nin `computed()` fonksiyonu üzerinden kullanılabilir.

</div>

### İzleyicilerde Hata Ayıklama {#watcher-debugging}

<div class="composition-api">

İzleyiciler de `computed()` gibi `onTrack` ve `onTrigger` seçeneklerini destekler:

```js
watch(source, callback, {
  onTrack(e) {
    debugger
  },
  onTrigger(e) {
    debugger
  }
})

watchEffect(callback, {
  onTrack(e) {
    debugger
  },
  onTrigger(e) {
    debugger
  }
})
```

</div>

<div class="options-api">

Nesne söz dizimiyle tanımlanan izleyiciler de `onTrack` ve `onTrigger` seçeneklerini destekler:

```js
export default {
  watch: {
    source: {
      handler() {
        // ...
      },
      onTrack(e) {
        debugger
      },
      onTrigger(e) {
        debugger
      }
    }
  }
}
```

</div>

:::tip
İzleyicilerin `onTrack` ve `onTrigger` seçenekleri yalnızca geliştirme modunda çalışır.
:::

## Harici Durum Sistemleriyle Entegrasyon {#integration-with-external-state-systems}

Vue'nun tepkisellik sistemi, düz JavaScript nesnelerini (plain object) iç içe tüm nesnelerle birlikte tepkisel proxy'lere dönüştürür. Harici durum yönetimi sistemleriyle entegrasyonda bu derinlemesine dönüşüm gereksiz olabilir. Hatta kimi zaman, örneğin harici çözüm de proxy kullanıyorsa, bu dönüşümü istemeyebilirsiniz.

Vue'nun tepkisellik sistemini harici bir durum yönetimi çözümüyle birleştirirken genel yaklaşım, harici durumu bir [`shallowRef`](/api/reactivity-advanced#shallowref) içinde tutmaktır. Sığ bir ref (shallow ref), yalnızca `.value` özelliğine erişildiğinde tepkiseldir. İçindeki değer olduğu gibi kalır. Harici durum değiştiğinde, güncellemeleri tetiklemek için ref'in değerini yenisiyle değiştirin.

### Değişmez Veri {#immutable-data}

Geri alma ve yineleme özelliği geliştiriyorsanız muhtemelen kullanıcı her düzenleme yaptığında uygulama durumunun anlık görüntüsünü (snapshot) almak istersiniz. Ancak Vue'nun tepkisellik sistemi değiştirilebilir (mutable) duruma dayanır. Durum ağacı (state tree) büyükse bu sistem söz konusu iş için pek uygun değildir. Her güncellemede durum nesnesinin tamamını serileştirmek (serialize), hem işlemci hem de bellek kullanımı açısından maliyetli olabilir.

[Değişmez veri yapıları](https://en.wikipedia.org/wiki/Persistent_data_structure) bu sorunu durum nesnelerini hiç değiştirmeden çözer. Oluşturdukları yeni nesneler, değişmeyen kısımları eski nesnelerle paylaşır. JavaScript'te değişmez veri (immutable data) kullanmanın farklı yolları vardır. Vue ile [Immer](https://immerjs.github.io/immer/) kullanmanızı öneririz. Immer, değişmez verilerle çalışırken veriyi doğrudan değiştiriyormuş gibi yazdığınız, kullanımı daha rahat söz dizimini korumanızı sağlar.

Immer'i Vue ile basit bir composable aracılığıyla birleştirebiliriz:

```js
import { produce } from 'immer'
import { shallowRef } from 'vue'

export function useImmer(baseState) {
  const state = shallowRef(baseState)
  const update = (updater) => {
    state.value = produce(state.value, updater)
  }

  return [state, update]
}
```

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp9VM1y0zAQfpVFlyYzjl2mnEwcCkwP5QBMy3CJcjDyxlEjSx79hHQyfhbegheAB2Mk2a5LoRfb+vbT7rerTz6Rt22bHhySnCwN07y1YNC6dkUlb1qlLZzAGbxuGtTQwVarBs7SjPv1GZUAVDIljYU1t9iYBFxblRav/WIDxbh3tvbkk38AgOVWYA6UfHUIv37+/qFRUpL00UpJzMFqhx7okv/u5AIhKts7IconKbalMDEHlZs5lVRunWSWKwlW1bUIMmdcVnicxwoT9bPQEBSroXZYrwN7k/oCUMCLJ2AoN6eyo3KZxYmufOWlxaYVpcWVZyydWMWsS8HhsNgqXVAyO8X+kqAfugR6bVzG6pT0/QFAzkRpTEHJqWdPg5dMcLYvKHnSJyWrB9qpLwhd16vJBI8Cs6BwmU1kU7k09l74z9h/GIzFo11UyJQu/WRzEFziwu60cvXu9TCIsI8kJJpq0ZRtemeUJDkJSWgfMJTkw7w91qD2CCU7a1uTZ5mT7b5OmWqiBS9fnqfn6UVWcWMjkgqsS3a/QNOkd+ZNoyonMI6mo7ILEjzNGpKT0eKtVpVjODp88PdIMLtSCPX9Brcj5+DwzA8Fj4EzWmu0/LfS4K0tLfbmihfFeASKScYJ8YEWnQgFzOKXnk+sGHKkh1I4z+jFzybocA/1vG/cvzRapyWsA29gbKA0sWScjjVMyS2v/zoeppqWC9SfWt/j42MKfXwImL+0yYCzHbL9P/A7c4yH+lmjQX3A8d5SYktdo43hq9uPeLST4HCYzwRv0CjhvMZIe+dkJbyJkkdqr8O5cll/MVdHi9IMTT3+61BycPj+mdYf5F6kr0aPdX8Ao9XL0g==)

### Durum Makineleri {#state-machines}

[Durum makinesi](https://en.wikipedia.org/wiki/Finite-state_machine), bir uygulamanın bulunabileceği tüm durumları ve bu durumlar arasındaki tüm olası geçişleri tanımlayan bir modeldir. Basit bileşenlerde durum makinesi (state machine) kullanmak gereksiz karmaşıklığa yol açabilir. Öte yandan durum makineleri, karmaşık durum akışlarını daha sağlam ve yönetilebilir kılmaya yardımcı olabilir.

[XState](https://xstate.js.org/), JavaScript'teki en popüler durum makinesi gerçeklemelerinden (implementation) biridir. Aşağıdaki composable, XState ile entegrasyonu sağlar:

```js
import { createMachine, interpret } from 'xstate'
import { shallowRef } from 'vue'

export function useMachine(options) {
  const machine = createMachine(options)
  const state = shallowRef(machine.initialState)
  const service = interpret(machine)
    .onTransition((newState) => (state.value = newState))
    .start()
  const send = (event) => service.send(event)

  return [state, send]
}
```

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp1U81unDAQfpWRL7DSFqqqUiXEJumhyqVVpDa3ugcKZtcJjC1syEqId8/YBu/uIRcEM9/P/DGz71pn0yhYwUpTD1JbMMKO+o6j7LUaLMwwGvGrqk8SBSzQDqqHJMv7EMleTMIRgGOt0Fj4a2xlxZ5EsPkHhytuOjucbApIrDoeO5HsfQCllVVHUYlVbeW0xr2OKcCzHCwkKQAK3fP56fHx5w/irSyqbfFMgA+h0cKBHZYey45jmYfeqWv6sKLXHbnTF0D5f7RWITzUnaxfD5y5ztIkSCY7zjwKYJ5DyVlf2fokTMrZ5sbZDu6Bs6e25QwK94b0svgKyjwYkEyZR2e2Z2H8n/pK04wV0oL8KEjWJwxncTicnb23C3F2slabIs9H1K/HrFZ9HrIPX7Mv37LPuTC5xEacSfa+V83YEW+bBfleFkuW8QbqQZDEuso9rcOKQQ/CxosIHnQLkWJOVdept9+ijSA6NEJwFGePaUekAdFwr65EaRcxu9BbOKq1JDqnmzIi9oL0RRDu4p1u/ayH9schrhlimGTtOLGnjeJRAJnC56FCQ3SFaYriLWjA4Q7SsPOp6kYnEXMbldKDTW/ssCFgKiaB1kusBWT+rkLYjQiAKhkHvP2j3IqWd5iMQ+M=)

### RxJS {#rxjs}

[RxJS](https://rxjs.dev/), asenkron olay akışlarıyla (event stream) çalışmaya yarayan bir kütüphanedir. [VueUse](https://vueuse.org/) kütüphanesi, RxJS akışlarını Vue'nun tepkisellik sistemine bağlamak için [`@vueuse/rxjs`](https://vueuse.org/rxjs/readme.html) ek paketini sunar.

## Sinyallerle Bağlantısı {#connection-to-signals}

Başka birçok framework, Vue'nun Composition API'sindeki ref'lere benzer tepkisellik yapı taşlarını (reactivity primitive) sinyal (signal) adıyla kullanıma sundu:

- [Solid Sinyalleri](https://docs.solidjs.com/concepts/reactivity)
- [Angular Sinyalleri](https://angular.dev/guide/signals)
- [Preact Sinyalleri](https://preactjs.com/guide/v10/signals/)
- [Qwik Sinyalleri](https://qwik.builder.io/docs/components/state/#usesignal)

Temelde sinyaller de Vue ref'leriyle aynı türden tepkisellik yapı taşlarıdır. Bir sinyal, değerine erişildiğinde bağımlılık takibi (dependency tracking) yapan, değeri değiştirildiğinde ise yan etkileri tetikleyen bir değer kapsayıcısıdır. Tepkisellik yapı taşlarına dayanan bu paradigma frontend dünyasında pek yeni sayılmaz. Kökeni on yılı aşkın süre önce ortaya çıkan [Knockout gözlemlenebilirleri](https://knockoutjs.com/documentation/observables.html) ve [Meteor Tracker](https://docs.meteor.com/api/tracker.html) gibi uygulamalara dayanır. Vue'nun Options API'si ve React için durum yönetimi kütüphanesi olan [MobX](https://mobx.js.org/) de aynı ilkelere dayanır, ancak yapı taşlarını nesne özelliklerinin arkasında gizler.

Sinyaller bugün genellikle belirli bir render modeliyle birlikte ele alınır. Bu modelde güncellemeler, tek tek bağımlılıklara yapılan abonelikler (fine-grained subscription) üzerinden gerçekleşir. Yine de bu tür abonelikler bir yapının sinyal sayılması için şart değildir. Vue, sanal DOM kullandığından şu anda [benzer optimizasyonları derleyiciler yardımıyla gerçekleştirir](/guide/extras/rendering-mechanism#compiler-informed-virtual-dom). Bunun yanında, Solid'den esinlenen ve [Vapor Mode](https://github.com/vuejs/core-vapor) adını verdiğimiz yeni bir derleme stratejisini de araştırıyoruz. Bu strateji sanal DOM'a dayanmaz ve Vue'nun yerleşik tepkisellik sisteminden daha çok yararlanır.

### API Tasarımında Ödünleşimler {#api-design-trade-offs}

Preact ve Qwik sinyallerinin tasarımı, Vue'nun [shallowRef](/api/reactivity-advanced#shallowref) API'sine çok benzer. Üçü de `.value` özelliği üzerinden değerin değiştirilebildiği bir arayüz sunar. Burada Solid ve Angular sinyallerine odaklanacağız.

#### Solid Sinyalleri {#solid-signals}

Solid'in `createSignal()` API'sinin tasarımı, okuma ve yazma işlemlerinin ayrılmasına ağırlık verir. Sinyaller, salt okunur bir getter ve ayrı bir setter olarak dışa açılır:

```js
const [count, setCount] = createSignal(0)

count() // değere erişir
setCount(1) // değeri günceller
```

`count` sinyalinin setter olmadan alt bileşenlere aktarılabildiğine dikkat edin. Böylece setter da açıkça dışa açılmadığı sürece durumun değiştirilemeyeceği garanti edilir. Bu güvencenin daha uzun bir söz dizimine değip değmeyeceği projenin gereksinimlerine ve kişisel tercihlere bağlı olabilir. Bu API tarzını tercih ederseniz benzerini Vue'da da yazabilirsiniz:

```js
import { shallowRef, triggerRef } from 'vue'

export function createSignal(value, options) {
  const r = shallowRef(value)
  const get = () => r.value
  const set = (v) => {
    r.value = typeof v === 'function' ? v(r.value) : v
    if (options?.equals === false) triggerRef(r)
  }
  return [get, set]
}
```

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNpdUk1TgzAQ/Ss7uQAjgr12oNXxH+ix9IAYaDQkMV/qMPx3N6G0Uy9Msu/tvn2PTORJqcI7SrakMp1myoKh1qldI9iopLYwQadpa+krG0TLYYZeyxGSojSSs/d7E8vFh0ka0YhOCmPh0EknbB4mPYfTEeqbIelD1oiqXPRQCS+WjoojAW8A1Wmzm1A39KYZzHNVYiUib85aKeCx46z7rBuySqQe6h14uINN1pDIBWACVUcqbGwtl17EqvIiR3LyzwcmcXFuTi3n8vuF9jlYzYaBajxfMsDcomv6E/m9E51luN2NV99yR3OQKkAmgykss+SkMZerxMLEZFZ4oBYJGAA600VEryAaD6CPaJwJKwnr9ldR2WMedV1Dsi6WwB58emZlsAV/zqmH9LzfvqBfruUmNvZ4QN7VearjenP4aHwmWsABt4x/+tiImcx/z27Jqw==)

#### Angular Sinyalleri {#angular-signals}

Angular'da bazı köklü değişiklikler yapılıyor. Angular, kirli denetimi (dirty-checking) bırakıyor ve kendi tepkisellik yapı taşını kullanıma sunuyor. Angular'ın sinyal API'si şöyle görünür:

```js
const count = signal(0)

count() // değere erişir
count.set(1) // yeni değeri atar
count.update((v) => v + 1) // önceki değere göre günceller
```

Bu API'nin benzerini de Vue'da yazabiliriz:

```js
import { shallowRef } from 'vue'

export function signal(initialValue) {
  const r = shallowRef(initialValue)
  const s = () => r.value
  s.set = (value) => {
    r.value = value
  }
  s.update = (updater) => {
    r.value = updater(r.value)
  }
  return s
}
```

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp9Uk2P0zAQ/SsjX7aBklL2ViUVH9oDHADtIk6RkDedpm4dO7LHoSjK7+EKv4H9Ych2k3a7q96see+N582bjr1rmrR1yBYss6URDYFFcs2yUKJutCHowIpKcTmFUteNI1xBD2uja7hKZ1xVTnLzKlLSrb0qVKFKrSxBqZ0iyA/yyetkAFba3UuEfGw4mSSQL6NgksALeJMUKpvFeZa+Y0ZYN5ITLgsFkG3myzv+i//7vYCuG3V9n80285Hx8GcnYMfp4W9gxV/PaPeOSCt4W0pR7vKChVapa1accNL6oVp4CfOkYIEPIFRpsEZFQT6L+ku9LJK3PugNWjzXZrPRHZuyJytlC3aMYsOl1D9vcX0SB7fw40k2rcOQBe6DdO1USUKrIQ2hBAkuv3PpMIHOTxTDMT6x8ZfHvCPLQg4xNJO2HvOQ9WYhh1DwWDegY7GPvLhgyCE+zDn5UJ4cKknUGSRnFNhC9c85G6+pQiI0j1yVkB93NBBOeh4OcPDSsykjW2q1FlW6tVqxBQvdfKp1IySaL43/1BZsEf/xWNjap1Aj43A61MsNlrtn6lu797WCffVnYVos2IgRNxVShG/uPuOeTsBar5zEi+AtWi2dnzHS3ju1kmhOeGHaj+GyhKq+2Zs9obKDKT+oZ/bT6Lt1+OGC9eO41+l10Pkt9v8B84Z6zw==)

Vue bileşenlerinde, Solid ve Angular'ın getter tabanlı API'leri Vue ref'lerine kıyasla şu ödünleşimleri getirir:

- `()`, `.value`'dan biraz daha kısadır, ancak değeri güncellemek daha uzun bir ifade gerektirir.
- Ref'ler otomatik olarak açılmaz. Değerlere erişmek için her zaman `()` gerekir. Böylece değerlere her yerde aynı biçimde erişirsiniz. Ayrıca ham sinyalleri bileşen prop'ları olarak alt bileşenlere aktarabilirsiniz.

Bu API tarzlarının size uygun olup olmadığı bir ölçüde kişisel tercihe bağlıdır. Buradaki amacımız, bu farklı API tasarımlarının temelindeki benzerliği ve aralarındaki ödünleşimleri göstermek. Vue'nun esnekliğini de göstermek istiyoruz. Vue sizi mevcut API'lerle sınırlamaz. Gerekirse daha özel ihtiyaçlarınıza uygun bir tepkisellik yapı taşı için kendi API'nizi oluşturabilirsiniz.
