<script setup>
import SwitchComponent from './keep-alive-demos/SwitchComponent.vue'
</script>

# KeepAlive {#keepalive}

`<KeepAlive>`, birden çok bileşen arasında dinamik olarak geçiş yaparken bileşen örneklerini (instance) koşullu olarak önbelleğe almamızı (caching) sağlayan yerleşik bir bileşendir.

## Temel Kullanım {#basic-usage}

Bileşenlerin Temelleri bölümünde, [dinamik bileşenler](/guide/essentials/component-basics#dynamic-components) için özel `<component>` elementini kullanan söz dizimini tanıtmıştık:

```vue-html
<component :is="activeComponent" />
```

Varsayılan olarak Vue, başka bir bileşene geçtiğinizde etkin bileşen örneğini unmount eder. Böylece örneğin durumunda (state) yapılan tüm değişiklikler kaybolur. Bu bileşen yeniden görüntülendiğinde Vue, yalnızca başlangıç durumunu taşıyan yeni bir örnek oluşturur.

Aşağıdaki örnekte durum tutan iki bileşen var. A bileşeninde bir sayaç, B bileşeninde ise `v-model` aracılığıyla bir giriş alanının değeriyle eşitlenen bir mesaj var. Bileşenlerden birinin durumunu değiştirin. Ardından diğer bileşene geçip durumunu değiştirdiğiniz bileşene geri dönün:

<SwitchComponent />

Bileşene geri döndüğünüzde daha önce değiştirdiğiniz durumun sıfırlandığını görürsünüz.

Geçiş sırasında yeni bir bileşen örneği oluşturmak normalde işe yarar ama burada iki bileşen örneğini etkin olmadıklarında bile korumak isteriz. Bunun için dinamik bileşenimizi yerleşik `<KeepAlive>` bileşeniyle sarmalayabiliriz:

```vue-html
<!-- Etkin olmayan bileşenler önbelleğe alınır! -->
<KeepAlive>
  <component :is="activeComponent" />
</KeepAlive>
```

Böylece bileşenler arasında geçiş yaptığımızda durum korunur:

<SwitchComponent use-KeepAlive />

<div class="composition-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqtUktOwzAUvMqTNwUVataRa9GwYIHYsPbGTV7B4J9sJ6iqehaWPQjiXihOKA0IEIilPeN5npm3IQvvZ22DpCAsVkH5BBFT47mwyngXEmwg3kmt3eMNrmALq+AMTNoGJ3vGhTN+MQAzmk+zT4RyRCgHgrCVszFB1YSANsH8YNhRVjoWltH+Z7zjs4TGa5mQCwvAatVCpWWMc0FqNE6QfA/AtFyi5kxZ3yRIa49zQYKslRME2lPjatRzQYbBgkDRSt10pDxWEKAcFoz2Mv+hWfaa5QfNK0S/0KrF4QKAVc54Z7s8ChUPBTmje+ztPR0LMFqrlnehHQRFTsi+lu+aDp8q3hfkmlxPwNXR2Q+deH6JzzsMWsFSaXx5Qlt0Ufoejl5aHuVaPu8K2GwG6e2W0YxkzrJJyVk4r7SqHroEOs50KgifMtqDX3gsf++xd2ji7eBvMvmLwXJs8BqjvM/+OuGxu35/3hfGxNu8t2M/21epMj8G)

</div>
<div class="options-api">

[Oyun Alanında Deneyin](https://play.vuejs.org/#eNqtUstO5DAQ/JWWL2E1A95z5LGYcOCA9g988STNyOCXbCdaFOVb9siHIP5r5XhmIIgVrDSnyN3V1anqGsnW+6uhR1ITFtugfOLCKuNdSHDjjN/CfXAGqis6vzK0WgCaBaA5AACExd8zqMN72esEY662znhn0aZYw1gWrA800zoDOpnkxY8CBgiY+mCPL4C2DwFtqqGaR6tSn/JnEnYSltGTCGFZQuO1TMgzgHVqgFbLGDeCdGicILzMMy13qDlT1vcJ0pPHjSBBdsoJAsOlcR3qjSCH5bkmdZ8x808IApTDltHCcgbKplA2HyjvEP1WqwH50Q52shNqFd/zcUZPveM8XRIw2qmBZ8ve2UTW5HTnRSQ+O+YXt3J9vtTP/7qR57f48oxBK9gpja9/0NbZW1/a0UvLo3ySL881jGPZAdPE6NyZMbs+JWfhutWqfcyeZMxqJQhfMVqa/1DdnEG1ifsaqi+C+T3ZzVL2L4zyYVZt4v6D5hKzt1yZuJ/TvVQ5/QWFQVJK)

</div>

:::tip
[DOM içi şablonlarda](/guide/essentials/component-basics#in-dom-template-parsing-caveats) bu bileşenin adını `<keep-alive>` biçiminde yazmalısınız.
:::

## Dahil Etme / Hariç Tutma {#include-exclude}

Varsayılan olarak `<KeepAlive>`, içindeki her bileşen örneğini önbelleğe alır. Bu davranışı `include` ve `exclude` prop'larıyla özelleştirebiliriz. Her iki prop da adların virgülle ayrıldığı bir dize, bir `RegExp` veya bu iki türden değerler içeren bir dizi alabilir:

```vue-html
<!-- virgülle ayrılmış dize -->
<KeepAlive include="a,b">
  <component :is="view" />
</KeepAlive>

<!-- düzenli ifade (`v-bind` kullanın) -->
<KeepAlive :include="/a|b/">
  <component :is="view" />
</KeepAlive>

<!-- Dizi (`v-bind` kullanın) -->
<KeepAlive :include="['a', 'b']">
  <component :is="view" />
</KeepAlive>
```

Eşleşme, bileşenin [`name`](/api/options-misc#name) seçeneğine göre denetlenir. Bu nedenle `KeepAlive` ile koşullu olarak önbelleğe alınması gereken bileşenlerde `name` seçeneğini açıkça belirtmek gerekir.

:::tip
3.2.34 sürümünden itibaren, `<script setup>` kullanan bir Tek Dosyalı Bileşen (SFC) için `name` seçeneği dosya adından otomatik olarak çıkarılır. Böylece adı elle belirtmeniz gerekmez.
:::

## Önbellekteki Örnek Sayısının Üst Sınırı {#max-cached-instances}

`max` prop'uyla önbelleğe alınabilecek bileşen örneği sayısını sınırlayabiliriz. `max` belirtildiğinde `<KeepAlive>`, bir [LRU önbelleği](<https://en.wikipedia.org/wiki/Cache_replacement_policies#Least_Recently_Used_(LRU)>) gibi davranır. Önbellekteki örnek sayısı belirtilen üst sınırı aşmak üzereyse `<KeepAlive>`, yeni örneğe yer açmak için önbellekte en uzun süredir erişilmeyen örneği yok eder.

```vue-html
<KeepAlive :max="10">
  <component :is="activeComponent" />
</KeepAlive>
```

## Önbelleğe Alınan Örneğin Yaşam Döngüsü {#lifecycle-of-cached-instance}

`<KeepAlive>` ile önbelleğe alınan bir bileşen ağacının parçası olan bir bileşen örneği, DOM'dan çıkarıldığında unmount edilmek yerine **devre dışı** duruma geçer. Bir bileşen örneği, önbelleğe alınmış bir ağacın parçası olarak DOM'a eklendiğinde **etkinleşir**.

<div class="composition-api">

Önbellekte tutulan bir bileşen, bu iki durum için [`onActivated()`](/api/composition-api-lifecycle#onactivated) ve [`onDeactivated()`](/api/composition-api-lifecycle#ondeactivated) kullanarak yaşam döngüsü kancaları (lifecycle hook) kaydedebilir:

```vue
<script setup>
import { onActivated, onDeactivated } from 'vue'

onActivated(() => {
  // Bileşen ilk kez mount edildiğinde ve önbellekten alınıp
  // DOM'a her yeniden eklendiğinde çağrılır
})

onDeactivated(() => {
  // Bileşen DOM'dan çıkarılıp önbelleğe alındığında
  // ve unmount edildiğinde çağrılır
})
</script>
```

</div>
<div class="options-api">

Önbellekte tutulan bir bileşen, bu iki durumun yaşam döngüsü kancalarını [`activated`](/api/options-lifecycle#activated) ve [`deactivated`](/api/options-lifecycle#deactivated) ile kaydedebilir:

```js
export default {
  activated() {
    // Bileşen ilk kez mount edildiğinde ve önbellekten alınıp
    // DOM'a her yeniden eklendiğinde çağrılır
  },
  deactivated() {
    // Bileşen DOM'dan çıkarılıp önbelleğe alındığında
    // ve unmount edildiğinde çağrılır
  }
}
```

</div>

Aşağıdaki noktaları göz önünde bulundurun:

- <span class="composition-api">`onActivated`</span><span class="options-api">`activated`</span> kancası bileşen mount edildiğinde de, <span class="composition-api">`onDeactivated`</span><span class="options-api">`deactivated`</span> kancası ise bileşen unmount edildiğinde de çağrılır.

- Her iki kanca da yalnızca `<KeepAlive>` ile önbelleğe alınan kök bileşende değil, önbellekteki ağacın her düzeyindeki alt bileşenlerde de çalışır.
---

**İlgili Bağlantılar**

- [`<KeepAlive>` API referansı](/api/built-in-components#keepalive)
