# Tepkisellik: Çekirdek {#reactivity-api-core}

:::info Ayrıca bakınız
Tepkisellik (reactivity) API'lerini daha iyi anlamak için rehberdeki şu bölümleri okumanız önerilir:

- [Tepkiselliğin Temelleri](/guide/essentials/reactivity-fundamentals) (API tercihini Composition API olarak ayarlayın)
- [Derinlemesine Tepkisellik](/guide/extras/reactivity-in-depth)
  :::

## ref() {#ref}

Bir iç değer alır ve tepkisel, değiştirilebilir bir ref nesnesi döndürür. Bu nesnenin, iç değeri gösteren `.value` adlı tek bir özelliği vardır.

- **Tür**

  ```ts
  function ref<T>(value: T): Ref<UnwrapRef<T>>

  interface Ref<T> {
    value: T
  }
  ```

- **Ayrıntılar**

  Ref nesnesi değiştirilebilir, yani `.value` özelliğine yeni değerler atayabilirsiniz. Aynı zamanda tepkiseldir, yani `.value` üzerindeki tüm okuma işlemleri takip edilir ve yazma işlemleri ilişkili etkileri tetikler.

  Bir ref'e nesne atarsanız bu nesne [reactive()](#reactive) ile derinlemesine tepkisel hâle getirilir. Nesnenin tüm düzeylerindeki ref'ler de otomatik olarak açılır.

  Derinlemesine dönüşümden kaçınmak için [`shallowRef()`](./reactivity-advanced#shallowref) kullanın.

- **Örnek**

  ```js
  const count = ref(0)
  console.log(count.value) // 0

  count.value = 1
  console.log(count.value) // 1
  ```

- **Ayrıca bakınız**
  - [Rehber - `ref()` ile Tepkiselliğin Temelleri](/guide/essentials/reactivity-fundamentals#ref)
  - [Rehber - `ref()`'e Tür Verme](/guide/typescript/composition-api#typing-ref) <sup class="vt-badge ts" />

## computed() {#computed}

Bir [getter fonksiyonu](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/get#description) alır ve getter'ın döndürdüğü değer için salt okunur, tepkisel bir [ref](#ref) nesnesi döndürür. Yazılabilir bir ref nesnesi oluşturmak için `get` ve `set` fonksiyonları olan bir nesne de alabilir.

- **Tür**

  ```ts
  // salt okunur
  function computed<T>(
    getter: (oldValue: T | undefined) => T,
    // aşağıdaki "Hesaplanan Özelliklerde Hata Ayıklama" linkine bakın
    debuggerOptions?: DebuggerOptions
  ): Readonly<Ref<Readonly<T>>>

  // yazılabilir
  function computed<T>(
    options: {
      get: (oldValue: T | undefined) => T
      set: (value: T) => void
    },
    debuggerOptions?: DebuggerOptions
  ): Ref<T>
  ```

- **Örnek**

  Salt okunur bir hesaplanan ref (computed ref) oluşturma:

  ```js
  const count = ref(1)
  const plusOne = computed(() => count.value + 1)

  console.log(plusOne.value) // 2

  plusOne.value++ // hata
  ```

  Yazılabilir bir hesaplanan ref oluşturma:

  ```js
  const count = ref(1)
  const plusOne = computed({
    get: () => count.value + 1,
    set: (val) => {
      count.value = val - 1
    }
  })

  plusOne.value = 1
  console.log(count.value) // 0
  ```

  Hata ayıklama:

  ```js
  const plusOne = computed(() => count.value + 1, {
    onTrack(e) {
      debugger
    },
    onTrigger(e) {
      debugger
    }
  })
  ```

- **Ayrıca bakınız**
  - [Rehber - Hesaplanan Özellikler](/guide/essentials/computed)
  - [Rehber - Hesaplanan Özelliklerde Hata Ayıklama](/guide/extras/reactivity-in-depth#computed-debugging)
  - [Rehber - `computed()`'a Tür Verme](/guide/typescript/composition-api#typing-computed) <sup class="vt-badge ts" />
  - [Rehber - Performans - Hesaplanan Özelliklerin Kararlılığı](/guide/best-practices/performance#computed-stability)

## reactive() {#reactive}

Nesnenin tepkisel bir proxy'sini döndürür.

- **Tür**

  ```ts
  function reactive<T extends object>(target: T): UnwrapNestedRefs<T>
  ```

- **Ayrıntılar**

  Tepkisel dönüşüm "derindir", yani iç içe tüm özellikleri etkiler. Tepkisel bir nesnede hangi düzeyde olursa olsun bir özelliğin değeri [ref](#ref) ise bu ref otomatik olarak açılır ve tepkisellik korunur.

  Ref'e tepkisel bir dizinin veya `Map` gibi native bir koleksiyon türünün öğesi olarak erişildiğinde ref'in otomatik olarak açılmadığını da unutmayın.

  Derinlemesine dönüşümden kaçınmak ve tepkiselliği yalnızca kök düzeyinde korumak için [shallowReactive()](./reactivity-advanced#shallowreactive) kullanın.

  Döndürülen nesne ve içindeki nesneler [ES Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy) ile sarmalanır ve özgün nesnelere eşit **değildir**. Yalnızca tepkisel proxy ile çalışmanız ve özgün nesneye bel bağlamaktan kaçınmanız önerilir.

- **Örnek**

  Tepkisel bir nesne oluşturma:

  ```js
  const obj = reactive({ count: 0 })
  obj.count++
  ```

  Ref'lerin otomatik olarak açılması:

  ```ts
  const count = ref(1)
  const obj = reactive({ count })

  // ref otomatik olarak açılır
  console.log(obj.count === count.value) // true

  // `obj.count` değerini günceller
  count.value++
  console.log(count.value) // 2
  console.log(obj.count) // 2

  // `count` ref'ini de günceller
  obj.count++
  console.log(obj.count) // 3
  console.log(count.value) // 3
  ```

  Dizi veya koleksiyon öğesi olarak erişildiğinde ref'lerin otomatik olarak **açılmadığına** dikkat edin:

  ```js
  const books = reactive([ref('Vue 3 Guide')])
  // burada .value gerekir
  console.log(books[0].value)

  const map = reactive(new Map([['count', ref(0)]]))
  // burada .value gerekir
  console.log(map.get('count').value)
  ```

  Bir `reactive` özelliğine [ref](#ref) atadığınızda bu ref de otomatik olarak açılır:

  ```ts
  const count = ref(1)
  const obj = reactive({})

  obj.count = count

  console.log(obj.count) // 1
  console.log(obj.count === count.value) // true
  ```

- **Ayrıca bakınız**
  - [Rehber - Tepkiselliğin Temelleri](/guide/essentials/reactivity-fundamentals)
  - [Rehber - `reactive()`'e Tür Verme](/guide/typescript/composition-api#typing-reactive) <sup class="vt-badge ts" />

## readonly() {#readonly}

Tepkisel bir nesne, düz bir nesne (plain object) veya bir [ref](#ref) alır ve aldığı değerin salt okunur bir proxy'sini döndürür.

- **Tür**

  ```ts
  function readonly<T extends object>(
    target: T
  ): DeepReadonly<UnwrapNestedRefs<T>>
  ```

- **Ayrıntılar**

  Salt okunur proxy tüm düzeylerde geçerlidir. İç içe özelliklere eriştiğinizde bunlar da salt okunurdur. Ref'leri `reactive()` ile aynı şekilde otomatik olarak açar, ancak açılan değerler de salt okunur hâle getirilir.

  Derinlemesine dönüşümden kaçınmak için [shallowReadonly()](./reactivity-advanced#shallowreadonly) kullanın.

- **Örnek**

  ```js
  const original = reactive({ count: 0 })

  const copy = readonly(original)

  watchEffect(() => {
    // tepkisellik takibi çalışır
    console.log(copy.count)
  })

  // özgüni değiştirmek, kopyaya bağlı izleyicileri tetikler
  original.count++

  // kopyayı değiştirme girişimi başarısız olur ve uyarı verir
  copy.count++ // uyarı!
  ```

## watchEffect() {#watcheffect}

Bir fonksiyonu, bağımlılıklarını tepkisel olarak takip ederek hemen çalıştırır ve bağımlılıklar her değiştiğinde yeniden çalıştırır.

- **Tür**

  ```ts
  function watchEffect(
    effect: (onCleanup: OnCleanup) => void,
    options?: WatchEffectOptions
  ): WatchHandle

  type OnCleanup = (cleanupFn: () => void) => void

  interface WatchEffectOptions {
    flush?: 'pre' | 'post' | 'sync' // varsayılan: 'pre'
    onTrack?: (event: DebuggerEvent) => void
    onTrigger?: (event: DebuggerEvent) => void
  }

  interface WatchHandle {
    (): void // çağrılabilir, `stop` ile aynıdır
    pause: () => void
    resume: () => void
    stop: () => void
  }
  ```

- **Ayrıntılar**

  İlk argüman, çalıştırılacak etki fonksiyonudur (effect function). Etki fonksiyonu, temizleme callback'i kaydetmek için kullanılabilen bir fonksiyon alır. Temizleme callback'i, etki yeniden çalıştırılmadan hemen önce çağrılır. Geçerliliğini yitiren yan etkileri (side effect) temizlemek için bu callback'i kullanabilirsiniz. Örneğin henüz yanıt gelmemiş bir asenkron isteği iptal edebilirsiniz (aşağıdaki örneğe bakın).

  İkinci argüman, etkinin çalışma zamanlamasını (flush timing) ayarlamak veya bağımlılıklarında hata ayıklamak için kullanılabilen isteğe bağlı bir seçenekler nesnesidir.

  İzleyiciler (watcher) varsayılan olarak bileşen render edilmeden hemen önce çalışır. `flush: 'post'` ayarını kullanırsanız izleyici bileşen render edildikten sonra çalışır. Daha fazla bilgi için [Callback'lerin Çalışma Zamanlaması](/guide/essentials/watchers#callback-flush-timing) bölümüne bakın. Nadir durumlarda, örneğin bir önbelleği geçersiz kılmak için, tepkisel bir bağımlılık değiştiğinde izleyiciyi anında tetiklemek gerekebilir. Bunu `flush: 'sync'` ile yapabilirsiniz. Ancak bu ayar dikkatli kullanılmalıdır, çünkü birden fazla özellik aynı anda güncelleniyorsa performans ve veri tutarlılığı sorunlarına yol açabilir.

  `watchEffect()`, bir tanıtıcı fonksiyon (handle function) döndürür. Bu fonksiyonu çağırarak etkinin yeniden çalışmasını önleyebilirsiniz.

- **Örnek**

  ```js
  const count = ref(0)

  watchEffect(() => console.log(count.value))
  // -> 0 yazdırır

  count.value++
  // -> 1 yazdırır
  ```

  İzleyiciyi durdurma:

  ```js
  const stop = watchEffect(() => {})

  // izleyiciye artık ihtiyaç kalmadığında:
  stop()
  ```

  İzleyiciyi duraklatma / sürdürme: <sup class="vt-badge" data-text="3.5+" />

  ```js
  const { stop, pause, resume } = watchEffect(() => {})

  // izleyiciyi geçici olarak duraklat
  pause()

  // daha sonra sürdür
  resume()

  // durdur
  stop()
  ```

  Yan etkileri temizleme:

  ```js
  watchEffect(async (onCleanup) => {
    const { response, cancel } = doAsyncWork(newId)
    // `id` değişirse `cancel` çağrılır. Önceki istek henüz
    // tamamlanmadıysa iptal edilir
    onCleanup(cancel)
    data.value = await response
  })
  ```

  3.5+ sürümlerinde yan etkileri temizleme:

  ```js
  import { onWatcherCleanup } from 'vue'

  watchEffect(async () => {
    const { response, cancel } = doAsyncWork(newId)
    // `id` değişirse `cancel` çağrılır. Önceki istek henüz
    // tamamlanmadıysa iptal edilir
    onWatcherCleanup(cancel)
    data.value = await response
  })
  ```

  Seçenekler:

  ```js
  watchEffect(() => {}, {
    flush: 'post',
    onTrack(e) {
      debugger
    },
    onTrigger(e) {
      debugger
    }
  })
  ```

- **Ayrıca bakınız**
  - [Rehber - İzleyiciler](/guide/essentials/watchers#watcheffect)
  - [Rehber - İzleyicilerde Hata Ayıklama](/guide/extras/reactivity-in-depth#watcher-debugging)

## watchPostEffect() {#watchposteffect}

`flush: 'post'` seçeneğiyle kullanılan [`watchEffect()`](#watcheffect) için takma addır (alias).

## watchSyncEffect() {#watchsynceffect}

`flush: 'sync'` seçeneğiyle kullanılan [`watchEffect()`](#watcheffect) için takma addır.

## watch() {#watch}

Bir veya daha fazla tepkisel veri kaynağını izler ve kaynaklar değiştiğinde bir callback fonksiyonu çağırır.

- **Tür**

  ```ts
  // tek bir kaynağı izleme
  function watch<T>(
    source: WatchSource<T>,
    callback: WatchCallback<T>,
    options?: WatchOptions
  ): WatchHandle

  // birden fazla kaynağı izleme
  function watch<T>(
    sources: WatchSource<T>[],
    callback: WatchCallback<T[]>,
    options?: WatchOptions
  ): WatchHandle

  type WatchCallback<T> = (
    value: T,
    oldValue: T,
    onCleanup: (cleanupFn: () => void) => void
  ) => void

  type WatchSource<T> =
    | Ref<T> // ref
    | (() => T) // getter
    | (T extends object ? T : never) // tepkisel nesne

  interface WatchOptions extends WatchEffectOptions {
    immediate?: boolean // varsayılan: false
    deep?: boolean | number // varsayılan: false
    flush?: 'pre' | 'post' | 'sync' // varsayılan: 'pre'
    onTrack?: (event: DebuggerEvent) => void
    onTrigger?: (event: DebuggerEvent) => void
    once?: boolean // varsayılan: false (3.4+)
  }

  interface WatchHandle {
    (): void // çağrılabilir, `stop` ile aynıdır
    pause: () => void
    resume: () => void
    stop: () => void
  }
  ```

  > Türler okunabilirlik için sadeleştirilmiştir.

- **Ayrıntılar**

  `watch()` varsayılan olarak tembel (lazy) çalışır. Yani callback yalnızca izlenen kaynak değiştiğinde çağrılır.

  İlk argüman, **izleme kaynağıdır** (watch source). Kaynak şunlardan biri olabilir:

  - Bir değer döndüren getter fonksiyonu
  - Bir ref
  - Tepkisel bir nesne
  - ...veya yukarıdakilerden oluşan bir dizi.

  İkinci argüman, kaynak değiştiğinde çağrılacak callback'tir. Callback üç argüman alır: yeni değer, eski değer ve yan etki temizleme callback'i kaydetmeye yarayan bir fonksiyon. Temizleme callback'i, etki yeniden çalıştırılmadan hemen önce çağrılır. Geçerliliğini yitiren yan etkileri temizlemek için bu callback'i kullanabilirsiniz. Örneğin henüz yanıt gelmemiş bir asenkron isteği iptal edebilirsiniz.

  Birden fazla kaynak izlenirken callback, kaynak dizisine karşılık gelen yeni ve eski değerleri içeren iki dizi alır.

  İsteğe bağlı üçüncü argüman, şu seçenekleri destekleyen bir seçenekler nesnesidir:

  - **`immediate`**: callback'i izleyici oluşturulur oluşturulmaz tetikler. İlk çağrıda eski değer `undefined` olur.
  - **`deep`**: kaynak bir nesneyse nesnenin derinlemesine taranmasını sağlar. Böylece iç içe özelliklerdeki değişiklikler de callback'i tetikler. 3.5+ sürümlerinde bu, en fazla kaç düzey derine inileceğini belirten bir sayı da olabilir. Bakınız: [Derin İzleyiciler](/guide/essentials/watchers#deep-watchers).
  - **`flush`**: callback'in çalışma zamanlamasını ayarlar. Bakınız: [Callback'lerin Çalışma Zamanlaması](/guide/essentials/watchers#callback-flush-timing) ve [`watchEffect()`](/api/reactivity-core#watcheffect).
  - **`onTrack / onTrigger`**: izleyicinin bağımlılıklarında hata ayıklamayı sağlar. Bakınız: [İzleyicilerde Hata Ayıklama](/guide/extras/reactivity-in-depth#watcher-debugging).
  - **`once`**: (3.4+) callback'i yalnızca bir kez çalıştırır. İzleyici, callback ilk kez çalıştıktan sonra otomatik olarak durdurulur.

  [`watchEffect()`](#watcheffect) ile karşılaştırıldığında `watch()` şunları yapmamızı sağlar:

  - Yan etkiyi kaynak değişene kadar ertelemek,
  - İzleyicinin yeniden çalışmasını hangi durum (state) değişikliklerinin tetikleyeceğini daha kesin olarak belirlemek,
  - İzlenen durumun hem önceki hem de şimdiki değerine erişmek.

- **Örnek**

  Bir getter'ı izleme:

  ```js
  const state = reactive({ count: 0 })
  watch(
    () => state.count,
    (count, prevCount) => {
      /* ... */
    }
  )
  ```

  Bir ref'i izleme:

  ```js
  const count = ref(0)
  watch(count, (count, prevCount) => {
    /* ... */
  })
  ```

  Birden fazla kaynak izlenirken callback, kaynak dizisine karşılık gelen yeni ve eski değerleri içeren diziler alır:

  ```js
  watch([fooRef, barRef], ([foo, bar], [prevFoo, prevBar]) => {
    /* ... */
  })
  ```

  Kaynak olarak getter kullanıldığında izleyici yalnızca getter'ın dönüş değeri değiştiyse çalışır. Callback'in iç içe özellikler değiştiğinde de çalışmasını istiyorsanız `{ deep: true }` ile izleyiciyi açıkça derin moda geçirmeniz gerekir. Derin modda, callback'i iç içe bir özellikteki değişiklik tetiklediyse yeni değer ile eski değerin aynı nesne olacağını unutmayın:

  ```js
  const state = reactive({ count: 0 })
  watch(
    () => state,
    (newValue, oldValue) => {
      // newValue === oldValue
    },
    { deep: true }
  )
  ```

  Tepkisel bir nesne doğrudan izlendiğinde izleyici otomatik olarak derin modda olur:

  ```js
  const state = reactive({ count: 0 })
  watch(state, () => {
    /* state içindeki özellikler değiştiğinde tetiklenir */
  })
  ```

  `watch()`, çalışma zamanlaması ve hata ayıklama için [`watchEffect()`](#watcheffect) ile aynı seçenekleri kullanır:

  ```js
  watch(source, callback, {
    flush: 'post',
    onTrack(e) {
      debugger
    },
    onTrigger(e) {
      debugger
    }
  })
  ```

  İzleyiciyi durdurma:

  ```js
  const stop = watch(source, callback)

  // izleyiciye artık ihtiyaç kalmadığında:
  stop()
  ```

  İzleyiciyi duraklatma / sürdürme: <sup class="vt-badge" data-text="3.5+" />

  ```js
  const { stop, pause, resume } = watch(() => {})

  // izleyiciyi geçici olarak duraklat
  pause()

  // daha sonra sürdür
  resume()

  // durdur
  stop()
  ```

  Yan etkileri temizleme:

  ```js
  watch(id, async (newId, oldId, onCleanup) => {
    const { response, cancel } = doAsyncWork(newId)
    // `id` değişirse `cancel` çağrılır. Önceki istek henüz
    // tamamlanmadıysa iptal edilir
    onCleanup(cancel)
    data.value = await response
  })
  ```

  3.5+ sürümlerinde yan etkileri temizleme:

  ```js
  import { onWatcherCleanup } from 'vue'

  watch(id, async (newId) => {
    const { response, cancel } = doAsyncWork(newId)
    onWatcherCleanup(cancel)
    data.value = await response
  })
  ```

- **Ayrıca bakınız**

  - [Rehber - İzleyiciler](/guide/essentials/watchers)
  - [Rehber - İzleyicilerde Hata Ayıklama](/guide/extras/reactivity-in-depth#watcher-debugging)

## onWatcherCleanup() <sup class="vt-badge" data-text="3.5+" /> {#onwatchercleanup}

Geçerli izleyici yeniden çalışmadan hemen önce çağrılacak bir temizleme fonksiyonu (cleanup function) kaydeder. Yalnızca bir `watchEffect` etki fonksiyonunun veya `watch` callback fonksiyonunun senkron çalışması sırasında çağrılabilir (yani asenkron bir fonksiyonda `await` deyiminden sonra çağrılamaz).

- **Tür**

  ```ts
  function onWatcherCleanup(
    cleanupFn: () => void,
    failSilently?: boolean
  ): void
  ```

- **Örnek**

  ```ts
  import { watch, onWatcherCleanup } from 'vue'

  watch(id, (newId) => {
    const { response, cancel } = doAsyncWork(newId)
    // `id` değişirse `cancel` çağrılır. Önceki istek henüz
    // tamamlanmadıysa iptal edilir
    onWatcherCleanup(cancel)
  })
  ```
