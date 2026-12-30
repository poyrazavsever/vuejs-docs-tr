# Composition API: Yardımcılar {#composition-api-helpers}

## useAttrs() {#useattrs}

[Setup bağlamındaki](/api/composition-api-setup#setup-context) `attrs` nesnesini döndürür. Bu nesne, geçerli bileşenin [aktarılan niteliklerini](/guide/components/attrs#fallthrough-attributes) (fallthrough attribute) içerir. `useAttrs()`, setup bağlamı (setup context) nesnesinin bulunmadığı `<script setup>` içinde kullanılmak üzere tasarlanmıştır.

- **Tür**

  ```ts
  function useAttrs(): Record<string, unknown>
  ```

## useSlots() {#useslots}

[Setup bağlamındaki](/api/composition-api-setup#setup-context) `slots` nesnesini döndürür. Üst bileşenin aktardığı slot'lar bu nesnede fonksiyon olarak yer alır. Bu fonksiyonları çağırdığınızda sanal DOM düğümleri döner. `useSlots()`, setup bağlamı nesnesinin bulunmadığı `<script setup>` içinde kullanılmak üzere tasarlanmıştır.

TypeScript kullanıyorsanız bunun yerine [`defineSlots()`](/api/sfc-script-setup#defineslots) kullanmayı tercih etmelisiniz.

- **Tür**

  ```ts
  function useSlots(): Record<string, (...args: any[]) => VNode[]>
  ```

## useModel() {#usemodel}

[`defineModel()`](/api/sfc-script-setup#definemodel) makrosunun arka planda kullandığı yardımcıdır. `<script setup>` kullanıyorsanız bunun yerine `defineModel()` kullanmayı tercih etmelisiniz.

- Yalnızca 3.4+ sürümlerinde kullanılabilir

- **Tür**

  ```ts
  function useModel(
    props: Record<string, any>,
    key: string,
    options?: DefineModelOptions
  ): ModelRef

  type DefineModelOptions<T = any> = {
    get?: (v: T) => any
    set?: (v: T) => any
  }

  type ModelRef<T, M extends PropertyKey = string, G = T, S = T> = Ref<G, S> & [
    ModelRef<T, M, G, S>,
    Record<M, true | undefined>
  ]
  ```

- **Örnek**

  ```js
  export default {
    props: ['count'],
    emits: ['update:count'],
    setup(props) {
      const msg = useModel(props, 'count')
      msg.value = 1
    }
  }
  ```

- **Ayrıntılar**

  Tek Dosyalı Bileşen (SFC) biçiminde yazılmayan bileşenlerde, örneğin doğrudan `setup()` fonksiyonunu kullanırken `useModel()` çağırabilirsiniz. `useModel()` ilk argüman olarak `props` nesnesini, ikinci argüman olarak model adını bekler. Döndürülen model ref'i için özel getter ve setter tanımlamak isterseniz isteğe bağlı üçüncü argümanı kullanabilirsiniz. `defineModel()` makrosundan farklı olarak `useModel()` kullanırken prop'ları ve emit'leri kendiniz tanımlamanız gerektiğini unutmayın.

## useTemplateRef() <sup class="vt-badge" data-text="3.5+" /> {#usetemplateref}

Sığ bir ref (shallow ref) döndürür. Bu ref'in değeri, şablonda `ref` niteliği verilen anahtarla eşleşen element veya bileşenle eşitlenir.

- **Tür**

  ```ts
  function useTemplateRef<T>(key: string): Readonly<ShallowRef<T | null>>
  ```

- **Örnek**

  ```vue
  <script setup>
  import { useTemplateRef, onMounted } from 'vue'

  const inputRef = useTemplateRef('input')

  onMounted(() => {
    inputRef.value.focus()
  })
  </script>

  <template>
    <input ref="input" />
  </template>
  ```

- **Ayrıca bakınız**
  - [Rehber - Şablon Ref'leri](/guide/essentials/template-refs)
  - [Rehber - Şablon Ref'lerine Tür Verme](/guide/typescript/composition-api#typing-template-refs) <sup class="vt-badge ts" />
  - [Rehber - Bileşen Şablon Ref'lerine Tür Verme](/guide/typescript/composition-api#typing-component-template-refs) <sup class="vt-badge ts" />

## useId() <sup class="vt-badge" data-text="3.5+" /> {#useid}

Erişilebilirlik (accessibility) nitelikleri veya form elementleri için uygulama genelinde benzersiz ID'ler oluşturmak amacıyla kullanılır.

- **Tür**

  ```ts
  function useId(): string
  ```

- **Örnek**

  ```vue
  <script setup>
  import { useId } from 'vue'

  const id = useId()
  </script>

  <template>
    <form>
      <label :for="id">Name:</label>
      <input :id="id" type="text" />
    </form>
  </template>
  ```

- **Ayrıntılar**

  `useId()` ile oluşturulan ID'ler uygulama genelinde benzersizdir. Form elementleri ve erişilebilirlik nitelikleri için `useId()` ile ID oluşturabilirsiniz. Aynı bileşende `useId()` her çağrıldığında farklı bir ID oluşturur. Aynı bileşenin birden fazla örneği (instance) `useId()` çağırdığında da her örnek farklı bir ID alır.

  `useId()` ile oluşturulan ID'lerin sunucu ve istemci render'ları arasında değişmeyeceği de garanti edilir. Bu nedenle sunucu tarafında render etme (SSR) kullanan uygulamalarda hydration uyuşmazlığına yol açmadan kullanılabilirler.

  Aynı sayfada birden fazla Vue uygulama örneğiniz varsa [`app.config.idPrefix`](/api/application#app-config-idprefix) ile her uygulamaya bir ID ön eki (prefix) vererek ID çakışmalarını önleyebilirsiniz.

  :::warning Dikkat
  `useId()`, örnek çakışmalarına neden olabileceği için bir `computed()` özelliğinin içinde çağrılmamalıdır. Bunun yerine ID'yi `computed()` dışında tanımlayın ve hesaplama fonksiyonunun içinde ona başvurun.
  :::
