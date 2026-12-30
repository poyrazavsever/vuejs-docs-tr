---
pageClass: api
---

# Yerleşik Bileşenler {#built-in-components}

:::info Kayıt ve Kullanım
Yerleşik bileşenleri kaydetmeden doğrudan şablonlarda kullanabilirsiniz. Tree-shaking sayesinde derlemeye yalnızca kullandığınız yerleşik bileşenler dahil edilir.

Bu bileşenleri [render fonksiyonlarında](/guide/extras/render-function) (render function) kullanmak için açıkça içe aktarmanız gerekir. Örneğin:

```js
import { h, Transition } from 'vue'

h(Transition, {
  /* prop'lar */
})
```

:::

## `<Transition>` {#transition}

**Tek** bir elemente veya bileşene animasyonlu geçiş efektleri sağlar.

- **Props**

  ```ts
  interface TransitionProps {
    /**
     * Geçişlerde kullanılan CSS sınıflarının adlarını otomatik olarak üretir.
     * Örneğin `name: 'fade'` ile `.fade-enter`, `.fade-enter-active`
     * gibi sınıf adları otomatik olarak oluşturulur.
     */
    name?: string
    /**
     * CSS geçiş sınıflarının uygulanıp uygulanmayacağı.
     * Varsayılan: true
     */
    css?: boolean
    /**
     * Geçişin bitiş zamanını belirlemek için beklenecek
     * geçiş olaylarının türünü belirtir.
     * Varsayılan olarak Vue, hangi türün daha uzun sürdüğünü
     * otomatik olarak algılar.
     */
    type?: 'transition' | 'animation'
    /**
     * Geçişin sürelerini açıkça belirtir.
     * Varsayılan davranış, kök geçiş elementindeki ilk
     * `transitionend` veya `animationend` olayını beklemektir.
     */
    duration?: number | { enter: number; leave: number }
    /**
     * Çıkış ve giriş geçişlerinin hangi sırayla gerçekleşeceğini belirler.
     * Varsayılan olarak iki geçiş aynı anda gerçekleşir.
     */
    mode?: 'in-out' | 'out-in' | 'default'
    /**
     * Geçişin ilk render'da uygulanıp uygulanmayacağı.
     * Varsayılan: false
     */
    appear?: boolean

    /**
     * Geçiş sınıflarını özelleştirmek için kullanılan prop'lar.
     * Şablonlarda kebab-case kullanın, ör. enter-from-class="xxx"
     */
    enterFromClass?: string
    enterActiveClass?: string
    enterToClass?: string
    appearFromClass?: string
    appearActiveClass?: string
    appearToClass?: string
    leaveFromClass?: string
    leaveActiveClass?: string
    leaveToClass?: string
  }
  ```

- **Olaylar**

  - `@before-enter`
  - `@before-leave`
  - `@enter`
  - `@leave`
  - `@appear`
  - `@after-enter`
  - `@after-leave`
  - `@after-appear`
  - `@enter-cancelled`
  - `@leave-cancelled` (yalnızca `v-show`)
  - `@appear-cancelled`

- **Örnek**

  Basit element:

  ```vue-html
  <Transition>
    <div v-if="ok">gösterilip gizlenen içerik</div>
  </Transition>
  ```

  `key` niteliğini değiştirerek geçişi zorunlu kılma:

  ```vue-html
  <Transition>
    <div :key="text">{{ text }}</div>
  </Transition>
  ```

  Dinamik bileşende geçiş modunu ayarlama ve ilk gösterimde animasyonu etkinleştirme:

  ```vue-html
  <Transition name="fade" mode="out-in" appear>
    <component :is="view"></component>
  </Transition>
  ```

  Geçiş olaylarını dinleme:

  ```vue-html
  <Transition @after-enter="onTransitionComplete">
    <div v-show="ok">gösterilip gizlenen içerik</div>
  </Transition>
  ```

- **Ayrıca bakınız** [Rehber - Transition](/guide/built-ins/transition)

## `<TransitionGroup>` {#transitiongroup}

Bir listedeki **birden fazla** elemente veya bileşene geçiş efektleri sağlar.

- **Props**

  `<TransitionGroup>`, `<Transition>` bileşeninin `mode` dışındaki tüm prop'larına ek olarak iki prop daha kabul eder:

  ```ts
  interface TransitionGroupProps extends Omit<TransitionProps, 'mode'> {
    /**
     * Belirtilmezse bileşen fragment olarak render edilir.
     */
    tag?: string
    /**
     * Hareket geçişleri sırasında uygulanan CSS sınıfını özelleştirir.
     * Şablonlarda kebab-case kullanın, ör. move-class="xxx"
     */
    moveClass?: string
  }
  ```

- **Olaylar**

  `<TransitionGroup>`, `<Transition>` ile aynı olayları emit eder.

- **Ayrıntılar**

  `<TransitionGroup>` varsayılan olarak sarmalayıcı bir DOM elementi render etmez, ancak `tag` prop'uyla bir sarmalayıcı tanımlanabilir.

  Animasyonların düzgün çalışması için `<transition-group>` içindeki her alt elemente [**benzersiz bir key verilmesi**](/guide/essentials/list#maintaining-state-with-key) gerektiğini unutmayın.

  `<TransitionGroup>`, CSS transform ile hareket geçişlerini (move transition) destekler. Bir güncellemeden sonra alt elementin ekrandaki konumu değişmişse Vue bu elemente hareket için bir CSS sınıfı uygular. Bu sınıfın adı `name` niteliğinden otomatik olarak üretilir veya `move-class` prop'uyla belirlenir. Hareket sınıfı uygulandığında CSS `transform` özelliğine geçiş uygulanabiliyorsa element, [FLIP tekniği](https://aerotwist.com/blog/flip-your-animations/) kullanılarak akıcı bir animasyonla yeni konumuna taşınır.

- **Örnek**

  ```vue-html
  <TransitionGroup tag="ul" name="slide">
    <li v-for="item in items" :key="item.id">
      {{ item.text }}
    </li>
  </TransitionGroup>
  ```

- **Ayrıca bakınız** [Rehber - TransitionGroup](/guide/built-ins/transition-group)

## `<KeepAlive>` {#keepalive}

Sarmaladığı bileşenler arasında dinamik olarak geçiş yapıldığında bu bileşenleri önbelleğe alır.

- **Props**

  ```ts
  interface KeepAliveProps {
    /**
     * Belirtilirse yalnızca adları `include` ile eşleşen
     * bileşenler önbelleğe alınır.
     */
    include?: MatchPattern
    /**
     * Adı `exclude` ile eşleşen hiçbir bileşen
     * önbelleğe alınmaz.
     */
    exclude?: MatchPattern
    /**
     * Önbelleğe alınacak en fazla bileşen örneği sayısı.
     */
    max?: number | string
  }

  type MatchPattern = string | RegExp | (string | RegExp)[]
  ```

- **Ayrıntılar**

  `<KeepAlive>`, dinamik bir bileşeni sardığında etkin olmayan bileşen örneklerini (instance) yok etmeden önbelleğe alır.

  `<KeepAlive>`'ın doğrudan alt bileşeni olarak aynı anda yalnızca bir etkin bileşen örneği bulunabilir.

  `<KeepAlive>` içindeki bir bileşen etkinleştirildiğinde `activated`, devre dışı bırakıldığında ise `deactivated` yaşam döngüsü kancası (lifecycle hook) çağrılır. Bu kancalar, bu durumlarda çağrılmayan `mounted` ve `unmounted` kancalarının yerini alır. Bu davranış hem `<KeepAlive>`'ın doğrudan alt bileşeni hem de onun altındaki tüm bileşenler için geçerlidir.

- **Örnek**

  Temel kullanım:

  ```vue-html
  <KeepAlive>
    <component :is="view"></component>
  </KeepAlive>
  ```

  `v-if` / `v-else` dallarıyla kullanıldığında aynı anda yalnızca bir bileşenin render edilmesi gerekir:

  ```vue-html
  <KeepAlive>
    <comp-a v-if="a > 1"></comp-a>
    <comp-b v-else></comp-b>
  </KeepAlive>
  ```

  `<Transition>` ile birlikte kullanım:

  ```vue-html
  <Transition>
    <KeepAlive>
      <component :is="view"></component>
    </KeepAlive>
  </Transition>
  ```

  `include` / `exclude` kullanımı:

  ```vue-html
  <!-- virgülle ayrılmış dize -->
  <KeepAlive include="a,b">
    <component :is="view"></component>
  </KeepAlive>

  <!-- düzenli ifade (`v-bind` kullanın) -->
  <KeepAlive :include="/a|b/">
    <component :is="view"></component>
  </KeepAlive>

  <!-- Dizi (`v-bind` kullanın) -->
  <KeepAlive :include="['a', 'b']">
    <component :is="view"></component>
  </KeepAlive>
  ```

  `max` ile kullanım:

  ```vue-html
  <KeepAlive :max="10">
    <component :is="view"></component>
  </KeepAlive>
  ```

- **Ayrıca bakınız** [Rehber - KeepAlive](/guide/built-ins/keep-alive)

## `<Teleport>` {#teleport}

Slot içeriğini DOM'un başka bir bölümüne render eder.

- **Props**

  ```ts
  interface TeleportProps {
    /**
     * Zorunlu. Hedef kapsayıcıyı belirtir.
     * Bir seçici veya gerçek bir element olabilir.
     */
    to: string | HTMLElement
    /**
     * `true` olduğunda içerik, hedef kapsayıcıya taşınmak
     * yerine ilk konumunda kalır.
     * Dinamik olarak değiştirilebilir.
     */
    disabled?: boolean
    /**
     * `true` olduğunda Teleport, hedefini çözümlemeden önce
     * uygulamanın diğer bölümlerinin mount edilmesini
     * bekler. (3.5+)
     */
    defer?: boolean
  }
  ```

- **Örnek**

  Hedef kapsayıcıyı belirtme:

  ```vue-html
  <Teleport to="#some-id" />
  <Teleport to=".some-class" />
  <Teleport to="[data-teleport]" />
  ```

  Koşullu olarak devre dışı bırakma:

  ```vue-html
  <Teleport to="#popup" :disabled="displayVideoInline">
    <video src="./my-movie.mp4">
  </Teleport>
  ```

  Hedef çözümlemesini erteleme <sup class="vt-badge" data-text="3.5+" />:

  ```vue-html
  <Teleport defer to="#late-div">...</Teleport>

  <!-- şablonun ilerleyen bir bölümünde -->
  <div id="late-div"></div>
  ```

- **Ayrıca bakınız** [Rehber - Teleport](/guide/built-ins/teleport)

## `<Suspense>` <sup class="vt-badge experimental" /> {#suspense}

Bileşen ağacında iç içe geçmiş asenkron bağımlılıkları yönetmek için kullanılır.

- **Props**

  ```ts
  interface SuspenseProps {
    timeout?: string | number
    suspensible?: boolean
  }
  ```

- **Olaylar**

  - `@resolve`
  - `@pending`
  - `@fallback`

- **Ayrıntılar**

  `<Suspense>` iki slot kabul eder: `#default` slot'u ve `#fallback` slot'u. Varsayılan slot'u bellekte render ederken yedek slot'un içeriğini gösterir.

  Varsayılan slot'u render ederken asenkron bağımlılıklarla karşılaşırsa bu slot'u göstermeden önce tüm bağımlılıkların çözümlenmesini bekler. Bu bağımlılıklar [asenkron bileşenler](/guide/components/async) (async component) ve [`async setup()`](/guide/built-ins/suspense#async-setup) kullanan bileşenlerdir.

  Suspense bileşeninde `suspensible` prop'unu etkinleştirdiğinizde tüm asenkron bağımlılıkları üst Suspense bileşeni yönetir. [Uygulama ayrıntılarına](https://github.com/vuejs/core/pull/6736) bakın.

- **Ayrıca bakınız** [Rehber - Suspense](/guide/built-ins/suspense)
