# Seçenekler: Kompozisyon {#options-composition}

## provide {#provide}

Alt ağaçtaki bileşenlerin inject edebileceği değerler sağlar.

- **Tür**

  ```ts
  interface ComponentOptions {
    provide?: object | ((this: ComponentPublicInstance) => object)
  }
  ```

- **Ayrıntılar**

  `provide` ve [`inject`](#inject) birlikte kullanılır. Böylece bir üst bileşen, hiyerarşi ne kadar derin olursa olsun alt ağacındaki tüm bileşenlere bağımlılık sağlayabilir. Bunun için bileşenlerin aynı üst bileşen zincirinde olması gerekir.

  `provide` seçeneği bir nesne veya nesne döndüren bir fonksiyon olmalıdır. Bu nesne, alt ağaçtaki bileşenlerin inject edebileceği özellikleri içerir. Nesnenin anahtarlarında Symbol kullanabilirsiniz.

- **Örnek**

  Temel kullanım:

  ```js
  const s = Symbol()

  export default {
    provide: {
      foo: 'foo',
      [s]: 'bar'
    }
  }
  ```

  Her bileşene özel durum (state) sağlamak için fonksiyon kullanma:

  ```js
  export default {
    data() {
      return {
        msg: 'foo'
      }
    }
    provide() {
      return {
        msg: this.msg
      }
    }
  }
  ```

  Yukarıdaki örnekte sağlanan `msg` değerinin tepkisel OLMAYACAĞINI unutmayın. Daha fazla ayrıntı için [Tepkisellikle Çalışma](/guide/components/provide-inject#working-with-reactivity) bölümüne bakın.

- **Ayrıca bakınız** [Provide / Inject](/guide/components/provide-inject)

## inject {#inject}

Üst bileşen zincirindeki sağlayıcılarda bulunup mevcut bileşene inject edilecek özellikleri bildirir.

- **Tür**

  ```ts
  interface ComponentOptions {
    inject?: ArrayInjectOptions | ObjectInjectOptions
  }

  type ArrayInjectOptions = string[]

  type ObjectInjectOptions = {
    [key: string | symbol]:
      | string
      | symbol
      | { from?: string | symbol; default?: any }
  }
  ```

- **Ayrıntılar**

  `inject` seçeneği şunlardan biri olmalıdır:

  - Dizelerden oluşan bir dizi veya
  - Anahtarları yerel bağlama adları olan bir nesne. Bu nesnedeki değer şunlardan biridir:
    - Inject edilebilecek değerler arasında aranacak anahtar (dize veya Symbol) veya
    - Şu özellikleri içeren bir nesne:
      - `from` özelliği, inject edilebilecek değerler arasında aranacak anahtardır (dize veya Symbol).
      - `default` özelliği, yedek değer olarak kullanılır. Prop'ların varsayılan değerlerinde olduğu gibi, birden fazla bileşen örneğinin (instance) aynı değeri paylaşmasını önlemek için nesne türlerinde bir fabrika fonksiyonu (factory function) gerekir.

  Eşleşen bir özellik de varsayılan değer de sağlanmamışsa inject edilen özellik `undefined` olur.

  Inject edilen bağlamaların tepkisel OLMADIĞINA dikkat edin. Bu bilinçli bir tercihtir. Ancak inject edilen değer tepkisel bir nesneyse o nesnenin özellikleri tepkisel kalır. Daha fazla ayrıntı için [Tepkisellikle Çalışma](/guide/components/provide-inject#working-with-reactivity) bölümüne bakın.

- **Örnek**

  Temel kullanım:

  ```js
  export default {
    inject: ['foo'],
    created() {
      console.log(this.foo)
    }
  }
  ```

  Inject edilen bir değeri bir prop'un varsayılan değeri olarak kullanma:

  ```js
  const Child = {
    inject: ['foo'],
    props: {
      bar: {
        default() {
          return this.foo
        }
      }
    }
  }
  ```

  Inject edilen bir değeri `data` içinde kullanma:

  ```js
  const Child = {
    inject: ['foo'],
    data() {
      return {
        bar: this.foo
      }
    }
  }
  ```

  Varsayılan değer verilerek inject işlemi isteğe bağlı hâle getirilebilir:

  ```js
  const Child = {
    inject: {
      foo: { default: 'foo' }
    }
  }
  ```

  Değerin farklı ada sahip bir özellikten inject edilmesi gerekiyorsa kaynak özelliği `from` ile belirtin:

  ```js
  const Child = {
    inject: {
      foo: {
        from: 'bar',
        default: 'foo'
      }
    }
  }
  ```

  Prop'ların varsayılan değerlerinde olduğu gibi, ilkel olmayan değerler için fabrika fonksiyonu kullanmanız gerekir:

  ```js
  const Child = {
    inject: {
      foo: {
        from: 'bar',
        default: () => [1, 2, 3]
      }
    }
  }
  ```

- **Ayrıca bakınız** [Provide / Inject](/guide/components/provide-inject)

## mixins {#mixins}

Mevcut bileşene mixin olarak eklenecek seçenek nesnelerinden oluşan bir dizi.

- **Tür**

  ```ts
  interface ComponentOptions {
    mixins?: ComponentOptions[]
  }
  ```

- **Ayrıntılar**

  `mixins` seçeneği, mixin nesnelerinden oluşan bir dizi kabul eder. Bu nesneler, normal örnek nesneleri gibi örnek seçenekleri içerebilir. Bu seçenekler, belirli bir seçenek birleştirme mantığıyla nihai seçeneklerle birleştirilir. Örneğin mixin'inizde bir `created` kancası varsa ve bileşenin kendisinde de bir tane varsa iki fonksiyon da çağrılır.

  Mixin kancaları verildikleri sırayla ve bileşenin kendi kancalarından önce çağrılır.

  :::warning Artık Önerilmiyor
  Vue 2'de bileşen mantığının yeniden kullanılabilir parçalarını oluşturmanın başlıca yolu mixin'lerdi. Mixin'ler Vue 3'te desteklenmeye devam eder ancak bileşenler arasında kodu yeniden kullanmak için artık [Composition API kullanan composable fonksiyonlar](/guide/reusability/composables) tercih edilir.
  :::

- **Örnek**

  ```js
  const mixin = {
    created() {
      console.log(1)
    }
  }

  createApp({
    created() {
      console.log(2)
    },
    mixins: [mixin]
  })

  // => 1
  // => 2
  ```

## extends {#extends}

Genişletilecek "temel sınıf" (base class) bileşeni.

- **Tür**

  ```ts
  interface ComponentOptions {
    extends?: ComponentOptions
  }
  ```

- **Ayrıntılar**

  Bir bileşenin, seçeneklerini devralarak başka bir bileşeni genişletmesini sağlar.

  Uygulanışı açısından `extends`, `mixins` ile neredeyse aynıdır. `extends` ile belirtilen bileşen, ilk mixin'miş gibi ele alınır.

  Ancak `extends` ve `mixins` farklı amaçları ifade eder. `mixins` seçeneği öncelikle işlevsellik parçalarını bir araya getirmek için kullanılır, `extends` ise öncelikle kalıtımla ilgilidir.

  `mixins`'te olduğu gibi tüm seçenekler (`setup()` hariç) ilgili birleştirme stratejisiyle birleştirilir.

- **Örnek**

  ```js
  const CompA = { ... }

  const CompB = {
    extends: CompA,
    ...
  }
  ```

  :::warning Composition API İçin Önerilmiyor
  `extends`, Options API için tasarlanmıştır ve `setup()` kancasını birleştirmez.

  Composition API'de mantığı yeniden kullanmak için tercih edilen zihinsel model "kalıtım" (inheritance) değil, "kompozisyon"dur (composition). Bir bileşendeki mantığı başka bir bileşende yeniden kullanmanız gerekiyorsa ilgili mantığı bir [composable'a](/guide/reusability/composables#composables) çıkarmayı düşünün.

  Yine de Composition API kullanan bir bileşeni "genişletmek" istiyorsanız temel bileşenin `setup()` fonksiyonunu, onu genişleten bileşenin `setup()` fonksiyonunda çağırabilirsiniz:

  ```js
  import Base from './Base.js'
  export default {
    extends: Base,
    setup(props, ctx) {
      return {
        ...Base.setup(props, ctx),
        // yerel bağlamalar
      }
    }
  }
  ```
  :::
