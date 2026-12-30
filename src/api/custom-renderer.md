# Özel Render Edici {#custom-renderer-api}

## createRenderer() {#createrenderer}

Özel bir render edici oluşturur. Düğüm oluşturmak ve değiştirmek için platforma özgü API'ler sağlarsanız DOM'un bulunmadığı ortamlarda da Vue'nun çekirdek çalışma zamanından yararlanabilirsiniz.

- **Tür**

  ```ts
  function createRenderer<HostNode, HostElement>(
    options: RendererOptions<HostNode, HostElement>
  ): Renderer<HostElement>

  interface Renderer<HostElement> {
    render: RootRenderFunction<HostElement>
    createApp: CreateAppFunction<HostElement>
  }

  interface RendererOptions<HostNode, HostElement> {
    patchProp(
      el: HostElement,
      key: string,
      prevValue: any,
      nextValue: any,
      namespace?: ElementNamespace,
      parentComponent?: ComponentInternalInstance | null,
    ): void
    insert(el: HostNode, parent: HostElement, anchor?: HostNode | null): void
    remove(el: HostNode): void
    createElement(
      type: string,
      namespace?: ElementNamespace,
      isCustomizedBuiltIn?: string,
      vnodeProps?: (VNodeProps & { [key: string]: any }) | null,
    ): HostElement
    createText(text: string): HostNode
    createComment(text: string): HostNode
    setText(node: HostNode, text: string): void
    setElementText(node: HostElement, text: string): void
    parentNode(node: HostNode): HostElement | null
    nextSibling(node: HostNode): HostNode | null
    querySelector?(selector: string): HostElement | null
    setScopeId?(el: HostElement, id: string): void
    cloneNode?(node: HostNode): HostNode
    insertStaticContent?(
      content: string,
      parent: HostElement,
      anchor: HostNode | null,
      namespace: ElementNamespace,
      start?: HostNode | null,
      end?: HostNode | null,
    ): [HostNode, HostNode]
  }
  ```

- **Örnek**

  ```js
  import { createRenderer } from '@vue/runtime-core'

  const { render, createApp } = createRenderer({
    patchProp,
    insert,
    remove,
    createElement
    // ...
  })

  // `render` düşük düzeyli API'dir
  // `createApp` bir uygulama örneği döndürür
  export { render, createApp }

  // Vue'nun çekirdek API'lerini yeniden dışa aktarın
  export * from '@vue/runtime-core'
  ```

  Vue'nun kendi `@vue/runtime-dom` paketi de [aynı API kullanılarak geliştirilmiştir](https://github.com/vuejs/core/blob/main/packages/runtime-dom/src/index.ts). Daha sade bir örnek görmek için Vue'nun kendi birim testleri için kullandığı ve yayımlamadığı [`@vue/runtime-test`](https://github.com/vuejs/core/blob/main/packages/runtime-test/src/index.ts) paketine göz atın.
