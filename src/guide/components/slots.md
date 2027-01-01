# Slot'lar {#slots}

> Bu sayfa, [Bileşenlerin Temelleri](/guide/essentials/component-basics) sayfasını okuduğunuzu varsayar. Bileşenleri yeni öğreniyorsanız önce o sayfayı okuyun.

<VueSchoolLink href="https://vueschool.io/lessons/vue-3-component-slots" title="Ücretsiz Vue.js Slot Dersi"/>

## Slot İçeriği ve Çıkış Noktası {#slot-content-and-outlet}

Bileşenlerin, herhangi bir türdeki JavaScript değerini prop olarak kabul edebildiğini öğrendik. Peki ya şablon içeriği? Bazen bir şablon parçasını bir alt bileşene aktarmak ve alt bileşenin bu parçayı kendi şablonu içinde render etmesini isteyebiliriz.

Örneğin, `<FancyButton>` bileşenimiz şöyle bir kullanımı destekleyebilir:

```vue-html{2}
<FancyButton>
  Bana tıkla! <!-- slot içeriği -->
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
<button class="fancy-btn">Bana tıkla!</button>
```

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNptkU1uwjAQha8yNapoJULKX3+CG6ksegpvnMSJrCRjy3YqEOIsLFnnDKT3qpxUCKru7Dfz/L4n78mH1tOvRpCIUJsaqR1Y4RodM5S1VsbBJ8d0t2mcUwi5UTWMp+GV5s1jhjQc3DFDhtSJWlfciZghAL3a7gWADUcOrmvLigO9CwKwlXIgzydhZHeUEAR+kTka3nppeHmZTMgfCl/hNjgZqNOKW/vOSO73g8QhI/2cOepzw/iK4Xzq2rJrv4+AqnTcdu0A41mSfzD6utbtKn+cXhJg7wNSVSkTwSjP87W/JzwtC6MazCKoJApugsLwTAp0D4vZKhPFBEbLebZ4m8N8dT+B0fPyReT54+BWJhMmAlQoekHzLJNYRLDSW5g96W2v1twUEnvxyhb4nMZG8Porp42xHk4riU6YNcND/4t9FXL4AQ9PvEk=)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNptkU1uwjAQha8yDapoJULKX39CilQWPYU3TuJEVpKxZU8qEOIsLFnnDKT3qhwKClV39pt5876xd96H1uOvWnihF9nESE0rhrLSyhB8cky265pIIWRGVTAcBz3N2YYMARiKTWdIRcbrkmDn1ERVWqFAsiHsbmbtGe4ZRsE1j2FEotIlJ7Fy1qjX3QkAa44cqG2KkkN05/tgS0UgT0dhZHuQ4PuukVEU3Hqj4DrZG3l/6N3St8HxmTApubXvzMtcvx8TMq+rM4pcbrDqMZyObVO0zfcBUBXEbducYRxL/A9Gt66lbemO42vC5dFKZUIYZFm2dPeYJ0VuVI1pCKVEwY2fG55KgfQwmyxSkY9gMJ+ms7cpTBf3Ixg8z19Elj2e3cqkwoSACkUnaJ6mEvMQFnoDkye96dSKm1xiJ/ZsvsupbQivv3JSG+vgtJJIwiwvv9it4u1/ADubzqQ=)

</div>

Slot'lar sayesinde `<FancyButton>` dıştaki `<button>` elementini (ve süslü stilini) render eder. Düğmenin içeriğini ise üst bileşen sağlar.

Slot'ları anlamanın bir başka yolu da onları JavaScript fonksiyonlarına benzetmektir:

```js
// Üst bileşen slot içeriğini aktarır
FancyButton('Bana tıkla!')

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
  <span style="color:red">Bana tıkla!</span>
  <AwesomeIcon name="plus" />
</FancyButton>
```

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNptUktu2zAUvMoLjSItYFmJE/ejMAKSRYDegZtnihJUU48ESTVxgpwhJ8guQNbeBN3HJ+kFeoWCUmqwRpYczrx5M+Qdu7B29rNXrGDcS9faAF6F3paC2s4aF+AKSa4v+xAMQe1MB4ezPMGi+HBHvrhW3nTqu0zICfZG5vloVQoSxIPqrMagSkEAPBk9AACXSAhhu1lpFAQi8Hyf846Ie4sEPqy1OhdMGm1cIddIgpXJvAPgeST+E6Xr5+PoPTOe79ZlU7bXQyzx/zTLsTep0ftzwerIz5YhrhHvReBemxCtYq7lOy5DRUOOUtBsNwDuon7MBZO6rs/ieYly1TjTU1WAbkmhyxqHVasofDw5XlSqmcLkdF6dfJvDfPFhCpPPp19UXX8a1cZVyhVAhtQAWKyqlpoCFvYGjo/szYB26JqWBjCRZdGn9wV8fYNl73xczpqWgnJngu6Hlx+isCnb+xaxu4MsA9WZHy2sUdN2cysRXl8cqRVgh6/PerupthsHWVam/+b349OfXw/py9z/BWjTAVI=)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp1UkFu2zAQ/MqGRpAWkKzGiZtEUQQkhwL9Ay80SQmqqSVBUq1dw2/oC3or0LMvQe/xS/qBfqEgHRu00R45mNmdmeWKPBoz/jxIUpLKcdsZX1PseqOthw8M+fJp8F4jNFb3cDEuEizILg7kxy/S6V5+5Ak5wV7JABTlIgqEbNigPKwCynVvNEr0roRVujg7GrymuKZYFQenFCsve6OYl3WYUyXSCAA8MWTgt5u5YhSB+qo45vxHVjnDEJxfKvlACddK25IvGVJSJxPPoCoCcS9KzRY7RyfrquJgmGTkpM5wheM8s139XDHnHihpAj+f+WAjtukrp7QPq0Ky2T+2xJJijpri+DBg33vIBaOmae7De8b4vLV6QFGC6lAym7eWiU6if3N1ORWyzWB0PRFXdxOYTM8zGL2/vpFN83an1lZIWwJqlBEwTIgO2xKmZgGX78wioj2zbYcRTGR52DO4Em5fYT5YF8wZ3aGX9n5/+xiFZOTkd4XuzvIcZK8/dbBkCrebr5zBy7NFOQfWs5efarsR242FPK/Tn/P7+48/v76ll1n/BeK9GR0=)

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

Üst bileşen slot içeriği sağlamazsa "Gönder" metninin `<button>` içinde render edilmesini isteyebiliriz. "Gönder" metnini yedek içerik olarak belirlemek için `<slot>` etiketlerinin arasına yazabiliriz:

```vue-html{3}
<button type="submit">
  <slot>
    Gönder <!-- yedek içerik -->
  </slot>
</button>
```

Şimdi `<SubmitButton>` bileşenini bir üst bileşende, slot için içerik sağlamadan kullanalım:

```vue-html
<SubmitButton />
```

Bu kullanımda yedek içerik olan "Gönder" metni render edilir:

```html
<button type="submit">Gönder</button>
```

Ancak içerik sağlarsak:

```vue-html
<SubmitButton>Kaydet</SubmitButton>
```

Yedek içeriğin yerine sağladığımız içerik render edilir:

```html
<button type="submit">Kaydet</button>
```

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNptj0GOwjAMRa9ismEzpXuUicRsZsGSrTft1CNFTdwodZAK4jzcgAv0YqO0DKKInWX/J79/VrsQNsdEaqt0/xNtEOhJUjDI1ocuChxS7a18JZGO4Td2Htab8nmZ8TWyLmfeICNrIR9cJWSQAfSqKGCghlrwJGyhTc5VDEUxnxcvymn3wMbbiVzGLMOR4lvG7KuhIdELLZOVHhrqQ70658pLzXo2kCHQJ6p+yqPKhQRA966TKQeA8j3euKH4XM2OV4q2/TdE0eUdyWP9TuryBzBohjs=)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNptkDFuwzAMRa/CaslSx3ugCmiXDh27crFjBhAsUYJMBXUDn6c3yAV8sUJxGsRFNuGLT3qfJ/Ua4/aYSe2UHvbJRjHI1seQBD5z6628ZZHAcEjBw2Zb34cF3CADINPXBeno0GQncCrpPvgYmFiG3RLA6smSTMgTsq5vXyNrIR9dI2TKgH6qKhipox48CVvos3MNQ1Ut1yvH2iwyV2w+f5MrmGU4UnrImI9m7Ej0qpcpSjcN9az+ly7bWmu2i4GMkV5QDZd5VKWQAOjBBTHLBlDe5zN3lO6r2fmHku3/DFF0fUXKsX0kNf0CL02bLQ==)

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
    <h1>Burada bir sayfa başlığı olabilir</h1>
  </template>

  <template #default>
    <p>Ana içerik için bir paragraf.</p>
    <p>Bir tane daha.</p>
  </template>

  <template #footer>
    <p>Burada iletişim bilgileri var</p>
  </template>
</BaseLayout>
```

Bir bileşen hem varsayılan slot'u hem de isimli slot'ları kabul ettiğinde, `<template>` elementi olmayan tüm üst düzey düğümler örtük olarak varsayılan slot'un içeriği sayılır. Dolayısıyla yukarıdaki kod şöyle de yazılabilir:

```vue-html
<BaseLayout>
  <template #header>
    <h1>Burada bir sayfa başlığı olabilir</h1>
  </template>

  <!-- örtük varsayılan slot -->
  <p>Ana içerik için bir paragraf.</p>
  <p>Bir tane daha.</p>

  <template #footer>
    <p>Burada iletişim bilgileri var</p>
  </template>
</BaseLayout>
```

Bu durumda `<template>` elementlerinin içindeki her şey ilgili slot'lara aktarılır. Render sonucunda oluşan HTML şöyledir:

```html
<div class="container">
  <header>
    <h1>Burada bir sayfa başlığı olabilir</h1>
  </header>
  <main>
    <p>Ana içerik için bir paragraf.</p>
    <p>Bir tane daha.</p>
  </main>
  <footer>
    <p>Burada iletişim bilgileri var</p>
  </footer>
</div>
```

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp9Uktu4zAMvQqhLLKZxpNNUGRUA826R9CGtumGGFkSKDloJuhZspx1zzDpvQrbTWMn6KwEvQ+fSPGgHkNY7FpSa6VjKRwSREptyI3jJnhJsMFIT7j3bYJafAPzRXaBOuvcOJ0N3tw443SiJlhMlBsHoC/i/g7wxcNsS1iRfOIAervMN61ghVCwQMR9jVDg+9Ge3k7H0xt4iwVbFp1tl+dq2SjuJqCiGlubLgkhf3QI/O8vCf/uTnZ9VkDBZ8F6obMwVm9YIKEjqHCLI/L/sbX3adxXOLfFlhK/H7mBgu0zWxKGHco3dbvrZHwjVv1Q02/ofnDqrXgHpcUYH4wqvUvIjsSoc9L18KP1CRw29GDUwBmV66yDvx438egG2U391/qRQl8PZZw3cLd5I4/OKt5NZ9BvW0x7OzQ8iOEwmAsvFcld8mENy/AC0VuuYFaW5a9BUHrrZQ2z1Wr1idTepbvIf2gNPxf31PTwa7/efYh6/QAvFw4B)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp9UktOwzAQvcrIXbCBhm4qFEwkuuYI3kySCR3h2JbtVi1Vz9Ila85AuRdK049TBCvL7zPPM56NeHZuvFyQyIUMlWcXC2W4ddZHmGGgF1zbRYTG2xZuxtkF6kw3ygAoQ6uDvKYGFzrCpkMr2zpryMSQ9wAk5br7VpmtMjI7hyojI7VOY6SiE8iLvugLnHkYzQlr8kccQM4nxWzhsUYo2UPAdYNQ4vdO7z/3u/0nWI0la/Yym09O1bIk7lfAsZlLgiueDQJ/fZDnt+5kc8hy6PHVYzOWmUvVM/YQ0RDUOMeE/D+2sTamfblTW6wp8veOWyhZv7Imz7BE/0fd7joYX8KKWzH8xe7rh96al1BpDOFJicqaiGzIK3FKuh5+0DaCwZaelOg5JQqZdfD5cQOPbJHN0H+tTxTyeihpXs/9zks8Mqt5OZzBYdtCXOu+4V582tPS+pr8XbQuh4lbQbCaaxhVVfXYCyqrrc9hNJ1Oj0hjTbwL/E453I8fqH08brjM+hCx/QE43iH8)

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

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqVVMlu2zAQ/ZUBWyAXR6rRnBTZQBPk0B7aou2RF1ocS4wpkuCi2jD8Pf2J3vJjBbV5jZHehm/evFmlLflkTNIEJBnJXWGF8eDQBzOnStRGWw+PzHJYWl3DTZLGR6TfUJWnHX9OFVW5x9pI5nFOFUAeaa0FMHrgXYWMo+1xgLyazh8CvPx1HhZCliJPq+kQlR4InglxXLIg/V7JRCHx8getWOWpeZPIUmt/WA3WUYTJsRisL+nEZ9/eEU4mxLtCq6Uok2enFcnINrIpKXRthET7zXihlaMkg20nTAmTUv/+0mLeBpwMeFFhsbqAP7t1xCj5btGhbZCS0eeZLdF37qefX3HtD5y15kHiVecPdFqGWGNHewiKS7QHvLbaz+1ZCFX+ck9rj8oNTcVCI3M36fpuAj5eaX1f7sfkro2jakcmZDixeJHHc+eigUIy52aUFMxySoYFRU9zK5YzSt47qb1Luluj5CjgdkD3W49sUKzGGSVjTDounoumt1/N1B/jaapCK4/Kn+X6L+3uRk+lB/RyF2PMeabBOvkwcuc3sptxEhMMO1poy9FmMDVrcFoKDgvJitV95zWMc6HKDD7c99sbBfo5jzqsWJVWBxWnIrXNwK02CxnwVOnOrM+1+kEOYtfJXfOvJ5airHxp2eZq6vbn1s6E7P4Bi7+oqA==)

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
  text="merhaba"
  :count="1"
/>
```

Slot prop'larını nasıl alacağınız, tek bir varsayılan slot mu yoksa isimli slot'lar mı kullandığınıza göre biraz değişir. Yukarıdaki örnekte tek bir varsayılan slot kullanılır ve prop'lar doğrudan `ChildComponent` etiketi üzerindeki `v-slot` ile alınır.

![Kapsamlı bir slot'ta alt bileşenin, üst bileşenin sağladığı slot içeriğine nasıl veri aktardığını gösteren diyagram](./images/scoped-slots.svg)

<!-- https://www.figma.com/file/QRneoj8eIdL1kw3WQaaEyc/scoped-slot -->

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNplj00Kg0AMha8SsnHTKt2KDhQv0ANkYzVFwflhJkpBvHsZBwrq9r3wvi8rPp3Ll5mxxCp0fnQCgWV2isyonfUCzTBOfWO1s4aNwMdbDVleHOM4kZGpirShyJCphLWbWmFFBqA67Sz3MFmpCT13PC7cv7x1gXA/BlhXOBS58Fdg265FZ2cTmx1y0lJR6a+BN7xax8ePotErSURmTajZD+27JUxpuRNrwkdKihNl+wE1/Xhp)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNplkMEKgzAMhl8l5LLLpuwqKoy9wB4gF6cZE2xaahRB+u6jlg101/9P+n3pijfnsnliLLAcW987rUl646xXuL/7obtb46ywKLy8NXDK8n0cl08kJLxsSx2/mmlQWEkA2u/UWKQADo/GLJAEkjL/4UlKZeOGRrmOA+VBZL6Mg9WK0HPL/czdw1s3EtaJsK6wKzLlRSGE/6K1k8RmgxzuqqPSTwPP+H92/LO9aPRKEpFZERr27+bZEKa02IgV4TUl+YESPi18jcI=)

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
  return slots.default({ text: 'merhaba', count: 1 })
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
<slot name="header" message="merhaba" />
```

`name`, slot'un adı için ayrıldığından prop'lara dahil edilmez. Dolayısıyla `headerProps` değeri `{ message: 'merhaba' }` olur.

İsimli slot'ları varsayılan kapsamlı slot'la birlikte kullanıyorsanız varsayılan slot için açıkça bir `<template>` etiketi kullanmanız gerekir. `v-slot` yönergesini doğrudan bileşene eklemeye çalışırsanız derleme hatası alırsınız. Bu kural, varsayılan slot'un prop'larının kapsamıyla ilgili belirsizliği önler. Örneğin:

```vue-html
<!-- <MyComponent> şablonu -->
<div>
  <slot message="merhaba" />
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
    <p>Burada iletişim bilgileri var</p>
  </template>
</MyComponent>
```

### Süslü Liste Örneği {#fancy-list-example}

Kapsamlı slot'ların hangi kullanım senaryolarında işe yaradığını merak ediyor olabilirsiniz. Örneğin, bir öğe listesi render eden `<FancyList>` bileşenini düşünün. Bu bileşen, uzak bir kaynaktan veri yükleme ve bu verileri liste hâlinde gösterme mantığını, hatta sayfalama (pagination) veya sonsuz kaydırma (infinite scrolling) gibi gelişmiş özellikleri kapsülleyebilir. Yine de her öğenin nasıl görüneceği konusunda esneklik sağlamak ve öğelerin stilini `<FancyList>` bileşenini kullanan üst bileşene bırakmak istiyoruz. Dolayısıyla hedeflediğimiz kullanım şöyle olabilir:

```vue-html
<FancyList :api-url="url" :per-page="10">
  <template #item="{ body, username, likes }">
    <div class="item">
      <p>{{ body }}</p>
      <p>yazan: {{ username }} | {{ likes }} beğeni</p>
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

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqFU01v3DYQ/StTGoVsQKtd78atK2sFtIUDtA3SIDEKBGYOXGkkM0uRBD9Ubzb6LTn23Htv8Q8rKO2HHKTukfP43sy8mdmSH7VOWo8kJZktDNcOLDqvcyp5o5Vx8JzJYvOCWweVUQ1EyfQQCcSIymw6MHMqqcwcNlowhzmVANmRzTSfeCOWlHgjKIFUo5loVuOSkvMZJf1/gAMfTrjDZknJFlaq3MTgLRrJGoxB8DVa6A4cgKzkLRSCWbukJPBGGECm8+2gAl2XTfUj6EBr0DFK8tUGtttDMug6+BgCu5wdrPDhE0o+lsmmJW/39U8fG3B0Kw9OjUAqM+s2AsEWSmOZU5mEEmAbeJWSbmL5B0xhllxicxWChRLKpHDybL66vFxcUdn15geRnMTk0Vz+e6BbMFhBtxvnMEIqCyWtA22UtrCEEisu8VV4nd5Gu9FFMUT7oUXvzo6sYHhgGaxObwdgOgX/ga0dk9Ci4fD5L1w3CI6tBS85lRbdDW9QeXd6egbLfOi6F0paJjzCEm4HR4fJpRD9xrRljXj4G94I5eA13q3Q8Oi4GSlE1y2T8Fb5aLclKcxn0MVUUjdS+sMjXD984o43X/BfMscEZ3CDWvg7LtlR6HwGXajoHZVdDOez2ezs6d33Yr8TgkM74dWSkm+GFgXK2t2NlvTt53/WAiXfKJMkyX6VBH+kUCmzW2/gcjBrfAM2uBL6ONwAtJMVl+XhPc2/UM6mfZH/s5cAXgwDAhDcukmPT9xGYwpSSbwaMM3Kkss6hQt9vwutWLGujfKyTEFwicxMasNKjtKdLs4vSqzjsM/l4oc5zC++jeHku2ffY1Wd9fzeb8H3ucf6MJ8dkjTM1FyGCX0170lVVXu50bk4WyhZ8Tp5b5UkKemTUFKoRnOB5nftuJKWknSfnhImhPrz1z7mjMd4Hy/usFh/Jf7e3ocYJa8MWjQtUnLAHDM1ugG+fvMS790IbFTpBT4JvkarhA81Dt9+8rIUaEb/+mp/6Y+ey/rGXt87lHbfVCi0NyUe+m49/vxE68dyF8liZ2ZHun8BUaoMyw==)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqNU8tu2zAQ/JWtjEI2oJedpE1lWUAP6aVFD21QIAhzoK2VTZgiCYoy4rj6lhx77r235MMKWpZkBwFa3bjLnaFmZnfOR6WCTYVO7CTlQjNlUiJYoaQ28ImKxfYLKw3kWhbgBmFXsSMuEQBE4P3+coY5rbiBna0uZKGkQGHKuClAD2aPNRE1EUnYMRKRGCwUpwZTeyHpualifqX5jDiV5sSBWKH2FV3ijDjjiDhpg9/Nw4AZLGbE2cFcZlsPqhK1oAV6wNkaS6i7GYAkYxtYcFqWM+LYuaMeQKLSXYMCdZ2E6qTVjRVoKHHS+RZ2u44M6hp+2sKBs4Y5Pj+iYMcwSZixTfv+8FSAXuvUKnXUJCIpzZYjlAupMEuJCOwTGqFzKYxfsgeMIQousZg2dnCpYxicT+aXl2fTVnwLkjqec+LqSRBe81ZpqcoYbt2DMa4HbmuJe+fZKxk1dDhqnddoKi3aE4CV2QLcNYV6H4j9XCErYTDrR8MQqge6NlTABjWDp1+4LhAMXXOWseZOieaaFSgrMxyOYJb2RGbFymDPBjO47b1rLI3B/UxVSQv+/Bu+c2ngG67mqJnbRyYG92pDBdzIyj3EJ4ZJdHjuC7QfFcLV8yMzrHiB8ZUayhmFa1S8WjFBe7Bx1Ahgv1YQD8ZRFI3+b1Eq3gaIM9j4LJ8R583+pwOOYmlWR4m+efqz5ijYVuogCNrccXaCkEt92AVgojHreGFKq5T9r25hYOPPmci6c5i+QE7C/SP/EWKAirfecVYaf9/3zVZhDEIKnDY9RbOMiWUMF+r+UJrTxXqpZSWyGDgTSLW/1DRjKMzwbHyR4dKz4c/OPkxgcvHWg8G78/eY56PpQWPL2HIf48Mk6kgKqpdMWMde5R3ked7CdbtV/wVDHLvy)

</div>

### Render Etmeyen Bileşenler {#renderless-components}

Yukarıdaki `<FancyList>` örneğinde bileşen hem yeniden kullanılabilir mantığı (veri getirme, sayfalama vb.) hem de görsel çıktıyı kapsüller. Görsel çıktının bir bölümünü ise kapsamlı slot'lar aracılığıyla kendisini kullanan bileşene bırakır.

Bu yaklaşımı biraz daha ileri götürürsek, yalnızca mantığı kapsülleyen ve kendi başına hiçbir şey render etmeyen bileşenler oluşturabiliriz. Görsel çıktının tamamını kapsamlı slot'lar aracılığıyla bu bileşenleri kullanan üst bileşene bırakırız. Bu tür bileşenlere **render etmeyen bileşen** (renderless component) deriz.

Fare imlecinin anlık konumunu izleme mantığını kapsülleyen bir bileşen, render etmeyen bileşenlere örnek olabilir:

```vue-html
<MouseTracker v-slot="{ x, y }">
  Fare konumu: {{ x }}, {{ y }}
</MouseTracker>
```

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqNkc1qwzAQhF9l0MU2uE7Pxjb00J6aWwst6GLibTGJVkKWHBujdy/KH0kg0Jv2QzOzwy7ixZhi9CRKUQ0b2xuHgZw3jeReGW0d1toP9GHbzZYsfqxWSIrVNYzyRHK1OuobyZIrR8rsWkdxctWNx/g07LSrpVgw5ZgRpGgkA9K9tZaw1eyVL7EsmBBCHh8zQjgY3QQ3MfQSJHJxv9XjUgss/eTQvNaeHXXx+cnqOCCceh6LAZI3mgeHCXXUpc/ZmcxX5My86VpHqEGoGyzRYCrGducPrDDtL31FON/Bb8mxJF+WStMsOux77vS+aLvudSR27/3giMmmiYp1lR4pyU+hWRbllyK3Bvbw918eD28JVPF4KKdaikkKlHMtxSzF6u4Y4Q/j8dMz)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqVkctqwzAQRX9l0MYJuE7Wxg500a7aXRctaCOiSWsSPZBHjozRvxfZJK7TB3SnuWLO3DszsHtri84jK1nV7l1jacd1o6xxBM/Gt/jixP6IDg7OKMiKzVcxNWZcA3CNYWyReBD+RDAkdW+UNRo1teUkwAKZlMh15LraXEdzXREqexKEqaJqYaK7a0+Gas4GCDn0EDnbjfPpUTiEo9Fe+RKGAQLEmKdHDzGOoIXzXRp6HcRydhtrsY+fwklBYrW+5HJI3ulLBRBK2OaXoi9hO73jmHn8UEgfRs6b8VYKwhWuZwh9NG0RoAYsrHjH14XeX/W372zjNaGc7Z0bLc25EFI+dKjpqWkJNbpVplJsZTrM8gk72VjPLK9/o7mx8T/Av48NUKXrQhlqzgJnUPY1Zz1nm5trxU96Zeqs)

</div>

Render etmeyen bileşen deseni ilginç olsa da bu desenle yapabildiklerinizin çoğunu Composition API ile daha verimli bir şekilde yapabilirsiniz. Böylece ek bileşenleri iç içe yerleştirmenin getirdiği maliyetten de kaçınırsınız. İleride [Composable'lar](/guide/reusability/composables) bölümünde aynı fare izleme işlevini bir composable olarak nasıl gerçekleştirebileceğimizi göreceğiz.

Yine de `<FancyList>` örneğindeki gibi hem mantığı kapsüllememiz **hem de** görsel çıktıyı oluşturmamız gereken durumlarda kapsamlı slot'lar işe yarar.
