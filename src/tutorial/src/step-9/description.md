# Yaşam Döngüsü ve Şablon Ref'leri {#lifecycle-and-template-refs}

Şimdiye kadar Vue, tepkisellik (reactivity) ve bildirimsel (declarative) render etme sayesinde tüm DOM güncellemelerini bizim yerimize yaptı. Ancak er ya da geç DOM üzerinde kendimiz işlem yapmak zorunda kalacağız.

<a target="_blank" href="/api/built-in-special-attributes.html#ref">Özel `ref` niteliğini</a> kullanarak bir **şablon ref'i** (template ref), yani şablondaki bir elementin referansını isteyebiliriz:

```vue-html
<p ref="pElementRef">merhaba</p>
```

<div class="composition-api">

Şablon ref'ine erişmek için aynı adı taşıyan bir ref tanımlamamız<span class="html"> ve bu ref'i dışa açmamız</span> gerekir:

<div class="sfc">

```js
const pElementRef = ref(null)
```

</div>
<div class="html">

```js
setup() {
  const pElementRef = ref(null)

  return {
    pElementRef
  }
}
```

</div>

Ref'in başlangıç değerinin `null` olduğuna dikkat edin. Bunun nedeni, <span class="sfc">`<script setup>`</span><span class="html">`setup()`</span> çalıştığında elementin henüz var olmamasıdır. Şablon ref'ine yalnızca bileşen **mount edildikten** sonra erişilebilir.

Bileşen mount edildikten sonra kod çalıştırmak için `onMounted()` fonksiyonunu kullanabiliriz:

<div class="sfc">

```js
import { onMounted } from 'vue'

onMounted(() => {
  // bileşen artık mount edildi.
})
```

</div>
<div class="html">

```js
import { onMounted } from 'vue'

createApp({
  setup() {
    onMounted(() => {
      // bileşen artık mount edildi.
    })
  }
})
```

</div>
</div>

<div class="options-api">

Element, `this.$refs` nesnesinde `this.$refs.pElementRef` olarak dışa açılır. Ancak elemente yalnızca bileşen **mount edildikten** sonra erişebilirsiniz.

Bileşen mount edildikten sonra kod çalıştırmak için `mounted` seçeneğini kullanabiliriz:

<div class="sfc">

```js
export default {
  mounted() {
    // bileşen artık mount edildi.
  }
}
```

</div>
<div class="html">

```js
createApp({
  mounted() {
    // bileşen artık mount edildi.
  }
})
```

</div>
</div>

Buna **yaşam döngüsü kancası** (lifecycle hook) denir. Bu kanca, bileşenin yaşam döngüsünün belirli anlarında çağrılacak bir callback kaydetmemizi sağlar. <span class="options-api">`created` ve `updated`</span><span class="composition-api">`onUpdated` ve `onUnmounted`</span> gibi başka kancalar da vardır. Ayrıntıları rehberin <a target="_blank" href="/guide/essentials/lifecycle.html#lifecycle-diagram">Yaşam Döngüsü Diyagramı</a> bölümünde bulabilirsiniz.

Şimdi bir <span class="options-api">`mounted`</span><span class="composition-api">`onMounted`</span> kancası eklemeyi, <span class="options-api">`this.$refs.pElementRef`</span><span class="composition-api">`pElementRef.value`</span> üzerinden `<p>` elementine erişmeyi ve bu element üzerinde doğrudan DOM işlemleri yapmayı deneyin (`textContent` değerini değiştirmek gibi).
