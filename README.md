# Vue.js Türkçe Dokümantasyon

[Vue 3 dokümantasyonunun](https://vuejs.org) topluluk tarafından sürdürülen Türkçe çevirisi. Siteyi [vuejs-docs-tr.vercel.app](https://vuejs-docs-tr.vercel.app/) adresinde okuyabilirsiniz.

> Bu, Vue ekibinin resmi bir projesi değildir.

Çeviriye yardım etmek için [katkı rehberine](.github/CONTRIBUTING.md) bakın.

## Yerelde Çalıştırma

Bu site [VitePress](https://github.com/vuejs/vitepress) ile oluşturulmuştur ve [@vue/theme](https://github.com/vuejs/vue-theme) bağımlılığına sahiptir. Site içeriği, `src` altında yer alan Markdown dosyalarında yazılır. Basit düzenlemeler için dosyayı doğrudan GitHub üzerinde düzenleyip Pull Request oluşturabilirsiniz.

Yerel geliştirme için paket yöneticisi olarak [pnpm](https://pnpm.io/) tercih edilir:

```bash
pnpm i
pnpm run dev
```

Bu proje için Node.js sürümünün `v20` veya üzeri olması gerekir. Ayrıca corepack'i etkinleştirmeniz önerilir:

```bash
corepack enable
```

## İçerik Üzerinde Çalışma

- Desteklenen [Markdown Extensions](https://vitepress.dev/guide/markdown) ve [Markdown içinde Vue söz dizimi kullanımı](https://vitepress.dev/guide/using-vue) için VitePress dokümantasyonuna bakın.

- Dokümantasyon içeriğini yazma ve sürdürmeye ilişkin kurallar ile öneriler için [Writing Guide](https://github.com/vuejs/docs/blob/main/.github/contributing/writing-guide.md) sayfasına bakın.

## Tema Üzerinde Çalışma

Tema tarafında değişiklik yapılması gerekiyorsa [dokümantasyonla birlikte tema geliştirme talimatlarını](https://github.com/vuejs/vue-theme#developing-with-real-content) inceleyin.
