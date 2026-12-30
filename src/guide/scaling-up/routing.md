# Yönlendirme {#routing}

## İstemci Tarafı ve Sunucu Tarafı Yönlendirme {#client-side-vs-server-side-routing}

Sunucu tarafında yönlendirme, sunucunun, kullanıcının ziyaret ettiği URL yoluna göre bir yanıt göndermesi anlamına gelir. Geleneksel, sunucuda render edilen bir web uygulamasında bir bağlantıya tıkladığımızda tarayıcı sunucudan bir HTML yanıtı alır ve tüm sayfayı yeni HTML ile yeniden yükler.

Ancak bir [Tek Sayfalık Uygulamada](https://developer.mozilla.org/en-US/docs/Glossary/SPA) (SPA), istemci tarafındaki JavaScript gezinmeyi yakalayıp dinamik olarak yeni veri çekebilir ve sayfanın tamamı yeniden yüklenmeden mevcut sayfayı güncelleyebilir. Bu genellikle çok daha akıcı bir kullanıcı deneyimi sağlar. Fark, özellikle kullanıcının uzun süre boyunca pek çok etkileşimde bulunduğu, gerçek anlamda "uygulama" sayılabilecek kullanım senaryolarında belirgindir.

Bu tür SPA'larda "yönlendirme" istemci tarafında, yani tarayıcıda yapılır. İstemci tarafındaki router; [History API](https://developer.mozilla.org/en-US/docs/Web/API/History) veya [`hashchange` olayı](https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event) gibi tarayıcı API'lerini kullanarak uygulamanın render edilen görünümünü yönetmekten sorumludur.

## Resmî Router {#official-router}

<!-- TODO update links -->
<div>
  <VueSchoolLink href="https://vueschool.io/courses/vue-router-4-for-everyone" title="Ücretsiz Vue Router Kursu">
    Vue School'da Ücretsiz Video Kursu İzleyin
  </VueSchoolLink>
</div>

Vue, SPA'lar oluşturmak için oldukça uygundur. Çoğu SPA için resmî olarak desteklenen [Vue Router kütüphanesini](https://github.com/vuejs/router) kullanmanızı öneririz. Daha fazla ayrıntı için Vue Router'ın [dokümantasyonuna](https://router.vuejs.org/) bakın.

## Sıfırdan Basit Yönlendirme {#simple-routing-from-scratch}

Yalnızca çok basit bir yönlendirmeye ihtiyacınız varsa ve tam özellikli bir router kütüphanesi kullanmak istemiyorsanız bunu [Dinamik Bileşenler](/guide/essentials/component-basics#dynamic-components) ile yapabilirsiniz. Geçerli bileşenin durumunu (state) ise tarayıcıdaki [`hashchange` olaylarını](https://developer.mozilla.org/en-US/docs/Web/API/Window/hashchange_event) dinleyerek veya [History API](https://developer.mozilla.org/en-US/docs/Web/API/History) kullanarak güncelleyebilirsiniz.

İşte en yalın hâliyle bir örnek:

<div class="composition-api">

```vue
<script setup>
import { ref, computed } from 'vue'
import Home from './Home.vue'
import About from './About.vue'
import NotFound from './NotFound.vue'

const routes = {
  '/': Home,
  '/about': About
}

const currentPath = ref(window.location.hash)

window.addEventListener('hashchange', () => {
  currentPath.value = window.location.hash
})

const currentView = computed(() => {
  return routes[currentPath.value.slice(1) || '/'] || NotFound
})
</script>

<template>
  <a href="#/">Ana Sayfa</a> |
  <a href="#/about">Hakkında</a> |
  <a href="#/non-existent-path">Kırık Link</a>
  <component :is="currentView" />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp1UsGq2zAQ/JVFPdiBPLuBdwq2IIeWB32UQqGXqgc9e1OLxCsjr5KWJB+Vf8iHFdmJ6zTuyax2ZnZnvAexappk51EsRdYWzjQMLbJvpCJTN9YxHMDheg6FrRvPWMIJ1s7WEO08RgPoxdZ4fU/SUCR37dWb9Tz0u+oe8NnyR+upHDC3hytMUWGpZXDWM7aQw0ERQJRGy270vK90EI6W/ThFp7+8wjuHxF80V5AHQ/HeUGn3ydYWmo2lpNJtNQuEa0OX5YcdEr+alpHQxVFAFJWmnxjNIZ5BLvstRtrJTm89Qg5T6opOs4eNvhncQz6kG490HbJ3dLX8/WFK0m5NgfFiBsdjSOJH+N5i62dlaf9LZRibMdbNVjPKIJ5pqByucyXepUrIFWn4qn+vdZZqCcd/EV2wSsgXvdlczlT+B0aWnvBXFxg/NZorJeSny9ldzht4NbQJrI4T7FpCYliaNldiFIYSkMqw+rCumIvbRYUrvbdRLca7V4sH6nBsk9yRoQnu+Agn6c/vnyeIpz9FWyfj)

</div>

<div class="options-api">

```vue
<script>
import Home from './Home.vue'
import About from './About.vue'
import NotFound from './NotFound.vue'

const routes = {
  '/': Home,
  '/about': About
}

export default {
  data() {
    return {
      currentPath: window.location.hash
    }
  },
  computed: {
    currentView() {
      return routes[this.currentPath.slice(1) || '/'] || NotFound
    }
  },
  mounted() {
    window.addEventListener('hashchange', () => {
		  this.currentPath = window.location.hash
		})
  }
}
</script>

<template>
  <a href="#/">Ana Sayfa</a> |
  <a href="#/about">Hakkında</a> |
  <a href="#/non-existent-path">Kırık Link</a>
  <component :is="currentView" />
</template>
```

[Playground'da Deneyin](https://play.vuejs.org/#eNp1UkFu2zAQ/MqCPcgGHKkGchIkAT60CNCgKFCgl7IHRlxXhK2lQC3jFLEe5T/4YQUlS1ES50StOLMzw91nsWma+NGjSEXWls40XEgydWMdw52tEbbO1hDFSSgCMJquNw/W83TfV68B3y1/tZ70hBl/XGCSSkstg7OesYUcniUBREmU9tKroVKhcZQOcpK6wMOnXkDjVvk9DzytWC2WwzeAQ/aOxgqg9M4h8Q/FVQoHQ9oe4r0tFRtLcaXaagB24eh65dLWjWfU6djk0uKXwcOLzqQ0hPjNlWnjmVjc7k2Ji/USjscQ7U84x3d4p1lbT4z6pf3FqdL6yyMS35uWkdAtomC5rBT9xWgFiyXkRaBIlgzw1gPkHyQO8G7Zy/cPmyXTCkjKGOtmrxiLAMgUVA63uRSfEimKDSn4qf5tVZaoAo5vEf3MpCju1G53PpH+AEaWbvCpz8Q3jeJKiuLb+eTOpx3cG9oFVs8Js7CExJCaNpdiNgopICmC9cmuWIlxWcNWv45Rrefeq/U76rTHV7mzQFe48/2+Sr/9fHuF2P0HM/kyQA==)

</div>
