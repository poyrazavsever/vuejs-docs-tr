# Seçenekler: Diğer {#options-misc}

## name {#name}

Bileşenin görünen adını (display name) açıkça belirtmenizi sağlar.

- **Tür**

  ```ts
  interface ComponentOptions {
    name?: string
  }
  ```

- **Ayrıntılar**

  Bileşenin adı şu durumlarda kullanılır:

  - Bileşen, kendi şablonunda bu adla kendisine özyinelemeli olarak başvurur.
  - Vue DevTools'un bileşen inceleme ağacında bileşen bu adla görünür.
  - Uyarılarda bileşenin hiyerarşideki yolu (component trace) gösterilirken bu ad kullanılır.

  Tek Dosyalı Bileşen (SFC) kullandığınızda bileşen kendi adını zaten dosya adından çıkarır. Örneğin dosyanın adı `MyComponent.vue` ise bileşenin görünen adı "MyComponent" olur.

  Bir bileşeni [`app.component`](/api/application#app-component) ile global olarak kaydettiğinizde bileşenin global kimliği otomatik olarak bileşenin adı olur.

  `name` seçeneği, çıkarılan adı geçersiz kılmanızı veya ad çıkarılamadığında (örneğin derleme araçları kullanılmadığında ya da SFC olmayan satır içi bir bileşende) açıkça bir ad vermenizi sağlar.

  [`<KeepAlive>`](/guide/built-ins/keep-alive) içinde hangi bileşenlerin önbelleğe alınabileceğini belirlemek için `include / exclude` prop'larıyla eşleştirme yaparken `name` seçeneğini açıkça belirtmeniz gerekir.

  :::tip
  3.2.34 sürümünden itibaren `<script setup>` kullanan bir Tek Dosyalı Bileşen, `name` seçeneğini dosya adına göre otomatik olarak çıkarır. Böylece `<KeepAlive>` ile kullanıldığında bile adı elle tanımlamak gerekmez.
  :::

## inheritAttrs {#inheritattrs}

Bileşenin varsayılan nitelik aktarma davranışının etkin olup olmayacağını denetler.

- **Tür**

  ```ts
  interface ComponentOptions {
    inheritAttrs?: boolean // varsayılan: true
  }
  ```

- **Ayrıntılar**

  Vue varsayılan olarak üst kapsamdaki nitelik bağlamalarından prop olarak tanınmayanları aktarılan nitelik (fallthrough attribute) olarak ele alır. Yani alt bileşenin tek bir kök elementi varsa bu bağlamalar o elemente normal HTML nitelikleri olarak uygulanır. Hedef bir elementi veya başka bir bileşeni sarmalayan bir bileşen yazarken bu davranışı her zaman istemeyebilirsiniz. `inheritAttrs` değerini `false` yaparak bu varsayılan davranışı devre dışı bırakabilirsiniz. Bu niteliklere bileşen örneğinin (instance) `$attrs` özelliği üzerinden erişebilir ve bunları `v-bind` ile kök dışındaki bir elemente açıkça bağlayabilirsiniz.

- **Örnek**

  <div class="options-api">

  ```vue
  <script>
  export default {
    inheritAttrs: false,
    props: ['label', 'value'],
    emits: ['input']
  }
  </script>

  <template>
    <label>
      {{ label }}
      <input
        v-bind="$attrs"
        v-bind:value="value"
        v-on:input="$emit('input', $event.target.value)"
      />
    </label>
  </template>
  ```

  </div>
  <div class="composition-api">

  Bu seçeneği `<script setup>` kullanan bir bileşende tanımlarken [`defineOptions`](/api/sfc-script-setup#defineoptions) makrosunu kullanabilirsiniz:

  ```vue
  <script setup>
  defineProps(['label', 'value'])
  defineEmits(['input'])
  defineOptions({
    inheritAttrs: false
  })
  </script>

  <template>
    <label>
      {{ label }}
      <input
        v-bind="$attrs"
        v-bind:value="value"
        v-on:input="$emit('input', $event.target.value)"
      />
    </label>
  </template>
  ```

  </div>

- **Ayrıca bakınız**

  - [Aktarılan Nitelikler](/guide/components/attrs)
  <div class="composition-api">

  - [Normal `<script>` içinde `inheritAttrs` kullanımı](/api/sfc-script-setup.html#usage-alongside-normal-script)
  </div>

## components {#components}

Bileşen örneğinde kullanılabilecek bileşenleri kaydeden nesne.

- **Tür**

  ```ts
  interface ComponentOptions {
    components?: { [key: string]: Component }
  }
  ```

- **Örnek**

  ```js
  import Foo from './Foo.vue'
  import Bar from './Bar.vue'

  export default {
    components: {
      // kısa yazım
      Foo,
      // farklı bir adla kaydet
      RenamedBar: Bar
    }
  }
  ```

- **Ayrıca bakınız** [Bileşen Kaydı](/guide/components/registration)

## directives {#directives}

Bileşen örneğinde kullanılabilecek yönergeleri (directive) kaydeden nesne.

- **Tür**

  ```ts
  interface ComponentOptions {
    directives?: { [key: string]: Directive }
  }
  ```

- **Örnek**

  ```js
  export default {
    directives: {
      // şablonda v-focus kullanımını etkinleştirir
      focus: {
        mounted(el) {
          el.focus()
        }
      }
    }
  }
  ```

  ```vue-html
  <input v-focus>
  ```

- **Ayrıca bakınız** [Özel Yönergeler](/guide/reusability/custom-directives)
