# TypeScript Yardımcı Türleri {#utility-types}

:::info
Bu sayfada sık kullanılan yardımcı türlerden yalnızca birkaçını listeliyoruz. Bu türlerin nasıl kullanıldığı konusunda açıklamaya ihtiyaç duyabilirsiniz. Dışa aktarılan türlerin tam listesi için [kaynak koduna](https://github.com/vuejs/core/blob/main/packages/runtime-core/src/index.ts#L131) bakın.
:::

## PropType\<T> {#proptype-t}

Çalışma zamanı props bildirimlerinde bir prop için daha gelişmiş türler belirtmenizi sağlar.

- **Örnek**

  ```ts
  import type { PropType } from 'vue'

  interface Book {
    title: string
    author: string
    year: number
  }

  export default {
    props: {
      book: {
        // `Object` için daha özgül bir tür belirtin
        type: Object as PropType<Book>,
        required: true
      }
    }
  }
  ```

- **Ayrıca bakınız** [Rehber - Bileşen Prop'larına Tür Verme](/guide/typescript/options-api#typing-component-props)

## MaybeRef\<T> {#mayberef}

- Yalnızca 3.3+ sürümlerinde desteklenir

`T | Ref<T>` için takma addır (alias). [Composable'ların](/guide/reusability/composables.html) argümanlarının türünü belirtmek için kullanışlıdır.

## MaybeRefOrGetter\<T> {#maybereforgetter}

- Yalnızca 3.3+ sürümlerinde desteklenir

`T | Ref<T> | (() => T)` için takma addır. [Composable'ların](/guide/reusability/composables.html) argümanlarının türünü belirtmek için kullanışlıdır.

## ExtractPropTypes\<T> {#extractproptypes}

Çalışma zamanında kullanılan props seçenekleri nesnesinden prop türlerini çıkarır. Bunlar bileşenin kendi içinde kullandığı türlerdir, yani bileşenin aldığı çözümlenmiş prop'ların türleridir. Bu nedenle boolean prop'lar ve varsayılan değeri olan prop'lar zorunlu olmasalar bile her zaman tanımlıdır.

Dış kullanıma yönelik prop'ların, yani üst bileşenin aktarabileceği prop'ların türlerini çıkarmak için [`ExtractPublicPropTypes`](#extractpublicproptypes) kullanın.

- **Örnek**

  ```ts
  const propsOptions = {
    foo: String,
    bar: Boolean,
    baz: {
      type: Number,
      required: true
    },
    qux: {
      type: Number,
      default: 1
    }
  } as const

  type Props = ExtractPropTypes<typeof propsOptions>
  // {
  //   foo?: string,
  //   bar: boolean,
  //   baz: number,
  //   qux: number
  // }
  ```

## ExtractPublicPropTypes\<T> {#extractpublicproptypes}

- Yalnızca 3.3+ sürümlerinde desteklenir

Çalışma zamanında kullanılan props seçenekleri nesnesinden prop türlerini çıkarır. Bunlar dış kullanıma yönelik türlerdir, yani üst bileşenin aktarabileceği prop'ların türleridir.

- **Örnek**

  ```ts
  const propsOptions = {
    foo: String,
    bar: Boolean,
    baz: {
      type: Number,
      required: true
    },
    qux: {
      type: Number,
      default: 1
    }
  } as const

  type Props = ExtractPublicPropTypes<typeof propsOptions>
  // {
  //   foo?: string,
  //   bar?: boolean,
  //   baz: number,
  //   qux?: number
  // }
  ```

## ComponentCustomProperties {#componentcustomproperties}

Özel global özellikleri desteklemek üzere bileşen örneği (instance) türünü genişletmek için kullanılır.

- **Örnek**

  ```ts
  import axios from 'axios'

  declare module 'vue' {
    interface ComponentCustomProperties {
      $http: typeof axios
      $translate: (key: string) => string
    }
  }
  ```

  :::tip
  Tür genişletmelerini modül olarak işlenen bir `.ts` veya `.d.ts` dosyasına yazmanız gerekir. Daha fazla ayrıntı için [Tür Genişletmenin Yeri](/guide/typescript/options-api#augmenting-global-properties) bölümüne bakın.
  :::

- **Ayrıca bakınız** [Rehber - Global Özelliklerin Türlerini Genişletme](/guide/typescript/options-api#augmenting-global-properties)

## ComponentCustomOptions {#componentcustomoptions}

Özel seçenekleri desteklemek üzere bileşen seçenekleri türünü genişletmek için kullanılır.

- **Örnek**

  ```ts
  import { Route } from 'vue-router'

  declare module 'vue' {
    interface ComponentCustomOptions {
      beforeRouteEnter?(to: any, from: any, next: () => void): void
    }
  }
  ```

  :::tip
  Tür genişletmelerini modül olarak işlenen bir `.ts` veya `.d.ts` dosyasına yazmanız gerekir. Daha fazla ayrıntı için [Tür Genişletmenin Yeri](/guide/typescript/options-api#augmenting-global-properties) bölümüne bakın.
  :::

- **Ayrıca bakınız** [Rehber - Özel Seçeneklerin Türlerini Genişletme](/guide/typescript/options-api#augmenting-custom-options)

## ComponentCustomProps {#componentcustomprops}

TSX'te izin verilen prop'ların kapsamını genişletir. Böylece TSX elementlerinde bildirilmemiş prop'ları da kullanabilirsiniz.

- **Örnek**

  ```ts
  declare module 'vue' {
    interface ComponentCustomProps {
      hello?: string
    }
  }

  export {}
  ```

  ```tsx
  // hello bildirilmiş bir prop olmasa da artık çalışır
  <MyComponent hello="world" />
  ```

  :::tip
  Tür genişletmelerini modül olarak işlenen bir `.ts` veya `.d.ts` dosyasına yazmanız gerekir. Daha fazla ayrıntı için [Tür Genişletmenin Yeri](/guide/typescript/options-api#augmenting-global-properties) bölümüne bakın.
  :::

## CSSProperties {#cssproperties}

Stil özelliğine bağlanabilecek değerlerin kapsamını genişletmek için kullanılır.

- **Örnek**

  Herhangi bir özel CSS özelliğine izin verme

  ```ts
  declare module 'vue' {
    interface CSSProperties {
      [key: `--${string}`]: string
    }
  }
  ```

  ```tsx
  <div style={ { '--bg-color': 'blue' } }>
  ```

  ```html
  <div :style="{ '--bg-color': 'blue' }"></div>
  ```

:::tip
Tür genişletmelerini modül olarak işlenen bir `.ts` veya `.d.ts` dosyasına yazmanız gerekir. Daha fazla ayrıntı için [Tür Genişletmenin Yeri](/guide/typescript/options-api#augmenting-global-properties) bölümüne bakın.
:::

:::info Ayrıca bakınız
Tek Dosyalı Bileşenlerde (SFC) `<style>` etiketleri içinde `v-bind` CSS fonksiyonunu kullanarak CSS değerlerini bileşenin dinamik durumuna (state) bağlayabilirsiniz. Bu sayede tür genişletmesi yapmadan özel CSS özellikleri kullanılabilir.

- [CSS'te v-bind()](/api/sfc-css-features#v-bind-in-css)
  :::
