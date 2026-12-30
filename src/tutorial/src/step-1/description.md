# Başlangıç {#getting-started}

Vue eğitimine hoş geldiniz!

Bu eğitimin amacı, Vue ile çalışmanın nasıl bir his olduğunu doğrudan tarayıcıda, hızlıca deneyimletmektir. Kapsamlı olmayı hedeflemez ve ilerlemeden önce her şeyi anlamanız gerekmez. Yine de tamamladıktan sonra her konuyu daha ayrıntılı ele alan <a target="_blank" href="/guide/introduction.html">Rehber</a>'i de mutlaka okuyun.

## Ön Koşullar {#prerequisites}

Bu eğitim temel düzeyde HTML, CSS ve JavaScript bildiğinizi varsayar. Frontend geliştirmede tamamen yeniyseniz ilk adım olarak doğrudan bir framework'e atlamak çok iyi bir fikir olmayabilir. Önce temelleri kavrayın, sonra geri dönün! Diğer framework'lerle ilgili deneyiminiz işinize yarar ama şart değildir.

## Bu Eğitim Nasıl Kullanılır? {#how-to-use-this-tutorial}

Kodu <span class="wide">sağ tarafta</span><span class="narrow">aşağıda</span> düzenleyebilir ve sonucun anında güncellendiğini görebilirsiniz. Her adım Vue'nun temel bir özelliğini tanıtır ve demoyu çalışır hâle getirmek için kodu tamamlamanız beklenir. Takılırsanız çalışan kodu gösteren bir "Bana göster!" düğmesi vardır. Bu düğmeye çok fazla güvenmemeye çalışın, sorunları kendi başınıza çözerek daha hızlı öğrenirsiniz.

Vue 2'den veya diğer framework'lerden gelen deneyimli bir geliştiriciyseniz, bu eğitimden en iyi şekilde yararlanmak için değiştirebileceğiniz birkaç ayar vardır. Yeni başlıyorsanız varsayılan ayarlarla devam etmenizi öneririz.

<details>
<summary>Eğitim Ayarlarının Ayrıntıları</summary>

- Vue iki API stili sunar: Options API ve Composition API. Bu eğitim ikisiyle de çalışacak şekilde tasarlanmıştır. Üstteki **API Tercihi** anahtarlarını kullanarak istediğiniz stili seçebilirsiniz. <a target="_blank" href="/guide/introduction.html#api-styles">API stilleri hakkında daha fazla bilgi edinin</a>.

- SFC modu ile HTML modu arasında da geçiş yapabilirsiniz. SFC modu, kod örneklerini <a target="_blank" href="/guide/introduction.html#single-file-components">Tek Dosyalı Bileşen</a> (Single-File Component), yani SFC biçiminde gösterir. Vue'yu bir derleme adımıyla (build step) kullanan geliştiricilerin çoğu bu biçimi kullanır. HTML modu ise derleme adımı olmadan kullanımı gösterir.

<div class="html">

:::tip
Kendi uygulamalarınızda HTML modunu derleme adımı olmadan kullanacaksanız, ya script'lerinizdeki import'ları şu şekilde değiştirin:

```js
import { ... } from 'vue/dist/vue.esm-bundler.js'
```

ya da derleme aracınızı `vue` paketini buna göre çözümleyecek şekilde yapılandırın. [Vite](https://vite.dev/) için örnek yapılandırma:

```js [vite.config.js]
export default {
  resolve: {
    alias: {
      vue: 'vue/dist/vue.esm-bundler.js'
    }
  }
}
```

Daha fazla bilgi için [Araçlar sayfasındaki ilgili bölüme](/guide/scaling-up/tooling.html#note-on-in-browser-template-compilation) bakın.
:::

</div>

</details>

Hazır mısınız? Başlamak için "Sonraki" düğmesine tıklayın.
