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
  { text: 'Bir', value: 'A' },
  { text: 'İki', value: 'B' },
  { text: 'Üç', value: 'C' }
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
<p>Mesaj: {{ message }}</p>
<input v-model="message" placeholder="beni düzenle" />
```

<div class="demo">
  <p>Mesaj: {{ message }}</p>
  <input v-model="message" placeholder="Mesajı düzenleyin" />
</div>

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNo9jTEOwjAQBL9ycmMoIH3kWOIB/OCakFzAyD6fbCcFUX5Gx8eQBUq9szOruoicl5lUq0wekpMCmcosFtkFianACokm2GBKMYBeZtLIyEPkXCBQzv2doKvMQesjsml+GlspUyiI7wtZZAAj9kq5f7awrvt120xTa1iMY5kLLKcQR/Idqj+CCsT3Az2iHyl1qG7EDsbP+0Xs69rYmt1TavsCxYdMLA==)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNo9jUEOwjAMBL9i5QIcoPcqrcQD+EEuoTFQlLpW4laIKD/jxsdQVNqT17uj3aTOzKd5QlUrHbvQs7SG8MVjEHB4s5MXSIYAnBW7PywaIKBMgdYPYMAY7R1r2O0WK5eTDWVDutqKDWnBgb0VbAugub1gtM8aUlo7IGddcYFF98STwHwcRoe+MeqPGAXsbYeP0TsMjVFXpB7c9/NG8iWt2jK7Tan8A6g5UAM=)

</div>

<span id="vmodel-ime-tip"></span>
::: tip Not
Çince, Japonca ve Korece gibi bir [giriş yöntemi düzenleyicisi](https://en.wikipedia.org/wiki/Input_method) (IME) gerektiren dillerde, düzenleyici metni oluştururken `v-model`'in güncellenmediğini fark edersiniz. Bu güncellemelere de yanıt vermek istiyorsanız `v-model` yerine kendi `input` olay dinleyicinizi ve `value` bağlamanızı kullanın.
:::

### Çok Satırlı Metin {#multiline-text}

```vue-html
<span>Çok satırlı mesaj:</span>
<p style="white-space: pre-line;">{{ message }}</p>
<textarea v-model="message" placeholder="birden fazla satır ekleyin"></textarea>
```

<div class="demo">
  <span>Çok satırlı mesaj:</span>
  <p style="white-space: pre-line;">{{ multilineText }}</p>
  <textarea v-model="multilineText" placeholder="Birden fazla satır ekleyin"></textarea>
</div>

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNo9jzFuwzAMRa9CaHE6uN5dWUDvoYWx6UaNLBES7TYxPPc8OUNzsEJJmpHg+4/8q3pnfl1mUq3SuU+OBTLJzMYGN3FMAiskGmGDMcUJqmWmygYb+hiywEQ54wdBV5hdVb3YoJu7xhRKC03sUahMojNjML8/8QgZ5XpJ/nopCvxsdXPb3SiGLCdPnVVfBydUZ8aeWuBEtXeB3qwy6/o8vW264XtQ6FswEcJST3Eg31n1oKwC9tjTIfqBUmfV3qWBAox49vh4Bujo6eSCVUY3/ypTCj1LqO0PWF9wDw==)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNo9T0FywjAM/IrGF9pDmnvqZKb/0EXEoqQ4jsZWKJDxmffwhvKwTgjhJO1qtbM7mS+Rj+PIpjI2tbETbTDwSYao4HhHo1eYMAA4Unp7X3aAyDrGsCKAnlOib65gs1moPI+MIWOw5csYg1XuxZPyjNQmodD8XYcDJNL7Lfr7bfain8qWj9tDJZD07LlG87vvlIsk1HIFErnwXeBPNM00rRkgZ1vK8qh8UopMcCz6wbGv0TxVaEA8tbwfvONYo9l20XGAHV08PcMAHzyfu4CmseVq1cyFXiVM/geUtnPm)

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

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNpVjssKgzAURH/lko3tonVfotD/yEaTKw3Ni3gjLSH/3qhUcDnDnMNk9gzhviRkD8ZnGXUgmJFS6IXTNvhIkCHiBAWm6C00ddoIJ5z0biaQL5RvVNCtmwvFhFfheLuLqqIGQhvMQLgm4tqFREDfgJ1gGz36j2Cg1TkvN+sVmn+JqnbtrjDDiAYmH09En/PxphTebqsK8PY4wMoPslBUxQ==)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNpVjtEKgzAMRX8l9Gl72Po+OmH/0ZdqI5PVNnSpOEr/fVVREEKSc0kuN4sX0X1KKB5Cfbs4EDfa40whMljsTXIMWXsAa9hcrtsOEJFT9DsBdG/sPmgfwDHhJpZl1FZLycO6AuNIzjAuxGrwlBj4R/jUYrVpw6wFDPbM020MFt0uoq2a3CycadFBH+Lpo8l5jwWlKLle1QcljwCi/AH7gFic)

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
<div>İşaretlenen adlar: {{ checkedNames }}</div>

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

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqVkUtOwzAURbfy5ElhAJ5XjiWmSLABzMC1X1QT/+TYUasoa2ELLAL2hZyEUmZkePXOvceSR/IQ4/1QkOwJ61UyMUOPuUQuvHExpAwjJGxhgjYFB7uh4E544VXwfQZ1RNWhfpYOe2gqePPyeis8o8sWryjL6KKVGbnwAEybgX9+fL3LhNmiRw9SW5n2MI5/96aJ0QrXDQBmfCwZ8jliI8gMHsJJEDC6EeRNqk4QGKQt9fy4xjsXNNoffh0WBOjyFCsPaKEN6bLAa5PR+VCZf5jD0V+b17jFPFd4bW4yO9PhlflpjRvMywKvzV8zo5f/ItM3Y+276g==)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqVkUFOxCAUhq/ywkoXyr5hSNya6AXExZvyJoOlQBhoxjScxSt4CL2Xoe3UcWdX8L/3//9HwsgeQrgfMrGGiVMbTUhSOToHHxNoOmC2CUblADQmvLmd7wCRUo7uogDaI7Ud6Wfs6dTAy+s8L/UoyhXlBF/blROJ+mAxkawGoc0gvz6/PzBSsuTIAWqLsYFx/FMMpQhezbUDQBgXcoL0Hmin2GTc+7NiYPROsTdsO8VgQJvr+nGRd73XZC/+pVgx4PNTLO7JwsHHtUHWpODTonr+QfZHd01e5BbyFJE1uYncm46uyE+L3ECeG2RN/pIFX/+LlR9B7r/B)

</div>

### Radyo Düğmesi {#radio}

```vue-html
<div>Seçilen: {{ picked }}</div>

<input type="radio" id="one" value="Bir" v-model="picked" />
<label for="one">Bir</label>

<input type="radio" id="two" value="İki" v-model="picked" />
<label for="two">İki</label>
```

<div class="demo">
  <div>Seçilen: {{ picked }}</div>

  <input type="radio" id="one" value="Bir" v-model="picked" />
  <label for="one">Bir</label>

  <input type="radio" id="two" value="İki" v-model="picked" />
  <label for="two">İki</label>
</div>

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqFkE1OxDAMRq9ieVNYQPajNBK9AltvSutK1qRJlDpFqOp52HIHOBhKR8PPArG0/b3vSd7wIaX7tTCe0C5DlqSwsJbkKMicYlbYIPMEO0w5ztCshRsKFIYYFoUkw5lHaGvkpukkN7cUrLkUuZqzynPyvbKjAGBHWd0jv7+K53CCbbs27Ls19VYRUishFQV9SdwS5n6USAgytoQxMCGsvS/11Emu090cR/Yt4aWNEIw7enz/xB6mmK+k6yRbc6z/d+lz/OH6eDvL3zKAX7IDdRX5tlnz9QvcPwHtuIQr)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqNkEFOAzEMRa9iedOygNmPMiMxV2DrTdq4ktU0iYIzBY1yHrbcAQ6G0qGFHazs/63/n+QFH1N6mAtjj+Z5nyXpSIFfUswKjg+2eIWFAoCzard36w6QWUsOVwWQZH9k18NmkrxZzdpGpVApmO5WTcEon5K3yk2pcTKPT/zxJp5DD8vyXQW1mq7dWoTUSEhFQV8TD4TZOomEIG4gjIEJYba+tNMkuan7U3TsB8K1jRC6Feftjj0cYr4mx0my6S723yw9x1+sz/ej/Bt2iY4t8kMz3e0XWL8A9K2JIg==)

</div>

### Seçim Listesi {#select}

Bu örnek, tek seçimli bir listeyi (single select) gösterir:

```vue-html
<div>Seçilen: {{ selected }}</div>

<select v-model="selected">
  <option disabled value="">Bir seçenek belirleyin</option>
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

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp1jzGKwzAQRa8yqPFukXUfZEGyR0g7jWP/gIg8EpJsCMbnyUFysUU2yZIi7f/vP2ZmdQjhZxqh9kqnLtqQKSGPwbDYIfiYaaaICy10iX6gahpRsbB0XlJBHbqMnpoCfVXVN4uuN48pmM4YgmszDAuRTqEVQyc87tZB9jTP/4pl0fXal11h14Km3eB7uIbVk2S1yoi0D9l6od6m9uzQ09S6EQ0rVuZoIyU87hBc6Qxno8PNiq63zbvBHD7kxw/571uu6+00U55/PayWPzu6eio=)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp1j0FuAjEMRa9iZQNdtLMfhUjQI7DNJpBfKWrwRIln1GqU83AQLoaGiJFYsLL9/P1tz2qf0tc0QvVKl3MOSYxl/KUhC3n8uDEKzZaJvBO3/Wg5UYaMmZ8VUUHEWeB72mwaq0uolqtl3a3OlrXgkqITmEWgS3Js6IjbNURwT/O8elGtunv0m/KBafq8DB5xZ9VTZ5VpK/WQJAxMPhR3ivA0uThiZ5VV5hAyFdyuYPzSCTHkiP/Aumszrw5m/4Yf3vDvF667dppZXl/fVfUOFdp9Nw==)

</div>

:::tip Not
`v-model` ifadenizin başlangıç değeri seçeneklerin hiçbiriyle eşleşmezse `<select>` elementi hiçbir seçenek seçili olmadan render edilir. iOS bu durumda `change` olayını tetiklemediği için kullanıcı ilk seçeneği seçemez. Bu nedenle yukarıdaki örnekte olduğu gibi değeri boş olan ve devre dışı bırakılmış bir seçenek eklemenizi öneririz.
:::

Bu örnekte çok seçimli liste (multiple select) bir diziye bağlıdır:

```vue-html
<div>Seçilen: {{ selected }}</div>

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

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp1kEFOwzAQRa8y8qawgLTbMLXU9ghd1l2gZCos2WMrmQSQ5fP0IFwMOaaCLtiN/rz//9hJ7WJ8nidSrcKxG2wUGEmmqA1bH8MgkGCgC2S4DMHDap5oZdhwF3gsqKNOqIdtgR5O50fD2NQcXTAU8tG9CmnDANjbWR/p62odcQsp/QbkjE3ZFhMAVh3mJx96clujbqBR4CcnNroaCYAhig2sd9j8TPf6/h/9cKdjUxt0ecCfow3jKJ9LWQVOt/ozpGJ8t728tbBZr+PHi+G8fMDiUPkbDAF7rw==)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp1kEFuwyAQRa/yxapZtE627hQp7RGyDFlYYaoiYYzssZPI4jw5SC9WEeqoWXTF8Pjz/zCz2sb4Mo2sakXDsXdRtAl8jl0vsPzZjF4wmwDYRpqnVamBnmXsw3IDBvZ8FLY19ofCUj6SCckEqu7OJpBwG30jrLOArJv0jr+vznOoMc93J6REVX7NTQAVjum57Sz7N6MWoVFoRy8u+mIJUBfFdUFvqfqtHvn7P/zjgVNVEnT+wJ+hTaBBLrewItgv8Yeyj5Oz8lVjs17H8+uygFuHSj//Zn+G)

</div>

Seçim listesinin seçeneklerini `v-for` ile dinamik olarak render edebilirsiniz:

<div class="composition-api">

```js
const selected = ref('A')

const options = ref([
  { text: 'Bir', value: 'A' },
  { text: 'İki', value: 'B' },
  { text: 'Üç', value: 'C' }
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
        { text: 'Bir', value: 'A' },
        { text: 'İki', value: 'B' },
        { text: 'Üç', value: 'C' }
      ]
    }
  }
}
```

</div>

```vue-html
<div>Seçilen: {{ selected }}</div>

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

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp9kk1OwzAQha8ymo1BKu2CXZRGaisWsAAE7DCLKpkWg2NH/gmVIt+EPVvuUA6GHDdtEYjlvPd5/J40Hc6aZtx6wgxzWxrROLDkfFNwJepGGwcdGFpBgJXRNbDWE+OKq1IrG1FJpaMKphE6YTN2ejB144RWduc9cgXQgaONy4DNhWEjaJfSUwZsxiCMfvhfn6/iCJj/Arbv248jYMEgcPV0ylU+STWKGCR3VDdy6ShOLq9EW9zT9kNIUhl03SF/CPkkuvERQJ50aM9qXZGcchxAjkUEAPLUDtqzlTZTjrtRqKE2R8j6dHtz3I/7DRAD7JxYCkLYrZ4ktefySfq6iM32bXCEzpZarcR6/GK1wgy7SHMsdd0ISeZmSJFBl9ZyXEqp3656zRlPo0Evn6l8/UN/sZuocbw1ZMm0xHHvuaVZk0v2xf01bdyRWevKS/rXvCOrpY8ZEzb3qpJkjrg+7WV/g0KtH+zFxpGyQ6kYNJLpLDi2nhb/VD/EPR+f9++4Chi+AaHmAEs=)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNp9UrtO5DAU/ZUrN1mkMFPQRWYkBlHsFguC7fAWUXJnMDh2ZF9nI0X5E3ra/YfZD1vZHocpgM7nYfscX0/squ9Xg0dWMe4aK3vaCI1jbyxBi7vaK4JJaIC2pvrbWVoDWCRvdUYADhU2hG0FxVVRZtb0JI12FTxmBmACwpEqKLbSFiUMtfIYd8FcfuD69/dFnti2n9gOr4e3E9t1AXN2/U6LiGehZ6H5emkqNCfselUTBkS8lcPmAQ9vUqGuYJqWZjDPfB3UsAmAJx6G8860qC4Fy0bBNulGnurDcL4z9lKwI5Q6v4tgUMXEi7iKcDkBQoCjEorCfGzF14mNPr5OV29Cs6UNKxm5xuid3K+endGsYnFagjWm66VCe5tTVHmOgtVKmT8/IkfWY5n55gmblw/4ZzcGTrA7iw7tgIItGtV2j5Tkm4efONKJ2JnWK/xSvEdnlA8Zk23rdavQnvhi2u9d+KxS73+5m5FQu1wqBI1DL1PvweP1F9Xf416sLvJnYfN/vaMDTA==)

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
