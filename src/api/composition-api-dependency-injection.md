# Composition API: <br>Bağımlılık Enjeksiyonu {#composition-api-dependency-injection}

## provide() {#provide}

Alt ağaçtaki bileşenlerin inject edebileceği bir değer sağlar.

- **Tür**

  ```ts
  function provide<T>(key: InjectionKey<T> | string, value: T): void
  ```

- **Ayrıntılar**

  `provide()` iki argüman alır: dize veya symbol olabilen anahtar ve inject edilecek değer.

  TypeScript kullanırken anahtar, `InjectionKey` türüne dönüştürülmüş bir symbol olabilir. `InjectionKey`, Vue'nun sağladığı ve `Symbol`'ü genişleten bir yardımcı türdür. `provide()` ile `inject()` arasındaki değer türünü eşitlemek için kullanılabilir.

  Yaşam döngüsü kancası (lifecycle hook) kaydeden API'lere benzer şekilde `provide()` da bileşenin `setup()` aşamasında senkron olarak çağrılmalıdır.

- **Örnek**

  ```vue
  <script setup>
  import { ref, provide } from 'vue'
  import { countSymbol } from './injectionSymbols'

  // statik değer sağlama
  provide('path', '/project/')

  // tepkisel değer sağlama
  const count = ref(0)
  provide('count', count)

  // Symbol anahtarlarıyla sağlama
  provide(countSymbol, count)
  </script>
  ```

- **Ayrıca bakınız**
  - [Rehber - Provide / Inject](/guide/components/provide-inject)
  - [Rehber - Provide / Inject'e Tür Verme](/guide/typescript/composition-api#typing-provide-inject) <sup class="vt-badge ts" />

## inject() {#inject}

Üst bileşen zincirindeki bir bileşenin veya uygulamanın (`app.provide()` ile) sağladığı bir değeri inject eder.

- **Tür**

  ```ts
  // varsayılan değer olmadan
  function inject<T>(key: InjectionKey<T> | string): T | undefined

  // varsayılan değerle
  function inject<T>(key: InjectionKey<T> | string, defaultValue: T): T

  // fabrika fonksiyonuyla
  function inject<T>(
    key: InjectionKey<T> | string,
    defaultValue: () => T,
    treatDefaultAsFactory: true
  ): T
  ```

- **Ayrıntılar**

  İlk argüman, inject edilecek değerin anahtarıdır. Vue, anahtarı eşleşen bir değer bulmak için üst bileşen zincirinde yukarı doğru ilerler. Zincirdeki birden fazla bileşen aynı anahtarı sağlıyorsa inject eden bileşene en yakın olan, daha yukarıdakileri "gölgeler" ve onun değeri kullanılır. Anahtarı eşleşen bir değer bulunamazsa ve varsayılan değer de verilmemişse `inject()`, `undefined` döndürür.

  İkinci argüman isteğe bağlıdır ve eşleşen bir değer bulunamadığında kullanılacak varsayılan değerdir.

  İkinci argüman, oluşturulması maliyetli değerler döndüren bir fabrika fonksiyonu (factory function) da olabilir. Bu durumda fonksiyonun, değerin kendisi olarak değil, değeri üreten fonksiyon olarak kullanılması gerektiğini belirtmek için üçüncü argüman olarak `true` aktarılmalıdır.

  Yaşam döngüsü kancası kaydeden API'lere benzer şekilde `inject()` de bileşenin `setup()` aşamasında senkron olarak çağrılmalıdır.

  TypeScript kullanırken anahtar `InjectionKey` türünde olabilir. `InjectionKey`, Vue'nun sağladığı ve `Symbol`'ü genişleten bir yardımcı türdür. `provide()` ile `inject()` arasındaki değer türünü eşitlemek için kullanılabilir.

- **Örnek**

  Bir üst bileşenin, önceki `provide()` örneğindeki değerleri sağladığını varsayalım:

  ```vue
  <script setup>
  import { inject } from 'vue'
  import { countSymbol } from './injectionSymbols'

  // varsayılan değer olmadan statik değeri inject etme
  const path = inject('path')

  // tepkisel değeri inject etme
  const count = inject('count')

  // Symbol anahtarlarıyla inject etme
  const count2 = inject(countSymbol)

  // varsayılan değerle inject etme
  const bar = inject('path', '/default-path')

  // varsayılan değeri fonksiyon olacak şekilde inject etme
  const fn = inject('function', () => {})

  // varsayılan değeri fabrika fonksiyonuyla vererek inject etme
  const baz = inject('factory', () => new ExpensiveObject(), true)
  </script>
  ```
  
- **Ayrıca bakınız**
  - [Rehber - Provide / Inject](/guide/components/provide-inject)
  - [Rehber - Provide / Inject'e Tür Verme](/guide/typescript/composition-api#typing-provide-inject) <sup class="vt-badge ts" />

## hasInjectionContext() {#has-injection-context}

- Yalnızca 3.3+ sürümlerinde desteklenir

[inject()](#inject), yanlış yerde (örneğin `setup()` dışında) çağrıldığına dair bir uyarıya yol açmadan kullanılabiliyorsa `true` döndürür. Bu metot, son kullanıcıya uyarı göstermeden dahili olarak `inject()` kullanmak isteyen kütüphaneler için tasarlanmıştır.

- **Tür**

  ```ts
  function hasInjectionContext(): boolean
  ```
