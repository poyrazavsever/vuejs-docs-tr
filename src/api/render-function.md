# Render Fonksiyonu {#render-function-apis}

## h() {#h}

Sanal DOM düğümleri (vnode) oluşturur.

- **Tür**

  ```ts
  // tam imza
  function h(
    type: string | Component,
    props?: object | null,
    children?: Children | Slot | Slots
  ): VNode

  // props verilmeden
  function h(type: string | Component, children?: Children | Slot): VNode

  type Children = string | number | boolean | VNode | null | Children[]

  type Slot = () => Children

  type Slots = { [name: string]: Slot }
  ```

  > Türler okunabilirlik için sadeleştirilmiştir.

- **Ayrıntılar**

  İlk argüman olarak native elementler için bir dize (string), Vue bileşenleri içinse bileşen tanımını verebilirsiniz. İkinci argüman aktarılacak prop'lar, üçüncü argüman ise alt düğümlerdir.

  Bir bileşen için sanal düğüm oluştururken alt düğümleri slot fonksiyonları olarak aktarmanız gerekir. Bileşen yalnızca varsayılan slot'u bekliyorsa tek bir slot fonksiyonu aktarabilirsiniz. Aksi hâlde slot'ları, slot fonksiyonlarından oluşan bir nesne olarak aktarmanız gerekir.

  Alt düğümleri bir slot nesnesi olarak vermiyorsanız kullanım kolaylığı için props argümanını atlayabilirsiniz.

- **Örnek**

  Native elementler oluşturma:

  ```js
  import { h } from 'vue'

  // type dışındaki tüm argümanlar isteğe bağlıdır
  h('div')
  h('div', { id: 'foo' })

  // props içinde hem nitelikler hem de özellikler kullanılabilir
  // Vue, atama için doğru yolu otomatik olarak seçer
  h('div', { class: 'bar', innerHTML: 'merhaba' })

  // class ve style, şablonlardaki gibi
  // nesne / dizi değerlerini destekler
  h('div', { class: [foo, { bar }], style: { color: 'red' } })

  // olay dinleyicileri onXxx biçiminde aktarılmalıdır
  h('div', { onClick: () => {} })

  // alt düğümler argümanı bir dize olabilir
  h('div', { id: 'foo' }, 'merhaba')

  // prop yoksa props argümanı atlanabilir
  h('div', 'merhaba')
  h('div', [h('span', 'merhaba')])

  // alt düğüm dizisi hem sanal düğümler hem de dizeler içerebilir
  h('div', ['merhaba', h('span', 'merhaba')])
  ```

  Bileşen oluşturma:

  ```js
  import Foo from './Foo.vue'

  // prop aktarma
  h(Foo, {
    // some-prop="merhaba" eş değeri
    someProp: 'merhaba',
    // @update="() => {}" eş değeri
    onUpdate: () => {}
  })

  // tek bir varsayılan slot aktarma
  h(Foo, () => 'varsayılan slot')

  // isimli slot'lar aktarma
  // slot nesnesinin prop olarak değerlendirilmemesi için
  // `null` vermeniz gerektiğine dikkat edin
  h(MyComponent, null, {
    default: () => 'varsayılan slot',
    foo: () => h('div', 'foo'),
    bar: () => [h('span', 'one'), h('span', 'two')]
  })
  ```

- **Ayrıca bakınız** [Rehber - Render Fonksiyonları ve JSX - Sanal Düğüm Oluşturma](/guide/extras/render-function#creating-vnodes)

## mergeProps() {#mergeprops}

Birden fazla prop nesnesini birleştirir. Bazı prop'lar için özel kurallar uygular.

- **Tür**

  ```ts
  function mergeProps(...args: object[]): object
  ```

- **Ayrıntılar**

  `mergeProps()` ile birden fazla prop nesnesini birleştirebilirsiniz. Fonksiyon şu prop'lar için özel kurallar uygular:

  - `class`
  - `style`
  - `onXxx` olay dinleyicileri: aynı ada sahip birden fazla dinleyici bir dizide birleştirilir.

  Değerleri birleştirmek yerine doğrudan üzerlerine yazmak istiyorsanız JavaScript'in nesne yayma (object spread) söz dizimini kullanabilirsiniz.

- **Örnek**

  ```js
  import { mergeProps } from 'vue'

  const one = {
    class: 'foo',
    onClick: handlerA
  }

  const two = {
    class: { bar: true },
    onClick: handlerB
  }

  const merged = mergeProps(one, two)
  /**
   {
     class: 'foo bar',
     onClick: [handlerA, handlerB]
   }
   */
  ```

## cloneVNode() {#clonevnode}

Bir sanal düğümü klonlar.

- **Tür**

  ```ts
  function cloneVNode(vnode: VNode, extraProps?: object): VNode
  ```

- **Ayrıntılar**

  Sanal düğümün bir kopyasını döndürür. İsterseniz özgün düğümün prop'larıyla birleştirilecek ek prop'lar verebilirsiniz.

  Sanal düğümleri oluşturulduktan sonra değişmez (immutable) kabul etmelisiniz. Mevcut bir sanal düğümün prop'larını değiştirmemelisiniz. Bunun yerine düğümü farklı veya ek prop'larla klonlayın.

  Sanal düğümlerin kendilerine özgü iç özellikleri vardır. Bu nedenle onları klonlamak, nesne yayma işlemi kadar basit değildir. `cloneVNode()` bu işlem için gereken adımların çoğunu sizin yerinize gerçekleştirir.

- **Örnek**

  ```js
  import { h, cloneVNode } from 'vue'

  const original = h('div')
  const cloned = cloneVNode(original, { id: 'foo' })
  ```

## isVNode() {#isvnode}

Bir değerin sanal düğüm olup olmadığını kontrol eder.

- **Tür**

  ```ts
  function isVNode(value: unknown): boolean
  ```

## resolveComponent() {#resolvecomponent}

Kayıtlı bir bileşeni adına göre elle çözümlemenizi sağlar.

- **Tür**

  ```ts
  function resolveComponent(name: string): Component | string
  ```

- **Ayrıntılar**

  **Not: Bileşeni doğrudan içe aktarabiliyorsanız buna ihtiyacınız yoktur.**

  Bileşeni doğru bileşen bağlamında çözümlemek için `resolveComponent()` fonksiyonunu<span class="composition-api"> `setup()` veya</span> render fonksiyonunun (render function) içinde çağırmanız gerekir.

  Bileşen bulunamazsa çalışma zamanında bir uyarı verilir ve fonksiyon bileşenin adını dize olarak döndürür.

- **Örnek**

  <div class="composition-api">

  ```js
  import { h, resolveComponent } from 'vue'

  export default {
    setup() {
      const ButtonCounter = resolveComponent('ButtonCounter')

      return () => {
        return h(ButtonCounter)
      }
    }
  }
  ```

  </div>
  <div class="options-api">

  ```js
  import { h, resolveComponent } from 'vue'

  export default {
    render() {
      const ButtonCounter = resolveComponent('ButtonCounter')
      return h(ButtonCounter)
    }
  }
  ```

  </div>

- **Ayrıca bakınız** [Rehber - Render Fonksiyonları ve JSX - Bileşenler](/guide/extras/render-function#components)

## resolveDirective() {#resolvedirective}

Kayıtlı bir yönergeyi (directive) adına göre elle çözümlemenizi sağlar.

- **Tür**

  ```ts
  function resolveDirective(name: string): Directive | undefined
  ```

- **Ayrıntılar**

  **Not: Yönergeyi doğrudan içe aktarabiliyorsanız buna ihtiyacınız yoktur.**

  Yönergeyi doğru bileşen bağlamında çözümlemek için `resolveDirective()` fonksiyonunu<span class="composition-api"> `setup()` veya</span> render fonksiyonunun içinde çağırmanız gerekir.

  Yönerge bulunamazsa çalışma zamanında bir uyarı verilir ve fonksiyon `undefined` döndürür.

- **Ayrıca bakınız** [Rehber - Render Fonksiyonları ve JSX - Özel Yönergeler](/guide/extras/render-function#custom-directives)

## withDirectives() {#withdirectives}

Sanal düğümlere özel yönergeler eklemenizi sağlar.

- **Tür**

  ```ts
  function withDirectives(
    vnode: VNode,
    directives: DirectiveArguments
  ): VNode

  // [Directive, value, argument, modifiers]
  type DirectiveArguments = Array<
    | [Directive]
    | [Directive, any]
    | [Directive, any, string]
    | [Directive, any, string, DirectiveModifiers]
  >
  ```

- **Ayrıntılar**

  Mevcut bir sanal düğümü özel yönergelerle sarmalar. İkinci argüman, özel yönergelerden oluşan bir dizidir. Her özel yönerge de `[Directive, value, argument, modifiers]` biçiminde bir diziyle temsil edilir. Dizinin sonundaki öğeler gerekmiyorsa atlanabilir.

- **Örnek**

  ```js
  import { h, withDirectives } from 'vue'

  // özel bir yönerge
  const pin = {
    mounted() {
      /* ... */
    },
    updated() {
      /* ... */
    }
  }

  // <div v-pin:top.animate="200"></div>
  const vnode = withDirectives(h('div'), [
    [pin, 200, 'top', { animate: true }]
  ])
  ```

- **Ayrıca bakınız** [Rehber - Render Fonksiyonları ve JSX - Özel Yönergeler](/guide/extras/render-function#custom-directives)

## withModifiers() {#withmodifiers}

Bir olay işleyicisi fonksiyonuna yerleşik [`v-on` değiştiricilerini](/guide/essentials/event-handling#event-modifiers) (modifier) eklemenizi sağlar.

- **Tür**

  ```ts
  function withModifiers(fn: Function, modifiers: ModifierGuardsKeys[]): Function
  ```

- **Örnek**

  ```js
  import { h, withModifiers } from 'vue'

  const vnode = h('button', {
    // v-on:click.stop.prevent eş değeri
    onClick: withModifiers(() => {
      // ...
    }, ['stop', 'prevent'])
  })
  ```

- **Ayrıca bakınız** [Rehber - Render Fonksiyonları ve JSX - Olay Değiştiricileri](/guide/extras/render-function#event-modifiers)
