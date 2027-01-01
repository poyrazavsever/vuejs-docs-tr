# Seçenekler: Render Etme {#options-rendering}

## template {#template}

Bileşenin dize şablonu.

- **Tür**

  ```ts
  interface ComponentOptions {
    template?: string
  }
  ```

- **Ayrıntılar**

  Vue, `template` seçeneğiyle verilen şablonu çalışma zamanında ihtiyaç duyduğu anda derler. Bu seçenek yalnızca şablon derleyicisini içeren bir Vue derlemesi kullanıldığında desteklenir. Şablon derleyicisi, adında `runtime` kelimesi geçen Vue derlemelerinde (örneğin `vue.runtime.esm-bundler.js`) **YER ALMAZ**. Farklı derlemeler hakkında daha fazla ayrıntı için [dağıtım dosyaları rehberine](https://github.com/vuejs/core/tree/main/packages/vue#which-dist-file-to-use) bakın.

  Dize `#` ile başlıyorsa Vue bu dizeyi `querySelector` için seçici olarak kullanır ve seçilen elementin `innerHTML` değerini şablon dizesi olarak alır. Böylece kaynak şablonu HTML'in kendi `<template>` elementleriyle yazabilirsiniz.

  Aynı bileşende `render` seçeneği de varsa `template` yok sayılır.

  Uygulamanızın kök bileşeninde `template` ve `render` seçeneklerinden hiçbiri belirtilmemişse Vue, uygulamanın mount edildiği elementin `innerHTML` değerini şablon olarak kullanmayı dener.

  :::warning Güvenlik Notu
  Yalnızca güvenebileceğiniz şablon kaynaklarını kullanın. Kullanıcının sağladığı içeriği şablon olarak kullanmayın. Daha fazla ayrıntı için rehberin [Güvenlik](/guide/best-practices/security#rule-no-1-never-use-non-trusted-templates) sayfasına bakın.
  :::

## render {#render}

Bileşenin sanal DOM ağacını programatik olarak döndüren fonksiyon.

- **Tür**

  ```ts
  interface ComponentOptions {
    render?: (this: ComponentPublicInstance) => VNodeChild
  }

  type VNodeChild = VNodeChildAtom | VNodeArrayChildren

  type VNodeChildAtom =
    | VNode
    | string
    | number
    | boolean
    | null
    | undefined
    | void

  type VNodeArrayChildren = (VNodeArrayChildren | VNodeChildAtom)[]
  ```

- **Ayrıntılar**

  `render`, dize şablonlarına bir alternatiftir. Bileşenin render çıktısını tanımlarken JavaScript'in tüm olanaklarından yararlanmanızı sağlar.

  Tek Dosyalı Bileşenlerdeki (SFC) şablonlar gibi önceden derlenen şablonlar, derleme sırasında `render` seçeneğine dönüştürülür. Bir bileşende hem `render` hem de `template` varsa `render` önceliklidir.

- **Ayrıca bakınız**
  - [Render Mekanizması](/guide/extras/rendering-mechanism)
  - [Render Fonksiyonları ve JSX](/guide/extras/render-function)

## compilerOptions {#compileroptions}

Bileşenin şablonu için çalışma zamanı derleyicisinin seçeneklerini yapılandırır.

- **Tür**

  ```ts
  interface ComponentOptions {
    compilerOptions?: {
      isCustomElement?: (tag: string) => boolean
      whitespace?: 'condense' | 'preserve' // varsayılan: 'condense'
      delimiters?: [string, string] // varsayılan: ['{{', '}}']
      comments?: boolean // varsayılan: false
    }
  }
  ```

- **Ayrıntılar**

  Bu yapılandırma seçeneği yalnızca tam derleme (yani şablonları tarayıcıda derleyebilen bağımsız `vue.js`) kullanıldığında dikkate alınır. Uygulama düzeyindeki [app.config.compilerOptions](/api/application#app-config-compileroptions) ile aynı seçenekleri destekler. Bu bileşen için burada belirtilen ayarlar önceliklidir.

- **Ayrıca bakınız** [app.config.compilerOptions](/api/application#app-config-compileroptions)

## slots<sup class="vt-badge ts"/> {#slots}

- Yalnızca 3.3+ sürümlerinde desteklenir

Render fonksiyonlarında (render function) slot'ları programatik olarak kullanırken tür çıkarımına (type inference) yardımcı olan bir seçenek.

- **Ayrıntılar**

  Bu seçeneğin çalışma zamanındaki değeri kullanılmaz. Gerçek türleri `SlotsType` yardımcı türüyle tür dönüştürme (type casting) yaparak belirtmelisiniz:

  ```ts
  import { SlotsType } from 'vue'

  defineComponent({
    slots: Object as SlotsType<{
      default: { foo: string; bar: number }
      item: { data: number }
    }>,
    setup(props, { slots }) {
      expectType<
        undefined | ((scope: { foo: string; bar: number }) => any)
      >(slots.default)
      expectType<undefined | ((scope: { data: number }) => any)>(
        slots.item
      )
    }
  })
  ```
