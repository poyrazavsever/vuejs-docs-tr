# Öncelik C Kuralları: Önerilen {#priority-c-rules-recommended}

Eşit derecede iyi birden fazla seçenek olduğunda, tutarlılığı sağlamak için bunlardan herhangi biri seçilebilir. Bu kurallarda kabul edilebilir her seçeneği açıklıyor ve varsayılan bir tercih öneriyoruz. Yani tutarlı olduğunuz ve iyi bir nedeniniz bulunduğu sürece kendi kod tabanınızda farklı bir tercih yapabilirsiniz. Ama lütfen gerçekten iyi bir nedeniniz olsun! Topluluk standardına uyum sağladığınızda:

1. Toplulukta karşılaştığınız kodların çoğunu zamanla daha rahat okuyup anlarsınız
2. Topluluktaki kod örneklerinin çoğunu değiştirmeden kopyalayıp yapıştırabilirsiniz
3. Yeni işe alınanların, en azından Vue söz konusu olduğunda, tercih ettiğiniz kodlama stiline çoğu zaman zaten alışkın olduğunu görürsünüz

## Bileşen/örnek seçeneklerinin sırası {#component-instance-options-order}

**Bileşen/örnek (instance) seçenekleri tutarlı biçimde sıralanmalıdır.**

Bileşen seçenekleri için aşağıdaki sıralamayı varsayılan olarak öneririz. Plugin'lerden gelen yeni özellikleri nereye ekleyeceğinizi görebilmeniz için seçenekleri kategorilere ayırdık.

1. **Global Farkındalık** (bileşenin dışındaki yapılar hakkında bilgi gerektirir)

   - `name`

2. **Şablon Derleyicisi Seçenekleri** (şablonların derlenme biçimini değiştirir)

   - `compilerOptions`

3. **Şablon Bağımlılıkları** (şablonda kullanılan varlıklar)

   - `components`
   - `directives`

4. **Birleştirme** (özellikleri seçeneklerle birleştirir)

   - `extends`
   - `mixins`
   - `provide`/`inject`

5. **Arayüz** (bileşenin arayüzü)

   - `inheritAttrs`
   - `props`
   - `emits`
   - `expose`

6. **Composition API** (Composition API'yi kullanmak için giriş noktası)

   - `setup`

7. **Yerel Durum (state)** (yerel tepkisel özellikler)

   - `data`
   - `computed`

8. **Olaylar** (tepkisel olayların tetiklediği callback'ler)

   - `watch`
   - Yaşam Döngüsü (lifecycle) Olayları (çağrıldıkları sırayla)
     - `beforeCreate`
     - `created`
     - `beforeMount`
     - `mounted`
     - `beforeUpdate`
     - `updated`
     - `activated`
     - `deactivated`
     - `beforeUnmount`
     - `unmounted`
     - `errorCaptured`
     - `renderTracked`
     - `renderTriggered`
     - `serverPrefetch` (yalnızca sunucu tarafında render etme (SSR))

9. **Tepkisel Olmayan Özellikler** (tepkisellik (reactivity) sisteminden bağımsız örnek özellikleri)

   - `methods`

10. **Render Etme** (bileşen çıktısının bildirimsel (declarative) açıklaması)
    - `template`/`render`

## Element niteliklerinin sırası {#element-attribute-order}

**Elementlerin (bileşenler dahil) nitelikleri tutarlı biçimde sıralanmalıdır.**

Bileşen seçenekleri için aşağıdaki sıralamayı varsayılan olarak öneririz. Özel nitelikleri ve yönergeleri (directive) nereye ekleyeceğinizi görebilmeniz için seçenekleri kategorilere ayırdık.

1. **Tanım** (bileşen seçeneklerini sağlar)

   - `is`

2. **Liste Render Etme** (aynı elementin birden fazla varyasyonunu oluşturur)

   - `v-for`

3. **Koşullar** (elementin render edilip edilmeyeceğini veya gösterilip gösterilmeyeceğini belirler)

   - `v-if`
   - `v-else-if`
   - `v-else`
   - `v-show`
   - `v-cloak`

4. **Render Değiştiricileri (modifier)** (elementin render edilme biçimini değiştirir)

   - `v-pre`
   - `v-once`

5. **Global Farkındalık** (bileşenin dışındaki yapılar hakkında bilgi gerektirir)

   - `id`

6. **Benzersiz Nitelikler** (benzersiz değer gerektiren nitelikler)

   - `ref`
   - `key`

7. **Çift Yönlü Bağlama (two-way binding)** (bağlama ile olayları birleştirir)

   - `v-model`

8. **Diğer Nitelikler** (bağlı olsun olmasın, diğer kategorilere girmeyen tüm nitelikler)

9. **Olaylar** (bileşenin olay dinleyicileri)

   - `v-on`

10. **İçerik** (elementin mevcut içeriğinin yerini alır)
    - `v-html`
    - `v-text`

## Bileşen/örnek seçeneklerinde boş satırlar {#empty-lines-in-component-instance-options}

**Özellikle tüm seçenekleri görmek için artık ekranı kaydırmanız gerekiyorsa çok satırlı özelliklerin arasına birer boş satır eklemeyi düşünebilirsiniz.**

Bileşen kodu sıkışık görünmeye başlarsa veya kodu okumak zorlaşırsa çok satırlı özelliklerin arasına boş satır eklemek, koda hızlıca göz atmayı yeniden kolaylaştırabilir. Vim gibi bazı editörlerde bu tür biçimlendirme seçenekleri klavyeyle gezinmeyi de kolaylaştırabilir.

<div class="options-api">

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```js
props: {
  value: {
    type: String,
    required: true
  },

  focused: {
    type: Boolean,
    default: false
  },

  label: String,
  icon: String
},

computed: {
  formattedValue() {
    // ...
  },

  inputClasses() {
    // ...
  }
}
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```js
// Bileşen kodunu hâlâ rahatça okuyabiliyor ve kod içinde
// gezinebiliyorsanız boş satır bırakmayabilirsiniz.
props: {
  value: {
    type: String,
    required: true
  },
  focused: {
    type: Boolean,
    default: false
  },
  label: String,
  icon: String
},
computed: {
  formattedValue() {
    // ...
  },
  inputClasses() {
    // ...
  }
}
```

</div>

</div>

<div class="composition-api">

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```js
defineProps({
  value: {
    type: String,
    required: true
  },
  focused: {
    type: Boolean,
    default: false
  },
  label: String,
  icon: String
})
const formattedValue = computed(() => {
  // ...
})
const inputClasses = computed(() => {
  // ...
})
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```js
defineProps({
  value: {
    type: String,
    required: true
  },

  focused: {
    type: Boolean,
    default: false
  },

  label: String,
  icon: String
})

const formattedValue = computed(() => {
  // ...
})

const inputClasses = computed(() => {
  // ...
})
```

</div>

</div>

## Tek dosyalı bileşenlerde üst düzey elementlerin sırası {#single-file-component-top-level-element-order}

**[Tek Dosyalı Bileşenlerde](/guide/scaling-up/sfc) (SFC) `<script>`, `<template>` ve `<style>` etiketleri her zaman aynı sırada olmalıdır. Diğer iki etiketten en az biri her zaman gerekli olduğu için `<style>` en sonda yer almalıdır.**

<div class="style-example style-example-bad">
<h3>Kötü</h3>

```vue-html [ComponentX.vue]
<style>/* ... */</style>
<script>/* ... */</script>
<template>...</template>
```

```vue-html [ComponentA.vue]
<script>/* ... */</script>
<template>...</template>
<style>/* ... */</style>
```

```vue-html [ComponentB.vue]
<template>...</template>
<script>/* ... */</script>
<style>/* ... */</style>
```

</div>

<div class="style-example style-example-good">
<h3>İyi</h3>

```vue-html [ComponentA.vue]
<script>/* ... */</script>
<template>...</template>
<style>/* ... */</style>
```

```vue-html [ComponentB.vue]
<script>/* ... */</script>
<template>...</template>
<style>/* ... */</style>
```

veya

```vue-html  [ComponentA.vue]
<template>...</template>
<script>/* ... */</script>
<style>/* ... */</style>
```

```vue-html [ComponentB.vue]
<template>...</template>
<script>/* ... */</script>
<style>/* ... */</style>
```

</div>
