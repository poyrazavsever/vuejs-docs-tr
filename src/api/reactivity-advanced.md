# Tepkisellik: İleri Düzey {#reactivity-api-advanced}

## shallowRef() {#shallowref}

[`ref()`](./reactivity-core#ref) fonksiyonunun sığ sürümüdür.

- **Tür**

  ```ts
  function shallowRef<T>(value: T): ShallowRef<T>

  interface ShallowRef<T> {
    value: T
  }
  ```

- **Ayrıntılar**

  `ref()`'ten farklı olarak sığ bir ref'in (shallow ref) içindeki değer olduğu gibi saklanır ve dışa açılır. Bu değer derinlemesine tepkisel hâle getirilmez. Yalnızca `.value` erişimi tepkiseldir.

  `shallowRef()` genellikle büyük veri yapılarında performansı iyileştirmek veya harici durum yönetimi (state management) sistemleriyle bütünleşmek için kullanılır.

- **Örnek**

  ```js
  const state = shallowRef({ count: 1 })

  // değişikliği TETİKLEMEZ
  state.value.count = 2

  // değişikliği tetikler
  state.value = { count: 2 }
  ```

- **Ayrıca bakınız**
  - [Rehber - Büyük Değişmez Yapılar için Tepkisellik Maliyetini Azaltma](/guide/best-practices/performance#reduce-reactivity-overhead-for-large-immutable-structures)
  - [Rehber - Harici Durum Sistemleriyle Entegrasyon](/guide/extras/reactivity-in-depth#integration-with-external-state-systems)

## triggerRef() {#triggerref}

[Sığ bir ref'e](#shallowref) bağlı etkileri zorla tetikler. Genellikle sığ bir ref'in iç değerinde derin değişiklikler yapıldıktan sonra kullanılır.

- **Tür**

  ```ts
  function triggerRef(ref: ShallowRef): void
  ```

- **Örnek**

  ```js
  const shallow = shallowRef({
    greet: 'Hello, world'
  })

  // İlk çalışmada bir kez "Hello, world" yazdırır
  watchEffect(() => {
    console.log(shallow.value.greet)
  })

  // Ref sığ olduğu için bu değişiklik etkiyi tetiklemez
  shallow.value.greet = 'Hello, universe'

  // "Hello, universe" yazdırır
  triggerRef(shallow)
  ```

## customRef() {#customref}

Bağımlılık takibini (dependency tracking) ve güncellemelerin tetiklenmesini doğrudan denetleyebildiğiniz özel bir ref oluşturur.

- **Tür**

  ```ts
  function customRef<T>(factory: CustomRefFactory<T>): Ref<T>

  type CustomRefFactory<T> = (
    track: () => void,
    trigger: () => void
  ) => {
    get: () => T
    set: (value: T) => void
  }
  ```

- **Ayrıntılar**

  `customRef()`, bir fabrika fonksiyonu bekler. Bu fonksiyon `track` ve `trigger` fonksiyonlarını argüman olarak alır ve `get` ile `set` metotlarına sahip bir nesne döndürmelidir.

  Genel olarak `track()` fonksiyonu `get()` içinde, `trigger()` fonksiyonu ise `set()` içinde çağrılmalıdır. Ancak bunların ne zaman çağrılacağı, hatta çağrılıp çağrılmayacağı tamamen sizin denetiminizdedir.

- **Örnek**

  Değeri yalnızca son set çağrısının üzerinden belirli bir süre geçtikten sonra güncelleyen debounce edilmiş bir ref oluşturma:

  ```js
  import { customRef } from 'vue'

  export function useDebouncedRef(value, delay = 200) {
    let timeout
    return customRef((track, trigger) => {
      return {
        get() {
          track()
          return value
        },
        set(newValue) {
          clearTimeout(timeout)
          timeout = setTimeout(() => {
            value = newValue
            trigger()
          }, delay)
        }
      }
    })
  }
  ```

  Bileşende kullanımı:

  ```vue
  <script setup>
  import { useDebouncedRef } from './debouncedRef'
  const text = useDebouncedRef('hello')
  </script>

  <template>
    <input v-model="text" />
  </template>
  ```

  [Playground'da Deneyin](https://play.vuejs.org/#eNplUkFugzAQ/MqKC1SiIekxIpEq9QVV1BMXCguhBdsyaxqE/PcuGAhNfYGd3Z0ZDwzeq1K7zqB39OI205UiaJGMOieiapTUBAOYFt/wUxqRYf6OBVgotGzA30X5Bt59tX4iMilaAsIbwelxMfCvWNfSD+Gw3++fEhFHTpLFuCBsVJ0ScgUQjw6Az+VatY5PiroHo3IeaeHANlkrh7Qg1NBL43cILUmlMAfqVSXK40QUOSYmHAZHZO0KVkIZgu65kTnWp8Qb+4kHEXfjaDXkhd7DTTmuNZ7MsGyzDYbz5CgSgbdppOBFqqT4l0eX1gZDYOm057heOBQYRl81coZVg9LQWGr+IlrchYKAdJp9h0C6KkvUT3A6u8V1dq4ASqRgZnVnWg04/QWYNyYzC2rD5Y3/hkDgz8fY/cOT1ZjqizMZzGY3rDPC12KGZYyd3J26M8ny1KKx7c3X25q1c1wrZN3L9LCMWs/+AmeG6xI=)

  :::warning Dikkatli kullanın
  customRef kullanırken getter'ın döndürdüğü değere dikkat edin. Bu, özellikle getter her çalıştığında yeni bir nesne oluşturuluyorsa önemlidir. Böyle bir customRef prop olarak verildiğinde bu durum, üst ve alt bileşen arasındaki ilişkiyi etkiler.

  Üst bileşenin render fonksiyonu (render function), başka bir tepkisel durumdaki (state) değişikliklerle tetiklenebilir. Üst bileşen yeniden render edilirken customRef'in değeri tekrar değerlendirilir ve alt bileşene prop olarak yeni bir nesne verilir. Alt bileşende bu prop son değeriyle karşılaştırılır. İkisi farklı olduğu için customRef'in tepkisel bağımlılıkları alt bileşende tetiklenir. Üst bileşendeki tepkisel bağımlılıklar ise çalışmaz, çünkü customRef'in setter'ı çağrılmamış, dolayısıyla bağımlılıkları da tetiklenmemiştir.

  [Playground'da Görün](https://play.vuejs.org/#eNqFVEtP3DAQ/itTS9Vm1ZCt1J6WBZUiDvTQIsoNcwiOkzU4tmU7+9Aq/71jO1mCWuhlN/PyfPP45kAujCk2HSdLsnLMCuPBcd+Zc6pEa7T1cADWOa/bW17nYMPPtvRsDT3UVrcww+DZ0flStybpKSkWQQqPU0IVVUwr58FYvdvDWXgpu6ek1pqSHL0fS0vJw/z0xbN1jUPHY/Ys87Zkzzl4K5qG2zmcnUN2oAqg4T6bQ/wENKNXNk+CxWKsSlmLTSk7XlhedYxnWclYDiK+MkQCoK4wnVtnIiBJuuEJNA2qPof7hzkEoc8DXgg9yzYTBBFgNr4xyY4FbaK2p6qfI0iqFgtgulOe27HyQRy69Dk1JXY9C03JIeQ6wg4xWvJCqFpnlNytOcyC2wzYulQNr0Ao+Mhw0KnTTEttl/CIaIJiMz8NGBHFtYetVrPwa58/IL48Zag4N0ssquNYLYBoW16J0vOkC3VQtVqk7cG9QcHz1kj0QAlgVYkNMFk6d0bJ1pbGYKUkmtD42HmvFfi94WhOEiXwjUnBnlEz9OLTJwy5qCo44D4O7en71SIFjI/F9VuG4jEy/GHQKq5hQrJAKOc4uNVighBF5/cygS0GgOMoK+HQb7+EWvLdMM7weVIJy5kXWi0Rj+xaNRhLKRp1IvB9hxYegA6WJ1xkUe9PcF4e9a+suA3YwYiC5MQ79KlFUzw5rZCZEUtoRWuE5PaXCXmxtuWIkpJSSr39EXXHQcWYNWfP/9A/uV3QUXJjueN2E1ZhtPnSIqGS+er3T77D76Ox1VUn0fsd4y3HfewCxuT2vVMVwp74RbTX8WQI1dy5qx12xI1Fpa1K5AreeEHCCN8q/QXul+LrSC3s4nh93jltkVPDIYt5KJkcIKStCReo4rVQ/CZI6dyEzToCCJu7hAtry/1QH/qXncQB400KJwqPxZHxEyona0xS/E3rt1m9Ld1rZl+uhaxecRtP3EjtgddCyimtXyj9H/Ii3eId7uOGTkyk/wOEbQ9h)

  :::

## shallowReactive() {#shallowreactive}

[`reactive()`](./reactivity-core#reactive) fonksiyonunun sığ sürümüdür.

- **Tür**

  ```ts
  function shallowReactive<T extends object>(target: T): T
  ```

- **Ayrıntılar**

  `reactive()`'in aksine derin dönüşüm yapılmaz: sığ tepkisel bir nesnede yalnızca kök düzeyindeki özellikler tepkiseldir. Özellik değerleri olduğu gibi saklanır ve dışa açılır. Bu, değeri ref olan özelliklerin otomatik olarak **açılmayacağı** anlamına da gelir.

  :::warning Dikkatli kullanın
  Sığ veri yapılarını yalnızca bileşenin kök düzeyindeki durum için kullanmalısınız. Bu yapıları derinlemesine tepkisel bir nesnenin içine yerleştirmekten kaçının. Aksi hâlde ağaçta tepkisellik (reactivity) tutarsız hâle gelir. Bu da ağacı anlamayı ve hataları ayıklamayı zorlaştırabilir.
  :::

- **Örnek**

  ```js
  const state = shallowReactive({
    foo: 1,
    nested: {
      bar: 2
    }
  })

  // state'in kendi özelliklerini değiştirmek tepkiseldir
  state.foo++

  // ...ancak iç içe nesneleri dönüştürmez
  isReactive(state.nested) // false

  // tepkisel DEĞİLDİR
  state.nested.bar++
  ```

## shallowReadonly() {#shallowreadonly}

[`readonly()`](./reactivity-core#readonly) fonksiyonunun sığ sürümüdür.

- **Tür**

  ```ts
  function shallowReadonly<T extends object>(target: T): Readonly<T>
  ```

- **Ayrıntılar**

  `readonly()`'nin aksine derin dönüşüm yapılmaz: yalnızca kök düzeyindeki özellikler salt okunur hâle getirilir. Özellik değerleri olduğu gibi saklanır ve dışa açılır. Bu, değeri ref olan özelliklerin otomatik olarak **açılmayacağı** anlamına da gelir.

  :::warning Dikkatli kullanın
  Sığ veri yapılarını yalnızca bileşenin kök düzeyindeki durum için kullanmalısınız. Bu yapıları derinlemesine tepkisel bir nesnenin içine yerleştirmekten kaçının. Aksi hâlde ağaçta tepkisellik tutarsız hâle gelir. Bu da ağacı anlamayı ve hataları ayıklamayı zorlaştırabilir.
  :::

- **Örnek**

  ```js
  const state = shallowReadonly({
    foo: 1,
    nested: {
      bar: 2
    }
  })

  // state'in kendi özelliklerini değiştiremezsiniz
  state.foo++

  // ...ancak iç içe nesnelerin özelliklerini değiştirebilirsiniz
  isReadonly(state.nested) // false

  // çalışır
  state.nested.bar++
  ```

## toRaw() {#toraw}

Vue'nun oluşturduğu bir proxy'nin ham, orijinal nesnesini döndürür.

- **Tür**

  ```ts
  function toRaw<T>(proxy: T): T
  ```

- **Ayrıntılar**

  `toRaw()`, [`reactive()`](./reactivity-core#reactive), [`readonly()`](./reactivity-core#readonly), [`shallowReactive()`](#shallowreactive) veya [`shallowReadonly()`](#shallowreadonly) ile oluşturulan proxy'lerden orijinal nesneyi döndürebilir.

  Bu fonksiyon, gerektiğinde proxy'yi atlamanızı sağlar. Böylece proxy erişimi ve takip maliyetine katlanmadan geçici olarak okuma yapabilir veya değişiklikleri tetiklemeden yazabilirsiniz. Orijinal nesneye kalıcı bir referans tutmanız **önerilmez**. Dikkatli kullanın.

- **Örnek**

  ```js
  const foo = {}
  const reactiveFoo = reactive(foo)

  console.log(toRaw(reactiveFoo) === foo) // true
  ```

## markRaw() {#markraw}

Bir nesneyi, hiçbir zaman proxy'ye dönüştürülmeyecek şekilde işaretler. Nesnenin kendisini döndürür.

- **Tür**

  ```ts
  function markRaw<T extends object>(value: T): T
  ```

- **Örnek**

  ```js
  const foo = markRaw({})
  console.log(isReactive(reactive(foo))) // false

  // başka tepkisel nesnelerin içine yerleştirildiğinde de çalışır
  const bar = reactive({ foo })
  console.log(isReactive(bar.foo)) // false
  ```

  :::warning Dikkatli kullanın
  `markRaw()` ve `shallowReactive()` gibi sığ API'lerle, seçtiğiniz nesneler için Vue'nun varsayılan olarak uyguladığı derinlemesine tepkisel veya salt okunur hâle getirme işlemini devre dışı bırakabilirsiniz. Böylece durum grafına (state graph) proxy'ye dönüştürülmemiş ham nesneler ekleyebilirsiniz. Bu API'leri çeşitli nedenlerle kullanabilirsiniz:

  - Bazı değerler tepkisel hâle getirilmemelidir. Üçüncü taraflara ait karmaşık bir sınıfın örneği (instance) veya bir Vue bileşenini temsil eden nesne buna örnektir.

  - Proxy dönüşümünü atlamak, değişmez veri kaynaklarına sahip büyük listeleri render ederken performansı artırabilir.

  Bu API'ler ileri düzey kabul edilir çünkü dönüşüm yalnızca kök düzeyinde devre dışı kalır. İç içe geçmiş, işaretlenmemiş bir ham nesneyi tepkisel bir nesnenin bir özelliğine atarsanız bu özelliği yeniden okuduğunuzda ham nesnenin proxy'ye dönüştürülmüş sürümünü alırsınız. Bu durum **nesne kimliğiyle ilgili riskler (identity hazard)** doğurabilir. Yani nesne kimliğine (object identity) dayanan bir işlemde aynı nesnenin hem ham hem de proxy'ye dönüştürülmüş sürümünü kullanabilirsiniz:

  ```js
  const foo = markRaw({
    nested: {}
  })

  const bar = reactive({
    // `foo` ham olarak işaretlenmiş olsa da foo.nested işaretlenmemiştir.
    nested: foo.nested
  })

  console.log(foo.nested === bar.nested) // false
  ```

  Nesne kimliğiyle ilgili bu sorunlara nadiren rastlanır. Ancak bu API'leri doğru kullanmak ve söz konusu risklerden güvenle kaçınmak için tepkisellik sisteminin nasıl çalıştığını iyi anlamanız gerekir.

  :::

## effectScope() {#effectscope}

İçinde oluşturulan tepkisel etkileri, yani hesaplanan özellikleri (computed property) ve izleyicileri (watcher) yakalayabilen bir etki kapsamı nesnesi oluşturur. Böylece bu etkiler birlikte sonlandırılabilir. Bu API'nin ayrıntılı kullanım senaryoları için ilgili [RFC](https://github.com/vuejs/rfcs/blob/master/active-rfcs/0041-reactivity-effect-scope.md) belgesine başvurun.

- **Tür**

  ```ts
  function effectScope(detached?: boolean): EffectScope

  interface EffectScope {
    run<T>(fn: () => T): T | undefined // kapsam etkin değilse undefined
    stop(): void
  }
  ```

- **Örnek**

  ```js
  const scope = effectScope()

  scope.run(() => {
    const doubled = computed(() => counter.value * 2)

    watch(doubled, () => console.log(doubled.value))

    watchEffect(() => console.log('Count: ', doubled.value))
  })

  // kapsamdaki tüm etkileri sonlandırmak için
  scope.stop()
  ```

## getCurrentScope() {#getcurrentscope}

Varsa o anda etkin olan [etki kapsamını](#effectscope) döndürür.

- **Tür**

  ```ts
  function getCurrentScope(): EffectScope | undefined
  ```

## onScopeDispose() {#onscopedispose}

O anda etkin olan [etki kapsamına](#effectscope) bir sonlandırma callback'i kaydeder. Callback, ilişkili etki kapsamı durdurulduğunda çağrılır.

Her Vue bileşeninin `setup()` fonksiyonu da bir etki kapsamı içinde çağrılır. Bu nedenle yeniden kullanılabilir composable fonksiyonlarda `onUnmounted` yerine bileşene bağımlı olmayan bu metodu kullanabilirsiniz.

Bu fonksiyon etkin bir etki kapsamı olmadan çağrılırsa uyarı verilir. 3.5+ sürümlerinde ikinci argüman olarak `true` vererek bu uyarıyı gizleyebilirsiniz.

- **Tür**

  ```ts
  function onScopeDispose(fn: () => void, failSilently?: boolean): void
  ```
