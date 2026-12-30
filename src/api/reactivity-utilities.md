# Tepkisellik API'si: Yardımcılar {#reactivity-api-utilities}

## isRef() {#isref}

Bir değerin ref nesnesi olup olmadığını kontrol eder.

- **Tür**

  ```ts
  function isRef<T>(r: Ref<T> | unknown): r is Ref<T>
  ```

  Dönüş türünün bir [tür yüklemi](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates) (type predicate) olduğuna dikkat edin. Yani `isRef`, tür koruyucusu (type guard) olarak kullanılabilir:

  ```ts
  let foo: unknown
  if (isRef(foo)) {
    // foo'nun türü Ref<unknown> olarak daraltılır
    foo.value
  }
  ```

## unref() {#unref}

Argüman bir ref ise iç değerini, değilse argümanın kendisini döndürür. `val = isRef(val) ? val.value : val` ifadesinin kısa yoludur.

- **Tür**

  ```ts
  function unref<T>(ref: T | Ref<T>): T
  ```

- **Örnek**

  ```ts
  function useFoo(x: number | Ref<number>) {
    const unwrapped = unref(x)
    // unwrapped artık kesinlikle number türündedir
  }
  ```

## toRef() {#toref}

Değerleri / ref'leri / getter'ları ref'lere normalleştirmek için kullanılabilir (3.3+).

Kaynak tepkisel nesnedeki bir özellik için ref oluşturmak amacıyla da kullanılabilir. Oluşturulan ref, kaynak özelliğiyle eşitlenir: kaynak özelliği değiştirmek ref'i günceller, ref'i değiştirmek de kaynak özelliği günceller.

- **Tür**

  ```ts
  // normalleştirme imzası (3.3+)
  function toRef<T>(
    value: T
  ): T extends () => infer R
    ? Readonly<Ref<R>>
    : T extends Ref
    ? T
    : Ref<UnwrapRef<T>>

  // nesne özelliği imzası
  function toRef<T extends object, K extends keyof T>(
    object: T,
    key: K,
    defaultValue?: T[K]
  ): ToRef<T[K]>

  type ToRef<T> = T extends Ref ? T : Ref<T>
  ```

- **Örnek**

  Normalleştirme imzası (3.3+):

  ```js
  // mevcut ref'leri olduğu gibi döndürür
  toRef(existingRef)

  // .value erişiminde getter'ı çağıran salt okunur bir ref oluşturur
  toRef(() => props.foo)

  // fonksiyon olmayan değerlerden normal ref'ler oluşturur
  // ref(1) ile eşdeğerdir
  toRef(1)
  ```

  Nesne özelliği imzası:

  ```js
  const state = reactive({
    foo: 1,
    bar: 2
  })

  // orijinal özellikle eşitlenen çift yönlü bir ref
  const fooRef = toRef(state, 'foo')

  // ref'i değiştirmek orijinali günceller
  fooRef.value++
  console.log(state.foo) // 2

  // orijinali değiştirmek de ref'i günceller
  state.foo++
  console.log(fooRef.value) // 3
  ```

  Bunun şu örnekten farklı olduğuna dikkat edin:

  ```js
  const fooRef = ref(state.foo)
  ```

  Yukarıdaki ref, `state.foo` ile **eşitlenmez** çünkü `ref()` düz bir sayı değeri alır.

  `toRef()`, bir prop'un ref'ini bir composable fonksiyona geçirmek istediğinizde kullanışlıdır:

  ```vue
  <script setup>
  import { toRef } from 'vue'

  const props = defineProps(/* ... */)

  // `props.foo` değerini bir ref'e dönüştür, ardından
  // bir composable'a geçir
  useSomeFeature(toRef(props, 'foo'))

  // getter söz dizimi, 3.3+ sürümlerinde önerilir
  useSomeFeature(toRef(() => props.foo))
  </script>
  ```

  `toRef` bileşen prop'larıyla kullanıldığında, prop'ları değiştirmeye ilişkin olağan kısıtlamalar geçerliliğini korur. Ref'e yeni bir değer atamaya çalışmak, prop'u doğrudan değiştirmeye çalışmakla eşdeğerdir ve buna izin verilmez. Bu durumda `toRef` yerine `get` ve `set` ile [`computed`](./reactivity-core#computed) kullanmayı düşünebilirsiniz. Daha fazla bilgi için [bileşenlerde `v-model` kullanma](/guide/components/v-model) rehberine bakın.

  Nesne özelliği imzası kullanıldığında `toRef()`, kaynak özellik o anda mevcut olmasa bile kullanılabilir bir ref döndürür. Bu, [`toRefs`](#torefs) fonksiyonunun kapsamadığı isteğe bağlı özelliklerle çalışmayı mümkün kılar.

## toValue() {#tovalue}

- Yalnızca 3.3+ sürümlerinde desteklenir

Değerleri / ref'leri / getter'ları değerlere normalleştirir. [unref()](#unref) fonksiyonuna benzer ancak getter'ları da normalleştirir. Argüman bir getter ise çağrılır ve dönüş değeri döndürülür.

[Composable'larda](/guide/reusability/composables.html) değer, ref veya getter olabilen bir argümanı normalleştirmek için kullanılabilir.

- **Tür**

  ```ts
  function toValue<T>(source: T | Ref<T> | (() => T)): T
  ```

- **Örnek**

  ```js
  toValue(1) //       --> 1
  toValue(ref(1)) //  --> 1
  toValue(() => 1) // --> 1
  ```

  Composable'lardaki argümanları normalleştirme:

  ```ts
  import type { MaybeRefOrGetter } from 'vue'

  function useFeature(id: MaybeRefOrGetter<number>) {
    watch(() => toValue(id), id => {
      // id değişikliklerine tepki ver
    })
  }

  // bu composable aşağıdakilerin hepsini destekler:
  useFeature(1)
  useFeature(ref(1))
  useFeature(() => 1)
  ```

## toRefs() {#torefs}

Tepkisel bir nesneyi düz bir nesneye dönüştürür. Ortaya çıkan nesnenin her özelliği, orijinal nesnedeki karşılık gelen özelliğe işaret eden bir ref'tir. Her bir ref [`toRef()`](#toref) ile oluşturulur.

- **Tür**

  ```ts
  function toRefs<T extends object>(
    object: T
  ): {
    [K in keyof T]: ToRef<T[K]>
  }

  type ToRef = T extends Ref ? T : Ref<T>
  ```

- **Örnek**

  ```js
  const state = reactive({
    foo: 1,
    bar: 2
  })

  const stateAsRefs = toRefs(state)
  /*
  stateAsRefs'in türü: {
    foo: Ref<number>,
    bar: Ref<number>
  }
  */

  // Ref ile orijinal özellik birbirine "bağlıdır"
  state.foo++
  console.log(stateAsRefs.foo.value) // 2

  stateAsRefs.foo.value++
  console.log(state.foo) // 3
  ```

  `toRefs`, bir composable fonksiyondan tepkisel bir nesne döndürürken kullanışlıdır. Böylece bunu kullanan bileşen, döndürülen nesnede tepkiselliği (reactivity) kaybetmeden yapı bozumu (destructure) veya yayma (spread) kullanabilir:

  ```js
  function useFeatureX() {
    const state = reactive({
      foo: 1,
      bar: 2
    })

    // ...state üzerinde çalışan mantık

    // döndürürken ref'lere dönüştür
    return toRefs(state)
  }

  // tepkiselliği kaybetmeden yapı bozumu kullanılabilir
  const { foo, bar } = useFeatureX()
  ```

  `toRefs`, yalnızca çağrıldığı anda kaynak nesnede numaralandırılabilir (enumerable) olan özellikler için ref üretir. Henüz mevcut olmayabilecek bir özellik için ref oluşturmak istiyorsanız bunun yerine [`toRef`](#toref) kullanın.

## isProxy() {#isproxy}

Bir nesnenin [`reactive()`](./reactivity-core#reactive), [`readonly()`](./reactivity-core#readonly), [`shallowReactive()`](./reactivity-advanced#shallowreactive) veya [`shallowReadonly()`](./reactivity-advanced#shallowreadonly) ile oluşturulmuş bir proxy olup olmadığını kontrol eder.

- **Tür**

  ```ts
  function isProxy(value: any): boolean
  ```

## isReactive() {#isreactive}

Bir nesnenin [`reactive()`](./reactivity-core#reactive) veya [`shallowReactive()`](./reactivity-advanced#shallowreactive) ile oluşturulmuş bir proxy olup olmadığını kontrol eder.

- **Tür**

  ```ts
  function isReactive(value: unknown): boolean
  ```

## isReadonly() {#isreadonly}

Verilen değerin salt okunur bir nesne olup olmadığını kontrol eder. Salt okunur bir nesnenin özellikleri değişebilir ancak bu nesne üzerinden onlara doğrudan atama yapılamaz.

[`readonly()`](./reactivity-core#readonly) ve [`shallowReadonly()`](./reactivity-advanced#shallowreadonly) ile oluşturulan proxy'lerin ikisi de salt okunur kabul edilir. `set` fonksiyonu olmayan bir [`computed()`](./reactivity-core#computed) ref'i de salt okunur kabul edilir.

- **Tür**

  ```ts
  function isReadonly(value: unknown): boolean
  ```

## isShallow() {#isshallow}

Bir nesnenin [`shallowRef`](./reactivity-advanced#shallowref), [`shallowReactive()`](./reactivity-advanced#shallowreactive) veya [`shallowReadonly()`](./reactivity-advanced#shallowreadonly) ile oluşturulmuş bir proxy olup olmadığını kontrol eder.

- **Tür**

  ```ts
  function isShallow(value: unknown): boolean
  ```
