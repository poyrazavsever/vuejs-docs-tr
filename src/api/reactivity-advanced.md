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
  const text = useDebouncedRef('merhaba')
  </script>

  <template>
    <input v-model="text" />
  </template>
  ```

  [Playground'da Deneyin](https://play.vuejs.org/#eNplUEuu2zAMvMpAG9uAm/h1GcQGWvQERdGVN4rDpGps2pCo9OUZPlT23TUHK/yN+6oNxSFnOGSrPjXN5upJ7dTeFdY0AkfimyxnUzW1FbTwjr7QofZc0PErndDhZOsKwWZ7XMGbny7IuajZCYReBel7YhhUZH/ogw5ivCRJEuW8345Ds5xz3gtVTamFspyBfTME4LNHRWI4hjNvuOm3St8edxwed6sv8rhfRDNe4DSbG8HVbDXOf35zQWVJbOxuUNs2s2rbjv66bgENN15w/VDVRyrTXPX1XGGb9Q4XVypW7xZWO7VcqfBO6mp9n6unoN+LXoeWk+dCTM3/neWqS08xjlTqG1J8TJIIbe+rJIGYimovfWpJvOXnoDAUq4tLDLHmfCYbIc1G4tI7ZcCZJIyeKTBQw+gJTIzBzIx28fxzJCHTr+999R+doiRtv40mw8nsSnVCkPYKc1u4djq+YSxSzDPWtWm9tdluOtcCdeNnCF2Uc6e6v36M8HI=)

  :::warning Dikkatli kullanın
  customRef kullanırken getter'ın döndürdüğü değere dikkat edin. Bu, özellikle getter her çalıştığında yeni bir nesne oluşturuluyorsa önemlidir. Böyle bir customRef prop olarak aktarıldığında bu durum, üst ve alt bileşen arasındaki ilişkiyi etkiler.

  Üst bileşenin render fonksiyonu (render function), başka bir tepkisel durumdaki (state) değişikliklerle tetiklenebilir. Üst bileşen yeniden render edilirken customRef'in değeri tekrar değerlendirilir ve alt bileşene prop olarak yeni bir nesne aktarılır. Alt bileşende bu prop son değeriyle karşılaştırılır. İkisi farklı olduğu için customRef'in tepkisel bağımlılıkları alt bileşende tetiklenir. Üst bileşendeki tepkisel bağımlılıklar ise çalışmaz, çünkü customRef'in setter'ı çağrılmamış, dolayısıyla bağımlılıkları da tetiklenmemiştir.

  [Playground'da Görün](https://play.vuejs.org/#eNqFVM1u4zYQfpUpgYVlrCIVaE+KbTQNctge2sV2b2EODDW2GVMkQVKKDUPnPkaOPe8zbPa9ihElx9kW6YXS/HDmm+F8c2RXzhVdi6xiiyC9chECxtatuFGNsz7CEWQbom0+4ToHT8ejiHILPay9bWDWtTg7OV/bxiU9Z0VJEgXnjBtupDUhgvN2f4AlRcpuOVtby1kOnN0Lz9nd/PLFswmbAMuX7FkWvZC7HKJXmw36OSxXkB25AdhgzOYw/AIMXtk8CR5j603KWnRCt1h4rFuJWSakzEENUcabAELKwrVhmylCknRjCCHlqOpzuL2bAwl9TniBepZ1ZwgGgNkU4yw7LKEbtD03/XxOt8sSpG1NRD9VPopjl35MTRm6nlFTcqBcJ9h0x2oslFnbjLPPW4QZuc1AboXZYA3KwDt55VzqtLTa+gruNT1MDt38kjCWJXyI8GjNjE6/+4GbPk8ZakRXQfQt5iSqpsFaiYhJR3VwsyjT9KwI6iJi47SIuCL/Ra06kFqEsOTs0Qvn0HO2Sq1Z3LcxWgPx4HDJWZI4g1+kVnK3JLRDL96/52x1s9MIx+OpP32/KNONKdowfxVVv+SMPpytFsMcJihlrboVENwziNwsQjzohLYYEU5vWavgtDhUsNa4H9+Tfi9q5VFGZU0F0uq2MaNRaLUxFypiEyqQSEBHy0MbolofLqQ1EU18Ze2HFg4oWM5ikNas1aZ4CNawig1YqBeNUxr9H47yBs6qCSVnQmv7+NugO73UcGeLcvcf+oewJx1nHz0G9B3NwmSLwm8wJvPNn7/jPp4ZG1u3Gt80fsJgdUsYk9uvrak1PXr+Cu2HYWcos/kcbvYRTZiKSmOV2EXeXYvXb5T+Aven4ueJWyxn0/p5Y7cNpOqnjTWsqstXu8rRCqpxrQx+JCntG5qsEwAa3QquvBeHsb4a16LVsYIs7ajbu/mJ8mdcTtYhSfFvXn9H63fyeqt0Derr38rUJ4rX+Pykvj1F9YrbHuuJ2mUJX/8S+vnLt6fnL35k9Quj/4e7x2Naw33/HWdY/w/vLBQ0)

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

Vue'nun oluşturduğu bir proxy'nin ham, özgün nesnesini döndürür.

- **Tür**

  ```ts
  function toRaw<T>(proxy: T): T
  ```

- **Ayrıntılar**

  `toRaw()`, [`reactive()`](./reactivity-core#reactive), [`readonly()`](./reactivity-core#readonly), [`shallowReactive()`](#shallowreactive) veya [`shallowReadonly()`](#shallowreadonly) ile oluşturulan proxy'lerden özgün nesneyi döndürebilir.

  Bu fonksiyon, gerektiğinde proxy'yi atlamanızı sağlar. Böylece proxy erişimi ve takip maliyetine katlanmadan geçici olarak okuma yapabilir veya değişiklikleri tetiklemeden yazabilirsiniz. Özgün nesneye kalıcı bir referans tutmanız **önerilmez**. Dikkatli kullanın.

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

Bu fonksiyon etkin bir etki kapsamı olmadan çağrılırsa uyarı verilir. 3.5+ sürümlerinde ikinci argüman olarak `true` aktararak bu uyarıyı gizleyebilirsiniz.

- **Tür**

  ```ts
  function onScopeDispose(fn: () => void, failSilently?: boolean): void
  ```
