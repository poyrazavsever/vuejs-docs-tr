# Özel Nitelikler {#built-in-special-attributes}

## key {#key}

Özel `key` niteliği temel olarak Vue'nun sanal DOM algoritmasına ipucu verir. Algoritma, yeni düğüm listesini eskisiyle karşılaştırırken vnode'ları bu ipucuyla ayırt eder.

- **Beklenen değer:** `number | string | symbol`

- **Ayrıntılar**

  Anahtar kullanılmadığında Vue, elementlerin olabildiğince az yer değiştirmesini sağlayan ve aynı türdeki elementleri mümkün olduğunca yerinde patch ederek yeniden kullanmaya çalışan bir algoritma kullanır. Anahtar kullanıldığında Vue, anahtarların sırası değiştikçe elementleri de buna göre yeniden sıralar. Anahtarı yeni listede bulunmayan elementleri her zaman kaldırır veya yok eder.

  Aynı üst elemente bağlı her alt elementin **benzersiz bir anahtarı** olması gerekir. Yinelenen anahtarlar render hatalarına neden olur.

  Bu nitelik en sık `v-for` ile birlikte kullanılır:

  ```vue-html
  <ul>
    <li v-for="item in items" :key="item.id">...</li>
  </ul>
  ```

  Bu nitelikle Vue'yu, bir elementi veya bileşeni yeniden kullanmak yerine yenisiyle değiştirmeye de zorlayabilirsiniz. Bu, şunları yapmak istediğinizde yararlı olabilir:

  - Bir bileşenin yaşam döngüsü kancalarını (lifecycle hook) düzgün biçimde tetiklemek
  - Geçişleri tetiklemek

  Örneğin:

  ```vue-html
  <transition>
    <span :key="text">{{ text }}</span>
  </transition>
  ```

  `text` değiştiğinde `<span>` patch edilmek yerine her zaman yenisiyle değiştirilir, dolayısıyla bir geçiş tetiklenir.

- **Ayrıca bakınız** [Rehber - Liste Render Etme - `key` ile Durumu Koruma](/guide/essentials/list#maintaining-state-with-key)

## ref {#ref}

Bir [şablon ref'ini](/guide/essentials/template-refs) (template ref) belirtir.

- **Beklenen değer:** `string | Function`

- **Ayrıntılar**

  `ref`, bir elemente veya alt bileşene ait referansı kaydetmek için kullanılır.

  Options API'de referans, bileşenin `this.$refs` nesnesine kaydedilir:

  ```vue-html
  <!-- this.$refs.p olarak saklanır -->
  <p ref="p">merhaba</p>
  ```

  Composition API'de referans, aynı adla oluşturulan bir ref'te saklanır:

  ```vue
  <script setup>
  import { useTemplateRef } from 'vue'

  const pRef = useTemplateRef('p')
  </script>

  <template>
    <p ref="p">merhaba</p>
  </template>
  ```

  `ref` sıradan bir DOM elementinde kullanılırsa referans o element olur. Alt bileşende kullanılırsa referans, alt bileşenin örneği (instance) olur.

  `ref` niteliğine değer olarak bir fonksiyon da verebilirsiniz. Böylece referansın nerede saklanacağını tamamen siz belirleyebilirsiniz:

  ```vue-html
  <ChildComponent :ref="(el) => child = el" />
  ```

  Ref'lerin ne zaman kaydedildiğine dikkat edin. Ref'ler render fonksiyonu (render function) çalıştığında oluşturulduğu için onlara erişmeden önce bileşenin mount edilmesini beklemeniz gerekir.

  Ayrıca `this.$refs` tepkisel değildir. Bu nedenle şablonlarda veri bağlamak için onu kullanmaya çalışmamalısınız.

- **Ayrıca bakınız**
  - [Rehber - Şablon Ref'leri](/guide/essentials/template-refs)
  - [Rehber - Şablon Ref'lerine Tür Verme](/guide/typescript/composition-api#typing-template-refs) <sup class="vt-badge ts" />
  - [Rehber - Bileşen Şablon Ref'lerine Tür Verme](/guide/typescript/composition-api#typing-component-template-refs) <sup class="vt-badge ts" />

## is {#is}

[Dinamik bileşenleri](/guide/essentials/component-basics#dynamic-components) bağlamak için kullanılır.

- **Beklenen değer:** `string | Component`

- **Native elementlerde kullanım**
 
  - Yalnızca 3.1+ sürümlerinde desteklenir

  `is` niteliği native bir HTML elementinde kullanıldığında, web platformunun native bir özelliği olan [özelleştirilmiş yerleşik element](https://html.spec.whatwg.org/multipage/custom-elements.html#custom-elements-customized-builtin-example) olarak yorumlanır.

  Ancak [DOM İçi Şablonları Ayrıştırırken Dikkat Edilmesi Gereken Noktalar](/guide/essentials/component-basics#in-dom-template-parsing-caveats) bölümünde açıklanan durumda Vue'nun native bir elementi bir Vue bileşeniyle değiştirmesi gerekebilir. `is` niteliğinin değerinin başına `vue:` ekleyerek Vue'nun elementi bir Vue bileşeni olarak render etmesini sağlayabilirsiniz:

  ```vue-html
  <table>
    <tr is="vue:my-row-component"></tr>
  </table>
  ```

- **Ayrıca bakınız**

  - [Özel Elementler - `<component>`](/api/built-in-special-elements#component)
  - [Dinamik Bileşenler](/guide/essentials/component-basics#dynamic-components)
