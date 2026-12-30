# Custom Elements {#custom-elements-api}

## defineCustomElement() {#definecustomelement}

Bu metot [`defineComponent`](#definecomponent) ile aynı argümanı kabul eder. Aralarındaki fark, `defineCustomElement()` metodunun native bir [custom element](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Using_custom_elements) sınıfının kurucusunu (constructor) döndürmesidir.

- **Tür**

  ```ts
  function defineCustomElement(
    component:
      | (ComponentOptions & CustomElementsOptions)
      | ComponentOptions['setup'],
    options?: CustomElementsOptions
  ): {
    new (props?: object): HTMLElement
  }

  interface CustomElementsOptions {
    styles?: string[]

    // Aşağıdaki seçenekler yalnızca 3.5+ sürümlerinde kullanılabilir
    configureApp?: (app: App) => void
    shadowRoot?: boolean
    nonce?: string
  }
  ```

  > Tür, okunabilirlik için sadeleştirilmiştir.

- **Ayrıntılar**

  `defineCustomElement()`, normal bileşen seçeneklerine ek olarak custom element'lere özgü birkaç seçeneği de destekler:

  - **`styles`**: elementin gölge köküne (shadow root) eklenecek satır içi CSS dizelerinden oluşan bir dizi.

  - **`configureApp`** <sup class="vt-badge" data-text="3.5+"/>: custom element'in Vue uygulama örneğini (instance) yapılandırmak için kullanılabilen bir fonksiyon.

  - **`shadowRoot`** <sup class="vt-badge" data-text="3.5+"/>: `boolean`, varsayılan değeri `true`. Custom element'i gölge kökü olmadan render etmek için `false` olarak ayarlayın. Bu durumda custom element olarak kullanılan Tek Dosyalı Bileşenlerdeki (SFC) `<style>` etiketinin içeriği artık kapsüllenmez.

  - **`nonce`** <sup class="vt-badge" data-text="3.5+"/>: `string`. Bir değer verirseniz Vue bu değeri gölge köküne eklediği stil etiketlerinin `nonce` niteliğine atar.

  Bu seçenekleri bileşen tanımına eklemek yerine ikinci bir argüman olarak da verebilirsiniz:

  ```js
  import Element from './MyElement.ce.vue'

  defineCustomElement(Element, {
    configureApp(app) {
      // ...
    }
  })
  ```

  Metot, [`customElements.define()`](https://developer.mozilla.org/en-US/docs/Web/API/CustomElementRegistry/define) ile kaydedebileceğiniz bir custom element kurucusu döndürür.

- **Örnek**

  ```js
  import { defineCustomElement } from 'vue'

  const MyVueElement = defineCustomElement({
    /* bileşen seçenekleri */
  })

  // Custom element'i kaydedin.
  customElements.define('my-vue-element', MyVueElement)
  ```

- **Ayrıca bakınız**

  - [Rehber - Vue ile Custom Element Oluşturma](/guide/extras/web-components#building-custom-elements-with-vue)

  - Ayrıca `defineCustomElement()` metodunu Tek Dosyalı Bileşenlerle kullanırken [özel yapılandırma](/guide/extras/web-components#sfc-as-custom-element) gerektiğini unutmayın.

## useHost() <sup class="vt-badge" data-text="3.5+"/> {#usehost}

Geçerli Vue custom element'inin konak elementini (host element) döndüren bir Composition API yardımcısıdır.

## useShadowRoot() <sup class="vt-badge" data-text="3.5+"/> {#useshadowroot}

Geçerli Vue custom element'inin gölge kökünü döndüren bir Composition API yardımcısıdır.

## this.$host <sup class="vt-badge" data-text="3.5+"/> {#this-host}

Geçerli Vue custom element'inin konak elementini dışa açan bir Options API özelliğidir.
