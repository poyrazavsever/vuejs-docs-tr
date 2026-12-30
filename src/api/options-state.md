# Seçenekler: Durum {#options-state}

## data {#data}

Bileşen örneğinin (instance) başlangıçtaki tepkisel durumunu (state) döndüren fonksiyon.

- **Tür**

  ```ts
  interface ComponentOptions {
    data?(
      this: ComponentPublicInstance,
      vm: ComponentPublicInstance
    ): object
  }
  ```

- **Ayrıntılar**

  Fonksiyonun düz bir JavaScript nesnesi (plain object) döndürmesi beklenir. Vue bu nesneyi tepkisel hâle getirir. Örnek oluşturulduktan sonra tepkisel veri nesnesine `this.$data` üzerinden erişilebilir. Bileşen örneği, veri nesnesindeki tüm özellikler için proxy görevi de görür. Bu nedenle `this.a`, `this.$data.a` ile eş değerdir.

  Döndürülen veri nesnesinde tüm üst düzey veri özelliklerinin yer alması gerekir. `this.$data` nesnesine yeni özellikler eklemek mümkündür ancak **önerilmez**. Bir özelliğin istenen değeri henüz hazır değilse Vue'nun bu özelliğin varlığını algılayabilmesi için yer tutucu (placeholder) olarak `undefined` veya `null` gibi boş bir değer eklenmelidir.

  Bileşen örneği, `_` veya `$` ile başlayan özellikler için proxy görevi **görmez**. Bu özellikler Vue'nun dahili özellikleri ve API metotlarıyla çakışabilir. Bunlara `this.$data._property` biçiminde erişmeniz gerekir.

  Tarayıcı API'si nesneleri ve prototip özellikleri gibi kendi durumunu yöneten nesneler döndürmek **önerilmez**. Döndürülen nesne ideal olarak yalnızca bileşenin durumunu temsil eden düz bir nesne olmalıdır.

- **Örnek**

  ```js
  export default {
    data() {
      return { a: 1 }
    },
    created() {
      console.log(this.a) // 1
      console.log(this.$data) // { a: 1 }
    }
  }
  ```

  `data` özelliğinde ok fonksiyonu kullanırsanız `this` bileşen örneğini işaret etmez. Yine de bileşen örneğine fonksiyonun ilk argümanı üzerinden erişebilirsiniz:

  ```js
  data: (vm) => ({ a: vm.myProp })
  ```

- **Ayrıca bakınız** [Derinlemesine Tepkisellik](/guide/extras/reactivity-in-depth)

## props {#props}

Bir bileşenin prop'larını tanımlar.

- **Tür**

  ```ts
  interface ComponentOptions {
    props?: ArrayPropsOptions | ObjectPropsOptions
  }

  type ArrayPropsOptions = string[]

  type ObjectPropsOptions = { [key: string]: Prop }

  type Prop<T = any> = PropOptions<T> | PropType<T> | null

  interface PropOptions<T> {
    type?: PropType<T>
    required?: boolean
    default?: T | ((rawProps: object) => T)
    validator?: (value: unknown, rawProps: object) => boolean
  }

  type PropType<T> = { new (): T } | { new (): T }[]
  ```

  > Türler okunabilirlik için sadeleştirilmiştir.

- **Ayrıntılar**

  Vue'da tüm bileşen prop'larının açıkça tanımlanması gerekir. Bileşen prop'ları iki biçimde tanımlanabilir:

  - Dizelerden (string) oluşan bir diziyle basit tanımlama
  - Nesneyle tam tanımlama. Nesnedeki her özelliğin anahtarı prop'un adı, değeri ise prop'un türünü belirten bir yapıcı fonksiyon (constructor function) veya gelişmiş seçeneklerdir.

  Nesne tabanlı söz diziminde her prop için ayrıca şu seçenekler tanımlanabilir:

  - **`type`**: `String`, `Number`, `Boolean`, `Array`, `Object`, `Date`, `Function`, `Symbol` yerleşik yapıcı fonksiyonlarından biri, herhangi bir özel yapıcı fonksiyon veya bunlardan oluşan bir dizi olabilir. Vue, geliştirme modunda prop değerinin tanımlanan türle eşleşip eşleşmediğini denetler ve eşleşmiyorsa uyarı verir. Daha fazla ayrıntı için [Prop Doğrulama](/guide/components/props#prop-validation) bölümüne bakın.

    Ayrıca bir prop'un `Boolean` türünde olması, hem geliştirme hem de üretim ortamında prop değerinin nasıl dönüştürüleceğini etkiler. Daha fazla ayrıntı için [Boolean Dönüştürme](/guide/components/props#boolean-casting) bölümüne bakın.

  - **`default`**: Üst bileşen prop'u aktarmadığında veya prop'un değeri `undefined` olduğunda kullanılacak varsayılan değeri belirtir. Varsayılan değer bir nesne veya diziyse bu değerin bir fabrika fonksiyonuyla döndürülmesi gerekir. Fabrika fonksiyonu, argüman olarak ham props nesnesini de alır.

  - **`required`**: Prop'un zorunlu olup olmadığını belirtir. Üretim dışındaki ortamlarda bu seçenek doğru değerliyse ve prop aktarılmamışsa konsolda uyarı gösterilir.

  - **`validator`**: Argüman olarak prop değerini ve props nesnesini alan özel doğrulama fonksiyonu. Geliştirme modunda bu fonksiyonun döndürdüğü sonuç yanlış değerliyse (yani doğrulama başarısız olursa) konsolda uyarı gösterilir.

- **Örnek**

  Basit tanımlama:

  ```js
  export default {
    props: ['size', 'myMessage']
  }
  ```

  Doğrulamalar içeren nesne tanımı:

  ```js
  export default {
    props: {
      // tür denetimi
      height: Number,
      // tür denetimi ve diğer doğrulamalar
      age: {
        type: Number,
        default: 0,
        required: true,
        validator: (value) => {
          return value >= 0
        }
      }
    }
  }
  ```

- **Ayrıca bakınız**
  - [Rehber - Props](/guide/components/props)
  - [Rehber - Bileşen Prop'larına Tür Verme](/guide/typescript/options-api#typing-component-props) <sup class="vt-badge ts" />

## computed {#computed}

Bileşen örneği üzerinden erişilebilecek hesaplanan özellikleri (computed property) tanımlar.

- **Tür**

  ```ts
  interface ComponentOptions {
    computed?: {
      [key: string]: ComputedGetter<any> | WritableComputedOptions<any>
    }
  }

  type ComputedGetter<T> = (
    this: ComponentPublicInstance,
    vm: ComponentPublicInstance,
    previous?: T
  ) => T

  type ComputedSetter<T> = (
    this: ComponentPublicInstance,
    value: T
  ) => void

  type WritableComputedOptions<T> = {
    get: ComputedGetter<T>
    set: ComputedSetter<T>
  }
  ```

- **Ayrıntılar**

  Bu seçenek bir nesne kabul eder. Nesnedeki anahtar hesaplanan özelliğin adıdır. Değer ise hesaplanan özelliğin getter'ı ya da yazılabilir hesaplanan özellikler için `get` ve `set` metotlarını içeren bir nesnedir.

  Tüm getter ve setter'ların `this` bağlamı otomatik olarak bileşen örneğine bağlanır.

  Hesaplanan özellikte ok fonksiyonu kullanırsanız `this` bileşen örneğini işaret etmez. Yine de bileşen örneğine fonksiyonun ilk argümanı üzerinden erişebilirsiniz:

  ```js
  export default {
    computed: {
      aDouble: (vm) => vm.a * 2
    }
  }
  ```

- **Örnek**

  ```js
  export default {
    data() {
      return { a: 1 }
    },
    computed: {
      // salt okunur
      aDouble() {
        return this.a * 2
      },
      // yazılabilir
      aPlus: {
        get() {
          return this.a + 1
        },
        set(v) {
          this.a = v - 1
        }
      }
    },
    created() {
      console.log(this.aDouble) // => 2
      console.log(this.aPlus) // => 2

      this.aPlus = 3
      console.log(this.a) // => 2
      console.log(this.aDouble) // => 4
    }
  }
  ```

- **Ayrıca bakınız**
  - [Rehber - Hesaplanan Özellikler](/guide/essentials/computed)
  - [Rehber - Hesaplanan Özelliklere Tür Verme](/guide/typescript/options-api#typing-computed-properties) <sup class="vt-badge ts" />

## methods {#methods}

Bileşen örneğine eklenecek metotları tanımlar.

- **Tür**

  ```ts
  interface ComponentOptions {
    methods?: {
      [key: string]: (this: ComponentPublicInstance, ...args: any[]) => any
    }
  }
  ```

- **Ayrıntılar**

  Tanımladığınız metotlara doğrudan bileşen örneği üzerinden erişebilir veya bu metotları şablon ifadelerinde kullanabilirsiniz. Tüm metotların `this` bağlamı otomatik olarak bileşen örneğine bağlanır. Metodu başka bir yere aktardığınızda da bu bağ korunur.

  Metot tanımlarken ok fonksiyonu kullanmaktan kaçının, çünkü ok fonksiyonları bileşen örneğine `this` üzerinden erişemez.

- **Örnek**

  ```js
  export default {
    data() {
      return { a: 1 }
    },
    methods: {
      plus() {
        this.a++
      }
    },
    created() {
      this.plus()
      console.log(this.a) // => 2
    }
  }
  ```

- **Ayrıca bakınız** [Olay İşleme](/guide/essentials/event-handling)

## watch {#watch}

Veri değiştiğinde çağrılacak izleyici (watcher) callback'lerini tanımlar.

- **Tür**

  ```ts
  interface ComponentOptions {
    watch?: {
      [key: string]: WatchOptionItem | WatchOptionItem[]
    }
  }

  type WatchOptionItem = string | WatchCallback | ObjectWatchOptionItem

  type WatchCallback<T> = (
    value: T,
    oldValue: T,
    onCleanup: (cleanupFn: () => void) => void
  ) => void

  type ObjectWatchOptionItem = {
    handler: WatchCallback | string
    immediate?: boolean // varsayılan: false
    deep?: boolean // varsayılan: false
    flush?: 'pre' | 'post' | 'sync' // varsayılan: 'pre'
    onTrack?: (event: DebuggerEvent) => void
    onTrigger?: (event: DebuggerEvent) => void
  }
  ```

  > Türler okunabilirlik için sadeleştirilmiştir.

- **Ayrıntılar**

  `watch` seçeneği bir nesne bekler. Nesnenin anahtarları, bileşen örneğinin izlenecek tepkisel özellikleridir (örneğin `data` veya `computed` ile tanımlanan özellikler). Değerleri ise bunlara karşılık gelen callback'lerdir. Callback, izlenen kaynağın yeni ve eski değerini alır.

  Anahtar, kök düzeydeki bir özelliğin yanı sıra `a.b.c` gibi noktalarla ayrılmış basit bir yol da olabilir. Bu kullanım karmaşık ifadeleri **desteklemez**, yalnızca noktalarla ayrılmış yollar desteklenir. Karmaşık veri kaynaklarını izlemeniz gerekiyorsa bunun yerine buyurgan (imperative) [`$watch()`](/api/component-instance#watch) API'sini kullanın.

  Değer, `methods` ile tanımlanan bir metodun adını içeren bir dize veya ek seçenekler içeren bir nesne de olabilir. Nesne söz dizimi kullanıldığında callback, `handler` alanında tanımlanmalıdır. Ek seçenekler şunlardır:

  - **`immediate`**: callback'i izleyici oluşturulur oluşturulmaz tetikler. İlk çağrıda eski değer `undefined` olur.
  - **`deep`**: kaynak bir nesne veya diziyse Vue'nun kaynağı derinlemesine taramasını sağlar. Böylece iç içe yapılardaki değişiklikler de callback'i tetikler. Bakınız: [Derin İzleyiciler](/guide/essentials/watchers#deep-watchers).
  - **`flush`**: callback'in çalışma zamanlamasını ayarlar. Bakınız: [Callback'lerin Çalışma Zamanlaması](/guide/essentials/watchers#callback-flush-timing) ve [`watchEffect()`](/api/reactivity-core#watcheffect).
  - **`onTrack / onTrigger`**: izleyicinin bağımlılıklarında hata ayıklamayı sağlar. Bakınız: [İzleyicilerde Hata Ayıklama](/guide/extras/reactivity-in-depth#watcher-debugging).

  İzleyici callback'lerini tanımlarken ok fonksiyonu kullanmaktan kaçının, çünkü ok fonksiyonları bileşen örneğine `this` üzerinden erişemez.

- **Örnek**

  ```js
  export default {
    data() {
      return {
        a: 1,
        b: 2,
        c: {
          d: 4
        },
        e: 5,
        f: 6
      }
    },
    watch: {
      // üst düzey bir özelliği izleme
      a(val, oldVal) {
        console.log(`new: ${val}, old: ${oldVal}`)
      },
      // dize olarak metot adı
      b: 'someMethod',
      // izlenen nesnenin hangi düzeydeki özelliği değişirse değişsin callback çağrılır
      c: {
        handler(val, oldVal) {
          console.log('c changed')
        },
        deep: true
      },
      // iç içe özelliklerden yalnızca birini izleme:
      'c.d': function (val, oldVal) {
        // bir şeyler yap
      },
      // callback, izleme başladıktan hemen sonra çağrılır
      e: {
        handler(val, oldVal) {
          console.log('e changed')
        },
        immediate: true
      },
      // callback dizisi aktarabilirsiniz, callback'ler tek tek çağrılır
      f: [
        'handle1',
        function handle2(val, oldVal) {
          console.log('handle2 triggered')
        },
        {
          handler: function handle3(val, oldVal) {
            console.log('handle3 triggered')
          }
          /* ... */
        }
      ]
    },
    methods: {
      someMethod() {
        console.log('b changed')
      },
      handle1() {
        console.log('handle 1 triggered')
      }
    },
    created() {
      this.a = 3 // => new: 3, old: 1
    }
  }
  ```

- **Ayrıca bakınız** [İzleyiciler](/guide/essentials/watchers)

## emits {#emits}

Bileşenin emit ettiği özel olayları tanımlar.

- **Tür**

  ```ts
  interface ComponentOptions {
    emits?: ArrayEmitsOptions | ObjectEmitsOptions
  }

  type ArrayEmitsOptions = string[]

  type ObjectEmitsOptions = { [key: string]: EmitValidator | null }

  type EmitValidator = (...args: unknown[]) => boolean
  ```

- **Ayrıntılar**

  Emit edilen olaylar iki biçimde tanımlanabilir:

  - Dizelerden oluşan bir diziyle basit tanımlama
  - Nesneyle tam tanımlama. Nesnedeki her özelliğin anahtarı olayın adı, değeri ise `null` veya bir doğrulama fonksiyonudur.

  Doğrulama fonksiyonu, bileşenin `$emit` çağrısına aktarılan ek argümanları alır. Örneğin `this.$emit('foo', 1)` çağrılırsa `foo` için tanımlanan doğrulama fonksiyonu `1` argümanını alır. Doğrulama fonksiyonu, olay argümanlarının geçerli olup olmadığını belirten bir boolean döndürmelidir.

  `emits` seçeneği, hangi olay dinleyicilerinin yerleşik DOM olay dinleyicisi yerine bileşen olay dinleyicisi sayılacağını etkiler. Tanımlanan olayların dinleyicileri bileşenin `$attrs` nesnesinden çıkarılır, dolayısıyla bileşenin kök elementine aktarılmaz. Daha fazla ayrıntı için [Aktarılan Nitelikler](/guide/components/attrs) sayfasına bakın.

- **Örnek**

  Dizi söz dizimi:

  ```js
  export default {
    emits: ['check'],
    created() {
      this.$emit('check')
    }
  }
  ```

  Nesne söz dizimi:

  ```js
  export default {
    emits: {
      // doğrulama yok
      click: null,

      // doğrulama var
      submit: (payload) => {
        if (payload.email && payload.password) {
          return true
        } else {
          console.warn(`Invalid submit event payload!`)
          return false
        }
      }
    }
  }
  ```

- **Ayrıca bakınız**
  - [Rehber - Aktarılan Nitelikler](/guide/components/attrs)
  - [Rehber - Bileşen Emit'lerine Tür Verme](/guide/typescript/options-api#typing-component-emits) <sup class="vt-badge ts" />

## expose {#expose}

Üst bileşen şablon ref'leri (template ref) üzerinden bileşen örneğine eriştiğinde hangi özelliklerin dışa açılacağını tanımlar.

- **Tür**

  ```ts
  interface ComponentOptions {
    expose?: string[]
  }
  ```

- **Ayrıntılar**

  Bir bileşen örneğine `$parent`, `$root` veya şablon ref'leri üzerinden erişildiğinde örnek, varsayılan olarak tüm özelliklerini üst bileşene açar. Bu her zaman istenmeyebilir. Bileşenin büyük olasılıkla kendi içinde kullandığı bir durumu veya metotları vardır. Bileşenler arasında sıkı bağımlılık (tight coupling) oluşmasını önlemek için bunlar gizli tutulmalıdır.

  `expose` seçeneği, özellik adlarını içeren bir dize listesi bekler. `expose` kullanıldığında bileşenin herkese açık örneğinde (public instance) yalnızca açıkça listelenen özellikler dışa açılır.

  `expose` yalnızca kullanıcının tanımladığı özellikleri etkiler, bileşen örneğinin yerleşik özelliklerini filtrelemez.

- **Örnek**

  ```js
  export default {
    // herkese açık örnekte yalnızca `publicMethod` kullanılabilir
    expose: ['publicMethod'],
    methods: {
      publicMethod() {
        // ...
      },
      privateMethod() {
        // ...
      }
    }
  }
  ```
