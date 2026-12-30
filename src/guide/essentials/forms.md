---
outline: deep
---

<script setup>
import { ref } from 'vue'
const message = ref('')
const multilineText = ref('')
const checked = ref(false)
const checkedNames = ref([])
const picked = ref('')
const selected = ref('')
const multiSelected = ref([])
const dynamicSelected = ref('A')
const options = ref([
  { text: 'One', value: 'A' },
  { text: 'Two', value: 'B' },
  { text: 'Three', value: 'C' }
])
</script>

# Form Girdisi Bağlamaları {#form-input-bindings}

<div class="options-api">
  <VueSchoolLink href="https://vueschool.io/lessons/user-inputs-vue-devtools-in-vue-3" title="Vue.js ile Kullanıcı Girdileri Üzerine Ücretsiz Ders"/>
</div>

<div class="composition-api">
  <VueSchoolLink href="https://vueschool.io/lessons/vue-fundamentals-capi-user-inputs-in-vue" title="Vue.js ile Kullanıcı Girdileri Üzerine Ücretsiz Ders"/>
</div>

Frontend'de formlarla çalışırken çoğu zaman formdaki girdi elementlerinin durumunu (state) JavaScript'teki karşılığıyla eşitlememiz gerekir. Değer bağlamalarını ve değişiklikleri izleyen olay dinleyicilerini elle ayarlamak zahmetli olabilir:

```vue-html
<input
  :value="text"
  @input="event => text = event.target.value">
```

`v-model` yönergesi (directive) ile yukarıdaki kodu şöyle sadeleştirebiliriz:

```vue-html
<input v-model="text">
```

`v-model` farklı türlerdeki girdilerde, `<textarea>` ve `<select>` elementlerinde de kullanılabilir. Vue, `v-model`'i kullanıldığı elemente göre otomatik olarak bir DOM özelliği bağlamasına ve bir olay dinleyicisine dönüştürür:

- Metin türündeki `<input>` elementleri ve `<textarea>` elementleri `value` özelliğini ve `input` olayını kullanır.
- `<input type="checkbox">` ve `<input type="radio">`, `checked` özelliğini ve `change` olayını kullanır.
- `<select>` elementi `value` prop'unu ve `change` olayını kullanır.

::: tip Not
`v-model`, form elementlerindeki `value`, `checked` veya `selected` niteliklerinin başlangıç değerlerini yok sayar. Her zaman bağlı olduğu güncel JavaScript durumunu esas alır. Başlangıç değerini JavaScript tarafında <span class="options-api">[`data`](/api/options-state.html#data) seçeneğini</span><span class="composition-api">[Tepkisellik: Çekirdek](/api/reactivity-core.html#reactivity-api-core) sayfasındaki tepkisellik (reactivity) API'lerini</span> kullanarak tanımlamalısınız.
:::

## Temel Kullanım {#basic-usage}

### Metin {#text}

```vue-html
<p>Message is: {{ message }}</p>
<input v-model="message" placeholder="edit me" />
```

<div class="demo">
  <p>Mesaj: {{ message }}</p>
  <input v-model="message" placeholder="Mesajı düzenleyin" />
</div>

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNo9jUEOgyAQRa8yYUO7aNkbNOkBegM2RseWRGACoxvC3TumxuX/+f+9ql5Ez31D1SlbpuyJoSBvNLjoA6XMUCHjAg2WnAJomWoXXZxSLAwBSxk/CP2xuWl9d9GaP0YAEhgDrSOjJABLw/s8+NJBrde/NWsOpWPrI20M+yOkGdfeqXPiFAhowm9aZ8zS4+wPv/RGjtZcJtV+YpNK1g==)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNo9jdEKwjAMRX8l9EV90L2POvAD/IO+lDVqoetCmw6h9N/NmBuEJPeSc1PVg+i2FFS90nlMnngwEb80JwaHL1sCQzURwFm258u2AyTkkuKuACbM2b6xh9Nps9o6pEnp7ggWwThRsIyiADQNz40En3uodQ+C1nRHK8HaRyoMy3WaHYa7Uf8To0CCRvzMwWESH51n4cXvBNTd8Um1H0FuTq0=)

</div>

<span id="vmodel-ime-tip"></span>
::: tip Not
Çince, Japonca ve Korece gibi bir [giriş yöntemi düzenleyicisi](https://en.wikipedia.org/wiki/Input_method) (IME) gerektiren dillerde, düzenleyici metni oluştururken `v-model`'in güncellenmediğini fark edersiniz. Bu güncellemelere de yanıt vermek istiyorsanız `v-model` yerine kendi `input` olay dinleyicinizi ve `value` bağlamanızı kullanın.
:::

### Çok Satırlı Metin {#multiline-text}

```vue-html
<span>Multiline message is:</span>
<p style="white-space: pre-line;">{{ message }}</p>
<textarea v-model="message" placeholder="add multiple lines"></textarea>
```

<div class="demo">
  <span>Çok satırlı mesaj:</span>
  <p style="white-space: pre-line;">{{ multilineText }}</p>
  <textarea v-model="multilineText" placeholder="Birden fazla satır ekleyin"></textarea>
</div>

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNo9jktuwzAMRK9CaON24XrvKgZ6gN5AG8FmGgH6ECKdJjB891D5LYec9zCb+SH6Oq9oRmN5roEEGGWlyeWQqFSBDSoeYYdjLQk6rXYuuzyXzAIJmf0fwqF1Prru02U7PDQq0CCYKHrBlsQy+Tz9rlFCDBnfdOBRqfa7twhYrhEPzvyfgmCvnxlHoIp9w76dmbbtDe+7HdpaBQUv4it6OPepLBjV8Gw5AzpjxlOJC1a9+2WB1IZQRGhWVqsdXgb1tfDcbvYbJDRqLQ==)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNo9jk2OwyAMha9isenMIpN9hok0B+gN2FjBbZEIscDpj6LcvaZpKiHg2X6f32L+mX+uM5nO2DLkwNK7RHeesoCnE85RYHEJwKPg1/f2B8gkc067AhipFDxTB4fDVlrro5ce237AKoRGjihUldjCmPqjLgkxJNoxEEqnrtp7TTEUeUT6c+Z2CUKNdgbdxZmaavt1pl+Wj3ldbcubUegumAnh2oyTp6iE95QzoDEGukzRU9Y6eg9jDcKRoFKLUm27E5RXxTu7WZ89/G4E)

</div>

`<textarea>` içinde interpolasyonun (interpolation) çalışmadığını unutmayın. Bunun yerine `v-model` kullanın.

```vue-html
<!-- kötü -->
<textarea>{{ text }}</textarea>

<!-- iyi -->
<textarea v-model="text"></textarea>
```

### Onay Kutusu {#checkbox}

Bu örnekte tek bir onay kutusunu (checkbox) bir boolean değere bağlıyoruz:

```vue-html
<input type="checkbox" id="checkbox" v-model="checked" />
<label for="checkbox">{{ checked }}</label>
```

<div class="demo">
  <input type="checkbox" id="checkbox-demo" v-model="checked" />
  <label for="checkbox-demo">{{ checked }}</label>
</div>

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNpVjssKgzAURH/lko3tonVfotD/yEaTKw3Ni3gjLSH/3qhUcDnDnMNk9gzhviRkD8ZnGXUgmJFS6IXTNvhIkCHiBAWm6C00ddoIJ5z0biaQL5RvVNCtmwvFhFfheLuLqqIGQhvMQLgm4tqFREDfgJ1gGz36j2Cg1TkvN+sVmn+JqnbtrjDDiAYmH09En/PxphTebqsK8PY4wMoPslBUxQ==)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNpVjtEKgzAMRX8l9Gl72Po+OmH/0ZdqI5PVNnSpOEr/fVVREEKSc0kuN4sX0X1KKB5Cfbs4EDfa40whMljsTXIMWXsAa9hcrtsOEJFT9DsBdG/sPmgfwDHhJpZl1FZLycO6AuNIzjAuxGrwlBj4R/jUYrVpw6wFDPbM020MFt0uoq2a3CycadFBH+Lpo8l5jwWlKLle1QcljwCi/AH7gFic)

</div>

Birden fazla onay kutusunu aynı diziye veya [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) değerine de bağlayabiliriz:

<div class="composition-api">

```js
const checkedNames = ref([])
```

</div>
<div class="options-api">

```js
export default {
  data() {
    return {
      checkedNames: []
    }
  }
}
```

</div>

```vue-html
<div>Checked names: {{ checkedNames }}</div>

<input type="checkbox" id="jack" value="Jack" v-model="checkedNames" />
<label for="jack">Jack</label>

<input type="checkbox" id="john" value="John" v-model="checkedNames" />
<label for="john">John</label>

<input type="checkbox" id="mike" value="Mike" v-model="checkedNames" />
<label for="mike">Mike</label>
```

<div class="demo">
  <div>İşaretlenen adlar: {{ checkedNames }}</div>

  <input type="checkbox" id="demo-jack" value="Jack" v-model="checkedNames" />
  <label for="demo-jack">Jack</label>

  <input type="checkbox" id="demo-john" value="John" v-model="checkedNames" />
  <label for="demo-john">John</label>

  <input type="checkbox" id="demo-mike" value="Mike" v-model="checkedNames" />
  <label for="demo-mike">Mike</label>
</div>

Bu durumda `checkedNames` dizisi her zaman o anda işaretli olan kutuların değerlerini içerir.

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqVkUtqwzAURbfy0CTtoNU8KILSWaHdQNWBIj8T1fohyybBeO+RbOc3i2e+vHvuMWggHyG89x2SLWGtijokaDF1gQunbfAxwQARaxihjt7CJlc3wgmnvGsTqAOqBqsfabGFXSm+/P69CsfovJVXckhog5EJcwJgle7558yBK+AWhuFxaRwZLbVCZ0K70CVIp4A7Qabi3h8FAV3l/C9Vk797abpy/lrim/UVmkt/Gc4HOv+EkXs0UPt4XeCFZHQ6lM4TZn9w9+YlrjFPCC/kKrPVDd6Zv5e4wjwv8ELezIxeX4qMZwHduAs=)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqVUc1qxCAQfpXBU3tovS9WKL0V2hdoenDjLGtjVNwxbAl592rMpru3DYjO5/cnOLLXEJ6HhGzHxKmNJpBsHJ6DjwQaDypZgrFxAFqRenisM0BEStFdEEB7xLZD/al6PO3g67veT+XIW16Cr+kZEPbBKsKMAIQ2g3yrAeBqwjjeRMI0CV5kxZ0dxoVEQL8BXxo2C/f+3DAwOuMf1XZ5HpRNhX5f4FPvNdqLfgnOBK+PsGqPFg4+rgmyOAWfiaK5o9kf3XXzArc0zxZZnJuae9PhVfPHAjc01wRZnP/Ngq8/xaY/yMW74g==)

</div>

### Radyo Düğmesi {#radio}

```vue-html
<div>Picked: {{ picked }}</div>

<input type="radio" id="one" value="One" v-model="picked" />
<label for="one">One</label>

<input type="radio" id="two" value="Two" v-model="picked" />
<label for="two">Two</label>
```

<div class="demo">
  <div>Seçilen: {{ picked }}</div>

  <input type="radio" id="one" value="One" v-model="picked" />
  <label for="one">One</label>

  <input type="radio" id="two" value="Two" v-model="picked" />
  <label for="two">Two</label>
</div>

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqFkDFuwzAMRa9CaHE7tNoDxUBP0A4dtTgWDQiRJUKmHQSG7x7KhpMMAbLxk3z/g5zVD9H3NKI6KDO02RPDgDxSbaPvKWWGGTJ2sECXUw+VrFY22timODCQb8/o4FhWPqrfiNWnjUZvRmIhgrGn0DCKAjDOT/XfCh1gnnd+WYwukwJYNj7SyMBXwqNVuXE+WQXeiUgRpZyaMJaR5BX11SeHQfTmJi1dnNiE5oQBupR3shbC6LX9Posvpdyz/jf1OksOe85ayVqIR5bR9z+o5Qbc6oCk)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqNkEEOAiEMRa/SsFEXyt7gJJ5AFy5ng1ITIgLBMmomc3eLOONSEwJ9Lf//pL3YxrjqMoq1ULdTspGa1uMjhkRg8KyzI+hbD2A06fmi1gAJKSc/EkC0pwuaNcx2Hme1OZSHLz5KTtYMhNfoNGEhUsZ2zf6j7vuPEQyDkmVSBPzJ+pgJ6Blx04qkjQ2tAGsYgkcuO+1yGXF6oeU1GHTM1Y1bsoY5fUQH55BGZcMKJd/t31l0L+WYdaj0V9Zb2bDim6XktAcxvADR+YWb)

</div>

### Seçim Listesi {#select}

Bu örnek, tek seçimli bir listeyi (single select) gösterir:

```vue-html
<div>Selected: {{ selected }}</div>

<select v-model="selected">
  <option disabled value="">Please select one</option>
  <option>A</option>
  <option>B</option>
  <option>C</option>
</select>
```

<div class="demo">
  <div>Seçilen: {{ selected }}</div>
  <select v-model="selected">
    <option disabled value="">Bir seçenek belirleyin</option>
    <option>A</option>
    <option>B</option>
    <option>C</option>
  </select>
</div>

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp1j7EOgyAQhl/lwmI7tO4Nmti+QJOuLFTPxASBALoQ3r2H2jYOjvff939wkTXWXucJ2Y1x37rBBvAYJlsLPYzWuAARHPaQoHdmhILQQmihW6N9RhW2ATuoMnQqirPQvFw9ZKAh4GiVDEgTAPdW6hpeW+sGMf4VKVEz73Mvs8sC5stoOlSVYF9SsEVGiLFhMBq6wcu3IsUs1YREEvFUKD1udjAaebnS+27dHOT3g/yxy+nHywM08PJ3KksfXwJ2dA==)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp1j1ELgyAUhf/KxZe2h633cEHbHxjstReXdxCYSt5iEP333XIJPQSinuN3jjqJyvvrOKAohAxN33oqa4tf73oCjR81GIKptgBakTqd4x6gRxp6uymAgAYbQl1AlkVvXhaeeMg8NbMg7LxRhKwAZPDKlvBK8WlKXTDPnFzOI7naMF46p9HcarFxtVgBRpyn1lnQbVBvwwWjMgMyycTToAr47wZnUeaR3mfL6sC/H/iPnc/vXS9gIfP0UTH/ACgWeYE=)

</div>

:::tip Not
`v-model` ifadenizin başlangıç değeri seçeneklerin hiçbiriyle eşleşmezse `<select>` elementi hiçbir seçenek seçili olmadan render edilir. iOS bu durumda `change` olayını tetiklemediği için kullanıcı ilk seçeneği seçemez. Bu nedenle yukarıdaki örnekte olduğu gibi değeri boş olan ve devre dışı bırakılmış bir seçenek eklemenizi öneririz.
:::

Bu örnekte çok seçimli liste (multiple select) bir diziye bağlıdır:

```vue-html
<div>Selected: {{ selected }}</div>

<select v-model="selected" multiple>
  <option>A</option>
  <option>B</option>
  <option>C</option>
</select>
```

<div class="demo">
  <div>Seçilenler: {{ multiSelected }}</div>

  <select v-model="multiSelected" multiple>
    <option>A</option>
    <option>B</option>
    <option>C</option>
  </select>
</div>

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp1kL2OwjAQhF9l5Ya74i7QBhMJeARKTIESIyz5Z5VsAsjyu7NOQEBB5xl/M7vaKNaI/0OvRSlkV7cGCTpNPVbKG4ehJYjQ6hMkOLXBwYzRmfLK18F3GbW6Jt3AKkM/+8Ov8rKYeriBBWmH9kiaFYBszFDtHpkSYnwVpCSL/JtDDE4+DH8uNNqulHiCSoDrLRm0UyWzAckEX61l8Xh9+psv/vbD563HCSxk8bY0y45u47AJ2D/HHyDm4MU0dC5hMZ/jdal8Gg8wJkS6A3nRew4=)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp1UEEOgjAQ/MqmJz0oeMVKgj7BI3AgdI1NCjSwIIbwdxcqRA4mTbsznd2Z7CAia49diyIQsslrbSlMSuxtVRMofGStIRiSEkBllO32rgaokdq6XBBAgwZzQhVAnDpunB6++EhvncyAsLAmI2QEIJXuwvvaPAzrJBhH6U2/UxMLHQ/doagUmksiFmEioOCU2ho3krWVJV2VYSS9b7Xlr3/424bn1LMDA+n9hGbY0Hs2c4J4sU/dPl5a0TOAk+/b/rwsYO4Q4wdtRX7l)

</div>

Seçim listesinin seçeneklerini `v-for` ile dinamik olarak render edebilirsiniz:

<div class="composition-api">

```js
const selected = ref('A')

const options = ref([
  { text: 'One', value: 'A' },
  { text: 'Two', value: 'B' },
  { text: 'Three', value: 'C' }
])
```

</div>
<div class="options-api">

```js
export default {
  data() {
    return {
      selected: 'A',
      options: [
        { text: 'One', value: 'A' },
        { text: 'Two', value: 'B' },
        { text: 'Three', value: 'C' }
      ]
    }
  }
}
```

</div>

```vue-html
<div>Selected: {{ selected }}</div>

<select v-model="selected">
  <option v-for="option in options" :value="option.value">
    {{ option.text }}
  </option>
</select>
```
<div class="demo">
  <div>Seçilen: {{ dynamicSelected }}</div>
  
  <select v-model="dynamicSelected">
    <option v-for="option in options" :value="option.value">
      {{ option.text }}
    </option>
  </select>
</div>

<div class="composition-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp9kj9vwjAQxb/KyUtaiYahGwpIgBjaoVSFre6AkguEOnZkOwEpynfv2flDqlZkyt37+fye7ZotiyKsSmQzFplYZ4UFg7YsFlxmeaG0hRo0ptBAqlUOAaEBl1zGShqHCowtJjB30EOwDB5voipsRj+d9skl0CyLVzuDYCsxmEB1ECVStQygmfzS9xc10ld/9ZPG8YQ1EVx+0e7RtI1BAaiwmBfiYNFVNkqyarHrLM+grm/+myaaOtUtAojaPlRPuUpQzDnrQc4IAfqiNh0hqdIEdGUm+9icwcy7G8TQl8MESlN3cOhSkYdu9LTteo7i+K2piKZDGjZh1tApp9kxPBsl6fZqR3MWq7zIBOpt74JytmM5OwihLq++Z3WJ/kT9mhPG3//0z+bqepy9azSoK/I+aPagj2hbebN7I/8jkU6tFETfET/QKFE6jy22KmVCtkecd/vi32Amj3uzuVqUpg/ljDqyfRec0btc34l+s/scPvt1XDas+QENov3B)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNp9ksFuwjAMhl/FyoVNYuWwG+omAeKwHcY0uC07VK2BspBUiVuQKt59Tkq6Hjakqortz87/J2nFrKqSpkYxFanLbVnRs9R4rowlKHCb1YqglRqgyCi7u+/WABaptjpGAA4V5oTFFEaz0ThmTUWl0W4KnzED0ALhmZhbaRyNoclUjaELLn3fgNqczICa/0ftLQ6nLZiL2Fe3CDH/+EsnvVMOCI+Vygh9RGlRNs/r3kzb9s7gckknvuqbANIuD83D0RSonqSIoBSM+B3Tzj4jW2MZuIaljuciBUyD4r6YhLCfwA7bK5x4p6zhOnrSZQPHdsLWHKST3o0YC3K50dtylxyc0XzB4bakyM2xKhXaVVTBPruxUmRKmdNryJGt8XrW3LPH/PuP/MGdfU6Kd4sObcPa+xpldofUlZfrN9Y/KPKp1YrpG8UPdEbVXmOHzWtdsOwBF9S+HP1jLfVu45ZnQu2iKS80XHrgpeBXvrhh/VfuY/IYH4u4/AD+8ADR)

</div>

## Değer Bağlamaları {#value-bindings}

Radyo düğmelerinde (radio button), onay kutularında ve seçim listelerindeki seçeneklerde `v-model` ile bağlanan değerler genellikle sabit dizelerdir (onay kutularında boolean değerler de olabilir):

```vue-html
<!-- Düğme seçildiğinde `picked`, "a" dizesidir -->
<input type="radio" v-model="picked" value="a" />

<!-- `toggle` ya true ya da false değerini alır -->
<input type="checkbox" v-model="toggle" />

<!-- İlk seçenek seçildiğinde `selected`, "abc" dizesidir -->
<select v-model="selected">
  <option value="abc">ABC</option>
</select>
```

Bazen değeri o anda etkin olan örneğin (instance) dinamik bir özelliğine bağlamak isteyebiliriz. Bunun için `v-bind` kullanabiliriz. `v-bind` ayrıca girdi değerini dize dışındaki değerlere bağlamamızı sağlar.

### Onay Kutusu {#checkbox-1}

```vue-html
<input
  type="checkbox"
  v-model="toggle"
  true-value="yes"
  false-value="no" />
```

`true-value` ve `false-value`, Vue'ya özgü niteliklerdir ve yalnızca `v-model` ile çalışır. Bu örnekte kutu işaretlendiğinde `toggle` özelliği `'yes'`, kutunun işareti kaldırıldığında ise `'no'` değerini alır. Bu nitelikleri `v-bind` ile dinamik değerlere de bağlayabilirsiniz:

```vue-html
<input
  type="checkbox"
  v-model="toggle"
  :true-value="dynamicTrueValue"
  :false-value="dynamicFalseValue" />
```

:::tip İpucu
`true-value` ve `false-value` nitelikleri girdinin `value` niteliğini etkilemez çünkü tarayıcılar formu gönderirken işaretlenmemiş kutuları form verilerine dahil etmez. Formla birlikte iki değerden birinin (örneğin "yes" veya "no") mutlaka gönderilmesini istiyorsanız onay kutuları yerine radyo düğmelerini kullanın.
:::

### Radyo Düğmesi {#radio-1}

```vue-html
<input type="radio" v-model="pick" :value="first" />
<input type="radio" v-model="pick" :value="second" />
```

İlk radyo düğmesi seçildiğinde `pick`'e `first` değeri, ikinci düğme seçildiğinde ise `second` değeri atanır.

### Seçim Listesi Seçenekleri {#select-options}

```vue-html
<select v-model="selected">
  <!-- satır içi nesne değişmezi -->
  <option :value="{ number: 123 }">123</option>
</select>
```

`v-model` dize dışındaki değerlerin bağlanmasını da destekler! Yukarıdaki örnekte seçenek seçildiğinde `selected`, `{ number: 123 }` nesne değişmezinin (object literal) değerini alır.

## Değiştiriciler {#modifiers}

### `.lazy` {#lazy}

`v-model` varsayılan olarak her `input` olayından sonra girdiyi veriyle eşitler ([yukarıda belirtildiği gibi](#vmodel-ime-tip), IME ile metin oluşturma bunun dışındadır). Eşitlemenin `change` olaylarından sonra gerçekleşmesi için `lazy` değiştiricisini (modifier) ekleyebilirsiniz:

```vue-html
<!-- "input" yerine "change" olayından sonra eşitlenir -->
<input v-model.lazy="msg" />
```

### `.number` {#number}

Kullanıcı girdisinin otomatik olarak sayı türüne dönüştürülmesini istiyorsanız `v-model` ile yönettiğiniz girdilere `number` değiştiricisini ekleyebilirsiniz:

```vue-html
<input v-model.number="age" />
```

Değer `parseFloat()` ile ayrıştırılamazsa özgün değer dize olarak kullanılır. Özellikle girdi boşsa (örneğin kullanıcı girdi alanını temizledikten sonra) boş bir dize döner. Bu davranış [`valueAsNumber` DOM özelliğinin](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement#valueasnumber) davranışından farklıdır. 

Girdide `type="number"` varsa `number` değiştiricisi otomatik olarak uygulanır.

### `.trim` {#trim}

Kullanıcı girdisinin başındaki ve sonundaki boşluk karakterlerinin (whitespace) otomatik olarak kırpılmasını istiyorsanız `v-model` ile yönettiğiniz girdilere `trim` değiştiricisini ekleyebilirsiniz:

```vue-html
<input v-model.trim="msg" />
```

## Bileşenlerle `v-model` {#v-model-with-components}

> Vue bileşenlerini henüz tanımıyorsanız bu bölümü şimdilik atlayabilirsiniz.

HTML'nin yerleşik girdi türleri ihtiyaçlarınızı her zaman karşılamaz. Vue bileşenleriyle davranışını tümüyle özelleştirebildiğiniz, yeniden kullanılabilir girdiler oluşturabilirsiniz. Bu girdiler `v-model` ile de çalışır! Daha fazla bilgi için Derinlemesine Bileşenler bölümündeki [Bileşende `v-model`](/guide/components/v-model) sayfasını okuyun.
