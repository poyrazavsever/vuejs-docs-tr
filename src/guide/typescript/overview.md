---
outline: deep
---

# Genel Bakış {#using-vue-with-typescript}

TypeScript gibi bir tür sistemi, sık karşılaşılan pek çok hatayı derleme sırasında statik analizle (static analysis) saptayabilir. Böylece üretim ortamında çalışma zamanı hatalarıyla karşılaşma olasılığı azalır ve büyük ölçekli uygulamalarda kodu daha güvenle yeniden düzenleyebiliriz. TypeScript ayrıca IDE'lerde tür bilgisine dayalı otomatik tamamlama sunarak geliştiricilerin işini kolaylaştırır.

Vue'nun kendisi TypeScript ile yazılmıştır ve birinci sınıf TypeScript desteği sunar. Tüm resmî Vue paketleri, hazır olarak çalışması beklenen tür bildirimlerini içerir.

## Proje Kurulumu {#project-setup}

Resmî proje iskeleti oluşturma aracı [`create-vue`](https://github.com/vuejs/create-vue), [Vite](https://vite.dev/) tabanlı ve TypeScript kullanmaya hazır bir Vue projesi oluşturmak için seçenekler sunar.

### Genel Bakış {#overview}

Vite tabanlı bir kurulumda geliştirme sunucusu ve paketleyici (bundler) yalnızca kaynaktan kaynağa derleme (transpilation) yapar. Tür denetimi yapmazlar. Böylece Vite geliştirme sunucusu TypeScript kullandığınızda bile son derece hızlı çalışır.

- Geliştirme sırasında tür hatalarını anında görmek için [IDE'nizi iyi yapılandırmanızı](#ide-support) öneririz.

- Tek Dosyalı Bileşen (SFC) kullanıyorsanız komut satırından tür denetimi yapmak ve tür bildirimleri üretmek için [`vue-tsc`](https://github.com/vuejs/language-tools/tree/master/packages/tsc) yardımcı aracını kullanın. `vue-tsc`, TypeScript'in kendi komut satırı arayüzü olan `tsc` için bir sarmalayıcıdır. Büyük ölçüde `tsc` gibi çalışır ve TypeScript dosyalarının yanı sıra Vue SFC'lerini de destekler. `vue-tsc`'yi izleme modunda (watch mode) Vite geliştirme sunucusuyla paralel çalıştırabilir veya denetimleri ayrı bir iş parçacığında (worker thread) yürüten [vite-plugin-checker](https://vite-plugin-checker.netlify.app/) gibi bir Vite plugin'i kullanabilirsiniz.

- Vue CLI da TypeScript desteği sunar ancak artık bu aracı önermiyoruz. [Aşağıdaki notlara](#note-on-vue-cli-and-ts-loader) bakın.

### IDE Desteği {#ide-support}

- [Visual Studio Code](https://code.visualstudio.com/) (VS Code), TypeScript için hazır olarak güçlü destek sunar. Bu nedenle VS Code'u özellikle öneririz.

  - [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (önceki adıyla Volar), Vue SFC'lerinde TypeScript desteğinin yanı sıra pek çok yararlı özellik sunan resmî VS Code eklentisidir.

    :::tip
    Vue - Official eklentisi, Vue 2 için sunduğumuz önceki resmî VS Code eklentisi [Vetur](https://marketplace.visualstudio.com/items?itemName=octref.vetur)'un yerini alır. Vetur yüklüyse Vue 3 projelerinde devre dışı bıraktığınızdan emin olun.
    :::

- [WebStorm](https://www.jetbrains.com/webstorm/) da hem TypeScript hem Vue desteğini hazır olarak sunar. Diğer JetBrains IDE'leri de ikisini hazır olarak veya [ücretsiz bir eklenti](https://plugins.jetbrains.com/plugin/9442-vue-js) aracılığıyla destekler. 2023.2 sürümünden itibaren WebStorm ve Vue eklentisi, Vue Dil Sunucusu (Vue Language Server) için yerleşik destek sunar. Settings > Languages & Frameworks > TypeScript > Vue altında Vue hizmetini tüm TypeScript sürümlerinde Volar entegrasyonunu kullanacak şekilde ayarlayabilirsiniz. Varsayılan olarak TypeScript 5.0 ve üzeri sürümlerde Volar kullanılır.

### `tsconfig.json` Dosyasını Yapılandırma {#configuring-tsconfig-json}

`create-vue` ile oluşturulan projeler, önceden yapılandırılmış bir `tsconfig.json` dosyası içerir. Temel yapılandırma projeden ayrılarak [`@vue/tsconfig`](https://github.com/vuejs/tsconfig) paketinde tutulur. Proje içinde farklı ortamlarda çalışan kodun doğru türleri kullanmasını sağlamak için [Proje Başvuruları](https://www.typescriptlang.org/docs/handbook/project-references.html) özelliğini kullanırız. Örneğin, uygulama kodu ve test kodu farklı global değişkenlere sahip olmalıdır.

`tsconfig.json` dosyasını elle yapılandırırken şu seçeneklere dikkat edin:

- Vite, TypeScript'i kaynaktan kaynağa derlemek için [esbuild](https://esbuild.github.io/) kullanır ve dosyaları tek tek derlemenin getirdiği kısıtlamalara tabidir. Bu nedenle [`compilerOptions.isolatedModules`](https://www.typescriptlang.org/tsconfig#isolatedModules) seçeneği `true` olarak ayarlanır. [`compilerOptions.verbatimModuleSyntax`](https://www.typescriptlang.org/tsconfig#verbatimModuleSyntax), [`isolatedModules` seçeneğinin bir üst kümesidir](https://github.com/microsoft/TypeScript/issues/53601) ve o da iyi bir seçimdir. [`@vue/tsconfig`](https://github.com/vuejs/tsconfig) bu seçeneği kullanır.

- Options API kullanıyorsanız bileşen seçeneklerinde `this` için tür denetiminden yararlanmak üzere [`compilerOptions.strict`](https://www.typescriptlang.org/tsconfig#strict) seçeneğini `true` olarak ayarlamanız veya en azından `strict` bayrağının bir parçası olan [`compilerOptions.noImplicitThis`](https://www.typescriptlang.org/tsconfig#noImplicitThis) seçeneğini etkinleştirmeniz gerekir. Aksi hâlde `this`, `any` türünde kabul edilir.

- Derleme aracınızda modülleri çözümlemek için takma adlar (resolver alias) tanımladıysanız bunları [`compilerOptions.paths`](https://www.typescriptlang.org/tsconfig#paths) üzerinden TypeScript için de tanımlamanız gerekir. `create-vue` ile oluşturulan projelerde varsayılan olarak tanımlanan `@/*` takma adı buna bir örnektir.

- Vue ile TSX kullanmayı düşünüyorsanız [`compilerOptions.jsx`](https://www.typescriptlang.org/tsconfig#jsx) seçeneğini `"preserve"`, [`compilerOptions.jsxImportSource`](https://www.typescriptlang.org/tsconfig#jsxImportSource) seçeneğini `"vue"` olarak ayarlayın.

Ayrıca bakınız:

- [TypeScript derleyici seçeneklerinin resmî belgeleri](https://www.typescriptlang.org/docs/handbook/compiler-options.html)
- [esbuild ile TypeScript derlerken dikkat edilmesi gereken noktalar](https://esbuild.github.io/content-types/#typescript-caveats)

### Vue CLI ve `ts-loader` Hakkında Not {#note-on-vue-cli-and-ts-loader}

Vue CLI gibi webpack tabanlı kurulumlarda tür denetimini modül dönüştürme sürecinin bir parçası olarak yapmak yaygındır. Örneğin bunun için `ts-loader` kullanılır. Ancak bu iyi bir çözüm değildir çünkü tür denetimi için tür sisteminin modül grafiğinin (module graph) tamamını bilmesi gerekir. Tek tek modüllerin dönüştürüldüğü aşama tür denetimi için uygun değildir. Bu aşamada yapılan tür denetimi şu sorunlara yol açar:

- `ts-loader` yalnızca dönüştürülmüş kodda tür denetimi yapabilir. Bu yüzden bildirdiği hatalar, IDE'lerin veya `vue-tsc`'nin doğrudan kaynak kodda gösterdiği hatalarla örtüşmez.

- Tür denetimi yavaş olabilir. Kod dönüştürmeleriyle aynı iş parçacığında veya süreçte çalıştığında tüm uygulamanın derleme hızını önemli ölçüde etkiler.

- IDE'miz zaten ayrı bir süreçte tür denetimi yapar. Bu yüzden aynı denetimi derleme sırasında tekrarlamak uğruna geliştirme sürecini yavaşlatmaya değmez.

Şu anda Vue 3 ve TypeScript'i Vue CLI üzerinden kullanıyorsanız Vite'a geçmenizi özellikle öneririz. TypeScript kodunu tür denetimi yapmadan yalnızca kaynaktan kaynağa derlemenizi sağlayacak CLI seçenekleri üzerinde de çalışıyoruz. Böylece tür denetimi için `vue-tsc`'ye geçebileceksiniz.

## Genel Kullanım Notları {#general-usage-notes}

### `defineComponent()` {#definecomponent}

TypeScript'in bileşen seçeneklerinde doğru tür çıkarımı (type inference) yapabilmesi için bileşenleri [`defineComponent()`](/api/general#definecomponent) ile tanımlamamız gerekir:

```ts
import { defineComponent } from 'vue'

export default defineComponent({
  // tür çıkarımı etkin
  props: {
    name: String,
    msg: { type: String, required: true }
  },
  data() {
    return {
      count: 1
    }
  },
  mounted() {
    this.name // tür: string | undefined
    this.msg // tür: string
    this.count // tür: number
  }
})
```

Composition API'yi `<script setup>` olmadan kullandığınızda `defineComponent()`, `setup()`'a aktarılan prop'ların türlerini de çıkarabilir:

```ts
import { defineComponent } from 'vue'

export default defineComponent({
  // tür çıkarımı etkin
  props: {
    message: String
  },
  setup(props) {
    props.message // tür: string | undefined
  }
})
```

Ayrıca bakınız:

- [webpack ve Tree-shaking Hakkında Not](/api/general#note-on-webpack-treeshaking)
- [`defineComponent` için tür testleri](https://github.com/vuejs/core/blob/main/packages-private/dts-test/defineComponent.test-d.tsx)

:::tip
`defineComponent()`, düz JavaScript ile tanımlanan bileşenlerde de tür çıkarımı sağlar.
:::

### Tek Dosyalı Bileşenlerde Kullanım {#usage-in-single-file-components}

SFC'lerde TypeScript kullanmak için `<script>` etiketlerine `lang="ts"` niteliğini ekleyin. `lang="ts"` kullanıldığında tüm şablon ifadeleri de daha sıkı tür denetiminden geçer.

```vue
<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  data() {
    return {
      count: 1
    }
  }
})
</script>

<template>
  <!-- tür denetimi ve otomatik tamamlama etkin -->
  {{ count.toFixed(2) }}
</template>
```

`lang="ts"` niteliğini `<script setup>` ile de kullanabilirsiniz:

```vue
<script setup lang="ts">
// TypeScript etkin
import { ref } from 'vue'

const count = ref(1)
</script>

<template>
  <!-- tür denetimi ve otomatik tamamlama etkin -->
  {{ count.toFixed(2) }}
</template>
```

### Şablonlarda TypeScript {#typescript-in-templates}

`<script lang="ts">` veya `<script setup lang="ts">` kullandığınızda `<template>`, bağlama ifadelerinde de TypeScript'i destekler. Bu destek, şablon ifadelerinde tür dönüştürme (type casting) yapmanız gerektiğinde işe yarar.

Bunu göstermek için kurgulanmış bir örnek:

```vue
<script setup lang="ts">
let x: string | number = 1
</script>

<template>
  <!-- x bir dize olabileceği için hata verir -->
  {{ x.toFixed(2) }}
</template>
```

Bu hatayı satır içi tür dönüştürmeyle aşabilirsiniz:

```vue{6}
<script setup lang="ts">
let x: string | number = 1
</script>

<template>
  {{ (x as number).toFixed(2) }}
</template>
```

:::tip
Vue CLI veya webpack tabanlı bir kurulum kullanıyorsanız şablon ifadelerinde TypeScript kullanmak için `vue-loader@^16.8.0` gerekir.
:::

### TSX ile Kullanım {#usage-with-tsx}

Vue, JSX veya TSX ile bileşen yazmayı da destekler. Ayrıntılar [Render Fonksiyonları ve JSX](/guide/extras/render-function.html#jsx-tsx) rehberinde yer alır.

## Generic Bileşenler {#generic-components}

Vue, generic bileşenleri iki durumda destekler:

- SFC'lerde [`generic` niteliğine sahip `<script setup>`](/api/sfc-script-setup.html#generics) ile
- Render fonksiyonu (render function) veya JSX kullanan bileşenlerde [`defineComponent()`'in fonksiyon imzası](/api/general.html#function-signature) ile

## API'ye Özgü Kullanım Örnekleri {#api-specific-recipes}

- [Composition API ile TS](./composition-api)
- [Options API ile TS](./options-api)
