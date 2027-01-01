# Sunucu Tarafında Render Etme {#server-side-rendering-api}

## renderToString() {#rendertostring}

- **`vue/server-renderer` paketinden dışa aktarılır**

- **Tür**

  ```ts
  function renderToString(
    input: App | VNode,
    context?: SSRContext
  ): Promise<string>
  ```

- **Örnek**

  ```js
  import { createSSRApp } from 'vue'
  import { renderToString } from 'vue/server-renderer'

  const app = createSSRApp({
    data: () => ({ msg: 'merhaba' }),
    template: `<div>{{ msg }}</div>`
  })

  ;(async () => {
    const html = await renderToString(app)
    console.log(html)
  })()
  ```

  ### SSR Bağlamı {#ssr-context}

  Sunucu tarafında render etme (SSR) sırasında ek veri kaydetmek için isteğe bağlı olarak bir bağlam nesnesi (context object) aktarabilirsiniz. Örneğin bu nesneyle [Teleport'ların içeriğine erişebilirsiniz](/guide/scaling-up/ssr#teleports):

  ```js
  const ctx = {}
  const html = await renderToString(app, ctx)

  console.log(ctx.teleports) // { '#teleported': 'teleported content' }
  ```

  Bu sayfadaki diğer SSR API'lerinin çoğuna da isteğe bağlı olarak bir bağlam nesnesi aktarabilirsiniz. Bileşen kodunda bu nesneye [useSSRContext](#usessrcontext) yardımcısıyla erişebilirsiniz.

- **Ayrıca bakınız** [Rehber - Sunucu Tarafında Render Etme (SSR)](/guide/scaling-up/ssr)

## renderToNodeStream() {#rendertonodestream}

Girdiyi bir [Node.js Readable akışı](https://nodejs.org/api/stream.html#stream_class_stream_readable) olarak render eder.

- **`vue/server-renderer` paketinden dışa aktarılır**

- **Tür**

  ```ts
  function renderToNodeStream(
    input: App | VNode,
    context?: SSRContext
  ): Readable
  ```

- **Örnek**

  ```js
  // Node.js'te HTTP isteklerini işleyen bir fonksiyonun içinde
  renderToNodeStream(app).pipe(res)
  ```

  :::tip Not
  `vue/server-renderer` paketinin Node.js ortamlarından bağımsız olan ESM derlemesi bu metodu desteklemez. Bunun yerine [`pipeToNodeWritable`](#pipetonodewritable) kullanın.
  :::

## pipeToNodeWritable() {#pipetonodewritable}

Girdiyi render eder ve çıktıyı mevcut bir [Node.js Writable akışı](https://nodejs.org/api/stream.html#stream_writable_streams) örneğine (instance) aktarır.

- **`vue/server-renderer` paketinden dışa aktarılır**

- **Tür**

  ```ts
  function pipeToNodeWritable(
    input: App | VNode,
    context: SSRContext = {},
    writable: Writable
  ): void
  ```

- **Örnek**

  ```js
  // Node.js'te HTTP isteklerini işleyen bir fonksiyonun içinde
  pipeToNodeWritable(app, {}, res)
  ```

## renderToWebStream() {#rendertowebstream}

Girdiyi bir [Web ReadableStream](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API) olarak render eder.

- **`vue/server-renderer` paketinden dışa aktarılır**

- **Tür**

  ```ts
  function renderToWebStream(
    input: App | VNode,
    context?: SSRContext
  ): ReadableStream
  ```

- **Örnek**

  ```js
  // ReadableStream'i destekleyen bir ortamda
  return new Response(renderToWebStream(app))
  ```

  :::tip Not
  `ReadableStream` yapıcı fonksiyonunun (constructor) global kapsamda (global scope) bulunmadığı ortamlarda bunun yerine [`pipeToWebWritable()`](#pipetowebwritable) kullanmalısınız.
  :::

## pipeToWebWritable() {#pipetowebwritable}

Girdiyi render eder ve çıktıyı mevcut bir [Web WritableStream](https://developer.mozilla.org/en-US/docs/Web/API/WritableStream) örneğine aktarır.

- **`vue/server-renderer` paketinden dışa aktarılır**

- **Tür**

  ```ts
  function pipeToWebWritable(
    input: App | VNode,
    context: SSRContext = {},
    writable: WritableStream
  ): void
  ```

- **Örnek**

  Genellikle [`TransformStream`](https://developer.mozilla.org/en-US/docs/Web/API/TransformStream) ile birlikte kullanılır:

  ```js
  // TransformStream, CloudFlare workers gibi ortamlarda kullanılabilir.
  // Node.js'te TransformStream'in 'stream/web' modülünden açıkça içe aktarılması gerekir
  const { readable, writable } = new TransformStream()
  pipeToWebWritable(app, {}, writable)

  return new Response(readable)
  ```

## renderToSimpleStream() {#rendertosimplestream}

Girdiyi basit bir okuma arayüzüyle akış modunda (streaming mode) render eder.

- **`vue/server-renderer` paketinden dışa aktarılır**

- **Tür**

  ```ts
  function renderToSimpleStream(
    input: App | VNode,
    context: SSRContext,
    options: SimpleReadable
  ): SimpleReadable

  interface SimpleReadable {
    push(content: string | null): void
    destroy(err: any): void
  }
  ```

- **Örnek**

  ```js
  let res = ''

  renderToSimpleStream(
    app,
    {},
    {
      push(chunk) {
        if (chunk === null) {
          // bitti
          console.log(`render complete: ${res}`)
        } else {
          res += chunk
        }
      },
      destroy(err) {
        // hata oluştu
      }
    }
  )
  ```

## useSSRContext() {#usessrcontext}

`renderToString()` fonksiyonuna veya diğer SSR API'lerine aktarılan bağlam nesnesini almak için kullanılan bir çalışma zamanı API'sidir.

- **Tür**

  ```ts
  function useSSRContext<T = Record<string, any>>(): T | undefined
  ```

- **Örnek**

  Aldığınız bağlam nesnesine HTML'in son hâlini render etmek için gereken bilgileri ekleyebilirsiniz. Head bölümündeki meta veriler (metadata) buna örnektir.

  ```vue
  <script setup>
  import { useSSRContext } from 'vue'

  // yalnızca SSR sırasında çağırdığınızdan emin olun
  // https://vite.dev/guide/ssr.html#conditional-logic
  if (import.meta.env.SSR) {
    const ctx = useSSRContext()
    // ...bağlama özellikler ekleyin
  }
  </script>
  ```

## data-allow-mismatch <sup class="vt-badge" data-text="3.5+" /> {#data-allow-mismatch}

[Hydration uyuşmazlığı](/guide/scaling-up/ssr#hydration-mismatch) uyarılarını bastırmak için kullanılabilen özel bir niteliktir.

- **Örnek**

  ```html
  <div data-allow-mismatch="text">{{ data.toLocaleString() }}</div>
  ```

  Verdiğiniz değerle yalnızca belirli bir türdeki uyuşmazlıklara izin verebilirsiniz. İzin verilen değerler şunlardır:

  - `text`
  - `children` (yalnızca doğrudan alt düğümlerdeki uyuşmazlıklara izin verir)
  - `class`
  - `style`
  - `attribute`

  Değer verilmezse tüm uyuşmazlık türlerine izin verilir.
