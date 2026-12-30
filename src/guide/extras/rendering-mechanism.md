---
outline: deep
---

# Render Mekanizması {#rendering-mechanism}

Vue bir şablonu nasıl gerçek DOM düğümlerine dönüştürür? Bu DOM düğümlerini nasıl verimli bir şekilde günceller? Vue'nun render mekanizmasının nasıl çalıştığına yakından bakarak bu sorulara ışık tutmaya çalışacağız.

## Sanal DOM {#virtual-dom}

Vue'nun render sisteminin temelini oluşturan "sanal DOM" terimini muhtemelen duymuşsunuzdur.

Sanal DOM (VDOM), bir programlama kavramıdır. Bu yaklaşımda kullanıcı arayüzünün ideal, yani "sanal" bir temsili bellekte tutulur ve "gerçek" DOM ile eşleşmesi sağlanır. Bu kavrama [React](https://react.dev/) öncülük etti. Vue dahil pek çok başka framework de bu kavramı benimseyip farklı biçimlerde uyguladı.

Sanal DOM, belirli bir teknolojiden çok bir kalıp olduğu için standart kabul edilen tek bir uygulaması yoktur. Bu fikri basit bir örnekle gösterebiliriz:

```js
const vnode = {
  type: 'div',
  props: {
    id: 'merhaba'
  },
  children: [
    /* diğer sanal düğümler */
  ]
}
```

Burada `vnode`, bir `<div>` elementini temsil eden sıradan bir JavaScript nesnesidir. Bu nesneye "sanal düğüm" (vnode) denir. Gerçek elementi oluşturmak için gereken tüm bilgileri içerir. Altında başka sanal düğümler de bulunduğu için bir sanal DOM ağacının köküdür.

Çalışma zamanındaki render edici, bir sanal DOM ağacını dolaşıp ondan gerçek bir DOM ağacı oluşturabilir. Bu işleme **mount etme** denir.

Elimizde bir sanal DOM ağacının iki sürümü varsa render edici bu ağaçları dolaşıp karşılaştırabilir, aralarındaki farkları belirleyebilir ve bu değişiklikleri gerçek DOM'a uygulayabilir. Bu işleme **patch etme** denir. İşlem, "farkları belirleme" (diffing) veya "uzlaştırma" (reconciliation) olarak da bilinir.

Sanal DOM'un başlıca yararı, geliştiricinin istediği arayüz yapılarını program yoluyla ve bildirimsel (declarative) biçimde oluşturmasına, incelemesine ve birleştirmesine olanak tanımasıdır. DOM'u doğrudan değiştirme işini render edici üstlenir.

## Render Süreci {#render-pipeline}

Bir Vue bileşeni mount edilirken render süreci (render pipeline) genel hatlarıyla şu aşamalardan oluşur:

1. **Derleme** aşamasında Vue, şablonları sanal DOM ağaçları döndüren **render fonksiyonlarına** (render function) derler. Bu işlem bir derleme adımıyla (build step) önceden veya çalışma zamanı derleyicisiyle ihtiyaç anında yapılabilir.

2. **Mount etme** aşamasında çalışma zamanındaki render edici, render fonksiyonlarını çağırır, dönen sanal DOM ağacını dolaşır ve bu ağaca göre gerçek DOM düğümlerini oluşturur. Bu adım bir [tepkisel etki](./reactivity-in-depth) olarak çalışır. Etki, bu adımda kullanılan tüm tepkisel bağımlılıkları takip eder.

3. **Patch etme** aşamasında, mount sırasında kullanılan bir bağımlılık değiştiğinde etki yeniden çalışır. Bu kez yeni ve güncel bir sanal DOM ağacı oluşur. Çalışma zamanındaki render edici, yeni ağacı dolaşıp eski ağaçla karşılaştırır ve gerekli güncellemeleri gerçek DOM'a uygular.

![render süreci](./images/render-pipeline.png)

<!-- https://www.figma.com/file/elViLsnxGJ9lsQVsuhwqxM/Rendering-Mechanism -->

## Şablonlar ve Render Fonksiyonları {#templates-vs-render-functions}

Vue, şablonları sanal DOM üreten render fonksiyonlarına derler. Vue ayrıca şablon derleme adımını atlayıp doğrudan render fonksiyonları yazmanızı sağlayan API'ler sunar. Render mantığı çok dinamik olduğunda render fonksiyonları şablonlardan daha esnektir. Çünkü sanal düğümlerle çalışırken JavaScript'in tüm olanaklarından yararlanabilirsiniz.

Peki Vue neden varsayılan olarak şablonları önerir? Bunun birkaç nedeni vardır:

1. Şablonlar gerçek HTML'e daha yakındır. Böylece mevcut HTML parçalarını yeniden kullanmak, erişilebilirlik (accessibility) için en iyi uygulamaları izlemek ve CSS ile stil vermek daha kolay olur. Tasarımcılar da şablonları daha rahat anlayıp değiştirebilir.

2. Şablonların söz dizimi daha belirlenimci olduğu için statik olarak analiz edilmeleri daha kolaydır. Bu sayede Vue'nun şablon derleyicisi, sanal DOM'un performansını artırmak için derleme zamanında birçok optimizasyon uygulayabilir. Bu optimizasyonları aşağıda ele alacağız.

Uygulamalarda karşılaşılan kullanım senaryolarının çoğu için şablonlar yeterlidir. Render fonksiyonları genellikle yalnızca oldukça dinamik bir render mantığına ihtiyaç duyan, yeniden kullanılabilir bileşenlerde kullanılır. Render fonksiyonlarının kullanımını [Render Fonksiyonları ve JSX](./render-function) bölümünde daha ayrıntılı ele alıyoruz.

## Derleyici Bilgisine Dayalı Sanal DOM {#compiler-informed-virtual-dom}

React'teki sanal DOM uygulaması ve diğer sanal DOM uygulamalarının çoğu, bütünüyle çalışma zamanında işler. Uzlaştırma algoritması, gelen sanal DOM ağacı hakkında hiçbir varsayımda bulunamaz. Bu yüzden doğru sonuç almak için ağacın tamamını dolaşmak ve her sanal düğümün prop'larını karşılaştırmak zorundadır. Ayrıca ağacın bir bölümü hiç değişmese bile her yeniden render işleminde o bölüm için yeni sanal düğümler oluşturulur. Bu da bellek üzerinde gereksiz yük oluşturur. Sanal DOM'un en çok eleştirilen yönlerinden biri budur. Bir ölçüde kaba kuvvete dayanan uzlaştırma süreci, bildirimsel yaklaşım ve doğruluk uğruna verimlilikten ödün verir.

Ancak böyle olmak zorunda değildir. Vue'da framework hem derleyiciyi hem de çalışma zamanını kontrol eder. Böylece derleme zamanında, yalnızca derleyiciyle sıkı biçimde bütünleşen bir render edicinin yararlanabileceği birçok optimizasyon uygulayabiliriz. Derleyici, şablonu statik olarak analiz edip ürettiği koda ipuçları bırakabilir. Böylece çalışma zamanı, mümkün olduğunda işlemleri daha kısa yoldan yapabilir. Uç durumlarda daha fazla kontrol isterseniz yine doğrudan render fonksiyonları yazabilirsiniz. Bu karma yaklaşıma **Derleyici Bilgisine Dayalı Sanal DOM** diyoruz.

Aşağıda Vue'nun şablon derleyicisinin sanal DOM'un çalışma zamanı performansını iyileştirmek için uyguladığı başlıca optimizasyonlardan birkaçını ele alacağız.

### Statik İçeriği Önbelleğe Alma {#cache-static}

Şablonlarda dinamik bağlama içermeyen bölümlere sıkça rastlanır:

```vue-html{2-3}
<div>
  <div>foo</div> <!-- önbelleğe alınır -->
  <div>bar</div> <!-- önbelleğe alınır -->
  <div>{{ dynamic }}</div>
</div>
```

[Template Explorer'da İnceleyin](https://template-explorer.vuejs.org/#eyJzcmMiOiI8ZGl2PlxuICA8ZGl2PmZvbzwvZGl2PiA8IS0tIGNhY2hlZCAtLT5cbiAgPGRpdj5iYXI8L2Rpdj4gPCEtLSBjYWNoZWQgLS0+XG4gIDxkaXY+e3sgZHluYW1pYyB9fTwvZGl2PlxuPC9kaXY+XG4iLCJvcHRpb25zIjp7ImhvaXN0U3RhdGljIjp0cnVlfX0=)

`foo` ve `bar` div'leri statiktir. Her yeniden render işleminde bunların sanal düğümlerini baştan oluşturup farklarını belirlemeye gerek yoktur. Render edici bu sanal düğümleri ilk render sırasında oluşturur, önbelleğe alır ve sonraki her render işleminde aynı düğümleri yeniden kullanır. Eski ve yeni sanal düğümün aslında aynı düğüm olduğunu fark ettiğinde karşılaştırmayı da tümüyle atlayabilir.

Ayrıca art arda yeterince statik element varsa bunlar, hepsine karşılık gelen düz HTML dizesini içeren tek bir "statik sanal düğüm" (static vnode) hâlinde birleştirilir ([Örnek](https://template-explorer.vuejs.org/#eyJzcmMiOiI8ZGl2PlxuICA8ZGl2IGNsYXNzPVwiZm9vXCI+Zm9vPC9kaXY+XG4gIDxkaXYgY2xhc3M9XCJmb29cIj5mb288L2Rpdj5cbiAgPGRpdiBjbGFzcz1cImZvb1wiPmZvbzwvZGl2PlxuICA8ZGl2IGNsYXNzPVwiZm9vXCI+Zm9vPC9kaXY+XG4gIDxkaXYgY2xhc3M9XCJmb29cIj5mb288L2Rpdj5cbiAgPGRpdj57eyBkeW5hbWljIH19PC9kaXY+XG48L2Rpdj4iLCJzc3IiOmZhbHNlLCJvcHRpb25zIjp7ImhvaXN0U3RhdGljIjp0cnVlfX0=)). Bu statik sanal düğümler, doğrudan `innerHTML` değeri ayarlanarak mount edilir.

### Patch Bayrakları {#patch-flags}

Dinamik bağlamalar içeren tek bir elementten de derleme zamanında pek çok bilgi çıkarabiliriz:

```vue-html
<!-- yalnızca class bağlaması -->
<div :class="{ active }"></div>

<!-- yalnızca id ve value bağlamaları -->
<input :id="id" :value="value">

<!-- yalnızca metin türünde alt düğümler -->
<div>{{ dynamic }}</div>
```

[Template Explorer'da İnceleyin](https://template-explorer.vuejs.org/#eyJzcmMiOiI8ZGl2IDpjbGFzcz1cInsgYWN0aXZlIH1cIj48L2Rpdj5cblxuPGlucHV0IDppZD1cImlkXCIgOnZhbHVlPVwidmFsdWVcIj5cblxuPGRpdj57eyBkeW5hbWljIH19PC9kaXY+Iiwib3B0aW9ucyI6e319)

Vue, bu elementler için render fonksiyonu kodunu üretirken her elementin ihtiyaç duyduğu güncelleme türünü doğrudan sanal düğümü oluşturan çağrıda kodlar:

```js{3}
createElementVNode("div", {
  class: _normalizeClass({ active: _ctx.active })
}, null, 2 /* CLASS */)
```

Son argüman olan `2`, bir [patch bayrağıdır](https://github.com/vuejs/core/blob/main/packages/shared/src/patchFlags.ts). Bir elementin birden fazla patch bayrağı (patch flag) olabilir. Bu bayraklar tek bir sayıda birleştirilir. Çalışma zamanındaki render edici, belirli bir işlemin gerekli olup olmadığını anlamak için bayrakları [bit düzeyinde işlemlerle](https://en.wikipedia.org/wiki/Bitwise_operation) kontrol edebilir:

```js
if (vnode.patchFlag & PatchFlags.CLASS /* 2 */) {
  // elementin class niteliğini güncelle
}
```

Bit düzeyinde işlemlerle (bitwise operation) yapılan kontroller son derece hızlıdır. Patch bayrakları sayesinde Vue, dinamik bağlamaları olan elementleri güncellerken işlem sayısını gereken en düşük düzeyde tutabilir.

Vue, sanal düğümün alt düğümlerinin türünü de kodlar. Örneğin, birden fazla kök düğümü olan şablon bir fragment ile temsil edilir. Çoğu durumda bu kök düğümlerin sırasının hiç değişmeyeceğini kesin olarak biliriz. Bu nedenle bu bilgi çalışma zamanına bir patch bayrağı olarak da iletilebilir:

```js{4}
export function render() {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    /* alt düğümler */
  ], 64 /* STABLE_FRAGMENT */))
}
```

Böylece çalışma zamanı, kök fragment içindeki alt düğümlerin sırasını uzlaştırma işlemini tümüyle atlayabilir.

### Ağacı Düzleştirme {#tree-flattening}

Önceki örnekte üretilen koda tekrar baktığınızda, dönen sanal DOM ağacının kökünün özel bir `createElementBlock()` çağrısıyla oluşturulduğunu görürsünüz:

```js{2}
export function render() {
  return (_openBlock(), _createElementBlock(_Fragment, null, [
    /* alt düğümler */
  ], 64 /* STABLE_FRAGMENT */))
}
```

Kavramsal olarak "blok" (block), şablonun iç yapısı değişmeyen bir bölümüdür. Bu örnekte şablonun tamamı tek bloktan oluşur, çünkü şablonda `v-if` ve `v-for` gibi yapısal yönergeler (directive) bulunmaz.

Her blok, alt ağacında patch bayrağı taşıyan tüm düğümleri takip eder. Buna hem doğrudan alt düğümler hem de daha derindeki düğümler dahildir. Aşağıdaki örnek bu takibi gösterir:

```vue-html{3,5}
<div> <!-- kök blok -->
  <div>...</div>         <!-- takip edilmez -->
  <div :id="id"></div>   <!-- takip edilir -->
  <div>                  <!-- takip edilmez -->
    <div>{{ bar }}</div> <!-- takip edilir -->
  </div>
</div>
```

Sonuçta yalnızca alt ağaçtaki dinamik düğümleri içeren düzleştirilmiş bir dizi elde edilir:

```
div (block root)
- div with :id binding
- div with {{ bar }} binding
```

Bu bileşeni yeniden render etmek için ağacın tamamı yerine yalnızca düzleştirilmiş ağacı dolaşmak yeterlidir. Buna **ağacı düzleştirme** (tree flattening) denir. Bu işlem, sanal DOM uzlaştırması sırasında dolaşılması gereken düğüm sayısını büyük ölçüde azaltır. Böylece şablonun statik bölümleri fiilen atlanır.

`v-if` ve `v-for` yönergeleri yeni blok düğümleri oluşturur:

```vue-html
<div> <!-- kök blok -->
  <div>
    <div v-if> <!-- if bloğu -->
      ...
    </div>
  </div>
</div>
```

Üst blok, alt bloğu da alt ağacındaki dinamik düğümlerle aynı dizide takip eder. Böylece üst bloğun yapısı sabit kalır.

### SSR Hydration Performansına Etkisi {#impact-on-ssr-hydration}

Hem patch bayrakları hem de ağacı düzleştirme, sunucu tarafında render etme (SSR) sonrasında Vue'nun [istemci tarafı hydration](/guide/scaling-up/ssr#client-hydration) performansını da büyük ölçüde artırır:

- Vue, tek bir elementi hydrate ederken ilgili sanal düğümün patch bayrağına göre işlemi daha kısa yoldan tamamlayabilir.

- Hydration sırasında yalnızca blok düğümlerinin ve bunların alt ağaçlarındaki dinamik düğümlerin dolaşılması gerekir. Böylece şablon düzeyinde fiilen kısmi hydration (partial hydration) sağlanır.
