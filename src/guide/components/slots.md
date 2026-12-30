# Slot'lar {#slots}

> Bu sayfa, [Bileşenlerin Temelleri](/guide/essentials/component-basics) sayfasını okuduğunuzu varsayar. Bileşenleri yeni öğreniyorsanız önce o sayfayı okuyun.

<VueSchoolLink href="https://vueschool.io/lessons/vue-3-component-slots" title="Ücretsiz Vue.js Slot Dersi"/>

## Slot İçeriği ve Çıkış Noktası {#slot-content-and-outlet}

Bileşenlerin, herhangi bir türdeki JavaScript değerini prop olarak kabul edebildiğini öğrendik. Peki ya şablon içeriği? Bazen bir şablon parçasını bir alt bileşene aktarmak ve alt bileşenin bu parçayı kendi şablonu içinde render etmesini isteyebiliriz.

Örneğin, `<FancyButton>` bileşenimiz şöyle bir kullanımı destekleyebilir:

```vue-html{2}
<FancyButton>
  Click me! <!-- slot içeriği -->
</FancyButton>
```

`<FancyButton>` bileşeninin şablonu şöyledir:

```vue-html{2}
<button class="fancy-btn">
  <slot></slot> <!-- slot çıkış noktası -->
</button>
```

`<slot>` elementi bir **slot çıkış noktası** (slot outlet) görevi görür ve üst bileşenin sağladığı **slot içeriğinin** nerede render edileceğini gösterir.

![Üst bileşenden gelen slot içeriğinin alt bileşendeki slot çıkış noktasına yerleştirilmesini gösteren diyagram](./images/slots.png)

<!-- https://www.figma.com/file/LjKTYVL97Ck6TEmBbstavX/slot -->

Render sonucunda oluşan DOM şöyledir:

```html
<button class="fancy-btn">Click me!</button>
```

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNpdUdlqAyEU/ZVbQ0kLMdNsXabTQFvoV8yLcRkkjopLSQj596oTwqRvnuM9y9UT+rR2/hs5qlHjqZM2gOch2m2rZW+NC/BDND1+xRCMBuFMD9N5NeKyeNrqphrUSZdA4L1VJPCEAJrRdCEAvpWke+g5NHcYg1cmADU6cB0A4zzThmYckqimupqiGfpXILe/zdwNhaki3n+0SOR5vAu6ReU++efUajtqYGJQ/FIg5w8Wt9FlOx+OKh/nV1c4ZVNqlHE1TIQQ7xnvCN13zkTNalBSc+Jw5wiTac2H1WLDeDeDyXrJVm9LWG7uE3hev3AhHge1cYwnO200L4QljEnd1bCxB1g82UNhe+I6qQs5kuGcE30NrxeaRudzOWtkemeXuHP5tLIKOv8BN+mw3w==)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNpdUdtOwzAM/RUThAbSurIbl1ImARJf0ZesSapoqROlKdo07d9x0jF1SHmIT+xzcY7sw7nZTy9Zwcqu9tqFTYW6ddYH+OZYHz77ECyC8raFySwfYXFsUiFAhXKfBoRUvDcBjhGtLbGgxNAVcLziOlVIp8wvelQE2TrDg6QKoBx1JwDgy+h6B62E8ibLoDM2kAAGoocsiz1VKMfmCCrzCymbsn/GY95rze1grja8694rpmJ/tg1YsfRO/FE134wc2D4YeTYQ9QeKa+mUrgsHE6+zC+vfjoz1Bdwqpd5iveX1rvG2R1GA0Si5zxrPhaaY98v5WshmCrerhVi+LmCxvqPiafUslXoYpq0XkuiQ1p4Ax4XQ2BSwdnuYP7p9QlvuG40JHI1lUaenv3o5w3Xvu2jOWU179oQNn5aisNMvLBvDOg==)

</div>

Slot'lar sayesinde `<FancyButton>` dıştaki `<button>` elementini (ve süslü stilini) render eder. Düğmenin içeriğini ise üst bileşen sağlar.

Slot'ları anlamanın bir başka yolu da onları JavaScript fonksiyonlarına benzetmektir:

```js
// Üst bileşen slot içeriğini aktarır
FancyButton('Click me!')

// FancyButton, slot içeriğini kendi şablonunda render eder
function FancyButton(slotContent) {
  return `<button class="fancy-btn">
      ${slotContent}
    </button>`
}
```

Slot içeriği metinle sınırlı değildir. Herhangi bir geçerli şablon içeriği olabilir. Örneğin, birden fazla element, hatta başka bileşenler aktarabiliriz:

```vue-html
<FancyButton>
  <span style="color:red">Click me!</span>
  <AwesomeIcon name="plus" />
</FancyButton>
```

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp1UmtOwkAQvspQYtCEgrx81EqCJibeoX+W7bRZaHc3+1AI4QyewH8ewvN4Aa/gbgtNIfFf5+vMfI/ZXbCQcvBmMYiCWFPFpAGNxsp5wlkphTLwQjjdPlljBIdMiRJ6g2EL88O9pnnxjlqU+EpbzS3s0BwPaypH4gqDpSyIQVcBxK3VFQDwXDC6hhJdlZi4zf3fRKwl4aDNtsDHJKCiECqiW8KTYH5c1gEnwnUdJ9rCh/XeM6Z42AgN+sFZAj6+Ux/LOjFaEK2diMz3h0vjNfj/zokuhPFU3lTdfcpShVOZcJ+DZgHs/HxtCrpZlj34eknoOlfC8jSCgnEkKswVSRlyczkZzVLM+9CdjtPJ/RjGswtX3ExvMcuu6mmhUnTruOBYAZKkKeN5BDO5gdG13FRoSVTOeAW2xkLPY3UEdweYWqW9OCkYN6gctq9uXllx2Z09CJ9dJwzBascI7nBYihWDldUGMqEgdTVIq6TQqCEMfUpNSD+fX7/fH+3b7P8AdGP6wA==)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNptUltu2zAQvMpGQZEWsOzGiftQ1QBpgQK9g35oaikwkUiCj9aGkTPkBPnLIXKeXCBXyJKKBdoIoA/tYGd3doa74tqY+b+ARVXUjltp/FWj5GC09fCHKb79FbzXCoTVA5zNFxkWaWdT8/V/dHrAvzxrzrC3ZoBG4SYRWhQs9B52EeWapihU3lWwyxfPDgbfNYq+ejEppcLjYHrmkSqAOqMmAOB3L/ktDEhV4+v8gMR/l1M7wxQ4v+3xZ1Nw3Wtb8S1TTXG1H3cCJIO69oxc5mLUcrSrXkxSi1lxZGT0//CS9Wg875lzJELE/nLto4bko69dr31cFc8auw+3JHvSEfQ7nwbsHY9HwakQ4kes14zfdlYH1VbQS4XMlp1lraRMPl6cr1rsZnB6uWwvvi9hufpAxZfLryjEp5GtbYs0TlGICTCsbaXqKliZDZx/NpuEDsx2UiUwo5VxT6Dkv73BPFgXxRktlUdL2Jh6OoW8O3pX0buTsoTgaCNQcDjoGwk3wXkQ2tJLGzSYYI126KAso0uTSc8Pjy9P93k2d6+NyRKa)

</div>

Slot'lar, `<FancyButton>` bileşenimizi daha esnek ve yeniden kullanılabilir kılar. Artık bileşeni aynı süslü stili koruyarak farklı yerlerde, farklı içeriklerle kullanabiliriz.

Vue bileşenlerinin slot mekanizması, [Web Bileşenlerinin yerleşik `<slot>` elementinden](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/slot) esinlenir ve ileride göreceğimiz ek olanaklar sunar.

## Render Kapsamı {#render-scope}

Slot içeriği, üst bileşende tanımlandığı için üst bileşenin veri kapsamına erişebilir. Örneğin:

```vue-html
<span>{{ message }}</span>
<FancyButton>{{ message }}</FancyButton>
```

Burada her iki <span v-pre>`{{ message }}`</span> interpolasyonu (interpolation) da aynı içeriği render eder.

Slot içeriği alt bileşenin verilerine **erişemez**. Vue şablonlarındaki ifadeler, JavaScript'in sözcüksel kapsam (lexical scoping) kurallarına uygun olarak, yalnızca tanımlandıkları kapsama erişebilir. Başka bir deyişle:

> Üst bileşenin şablonundaki ifadeler yalnızca üst bileşenin kapsamına, alt bileşenin şablonundaki ifadeler ise yalnızca alt bileşenin kapsamına erişebilir.

::: tip Not
Slot içeriği üst bileşenin render kapsamına (render scope) girdiği için alt bileşende tanımlanan bir `<style scoped>` bloğu bu içeriğe **uygulanmaz**. Slot içeriğini stillendirmeniz gerekirse bunu üst bileşende yapın veya alt bileşenin kapsamlı stil sayfasında `:deep()` değiştiricisini (modifier) kullanın (ayrıntılar için [Kapsamlı CSS](/api/sfc-css-features#scoped-css) bölümüne bakın).
:::

## Yedek İçerik {#fallback-content}

Bazen bir slot için, yalnızca içerik sağlanmadığında render edilecek bir yedek içerik (yani varsayılan içerik) belirlemek işe yarar. Örneğin, bir `<SubmitButton>` bileşeninde:

```vue-html
<button type="submit">
  <slot></slot>
</button>
```

Üst bileşen slot içeriği sağlamazsa "Submit" metninin `<button>` içinde render edilmesini isteyebiliriz. "Submit" metnini yedek içerik olarak belirlemek için `<slot>` etiketlerinin arasına yazabiliriz:

```vue-html{3}
<button type="submit">
  <slot>
    Submit <!-- yedek içerik -->
  </slot>
</button>
```

Şimdi `<SubmitButton>` bileşenini bir üst bileşende, slot için içerik sağlamadan kullanalım:

```vue-html
<SubmitButton />
```

Bu kullanımda yedek içerik olan "Submit" metni render edilir:

```html
<button type="submit">Submit</button>
```

Ancak içerik sağlarsak:

```vue-html
<SubmitButton>Save</SubmitButton>
```

Yedek içeriğin yerine sağladığımız içerik render edilir:

```html
<button type="submit">Save</button>
```

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp1kMsKwjAQRX9lzMaNbfcSC/oL3WbT1ikU8yKZFEX8d5MGgi2YVeZxZ86dN7taWy8B2ZlxP7rZEnikYFuhZ2WNI+jCoGa6BSKjYXJGwbFufpNJfhSaN1kflTEgVFb2hDEC4IeqguARpl7KoR8fQPgkqKpc3Wxo1lxRWWeW+Y4wBk9x9V9d2/UL8g1XbOJN4WAntodOnrecQ2agl8WLYH7tFyw5olj10iR3EJ+gPCxDFluj0YS6EAqKR8mi9M3Td1ifLxWShcU=)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp1UEEOwiAQ/MrKxYu1d4Mm+gWvXChuk0YKpCyNxvh3lxIb28SEA8zuDDPzEucQ9mNCcRAymqELdFKu64MfCK6p6Tu6JCLvoB18D9t9/Qtm4lY5AOXwMVFu2OpkCV4ZNZ51HDqKhwLAQjIjb+X4yHr+mh+EfbCakF8AclNVkCJCq61ttLkD4YOgqsp0YbGesJkVBj92NwSTIrH3v7zTVY8oF8F4SdazD7ET69S5rqXPpnigZ8CjEnHaVyInIp5G63O6XIGiIlZMzrGMd8RVfR0q4lIKKV+L+srW+wNTTZq3)

</div>

## İsimli Slot'lar {#named-slots}

Bazen tek bir bileşende birden fazla slot çıkış noktası kullanmak işe yarar. Örneğin, şu şablona sahip bir `<BaseLayout>` bileşenini ele alalım:

```vue-html
<div class="container">
  <header>
    <!-- Üst bilgi içeriğini burada istiyoruz -->
  </header>
  <main>
    <!-- Ana içeriği burada istiyoruz -->
  </main>
  <footer>
    <!-- Alt bilgi içeriğini burada istiyoruz -->
  </footer>
</div>
```

Bu gibi durumlar için `<slot>` elementinin `name` adlı özel bir niteliği vardır. Bu nitelikle her slot'a benzersiz bir tanımlayıcı verebilir, böylece içeriğin nerede render edileceğini belirleyebilirsiniz:

```vue-html
<div class="container">
  <header>
    <slot name="header"></slot>
  </header>
  <main>
    <slot></slot>
  </main>
  <footer>
    <slot name="footer"></slot>
  </footer>
</div>
```

`name` niteliği belirtilmeyen bir `<slot>` çıkış noktası örtük olarak "default" adını alır.

`<BaseLayout>` bileşenini kullanan üst bileşende, her biri farklı bir slot çıkış noktasını hedefleyen birden fazla içerik parçası aktarabilmemiz gerekir. **İsimli slot'lar** bunun için kullanılır.

İsimli bir slot'a içerik aktarmak için `<template>` elementi üzerinde `v-slot` yönergesini (directive) kullanmamız ve slot'un adını `v-slot` yönergesine argüman olarak vermemiz gerekir:

```vue-html
<BaseLayout>
  <template v-slot:header>
    <!-- header slot'unun içeriği -->
  </template>
</BaseLayout>
```

`v-slot` yönergesinin kendine özgü kısa yazımı `#` işaretidir. Böylece `<template v-slot:header>` yerine `<template #header>` yazabilirsiniz. Bunu "bu şablon parçasını alt bileşenin 'header' slot'unda render et" şeklinde düşünebilirsiniz.

![Bir yerleşim bileşenindeki isimli slot'ları ve üst bileşenden gelen içeriğin ilgili üst bilgi, ana içerik ve alt bilgi slot'larına nasıl yönlendirildiğini gösteren diyagram](./images/named-slots.png)

<!-- https://www.figma.com/file/2BhP8gVZevttBu9oUmUUyz/named-slot -->

Aşağıdaki kod, kısa yazım söz dizimini kullanarak `<BaseLayout>` bileşenindeki üç slot'a da içerik aktarır:

```vue-html
<BaseLayout>
  <template #header>
    <h1>Here might be a page title</h1>
  </template>

  <template #default>
    <p>A paragraph for the main content.</p>
    <p>And another one.</p>
  </template>

  <template #footer>
    <p>Here's some contact info</p>
  </template>
</BaseLayout>
```

Bir bileşen hem varsayılan slot'u hem de isimli slot'ları kabul ettiğinde, `<template>` elementi olmayan tüm üst düzey düğümler örtük olarak varsayılan slot'un içeriği sayılır. Dolayısıyla yukarıdaki kod şöyle de yazılabilir:

```vue-html
<BaseLayout>
  <template #header>
    <h1>Here might be a page title</h1>
  </template>

  <!-- örtük varsayılan slot -->
  <p>A paragraph for the main content.</p>
  <p>And another one.</p>

  <template #footer>
    <p>Here's some contact info</p>
  </template>
</BaseLayout>
```

Bu durumda `<template>` elementlerinin içindeki her şey ilgili slot'lara aktarılır. Render sonucunda oluşan HTML şöyledir:

```html
<div class="container">
  <header>
    <h1>Here might be a page title</h1>
  </header>
  <main>
    <p>A paragraph for the main content.</p>
    <p>And another one.</p>
  </main>
  <footer>
    <p>Here's some contact info</p>
  </footer>
</div>
```

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp9UsFuwjAM/RWrHLgMOi5o6jIkdtphn9BLSF0aKU2ixEVjiH+fm8JoQdvRfu/5xS8+ZVvvl4cOsyITUQXtCSJS5zel1a13geBdRvyUR9cR1MG1MF/mt1YvnZdW5IOWVVwQtt5IQq4AxI2cau5ccZg1KCsMlz4jzWrzgQGh1fuGYIcgwcs9AmkyKHKGLyPykcfD1Apr2ZmrHUN+s+U5Qe6D9A3ULgA1bCK1BeUsoaWlyPuVb3xbgbSOaQGcxRH8v3XtHI0X8mmfeYToWkxmUhFoW7s/JvblJLERmj1l0+T7T5tqK30AZWSMb2WW3LTFUGZXp/u8o3EEVrbI9AFjLn8mt38fN9GIPrSp/p4/Yoj7OMZ+A/boN9KInPeZZpAOLNLRDAsPZDgN4p0L/NQFOV/Ayn9x6EZXMFNKvQ4E5YwLBczW6/WlU3NIi6i/sYDn5Qu2qX1OF51MsvMPkrIEHg==)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp9UkFuwjAQ/MoqHLiUpFxQlaZI9NRDn5CLSTbEkmNb9oKgiL934wRwQK3ky87O7njGPicba9PDHpM8KXzlpKV1qWVnjSP4FB6/xcnsCRpnOpin2R3qh+alBig1HgO9xkbsFcG5RyvDOzRq8vkAQLSury+l5lNkN1EuCDurBCFXAMWdH2pGrn2YtShqdCPOnXa5/kKH0MldS7BFEGDFDoEkKSwybo8rskjjaevo4L7Wrje8x4mdE7aFxjiglkWE1GxQE9tLi8xO+LoGoQ3THLD/qP2/dGMMxYZs8DP34E2HQUxUBFI35o+NfTlJLOomL8n04frXns7W8gCVEt5/lElQkxpdmVyVHvP2yhBo0SHThx5z+TEZvl1uMlP0oU3nH/kRo3iMI9Ybes960UyRsZ9pBuGDeTqpwfBAvn7NrXF81QUZm8PSHjl0JWuYVVX1PhAqo4zLYbZarUak4ZAWXv5gDq/pG3YBHn50EEkuv5irGBk=)

</div>

İsimli slot'ları daha iyi anlamak için yine JavaScript fonksiyonu benzetmesinden yararlanabilirsiniz:

```js
// Farklı adlarla birden fazla slot içeriği parçası aktarılır
BaseLayout({
  header: `...`,
  default: `...`,
  footer: `...`
})

// <BaseLayout> bu parçaları farklı yerlerde render eder
function BaseLayout(slots) {
  return `<div class="container">
      <header>${slots.header}</header>
      <main>${slots.default}</main>
      <footer>${slots.footer}</footer>
    </div>`
}
```

## Koşullu Slot'lar {#conditional-slots}

Bazen bir slot'a içerik aktarılıp aktarılmadığına göre neyin render edileceğini belirlemek isteyebilirsiniz.

Bunun için [$slots](/api/component-instance.html#slots) özelliğini [v-if](/guide/essentials/conditional.html#v-if) ile birlikte kullanabilirsiniz.

Aşağıdaki örnekte `header`, `footer` ve `default` olmak üzere üç koşullu slot'a sahip bir Card bileşeni tanımlıyoruz.
Bu slot'lardan birine içerik sağlandığında ek stil uygulamak için o içeriği bir elementle sarmalamak istiyoruz:

```vue-html
<template>
  <div class="card">
    <div v-if="$slots.header" class="card-header">
      <slot name="header" />
    </div>
    
    <div v-if="$slots.default" class="card-content">
      <slot />
    </div>
    
    <div v-if="$slots.footer" class="card-footer">
      <slot name="footer" />
    </div>
  </div>
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNqVVMtu2zAQ/BWCLZBLIjVoTq4aoA1yaA9t0eaoCy2tJcYUSZCUKyPwv2dJioplOw4C+EDuzM4+ONYT/aZ1tumBLmhhK8O1IxZcr29LyTutjCN3zNRkZVRHLrLcXzz9opRFHvnIxIuDTgvmAG+EFJ4WTnhOCPnQAqvBjHFE2uvbh5Zbgj/XAolwkWN4TM33VI/UalixXvjyo5yeqVVKOpCuyP0ob6utlHL7vUE3U4twkWP4hJq/jiPP4vSSOouNrHiTPVolcclPnl3SSnWaCzC/teNK2pIuSEA8xoRQ/3+GmDM9XKZ41UK1PhF/tIOPlfSPAQtmAyWdMMdMAy7C9/9+wYDnCexU3QtknwH/glWi9z1G2vde1tj2Hi90+yNYhcvmwd4PuHabhvKNeuYu8EuK1rk7M/pLu5+zm5BXyh1uMdnOu3S+95pvSCWYtV9xQcgqaXogj2yu+AqBj1YoZ7NosJLOEq5S9OXtPZtI1gFSppx8engUHs+vVhq9eVhq9ORRrXdpRyseSqfo6SmmnONK6XTw9yis24q448wXSG+0VAb3sSDXeiBoDV6TpWDV+ktENatrdMGCfAoBfL1JYNzzpINJjVFoJ9yKUKho19ul6OFQ6UYPx1rjIpPYeXIc/vXCgjetawzbni0dPnhhJ3T3DMVSruI=)

## Dinamik Slot Adları {#dynamic-slot-names}

[Dinamik yönerge argümanları](/guide/essentials/template-syntax.md#dynamic-arguments) `v-slot` ile de çalışır. Böylece dinamik slot adları tanımlayabilirsiniz:

```vue-html
<base-layout>
  <template v-slot:[dynamicSlotName]>
    ...
  </template>

  <!-- kısa yazımla -->
  <template #[dynamicSlotName]>
    ...
  </template>
</base-layout>
```

İfadenin, dinamik yönerge argümanları için geçerli [söz dizimi kısıtlamalarına](/guide/essentials/template-syntax.md#dynamic-argument-syntax-constraints) uyması gerektiğini unutmayın.

## Kapsamlı Slot'lar {#scoped-slots}

[Render Kapsamı](#render-scope) bölümünde gördüğümüz gibi, slot içeriği alt bileşendeki duruma (state) erişemez.

Ancak bazen slot içeriğinde hem üst bileşenin hem de alt bileşenin kapsamındaki verileri kullanmak yararlı olabilir. Bunun için alt bileşenin slot'u render ederken ona veri aktarabilmesi gerekir.

Tıpkı bir bileşene prop aktardığımız gibi bir slot çıkış noktasına nitelik aktararak bunu yapabiliriz. Alt bileşenin şablonu render sırasında prop'ları slot çıkış noktasına aktarır. Üst bileşenin şablonu ise slot prop'larını `v-slot` ile alır:

```vue-html
<!-- Üst bileşenin şablonu (kullanım) -->
<ChildComponent v-slot="receivedProps">
  {{ receivedProps.text }} {{ receivedProps.count }}
</ChildComponent>
```

```vue-html
<!-- Alt bileşenin şablonu (slot tanımı) -->
<!-- prop'larla render edin! -->
<slot
  text="hello"
  :count="1"
/>
```

Slot prop'larını nasıl alacağınız, tek bir varsayılan slot mu yoksa isimli slot'lar mı kullandığınıza göre biraz değişir. Yukarıdaki örnekte tek bir varsayılan slot kullanılır ve prop'lar doğrudan `ChildComponent` etiketi üzerindeki `v-slot` ile alınır.

![Kapsamlı bir slot'ta alt bileşenin, üst bileşenin sağladığı slot içeriğine nasıl veri aktardığını gösteren diyagram](./images/scoped-slots.svg)

<!-- https://www.figma.com/file/QRneoj8eIdL1kw3WQaaEyc/scoped-slot -->

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNplj8EKgzAQRH9l2UsvrdKrWKH4A/2AXIpuMRCzIVmlIP57EwMF9TgzyczbBZ/OFfNEWGEdOq+dQCCZXKOsHh17gXbQpm85CktW4ON5hEtR7u1UcVG2LnNH/B2F0OjMWygqgPrQM9+CYXko9NSRnql/eXZB4fYYYFlgFxRCX4F1PQcdTzYl28gBq0lIfwy84pk6Hb4HTVwZIm1GwoGMYYXZq7a96N6zUx421h9AQHet)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNplkEEKhDAMRa8SunEzo8xWnMLgBeYA3YhGLNS21ChC8e7TWkZQoZv8n/S/xLOPtfkyIytZNbVOWuJCy9EaR1APUnW1CYVGTdA7M0KWF2c5DmdCC43rPtRh38yKwAsN0P67pjIJcPk0apvQ4VXFER8KwtGqhpDHhuoCsjwnZegtmMMW5YLd1xk7CcZTgvdwMnLClWDb7kZrZh2dPeSyF49IBwZ7sPva8WZn0MiVIGJmIBxQKSNY0so9L6ivpBSXjO0HDQ2NBg==)

</div>

Alt bileşenin slot'a aktardığı prop'lar, ilgili `v-slot` yönergesinin değeri olarak kullanılabilir. Slot içindeki ifadeler bu değere erişebilir.

Kapsamlı slot'u (scoped slot) alt bileşene aktarılan bir fonksiyon olarak düşünebilirsiniz. Alt bileşen bu fonksiyonu çağırırken prop'ları argüman olarak aktarır:

```js
ChildComponent({
  // Varsayılan slot'u fonksiyon olarak aktarıyoruz
  default: (receivedProps) => {
    return `${receivedProps.text} ${receivedProps.count}`
  }
})

function ChildComponent(slots) {
  // Slot fonksiyonunu prop'larla çağırın!
  return slots.default({ text: 'hello', count: 1 })
}
```

Kapsamlı slot'lar derlendiğinde ortaya bu örneğe çok benzeyen bir kod çıkar. [Render Fonksiyonları ve JSX](/guide/extras/render-function) sayfasında anlatılan render fonksiyonlarını (render function) elle yazarken de kapsamlı slot'ları buna çok benzer bir biçimde kullanırsınız.

`v-slot="receivedProps"` ifadesinin slot fonksiyonunun imzasıyla örtüştüğüne dikkat edin. Tıpkı fonksiyon argümanlarında olduğu gibi `v-slot` içinde de yapı bozumu (destructure) kullanabiliriz:

```vue-html
<ChildComponent v-slot="{ text, count }">
  {{ text }} {{ count }}
</ChildComponent>
```

### İsimli Kapsamlı Slot'lar {#named-scoped-slots}

İsimli kapsamlı slot'lar da benzer biçimde çalışır. Slot prop'larına `v-slot` yönergesinin değeri olarak erişebilirsiniz: `v-slot:name="receivedProps"`. Kısa yazımla şöyle görünür:

```vue-html
<MyComponent>
  <template #header="headerProps">
    {{ headerProps }}
  </template>

  <template #default="defaultProps">
    {{ defaultProps }}
  </template>

  <template #footer="footerProps">
    {{ footerProps }}
  </template>
</MyComponent>
```

İsimli bir slot'a prop'ları şöyle aktarırsınız:

```vue-html
<slot name="header" message="hello" />
```

`name`, slot'un adı için ayrıldığından prop'lara dahil edilmez. Dolayısıyla `headerProps` değeri `{ message: 'hello' }` olur.

İsimli slot'ları varsayılan kapsamlı slot'la birlikte kullanıyorsanız varsayılan slot için açıkça bir `<template>` etiketi kullanmanız gerekir. `v-slot` yönergesini doğrudan bileşene eklemeye çalışırsanız derleme hatası alırsınız. Bu kural, varsayılan slot'un prop'larının kapsamıyla ilgili belirsizliği önler. Örneğin:

```vue-html
<!-- <MyComponent> şablonu -->
<div>
  <slot message="hello" />
  <slot name="footer" />
</div>
```

```vue-html
<!-- Bu şablon derlenmez -->
<MyComponent v-slot="{ message }">
  <p>{{ message }}</p>
  <template #footer>
    <!-- message varsayılan slot'a aittir ve burada kullanılamaz -->
    <p>{{ message }}</p>
  </template>
</MyComponent>
```

Varsayılan slot'u bir `<template>` etiketiyle açıkça belirttiğinizde `message` prop'unun diğer slot'ta kullanılamayacağı daha net anlaşılır:

```vue-html
<MyComponent>
  <!-- Varsayılan slot'u açıkça belirtin -->
  <template #default="{ message }">
    <p>{{ message }}</p>
  </template>

  <template #footer>
    <p>Here's some contact info</p>
  </template>
</MyComponent>
```

### Süslü Liste Örneği {#fancy-list-example}

Kapsamlı slot'ların hangi kullanım senaryolarında işe yaradığını merak ediyor olabilirsiniz. Örneğin, bir öğe listesi render eden `<FancyList>` bileşenini düşünün. Bu bileşen, uzak bir kaynaktan veri yükleme ve bu verileri liste halinde gösterme mantığını, hatta sayfalama (pagination) veya sonsuz kaydırma (infinite scrolling) gibi gelişmiş özellikleri kapsülleyebilir. Yine de her öğenin nasıl görüneceği konusunda esneklik sağlamak ve öğelerin stilini `<FancyList>` bileşenini kullanan üst bileşene bırakmak istiyoruz. Dolayısıyla hedeflediğimiz kullanım şöyle olabilir:

```vue-html
<FancyList :api-url="url" :per-page="10">
  <template #item="{ body, username, likes }">
    <div class="item">
      <p>{{ body }}</p>
      <p>by {{ username }} | {{ likes }} likes</p>
    </div>
  </template>
</FancyList>
```

`<FancyList>` içinde aynı `<slot>` elementini farklı öğe verileriyle birden fazla kez render edebiliriz (`v-bind` ile bir nesneyi slot prop'ları olarak aktardığımıza dikkat edin):

```vue-html
<ul>
  <li v-for="item in items">
    <slot name="item" v-bind="item" />
  </li>
</ul>
```

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqFU2Fv0zAQ/StHJtROapNuZTBCNwnQQKBpTGxCQss+uMml8+bYlu2UlZL/zjlp0lQa40sU3/nd3Xv3vA7eax0uSwziYGZTw7UDi67Up4nkhVbGwScm09U5tw5yowoYhFEX8cBBImdRgyQMHRwWWjCHdAKYbdFM83FpxEkS0DcJINZoxpotkCIHkySo7xOixcMep19KrmGustUISotGsgJHIPgDWqg6DKEyvoRUMGsJ4HG9HGX16bqpAlU1izy5baqDFegYweYroMttMwLAHx/Y9Kyan36RWUTN2+mjXfpbrei8k6SjdSuBYFOlMaNI6AeAtcflSrqx5b8xhkl4jMU7H0yVUCaGvVeH8+PjKYWqWnpf5DQYBTtb+fc612Awh2qzzGaBiUyVpBVpo7SFE8gw5xIv/Wl4M9gsbjCCQbuywe3+FuXl9iiqO7xpElEEhUofKFQo2mTGiFiOLr3jcpFImuiaF6hKNxzuw8lpw7kuEy6ZKJGK3TR6NluLYXBVqwRXQjkLn0ueIc3TLonyZ0sm4acqKVovKIbDCVQjGsb1qvyg2telU4Yzz6eHv6ARBWdwjVqUNCbbFjqgQn6aW1J8RKfJhDg+5/lStG4QHJZjnpO5XjT0BMqFu+uZ81yxjEQJw7A1kOA76FyZjaWBy0akvu8tCQKeQ+d7wsy5zLpz1FlzU3kW1QP+x40ApWgWAySEJTv6/NitNMkllcTakwCaZZ5ADEf6cROas/RhYVQps5igEpkZLwzRROmG04OjDBcj7+Js+vYQDo9e0uH1qzeY5/s1vtaaqG969+vTTrsmBTMLLv12nuy7l+d5W673SBzxkzlfhPdWSXokdZMkSFWhuUDzTTtOnk6CuG2fBEwI9etrHXOmRLJUE0/vMH14In5vH30sCS4Nkr+WmARdztHQ6Jr02dUFPtJ/lyxUVgq6/UzyO1olSj9jc+0DcaWxe/fqab/UT51Uu7Znjw6lbUn5QWtR6vtJQM//4zPUt+NOw+lGzCqo/gLm1QS8)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqNVNtq20AQ/ZWpQnECujhO0qaqY+hD25fQl4RCifKwllbKktXushcT1/W/d1bSSnYJNCCEZmbPmcuZ1S76olS6cTTKo6UpNVN2VQjWKqktfCOi3N4yY6HWsoVZmo0eD5kVAqAQ9KU7XNGaOG5h572lRAZBhTV574CJzJv7QuCzzMaMaFjaKk4sRQtgOeUmiiVO85siwncRQa6oThRpKHrO50XUnUdEwMMJw08M7mAtq20MzlAtSEtj4OyZGkweMIiq2AZKToxBgMcdxDCqVrueBfb7ZaaOQiOspZYgbL0FPBySIQD+eMeQc99/HJIsM0weqs+O258mjfZREE1jt5yCKaWiFXpSX0A/5loKmxj2m+YwT69p+7kXg0udw8nlYn19fYGufvSeZBXF0ZGmR2vwmrJKS4WiPswGWWYxzIIgs8fYH6mIJadnQXdNrdMiWAB+yJ7gsXdgLfjqcK10wtJqgmYZ+spnpGgl6up5oaa2fGKi6U8Yau9ZS6Wzpwi7WU1p7BMzaZcLbuBh0q2XM4fZXTc+uOPSGvjuWEWxlaAexr9uiIBf0qG3Uy6HxXwo9B+mn47CvbNSM+LHccDxAyvmjMA9Vdxh1WQiO0eywBVGEaN3Pj972wVxPKwOZ7BJWI2b+K5rOOVUNPbpYJNvJalwZmmahm3j7AhdSz3sPzDRS3R4SQwOCXxP4yVBzJqJarSzcY8H5mXWFfif1QVwPGjGcQWTLp7YrcLxCfyDdAuMW0cq30AOV+plcK1J+dxoXJkqR6igRCeNxjbxp3N6cX5V0Sb2K19dfFrA4uo9Gh8uP9K6Puvw3eyx9SH3IT/qPCZpiW6Y8Gq9mvekrutAN96o/V99ALPj)

</div>

### Render Etmeyen Bileşenler {#renderless-components}

Yukarıdaki `<FancyList>` örneğinde bileşen hem yeniden kullanılabilir mantığı (veri getirme, sayfalama vb.) hem de görsel çıktıyı kapsüller. Görsel çıktının bir bölümünü ise kapsamlı slot'lar aracılığıyla kendisini kullanan bileşene bırakır.

Bu yaklaşımı biraz daha ileri götürürsek, yalnızca mantığı kapsülleyen ve kendi başına hiçbir şey render etmeyen bileşenler oluşturabiliriz. Görsel çıktının tamamını kapsamlı slot'lar aracılığıyla bu bileşenleri kullanan üst bileşene bırakırız. Bu tür bileşenlere **render etmeyen bileşen** (renderless component) deriz.

Fare imlecinin anlık konumunu izleme mantığını kapsülleyen bir bileşen, render etmeyen bileşenlere örnek olabilir:

```vue-html
<MouseTracker v-slot="{ x, y }">
  Mouse is at: {{ x }}, {{ y }}
</MouseTracker>
```

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqNUcFqhDAQ/ZUhF12w2rO4Cz301t5aaCEX0dki1SQko6uI/96J7i4qLPQQmHmZ9+Y9ZhQvxsRdiyIVmStsZQgcUmtOUlWN0ZbgXbcOP2xe/KKFs9UNBHGyBj09kCpLFj4zuSFsTJ0T+o6yjUb35GpNRylG6CMYYJKCpwAkzWNQOcgphZG/YZoiX/DQNAttFjMrS+6LRCT2rh6HGsHiOQKtmKIIS19+qmZpYLrmXIKxM1Vo5Yj9HD0vfD7ckGGF3LDWlOyHP/idYPQCfdzldTtjscl/8MuDww78lsqHVHdTYXjwCpdKlfoS52X52qGit8oRKrRhwHYdNrrDILouPbCNVZCtgJ1n/6Xx8JYAmT8epD3fr5cC0oGLQYpkd4zpD27R0vA=)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqVUU1rwzAM/SvCl7SQJTuHdLDDbttthw18MbW6hjW2seU0oeS/T0lounQfUDBGepaenvxO4tG5rIkoClGGra8cPUhT1c56ghcbA756tf1EDztva0iy/Ds4NCbSAEiD7diicafigeA0oFvLPAYNhWICYEE5IL00fMp8Hs0JYe0OinDIqFyIaO7CwdJGihO0KXTcLriK59NYBlUARTyMn6Hv0yHgIp7ARAvl3FXm8yCRiuu1Fv/x23JakVqtz3t5pOjNOQNoC7hPz0nHyRSzEr7Ghxppb/XlZ6JjRlzhTAlA+ypkLWwAM6c+8G2BdzP+/pPbRkOoL/KOldH2mCmtnxr247kKhAb9KuHKgLVtMEkn2knG+sIVzV9sfmy8hfB/swHKwV0oWja4lQKKjoNOivzKrf4L/JPqaQ==)

</div>

Render etmeyen bileşen deseni ilginç olsa da bu desenle yapabildiklerinizin çoğunu Composition API ile daha verimli bir şekilde yapabilirsiniz. Böylece ek bileşenleri iç içe yerleştirmenin getirdiği maliyetten de kaçınırsınız. İleride [Composable'lar](/guide/reusability/composables) bölümünde aynı fare izleme işlevini bir composable olarak nasıl gerçekleştirebileceğimizi göreceğiz.

Yine de `<FancyList>` örneğindeki gibi hem mantığı kapsüllememiz **hem de** görsel çıktıyı oluşturmamız gereken durumlarda kapsamlı slot'lar işe yarar.
