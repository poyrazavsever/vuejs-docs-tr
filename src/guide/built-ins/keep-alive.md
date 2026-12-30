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

[Playground'da Deneyin](https://play.vuejs.org/#eNqtUsFOwzAM/RWrl4IGC+cqq2h3RFw495K12YhIk6hJi1DVf8dJSllBaAJxi+2XZz8/j0lhzHboeZIl1NadMA4sd73JKyVaozsHI9hnJqV+feJHmODY6RZS/JEuiL1uTTEXtiREnnINKFeAcgZUqtbKOqj7ruPKwe6s2VVguq4UJXEynAkDx1sjmeMYAdBGDFBLZu2uShre6ioJeaxIduAyp0KZ3oF7MxwRHWsEQmC4bXXDJWbmxpjLBiZ7DwptMUFyKCiJNP/BWUbO8gvnA+emkGKIgkKqRrRWfh+Z8MIWwpySpfbxn6wJKMGV4IuSs0UlN1HVJae7bxYvBuk+2IOIq7sLnph8P9u5DJv5VfpWWLaGqTzwZTCOM/M0IaMvBMihd04ruK+lqF/8Ajxms8EFbCiJxR8khsP6ncQosLWnWV6a/kUf2nqu75Fby04chA0iPftaYryhz6NBRLjdtajpHZTWPio=)

</div>
<div class="options-api">

[Playground'da Deneyin](https://play.vuejs.org/#eNqtU8tugzAQ/JUVl7RKWveMXFTIseofcHHAiawasPxArRD/3rVNSEhbpVUrIWB3x7PM7jAkuVL3veNJmlBTaaFsVraiUZ22sO0alcNedw2s7kmIPHS1ABQLQDEBAMqWvwVQzffMSQuDz1aI6VreWpPCEBtsJppx4wE1s+zmNoIBNLdOt8cIjzut8XAKq3A0NAIY/QNveFEyi8DA8kZJZjlGALQWPVSSGfNYJjVvujIJeaxItuMyo6JVzoJ9VxwRmtUCIdDfNV3NJWam5j7HpPOY8BEYkwxySiLLP1AWkbK4oHzmXOVS9FFOSM3jhFR4WTNfRslcO54nSwJKcCD4RsnZmJJNFPXJEl8t88quOuc39fCrHalsGyWcnJL62apYNoq12UQ8DLEFjCMy+kKA7Jy1XQtPlRTVqx+Jx6zXOJI1JbH4jejg3T+KbswBzXnFlz9Tjes/V/3CjWEHDsL/OYNvdCE8Wu3kLUQEhy+ljh+brFFu)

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
