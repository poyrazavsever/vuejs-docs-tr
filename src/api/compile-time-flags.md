---
outline: deep
---

# Derleme Zamanı Bayrakları {#compile-time-flags}

:::tip
Derleme zamanı bayrakları yalnızca Vue'nun `esm-bundler` derlemesini (yani `vue/dist/vue.esm-bundler.js` dosyasını) kullanırken geçerlidir.
:::

Vue'yu bir derleme adımıyla (build step) kullanırken belirli özellikleri etkinleştirmek veya devre dışı bırakmak için çeşitli derleme zamanı bayraklarını yapılandırabilirsiniz. Bu sayede devre dışı bıraktığınız özellikler tree-shaking ile nihai bundle'dan çıkarılabilir.

Bu bayrakları açıkça yapılandırmasanız da Vue çalışır. Yine de ilgili özelliklerin mümkün olduğunda bundle'dan doğru şekilde çıkarılabilmesi için bayrakları her zaman yapılandırmanızı öneririz.

Bayrakları kullandığınız derleme aracına (build tool) göre nasıl yapılandıracağınızı öğrenmek için [Yapılandırma Rehberleri](#configuration-guides) bölümüne bakın.

## `__VUE_OPTIONS_API__` {#VUE_OPTIONS_API}

- **Varsayılan:** `true`

  Options API desteğini etkinleştirir veya devre dışı bırakır. Bu desteği devre dışı bırakırsanız bundle boyutu küçülür ancak Options API'ye dayanan üçüncü taraf kütüphanelerle uyumluluk etkilenebilir.

## `__VUE_PROD_DEVTOOLS__` {#VUE_PROD_DEVTOOLS}

- **Varsayılan:** `false`

  Üretim derlemelerinde (production build) devtools desteğini etkinleştirir veya devre dışı bırakır. Bu destek etkinleştirildiğinde bundle'a daha fazla kod eklenir. Bu nedenle devtools desteğini yalnızca hata ayıklama amacıyla etkinleştirmenizi öneririz.

## `__VUE_PROD_HYDRATION_MISMATCH_DETAILS__` {#VUE_PROD_HYDRATION_MISMATCH_DETAILS}

- **Varsayılan:** `false`

  Üretim derlemelerinde hydration uyuşmazlıklarına ilişkin ayrıntılı uyarıları etkinleştirir veya devre dışı bırakır. Bu uyarılar etkinleştirildiğinde bundle'a daha fazla kod eklenir. Bu nedenle ayrıntılı uyarıları yalnızca hata ayıklama amacıyla etkinleştirmenizi öneririz.

- Yalnızca 3.4+ sürümlerinde kullanılabilir

## Yapılandırma Rehberleri {#configuration-guides}

### Vite {#vite}

`@vitejs/plugin-vue`, bu bayraklar için varsayılan değerleri otomatik olarak sağlar. Varsayılan değerleri değiştirmek için Vite'ın [`define` yapılandırma seçeneğini](https://vite.dev/config/shared-options.html#define) kullanın:

```js [vite.config.js]
import { defineConfig } from 'vite'

export default defineConfig({
  define: {
    // üretim derlemesinde hydration uyuşmazlığı ayrıntılarını etkinleştirin
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'true'
  }
})
```

### vue-cli {#vue-cli}

`@vue/cli-service`, bu bayrakların bazıları için varsayılan değerleri otomatik olarak sağlar. Değerleri yapılandırmak veya değiştirmek için:

```js [vue.config.js]
module.exports = {
  chainWebpack: (config) => {
    config.plugin('define').tap((definitions) => {
      Object.assign(definitions[0], {
        __VUE_OPTIONS_API__: 'true',
        __VUE_PROD_DEVTOOLS__: 'false',
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false'
      })
      return definitions
    })
  }
}
```

### webpack {#webpack}

Bayrakları webpack'in [DefinePlugin](https://webpack.js.org/plugins/define-plugin/) plugin'ini kullanarak tanımlamalısınız:

```js [webpack.config.js]
module.exports = {
  // ...
  plugins: [
    new webpack.DefinePlugin({
      __VUE_OPTIONS_API__: 'true',
      __VUE_PROD_DEVTOOLS__: 'false',
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false'
    })
  ]
}
```

### Rollup {#rollup}

Bayrakları [@rollup/plugin-replace](https://github.com/rollup/plugins/tree/master/packages/replace) kullanarak tanımlamalısınız:

```js [rollup.config.js]
import replace from '@rollup/plugin-replace'

export default {
  plugins: [
    replace({
      __VUE_OPTIONS_API__: 'true',
      __VUE_PROD_DEVTOOLS__: 'false',
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false'
    })
  ]
}
```
