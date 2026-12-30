# İzleyiciler {#watchers}

Bazen tepkisel olarak "yan etkiler" (side effect) oluşturmamız gerekebilir. Örneğin bir sayı değiştiğinde onu konsola yazdırmak isteyebiliriz. Bunu izleyicilerle (watcher) yapabiliriz:

<div class="composition-api">

```js
import { ref, watch } from 'vue'

const count = ref(0)

watch(count, (newCount) => {
  // evet, console.log() bir yan etkidir
  console.log(`yeni sayaç değeri: ${newCount}`)
})
```

`watch()` bir ref'i doğrudan izleyebilir ve `count`'un değeri her değiştiğinde callback'i çalıştırır. `watch()` başka türde veri kaynaklarını da izleyebilir. Ayrıntıları rehberin <a target="_blank" href="/guide/essentials/watchers.html">İzleyiciler</a> bölümünde bulabilirsiniz.

</div>
<div class="options-api">

```js
export default {
  data() {
    return {
      count: 0
    }
  },
  watch: {
    count(newCount) {
      // evet, console.log() bir yan etkidir
      console.log(`yeni sayaç değeri: ${newCount}`)
    }
  }
}
```

Burada `count` özelliğindeki değişiklikleri izlemek için `watch` seçeneğini kullanırız. `count` değiştiğinde izleyicinin callback'i çağrılır ve yeni değeri argüman olarak alır. Ayrıntıları rehberin <a target="_blank" href="/guide/essentials/watchers.html">İzleyiciler</a> bölümünde bulabilirsiniz.

</div>

Bir ID değiştiğinde yeni veri çekmek, konsola bir değer yazdırmaktan daha gerçekçi bir örnektir. Elimizdeki kod, bileşen mount edildiğinde sahte bir API'den (mock API) görev verisi çeker. Ayrıca çekilecek görevin ID'sini artıran bir düğme var. Düğmeye tıklandığında yeni bir görev çeken bir izleyici yazmayı deneyin.
