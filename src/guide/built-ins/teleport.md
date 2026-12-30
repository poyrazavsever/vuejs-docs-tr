# Teleport {#teleport}

`<Teleport>`, bir bileşenin şablonunun bir bölümünü o bileşenin DOM hiyerarşisinin dışındaki bir DOM düğümüne "ışınlamamızı" sağlayan yerleşik bir bileşendir.

## Temel Kullanım {#basic-usage}

Bazen şablonun bir bölümü mantıksal olarak bileşene ait olsa da görsel açıdan DOM'da başka bir yerde, hatta belki Vue uygulamasının dışında gösterilmelidir.

Bunun en yaygın örneği tam ekran bir modal pencere (modal) oluştururken karşımıza çıkar. İdeal olarak, pencereyi açan düğmenin koduyla pencerenin kendi kodunu aynı Tek Dosyalı Bileşen (SFC) içinde yazmak isteriz. İkisi de pencerenin açık ya da kapalı olma durumu (state) ile ilgilidir. Ancak bu durumda pencere, uygulamanın DOM hiyerarşisinin derinliklerinde düğmenin yanında render edilir. Bu da pencereyi CSS ile konumlandırırken çözülmesi güç sorunlara yol açabilir.

Aşağıdaki HTML yapısını ele alalım.

```vue-html
<div class="outer">
  <h3>Vue Teleport Example</h3>
  <div>
    <MyModal />
  </div>
</div>
```

`<MyModal>` bileşenini şöyle yazabiliriz.

<div class="composition-api">

```vue
<script setup>
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <button @click="open = true">Open Modal</button>

  <div v-if="open" class="modal">
    <p>Hello from the modal!</p>
    <button @click="open = false">Close</button>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  z-index: 999;
  top: 20%;
  left: 50%;
  width: 300px;
  margin-left: -150px;
}
</style>
```

</div>
<div class="options-api">

```vue
<script>
export default {
  data() {
    return {
      open: false
    }
  }
}
</script>

<template>
  <button @click="open = true">Open Modal</button>

  <div v-if="open" class="modal">
    <p>Hello from the modal!</p>
    <button @click="open = false">Close</button>
  </div>
</template>

<style scoped>
.modal {
  position: fixed;
  z-index: 999;
  top: 20%;
  left: 50%;
  width: 300px;
  margin-left: -150px;
}
</style>
```

</div>

Bileşende pencerenin açılmasını tetikleyen bir `<button>` ve sınıfı `.modal` olan bir `<div>` bulunur. Bu `<div>`, pencerenin içeriğini ve pencereyi kapatan bir düğmeyi barındırır.

Bu bileşeni baştaki HTML yapısı içinde kullandığımızda şu sorunlarla karşılaşabiliriz.

- `position: fixed` ile bir elementin görünüm alanına (viewport) göre konumlandırılması için DOM ağacında onu kapsayan elementlerin hiçbirinde `transform`, `perspective` veya `filter` özelliği ayarlanmamış olmalıdır. Örneğin, pencereyi kapsayan `<div class="outer">` elementine bir CSS dönüşümüyle animasyon uygularsak pencerenin yerleşimi bozulur!

- Pencerenin `z-index` değerini onu kapsayan elementler sınırlar. Başka bir element `<div class="outer">` ile örtüşür ve daha yüksek bir `z-index` değerine sahipse penceremizin üzerini kapatır.

`<Teleport>`, iç içe DOM yapısının dışına çıkmamızı sağlayarak bu sorunları aşmanın sade bir yolunu sunar. `<MyModal>` bileşenini `<Teleport>` kullanacak şekilde değiştirelim.

```vue-html{3,8}
<button @click="open = true">Open Modal</button>

<Teleport to="body">
  <div v-if="open" class="modal">
    <p>Hello from the modal!</p>
    <button @click="open = false">Close</button>
  </div>
</Teleport>
```

`<Teleport>` bileşeninin hedefini belirtmek için `to` prop'una dize olarak bir CSS seçicisi (CSS selector) veya doğrudan bir DOM düğümü veririz. Bu örnekte Vue'ya "Bu şablon parçasını **`body`** etiketinin **içine** **ışınla**" diyoruz.

Aşağıdaki düğmeye tıklayıp tarayıcınızın devtools panelinde `<body>` etiketini inceleyebilirsiniz.

<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>

<div class="demo">
  <button @click="open = true">Open Modal</button>
  <ClientOnly>
    <Teleport to="body">
      <div v-if="open" class="demo modal-demo">
        <p style="margin-bottom:20px">Hello from the modal!</p>
        <button @click="open = false">Close</button>
      </div>
    </Teleport>
  </ClientOnly>
</div>

<style>
.modal-demo {
  position: fixed;
  z-index: 999;
  top: 20%;
  left: 50%;
  width: 300px;
  margin-left: -150px;
  background-color: var(--vt-c-bg);
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}
</style>

Animasyonlu modal pencereler oluşturmak için `<Teleport>` ile [`<Transition>`](./transition) bileşenlerini birlikte kullanabilirsiniz. [Örneği inceleyin](/examples/#modal).

:::tip
`<Teleport>` bileşeni mount edildiğinde `to` hedefinin zaten DOM'da bulunması gerekir. İdeal olarak hedef, Vue uygulamasının tamamının dışında kalan bir element olmalıdır. Vue'nun render ettiği başka bir elementi hedefliyorsanız o elementin `<Teleport>` bileşeninden önce mount edildiğinden emin olmanız gerekir. Sunucu tarafında render etme (SSR) kullanıyorsanız [SSR Sırasında Teleport Kullanımı](/guide/scaling-up/ssr#teleports) bölümüne bakın.
:::

## Bileşenlerle Kullanım {#using-with-components}

`<Teleport>` yalnızca render edilen DOM yapısını değiştirir. Bileşenlerin mantıksal hiyerarşisi korunur. Yani `<Teleport>` içine yerleştirdiğiniz bir bileşen, mantıksal olarak `<Teleport>`'u içeren bileşenin alt bileşeni olmaya devam eder. Prop'lar eskisi gibi aktarılır ve olaylar eskisi gibi emit edilir.

Böylece üst bileşenden inject edilen değerler de beklendiği gibi çalışır. Vue Devtools, alt bileşeni içeriğin taşındığı konumdan bağımsız olarak üst bileşenin altında gösterir.

## Teleport'u Devre Dışı Bırakma {#disabling-teleport}

Bazı durumlarda `<Teleport>` bileşenini koşula bağlı olarak devre dışı bırakmak isteyebiliriz. Örneğin, bir bileşeni masaüstünde bir üst katman (overlay) olarak, mobilde ise satır içi render etmek isteyebiliriz. `<Teleport>`, dinamik olarak açıp kapatabileceğimiz `disabled` prop'unu destekler.

```vue-html
<Teleport :disabled="isMobile">
  ...
</Teleport>
```

Ardından `isMobile` değerini dinamik olarak güncelleyebiliriz.

## Aynı Hedefte Birden Fazla Teleport {#multiple-teleports-on-the-same-target}

Yaygın bir kullanım senaryosunda, yeniden kullanılabilir bir `<Modal>` bileşeninin birden fazla örneği (instance) aynı anda etkin olabilir. Bu tür durumlarda birden fazla `<Teleport>` bileşeni, içeriğini aynı hedef elemente mount edebilir. Her içerik hedef elementin sonuna eklenir. Böylece sonradan mount edilen içerikler öncekilerin ardından gelir ve hepsi hedef elementin içinde yer alır.

Aşağıdaki kullanımı ele alalım.

```vue-html
<Teleport to="#modals">
  <div>A</div>
</Teleport>
<Teleport to="#modals">
  <div>B</div>
</Teleport>
```

Render edilen sonuç şöyle olur.

```html
<div id="modals">
  <div>A</div>
  <div>B</div>
</div>
```

## Ertelenmiş Teleport <sup class="vt-badge" data-text="3.5+" /> {#deferred-teleport}

Vue 3.5 ve sonraki sürümlerde, `defer` prop'uyla Teleport'un hedefini çözümleme işlemini uygulamanın diğer bölümleri mount edilene kadar erteleyebiliriz. Böylece Teleport, Vue'nun bileşen ağacının daha ilerideki bir bölümünde render ettiği bir kapsayıcı elementi hedefleyebilir.

```vue-html
<Teleport defer to="#late-div">...</Teleport>

<!-- şablonun ilerleyen bir bölümünde -->
<div id="late-div"></div>
```

Hedef elementin Teleport ile aynı mount veya güncelleme turunda (tick) render edilmesi gerektiğine dikkat edin. Örneğin, `<div>` ancak bir saniye sonra mount edilirse Teleport yine hata bildirir. Erteleme, `mounted` yaşam döngüsü kancasına (lifecycle hook) benzer şekilde çalışır.

---

**İlgili Bağlantılar**

- [`<Teleport>` API referansı](/api/built-in-components#teleport)
- [SSR Sırasında Teleport Kullanımı](/guide/scaling-up/ssr#teleports)
