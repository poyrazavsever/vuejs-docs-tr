# Global API: Genel {#global-api-general}

## version {#version}

Vue'nun mevcut sürümünü verir.

- **Tür:** `string`

- **Örnek**

  ```js
  import { version } from 'vue'

  console.log(version)
  ```

## nextTick() {#nexttick}

Bir sonraki DOM güncellemesinin uygulanmasını beklemek için kullanılan bir yardımcıdır.

- **Tür**

  ```ts
  function nextTick(callback?: () => void): Promise<void>
  ```

- **Ayrıntılar**

  Vue'da tepkisel durumu (state) değiştirdiğinizde ortaya çıkan DOM güncellemeleri senkron olarak uygulanmaz. Vue bunun yerine güncellemeleri bir sonraki "tick"e kadar arabellekte tutar. Böylece kaç durum değişikliği yaparsanız yapın her bileşen yalnızca bir kez güncellenir.

  `nextTick()`, DOM güncellemelerinin tamamlanmasını beklemek için durum değişikliğinden hemen sonra kullanılabilir. Argüman olarak bir callback aktarabilir veya döndürülen Promise'i `await` ile bekleyebilirsiniz.

- **Örnek**

  <div class="composition-api">

  ```vue
  <script setup>
  import { ref, nextTick } from 'vue'

  const count = ref(0)

  async function increment() {
    count.value++

    // DOM henüz güncellenmedi
    console.log(document.getElementById('counter').textContent) // 0

    await nextTick()
    // DOM artık güncellendi
    console.log(document.getElementById('counter').textContent) // 1
  }
  </script>

  <template>
    <button id="counter" @click="increment">{{ count }}</button>
  </template>
  ```

  </div>
  <div class="options-api">

  ```vue
  <script>
  import { nextTick } from 'vue'

  export default {
    data() {
      return {
        count: 0
      }
    },
    methods: {
      async increment() {
        this.count++

        // DOM henüz güncellenmedi
        console.log(document.getElementById('counter').textContent) // 0

        await nextTick()
        // DOM artık güncellendi
        console.log(document.getElementById('counter').textContent) // 1
      }
    }
  }
  </script>

  <template>
    <button id="counter" @click="increment">{{ count }}</button>
  </template>
  ```

  </div>

- **Ayrıca bakınız** [`this.$nextTick()`](/api/component-instance#nexttick)

## defineComponent() {#definecomponent}

Tür çıkarımı (type inference) desteğiyle Vue bileşeni tanımlamaya yarayan bir tür yardımcısıdır.

- **Tür**

  ```ts
  // seçenekler söz dizimi
  function defineComponent(
    component: ComponentOptions
  ): ComponentConstructor

  // fonksiyon söz dizimi (3.3+ gerektirir)
  function defineComponent(
    setup: ComponentOptions['setup'],
    extraOptions?: ComponentOptions
  ): () => any
  ```

  > Tür, okunabilirlik için basitleştirilmiştir.

- **Ayrıntılar**

  İlk argüman olarak bir bileşen seçenekleri nesnesi beklenir. Fonksiyon yalnızca tür çıkarımı için vardır ve çalışma zamanında esasen hiçbir işlem yapmaz. Bu nedenle dönüş değeri aynı seçenekler nesnesidir.

  Dönüş türünün biraz özel olduğuna dikkat edin: Bu tür bir yapıcı fonksiyon türüdür. Yapıcı fonksiyonun örnek (instance) türü ise seçeneklerden çıkarılan bileşen örneği türüdür. Döndürülen tür TSX'te etiket olarak kullanıldığında tür çıkarımı için bundan yararlanılır.

  Bir bileşenin örnek türünü (seçeneklerindeki `this` türüne eş değerdir) `defineComponent()` fonksiyonunun dönüş türünden şöyle elde edebilirsiniz:

  ```ts
  const Foo = defineComponent(/* ... */)

  type FooInstance = InstanceType<typeof Foo>
  ```

  ### Fonksiyon İmzası {#function-signature}

  - Yalnızca 3.3+ sürümlerinde desteklenir

  `defineComponent()` fonksiyonunun, Composition API ve [render fonksiyonları veya JSX](/guide/extras/render-function.html) ile kullanılmak üzere tasarlanmış alternatif bir imzası da vardır.

  Bu imzada seçenekler nesnesi yerine bir fonksiyon beklenir. Bu fonksiyon, Composition API'nin [`setup()`](/api/composition-api-setup.html#composition-api-setup) fonksiyonuyla aynı şekilde çalışır: prop'ları ve setup bağlamını alır. Dönüş değeri bir render fonksiyonu (render function) olmalıdır. Hem `h()` hem de JSX desteklenir:

  ```js
  import { ref, h } from 'vue'

  const Comp = defineComponent(
    (props) => {
      // Composition API'yi burada <script setup> içindeki gibi kullanın
      const count = ref(0)

      return () => {
        // render fonksiyonu veya JSX
        return h('div', count.value)
      }
    },
    // ek seçenekler, ör. props ve emits bildirimi
    {
      props: {
        /* ... */
      }
    }
  )
  ```

  Bu imzanın başlıca kullanım senaryosu TypeScript'tir (özellikle de TSX), çünkü generic'leri destekler:

  ```tsx
  const Comp = defineComponent(
    <T extends string | number>(props: { msg: T; list: T[] }) => {
      // Composition API'yi burada <script setup> içindeki gibi kullanın
      const count = ref(0)

      return () => {
        // render fonksiyonu veya JSX
        return <div>{count.value}</div>
      }
    },
    // çalışma zamanı props bildirimini elle yazmak şu anda hâlâ gereklidir.
    {
      props: ['msg', 'list']
    }
  )
  ```

  İleride, çalışma zamanı prop'larını otomatik olarak çıkarıp ekleyen bir Babel plugin'i sunmayı planlıyoruz (Tek Dosyalı Bileşenlerdeki (SFC) `defineProps` gibi). Böylece çalışma zamanı props bildirimi yazılmayabilecek.

  ### webpack ve Tree-shaking Hakkında Not {#note-on-webpack-treeshaking}

  `defineComponent()` bir fonksiyon çağrısı olduğu için webpack gibi bazı derleme araçlarına yan etki (side effect) üretiyormuş gibi görünebilir. Bu, bileşen hiç kullanılmasa bile tree-shaking ile çıkarılmasını engeller.

  Bu fonksiyon çağrısının tree-shaking ile güvenle çıkarılabileceğini webpack'e bildirmek için çağrının önüne `/*#__PURE__*/` yorumunu ekleyebilirsiniz:

  ```js
  export default /*#__PURE__*/ defineComponent(/* ... */)
  ```

  Vite kullanıyorsanız buna gerek yoktur. Vite'ın üretim için arka planda kullandığı paketleyici (bundler) olan Rollup, `defineComponent()` çağrısının gerçekte yan etkisiz olduğunu elle eklenen anotasyonlara gerek kalmadan belirleyecek kadar akıllıdır.

- **Ayrıca bakınız** [Rehber - Vue'yu TypeScript ile Kullanma](/guide/typescript/overview#general-usage-notes)

## defineAsyncComponent() {#defineasynccomponent}

Yalnızca render edildiğinde tembel yüklenen (lazy loading) bir asenkron bileşen (async component) tanımlar. Argüman bir yükleyici fonksiyon veya yükleme davranışını daha ayrıntılı kontrol etmek için bir seçenekler nesnesi olabilir.

- **Tür**

  ```ts
  function defineAsyncComponent(
    source: AsyncComponentLoader | AsyncComponentOptions
  ): Component

  type AsyncComponentLoader = () => Promise<Component>

  interface AsyncComponentOptions {
    loader: AsyncComponentLoader
    loadingComponent?: Component
    errorComponent?: Component
    delay?: number
    timeout?: number
    suspensible?: boolean
    onError?: (
      error: Error,
      retry: () => void,
      fail: () => void,
      attempts: number
    ) => any
  }
  ```

- **Ayrıca bakınız** [Rehber - Asenkron Bileşenler](/guide/components/async)
