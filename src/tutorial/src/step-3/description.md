# Nitelik Bağlama {#attribute-bindings}

Vue'da çift süslü parantezleri (mustache) yalnızca metin interpolasyonu (interpolation) için kullanırız. Bir niteliği dinamik bir değere bağlamak için `v-bind` yönergesini (directive) kullanırız:

```vue-html
<div v-bind:id="dynamicId"></div>
```

**Yönerge**, `v-` önekiyle başlayan özel bir niteliktir. Yönergeler Vue'nun şablon söz diziminin bir parçasıdır. Metin interpolasyonunda olduğu gibi yönergelerin değerleri de bileşenin durumuna (state) erişebilen JavaScript ifadeleridir. `v-bind` ve yönergelerin söz dizimiyle ilgili tüm ayrıntıları rehberin <a target="_blank" href="/guide/essentials/template-syntax.html">Şablon Söz Dizimi</a> bölümünde ele alıyoruz.

İki noktadan sonraki kısım (`:id`) yönergenin "argümanı"dır. Bu örnekte Vue, elementin `id` niteliğini bileşenin durumundaki `dynamicId` özelliğiyle eşitler.

`v-bind` çok sık kullanıldığı için kendine özgü bir kısa yazımı vardır:

```vue-html
<div :id="dynamicId"></div>
```

Şimdi `<h1>` elementine dinamik bir `class` bağlaması eklemeyi deneyin. Bağlamanın değeri olarak `titleClass` <span class="options-api">veri özelliğini</span><span class="composition-api">ref'ini</span> kullanın. Bağlamayı doğru yaptıysanız metnin rengi kırmızıya dönmeli.
