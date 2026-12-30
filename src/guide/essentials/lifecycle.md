# Yaşam Döngüsü Kancaları {#lifecycle-hooks}

Her Vue bileşen örneği (instance) oluşturulurken bir dizi başlatma adımından geçer. Örneğin Vue'nun verileri izlemeye başlaması, şablonu derlemesi, örneği DOM'a mount etmesi ve veriler değiştiğinde DOM'u güncellemesi gerekir. Vue bu süreçte yaşam döngüsü kancası (lifecycle hook) adı verilen fonksiyonları da çalıştırır. Böylece belirli aşamalarda kendi kodunuzu ekleyebilirsiniz.

## Yaşam Döngüsü Kancalarını Kaydetme {#registering-lifecycle-hooks}

Örneğin bileşen ilk render işlemini tamamlayıp DOM düğümlerini oluşturduktan sonra kod çalıştırmak için <span class="composition-api">`onMounted`</span><span class="options-api">`mounted`</span> kancasını kullanabilirsiniz.

<div class="composition-api">

```vue
<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  console.log(`the component is now mounted.`)
})
</script>
```

</div>
<div class="options-api">

```js
export default {
  mounted() {
    console.log(`the component is now mounted.`)
  }
}
```

</div>

Bileşen örneğinin yaşam döngüsünün (lifecycle) farklı aşamalarında çağrılan başka kancalar da vardır. En sık kullanılanlar <span class="composition-api">[`onMounted`](/api/composition-api-lifecycle#onmounted), [`onUpdated`](/api/composition-api-lifecycle#onupdated) ve [`onUnmounted`](/api/composition-api-lifecycle#onunmounted) kancalarıdır.</span><span class="options-api">[`mounted`](/api/options-lifecycle#mounted), [`updated`](/api/options-lifecycle#updated) ve [`unmounted`](/api/options-lifecycle#unmounted) kancalarıdır.</span>

<div class="options-api">

Her yaşam döngüsü kancası çağrıldığında `this` bağlamı, kancayı çağıran etkin bileşen örneğini işaret eder. Bu nedenle yaşam döngüsü kancalarını tanımlarken ok fonksiyonu kullanmaktan kaçınmalısınız. Aksi halde bileşen örneğine `this` üzerinden erişemezsiniz.

</div>

<div class="composition-api">

`onMounted` fonksiyonunu çağırdığınızda Vue, kaydettiğiniz callback fonksiyonunu o anda etkin olan bileşen örneğiyle otomatik olarak ilişkilendirir. Bu nedenle kancaları bileşenin kurulum aşamasında **senkron olarak** kaydetmeniz gerekir. Örneğin aşağıdaki gibi bir kod yazmayın.

```js
setTimeout(() => {
  onMounted(() => {
    // Bu kod çalışmaz.
  })
}, 100)
```

Ancak bu, çağrıyı doğrudan `setup()` veya `<script setup>` içine yazmanız gerektiği anlamına gelmez. Çağrı yığını (call stack) `setup()` içinde başladığı ve tüm çağrılar senkron olduğu sürece `onMounted()` fonksiyonunu dışarıda tanımladığınız bir fonksiyonun içinde de çağırabilirsiniz.

</div>

## Yaşam Döngüsü Diyagramı {#lifecycle-diagram}

Aşağıdaki diyagram bir bileşen örneğinin yaşam döngüsünü gösterir. Şu anda diyagramdaki her şeyi tam olarak anlamanız gerekmez. Vue'yu daha iyi tanıyıp daha fazla uygulama geliştirdikçe bu diyagram başvurabileceğiniz yararlı bir kaynak olacaktır.

![Bir Vue bileşeninin oluşturulmasından yok edilmesine kadar tüm yaşam döngüsünü, başlıca yaşam döngüsü kancalarının tamamını ve şablonu derleme, bileşeni mount etme gibi dahili işlemleri gösteren diyagram](./images/lifecycle.png)

<!-- https://www.figma.com/file/Xw3UeNMOralY6NV7gSjWdS/Vue-Lifecycle -->

Tüm yaşam döngüsü kancaları ve her birinin kullanım senaryoları hakkında ayrıntılı bilgi için <span class="composition-api">[Yaşam Döngüsü Kancaları API Referansı](/api/composition-api-lifecycle)</span><span class="options-api">[Yaşam Döngüsü Kancaları API Referansı](/api/options-lifecycle)</span> sayfasına bakın.

Böylece Vue'nun _Temeller_ bölümünü tamamladınız. Tebrikler! Daha öğrenecek çok şey var ama önce rehbere ara verip Vue'yu kendi başınıza denemenizi öneririz. Eğlenceli bir şeyler geliştirin ya da henüz göz atmadıysanız [Örnekler](/examples/) sayfasındaki örneklerden birkaçını inceleyin.

Yeni öğrendiklerinizi iyice kavradığınızı hissettiğinizde bileşenleri daha derinlemesine öğrenmek için rehbere devam edin.
