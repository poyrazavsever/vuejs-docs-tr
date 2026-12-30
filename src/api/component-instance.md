# Bileşen Örneği {#component-instance}

:::info
Bu sayfada bileşenin herkese açık örneği (instance) olan `this` üzerinden erişebileceğiniz yerleşik özellikler ve metotlar açıklanır.

Bu sayfada listelenen tüm özellikler salt okunurdur (`$data` içindeki iç içe özellikler hariç).
:::

## $data {#data}

[`data`](./options-state#data) seçeneğinden döndürülen ve bileşenin tepkisel hâle getirdiği nesne. Bileşen örneği, veri nesnesindeki özelliklere erişim için proxy görevi görür.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $data: object
  }
  ```

## $props {#props}

Bileşenin güncel ve çözümlenmiş prop'larını temsil eden nesne.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $props: object
  }
  ```

- **Ayrıntılar**

  Yalnızca [`props`](./options-state#props) seçeneğiyle tanımlanan prop'ları içerir. Bileşen örneği, prop nesnesindeki özelliklere erişim için proxy görevi görür.

## $el {#el}

Bileşen örneğinin yönettiği kök DOM düğümü.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $el: any
  }
  ```

- **Ayrıntılar**

  `$el`, bileşen [mount edilene](./options-lifecycle#mounted) kadar `undefined` olur.

  - Tek kök elementi olan bileşenlerde `$el` bu elementi işaret eder.
  - Kökü metin olan bileşenlerde `$el` metin düğümünü işaret eder.
  - Birden fazla kök düğümü olan bileşenlerde `$el`, Vue'nun bileşenin DOM'daki konumunu takip etmek için kullandığı yer tutucu DOM düğümüdür. Bu düğüm normalde bir metin düğümüdür. Sunucu tarafında render etme (SSR) sonrasında hydration modunda ise bir yorum düğümüdür.

  :::tip
  Tutarlılık için elementlere doğrudan erişirken `$el` yerine [şablon ref'lerini](/guide/essentials/template-refs) (template ref) kullanmanız önerilir.
  :::

## $options {#options}

Geçerli bileşen örneğini oluşturmak için kullanılan çözümlenmiş bileşen seçenekleri.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $options: ComponentOptions
  }
  ```

- **Ayrıntılar**

  `$options` nesnesi, geçerli bileşenin çözümlenmiş seçeneklerini sunar ve şu olası kaynakların birleştirilmesiyle oluşur:

  - Global mixin'ler
  - Bileşenin `extends` ile genişlettiği temel bileşen
  - Bileşen mixin'leri

  Genellikle özel bileşen seçeneklerini desteklemek için kullanılır:

  ```js
  const app = createApp({
    customOption: 'foo',
    created() {
      console.log(this.$options.customOption) // => 'foo'
    }
  })
  ```

- **Ayrıca bakınız** [`app.config.optionMergeStrategies`](/api/application#app-config-optionmergestrategies)

## $parent {#parent}

Varsa geçerli örneğin üst örneği. Kök örnek için bu değer `null` olur.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $parent: ComponentPublicInstance | null
  }
  ```

## $root {#root}

Geçerli bileşen ağacının kök bileşen örneği. Geçerli örneğin üst örneği yoksa bu değer örneğin kendisidir.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $root: ComponentPublicInstance
  }
  ```

## $slots {#slots}

Üst bileşenin aktardığı [slot'ları](/guide/components/slots) temsil eden nesne.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $slots: { [name: string]: Slot }
  }

  type Slot = (...args: any[]) => VNode[]
  ```

- **Ayrıntılar**

  Genellikle [render fonksiyonlarını](/guide/extras/render-function) (render function) elle yazarken kullanılır, ancak bir slot'un var olup olmadığını anlamak için de kullanılabilir.

  `this.$slots` nesnesinde her slot'un adı bir anahtardır. Bu anahtarın değeri, bir vnode dizisi döndüren fonksiyondur. Varsayılan slot'a `this.$slots.default` ile erişirsiniz.

  Bir [kapsamlı slot](/guide/components/slots#scoped-slots) (scoped slot), fonksiyonuna aktarılan argümanları slot prop'ları olarak kullanabilir.

- **Ayrıca bakınız** [Render Fonksiyonları ve JSX - Slot'ları Render Etme](/guide/extras/render-function#rendering-slots)

## $refs {#refs}

[Şablon ref'leri](/guide/essentials/template-refs) aracılığıyla kaydedilen DOM elementlerini ve bileşen örneklerini içeren nesne.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $refs: { [name: string]: Element | ComponentPublicInstance | null }
  }
  ```

- **Ayrıca bakınız**

  - [Şablon Ref'leri](/guide/essentials/template-refs)
  - [Özel Nitelikler - ref](./built-in-special-attributes.md#ref)

## $attrs {#attrs}

Bileşenin aktarılan niteliklerini (fallthrough attribute) içeren nesne.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $attrs: object
  }
  ```

- **Ayrıntılar**

  [Aktarılan nitelikler](/guide/components/attrs), üst bileşenin aktardığı ancak alt bileşenin prop veya emit edeceği olay olarak tanımlamadığı nitelikler ve olay işleyicileridir.

  Varsayılan olarak, bileşenin tek bir kök elementi varsa Vue `$attrs` içindeki her şeyi otomatik olarak bu elemente aktarır. Bileşenin birden fazla kök düğümü varsa bu davranış devre dışı kalır. Bu davranışı [`inheritAttrs`](./options-misc#inheritattrs) seçeneğiyle kendiniz de devre dışı bırakabilirsiniz.

- **Ayrıca bakınız**

  - [Aktarılan Nitelikler](/guide/components/attrs)

## $watch() {#watch}

İzleyici (watcher) oluşturmak için buyurgan (imperative) API.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $watch(
      source: string | (() => any),
      callback: WatchCallback,
      options?: WatchOptions
    ): StopHandle
  }

  type WatchCallback<T> = (
    value: T,
    oldValue: T,
    onCleanup: (cleanupFn: () => void) => void
  ) => void

  interface WatchOptions {
    immediate?: boolean // varsayılan: false
    deep?: boolean // varsayılan: false
    flush?: 'pre' | 'post' | 'sync' // varsayılan: 'pre'
    onTrack?: (event: DebuggerEvent) => void
    onTrigger?: (event: DebuggerEvent) => void
  }

  type StopHandle = () => void
  ```

- **Ayrıntılar**

  İlk argüman izlenecek kaynaktır. Bu kaynak, bir bileşen özelliğinin adını veya noktalarla ayrılmış basit bir yolu belirten bir dize ya da bir [getter fonksiyonu](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get#description) olabilir.

  İkinci argüman callback fonksiyonudur. Callback, izlenen kaynağın yeni ve eski değerini alır.

  - **`immediate`**: callback'i izleyici oluşturulur oluşturulmaz tetikler. İlk çağrıda eski değer `undefined` olur.
  - **`deep`**: kaynak bir nesneyse nesnenin derinlemesine taranmasını sağlar. Böylece iç içe özellikler değiştiğinde de callback tetiklenir. Bakınız: [Derin İzleyiciler](/guide/essentials/watchers#deep-watchers).
  - **`flush`**: callback'in çalışma zamanlamasını ayarlar. Bakınız: [Callback'lerin Çalışma Zamanlaması](/guide/essentials/watchers#callback-flush-timing) ve [`watchEffect()`](/api/reactivity-core#watcheffect).
  - **`onTrack / onTrigger`**: izleyicinin bağımlılıklarında hata ayıklamayı sağlar. Bakınız: [İzleyicilerde Hata Ayıklama](/guide/extras/reactivity-in-depth#watcher-debugging).

- **Örnek**

  Bir özelliği adıyla izleme:

  ```js
  this.$watch('a', (newVal, oldVal) => {})
  ```

  Noktalarla ayrılmış bir yolu izleme:

  ```js
  this.$watch('a.b', (newVal, oldVal) => {})
  ```

  Daha karmaşık ifadeler için getter kullanma:

  ```js
  this.$watch(
    // `this.a + this.b` ifadesinin sonucu her
    // değiştiğinde işleyici çağrılır.
    // Bu, hesaplanan bir özelliği (computed property)
    // tanımlamadan izlemeye benzer.
    () => this.a + this.b,
    (newVal, oldVal) => {}
  )
  ```

  İzleyiciyi durdurma:

  ```js
  const unwatch = this.$watch('a', cb)

  // daha sonra...
  unwatch()
  ```

- **Ayrıca bakınız**
  - [Seçenekler - `watch`](/api/options-state#watch)
  - [Rehber - İzleyiciler](/guide/essentials/watchers)

## $emit() {#emit}

Geçerli örnekte özel bir olay tetikler. Ek argümanlar dinleyicinin callback fonksiyonuna aktarılır.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $emit(event: string, ...args: any[]): void
  }
  ```

- **Örnek**

  ```js
  export default {
    created() {
      // yalnızca olay
      this.$emit('foo')
      // ek argümanlarla
      this.$emit('bar', 1, 2, 3)
    }
  }
  ```

- **Ayrıca bakınız**

  - [Bileşen Olayları](/guide/components/events)
  - [`emits` seçeneği](./options-state#emits)

## $forceUpdate() {#forceupdate}

Bileşen örneğini yeniden render etmeye zorlar.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $forceUpdate(): void
  }
  ```

- **Ayrıntılar**

  Vue'nun tepkisellik (reactivity) sistemi tamamen otomatik çalıştığından bu metoda nadiren ihtiyaç duymanız beklenir. Bu metot yalnızca gelişmiş tepkisellik API'leriyle bileşen durumunu (state) açıkça tepkisel olmayacak şekilde oluşturduğunuzda gerekebilir.

## $nextTick() {#nexttick}

Global [`nextTick()`](./general#nexttick) fonksiyonunun örneğe bağlı sürümü.

- **Tür**

  ```ts
  interface ComponentPublicInstance {
    $nextTick(callback?: (this: ComponentPublicInstance) => void): Promise<void>
  }
  ```

- **Ayrıntılar**

  `nextTick()` fonksiyonunun global sürümünden tek farkı, `this.$nextTick()` metoduna aktarılan callback'in `this` bağlamının geçerli bileşen örneğine bağlanmasıdır.

- **Ayrıca bakınız** [`nextTick()`](./general#nexttick)
