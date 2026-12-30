# Provide / Inject {#provide-inject}

> Bu sayfa, [Bileşenlerin Temelleri](/guide/essentials/component-basics) sayfasını okuduğunuzu varsayar. Bileşenlerle yeni tanışıyorsanız önce o sayfayı okuyun.

## Prop Drilling {#prop-drilling}

Üst bileşenden bir alt bileşene veri aktarmamız gerektiğinde genellikle [prop'ları](/guide/components/props) kullanırız. Büyük bir bileşen ağacının derinlerinde yer alan bir bileşenin, kendisinden çok daha yukarıdaki bir üst bileşenin verisine ihtiyaç duyduğunu düşünün. Yalnızca prop'ları kullanırsak aynı prop'u zincirdeki tüm bileşenler üzerinden aktarmamız gerekir:

![Prop'ların sırf bileşen ağacının derinlerindeki bir alt bileşene ulaşması için birden çok katman üzerinden aktarıldığını gösteren diyagram](./images/prop-drilling.png)

<!-- https://www.figma.com/file/yNDTtReM2xVgjcGVRzChss/prop-drilling -->

`<Footer>` bileşeninin bu prop'lara hiç ihtiyacı olmayabilir. Yine de `<DeepChild>` onlara erişebilsin diye bu prop'ları tanımlayıp aktarması gerekir. Üst bileşen zinciri uzadıkça bu aktarıma aradaki daha fazla bileşen katılır. Prop'ları bu şekilde katman katman aktarmaya "prop drilling" denir. Bununla uğraşmak gerçekten zahmetlidir.

Bu sorunu `provide` ve `inject` ile çözebiliriz. Bir üst bileşen, kendi alt ağacındaki tüm bileşenler için **bağımlılık sağlayıcısı** (dependency provider) olabilir. Alt ağaçtaki herhangi bir bileşen, derinliği ne olursa olsun, üst bileşen zincirindeki bileşenlerin sağladığı bağımlılıkları **inject edebilir**.

![Provide / inject mekanizmasını gösteren diyagramda ağacın derinlerindeki bir alt bileşen, üst bileşenin sağladığı bağımlılığı aradaki bileşenlere gerek kalmadan doğrudan inject edebilir](./images/provide-inject.png)

<!-- https://www.figma.com/file/PbTJ9oXis5KUawEOWdy2cE/provide-inject -->

## Provide {#provide}

<div class="composition-api">

Bir bileşenin alt ağacındaki bileşenlere veri sağlamak için [`provide()`](/api/composition-api-dependency-injection#provide) fonksiyonunu kullanın:

```vue
<script setup>
import { provide } from 'vue'

provide(/* anahtar */ 'message', /* değer */ 'merhaba!')
</script>
```

`<script setup>` kullanmıyorsanız `provide()` fonksiyonunu `setup()` içinde senkron olarak çağırdığınızdan emin olun:

```js
import { provide } from 'vue'

export default {
  setup() {
    provide(/* anahtar */ 'message', /* değer */ 'merhaba!')
  }
}
```

`provide()` fonksiyonu iki argüman alır. İlk argümana **enjeksiyon anahtarı** (injection key) denir. Bu anahtar bir dize veya `Symbol` olabilir. Alt ağaçtaki bileşenler, inject etmek istedikleri değeri bu anahtarla bulur. Bir bileşen farklı değerler sağlamak için `provide()` fonksiyonunu farklı enjeksiyon anahtarlarıyla birden çok kez çağırabilir.

İkinci argüman, sağlanan değerdir. Bu değer herhangi bir türde olabilir. Ref'ler gibi tepkisel durum (state) değerleri de sağlayabilirsiniz:

```js
import { ref, provide } from 'vue'

const count = ref(0)
provide('key', count)
```

Tepkisel bir değer sağladığınızda alt ağaçta bu değeri kullanan bileşenler, değeri sağlayan bileşenle tepkisel bir bağ kurabilir.

</div>

<div class="options-api">

Bir bileşenin alt ağacındaki bileşenlere veri sağlamak için [`provide`](/api/options-composition#provide) seçeneğini kullanın:

```js
export default {
  provide: {
    message: 'merhaba!'
  }
}
```

Alt bileşenler, `provide` nesnesindeki her özelliğin anahtarını kullanarak inject edecekleri değeri bulur ve o özelliğin değerini inject eder.

Her bileşen örneğine (instance) özgü bir durum sağlamamız gerekiyorsa `provide` bir fonksiyon olmalıdır. `data()` ile tanımlanan veriler buna örnektir:

```js{7-12}
export default {
  data() {
    return {
      message: 'merhaba!'
    }
  },
  provide() {
    // `this` değerine erişebilmek için fonksiyon söz dizimini kullanın
    return {
      message: this.message
    }
  }
}
```

Bu işlemin inject edilen değeri tepkisel hâle **getirmediğine** dikkat edin. Aşağıda [inject edilen değerleri nasıl tepkisel hâle getireceğimizi](#working-with-reactivity) ele alacağız.

</div>

## Uygulama Düzeyinde Provide {#app-level-provide}

Bir bileşen içinde veri sağlayabildiğimiz gibi uygulama düzeyinde de veri sağlayabiliriz:

```js
import { createApp } from 'vue'

const app = createApp({})

app.provide(/* anahtar */ 'message', /* değer */ 'merhaba!')
```

Uygulama düzeyinde sağlanan değerlere uygulamada render edilen tüm bileşenler erişebilir. Bu, özellikle [plugin](/guide/reusability/plugins) yazarken işe yarar çünkü plugin'ler genellikle bileşenler üzerinden değer sağlayamaz.

## Inject {#inject}

<div class="composition-api">

Üst bileşen zincirindeki bir bileşenin sağladığı veriyi inject etmek için [`inject()`](/api/composition-api-dependency-injection#inject) fonksiyonunu kullanın:

```vue
<script setup>
import { inject } from 'vue'

const message = inject('message')
</script>
```

Birden çok üst bileşen aynı anahtarla veri sağlıyorsa inject, bunlar arasından en yakın olanın sağladığı değeri kullanır.

Sağlanan değer bir ref ise olduğu gibi inject edilir ve otomatik olarak **açılmaz**. Böylece değeri inject eden bileşen, değeri sağlayan bileşenle arasındaki tepkisellik (reactivity) bağını korur.

[Tepkisellik içeren eksiksiz provide + inject örneği](https://play.vuejs.org/#eNqFUUFugzAQ/MrKFxqJwj0iSFUPPfUHvhi8SbYY2zKGC+ItHPuQpv+qDBTaRE1PlndnZndme/ZkbdK1yPYsa0pH1kODvrU511Rb4zz04PAYg3WmI4kwwNGZGqKuxWjFPJ9JyaWRpNMvmQFcp2kQWPkoSUm6jAT08U4aXpzQcmJM0KJ1QoqKQOJlpM+RKkWVQofg0VYEHTosSJFLuC6NbjzU2DTihHAIYx6iGt1ZFCLacb2MDLUJEsXf4B3XWTrbzcOOmcfaKuEx5xogI21bD91jbSSqA2cLi7O5PbtN8yCyElnMVt9/h7m5XdPaSktk9zb7wb+d/1vp3kVJv2Hpr255G+gM2/L7JzY7PQCvi4A3cAorQRl22kPfr9rDMDFSe2Vi+AIsmen3)

`<script setup>` kullanmıyorsanız aynı kural burada da geçerlidir. `inject()` fonksiyonunu yalnızca `setup()` içinde senkron olarak çağırmalısınız:

```js
import { inject } from 'vue'

export default {
  setup() {
    const message = inject('message')
    return { message }
  }
}
```

</div>

<div class="options-api">

Üst bileşen zincirindeki bir bileşenin sağladığı veriyi inject etmek için [`inject`](/api/options-composition#inject) seçeneğini kullanın:

```js
export default {
  inject: ['message'],
  created() {
    console.log(this.message) // inject edilen değer
  }
}
```

Vue, inject edilen değerleri bileşenin kendi durumundan **önce** çözümler. Böylece inject edilen özelliklere `data()` içinde erişebilirsiniz:

```js
export default {
  inject: ['message'],
  data() {
    return {
      // başlangıç verisini inject edilen değerden al
      fullMessage: this.message
    }
  }
}
```

Birden çok üst bileşen aynı anahtarla veri sağlıyorsa inject, bunlar arasından en yakın olanın sağladığı değeri kullanır.

[Eksiksiz provide + inject örneği](https://play.vuejs.org/#eNqNkcFqwzAMhl9F+OINSnM3JjB62GlPMO/gJWrrEsvGccrA+N2H4zZdtsJ6MvL/i/+TlNiL99vzhEwwOXbB+NgqMta7EGF3NEMP++As8G0zV8XKFSnCr9nS415PQ4SkCKBz1jtCiqOAdOnOm6L44M6mx6fnagQIGKdA1wrA4jjqAwrgFsNRf2pelVyerCgrks3Cp0hGtH7QEdtikDWraYtrUdiGLcz3xnsNmvr1jLevxwetoLfOx4h/hP/FXmOs2O/hGDphFwW888sa+ce/+b6t3G+1A6KDQ0mFrsQKSOl6E8jzEWTjf3Hmb4vAxn4=)

### Inject Edilen Özelliklere Takma Ad Verme \* {#injection-aliasing}

`inject` için dizi söz dizimini kullandığınızda Vue, inject edilen özellikleri bileşen örneğinde aynı anahtarla dışa açar. Yukarıdaki örnekte `"message"` anahtarıyla sağlanan özellik `this.message` olarak inject edilir. Yerel anahtar ile enjeksiyon anahtarı aynıdır.

Özelliği farklı bir yerel anahtarla inject etmek istiyorsak `inject` seçeneğini nesne söz dizimiyle yazmamız gerekir:

```js
export default {
  inject: {
    /* yerel anahtar */ localMessage: {
      from: /* enjeksiyon anahtarı */ 'message'
    }
  }
}
```

Bu örnekte bileşen, `"message"` anahtarıyla sağlanan özelliği bulur ve `this.localMessage` olarak dışa açar.

</div>

### Inject Edilen Özellikler İçin Varsayılan Değerler {#injection-default-values}

`inject` varsayılan olarak üst bileşenlerden birinin belirtilen anahtarla bir değer sağlamasını bekler. Bu anahtarla bir değer sağlanmamışsa çalışma zamanında bir uyarı verilir.

Inject edilen bir özelliğin, sağlayıcı bileşen olmadan da çalışmasını istiyorsak prop'larda olduğu gibi varsayılan bir değer tanımlamamız gerekir:

<div class="composition-api">

```js
// "message" anahtarına karşılık gelen veri sağlanmadıysa
// `value`, "varsayılan değer" olur
const value = inject('message', 'varsayılan değer')
```

Bazı durumlarda varsayılan değeri oluşturmak için bir fonksiyon çağırmak veya bir sınıfın yeni bir örneğini oluşturmak gerekebilir. İsteğe bağlı değer kullanılmadığında gereksiz hesaplamalardan veya yan etkilerden (side effect) kaçınmak için varsayılan değeri bir fabrika fonksiyonuyla (factory function) oluşturabiliriz:

```js
const value = inject('key', () => new ExpensiveClass(), true)
```

Üçüncü parametre, varsayılan değerin bir fabrika fonksiyonu olarak ele alınması gerektiğini belirtir.

</div>

<div class="options-api">

```js
export default {
  // Inject edilen değerler için varsayılan değer tanımlarken
  // nesne söz dizimi kullanmak gerekir
  inject: {
    message: {
      from: 'message', // Yerel anahtar enjeksiyon anahtarıyla aynıysa bu özellik isteğe bağlıdır
      default: 'varsayılan değer'
    },
    user: {
      // İlkel olmayan bir değeri oluşturmak maliyetliyse veya değer her bileşen
      // örneğine özgü olmalıysa fabrika fonksiyonu kullanın.
      default: () => ({ name: 'John' })
    }
  }
}
```

</div>

## Tepkisellikle Çalışma {#working-with-reactivity}

<div class="composition-api">

Provide / inject ile tepkisel değerler kullanırken **mümkün olduğunda tepkisel durumu yalnızca değeri _sağlayan bileşen_ içinde değiştirmenizi öneririz**. Böylece sağlanan durum ve bu durumu değiştiren kod aynı bileşende kalır. Bu da ileride bakımı kolaylaştırır.

Bazen veriyi inject eden bileşenin bu veriyi güncellemesi gerekebilir. Böyle durumlarda, durumu değiştiren bir fonksiyon sağlamanızı öneririz:

```vue{7-9,13}
<!-- değeri sağlayan bileşenin içinde -->
<script setup>
import { provide, ref } from 'vue'

const location = ref('Kuzey Kutbu')

function updateLocation() {
  location.value = 'Güney Kutbu'
}

provide('location', {
  location,
  updateLocation
})
</script>
```

```vue{5}
<!-- değeri inject eden bileşenin içinde -->
<script setup>
import { inject } from 'vue'

const { location, updateLocation } = inject('location')
</script>

<template>
  <button @click="updateLocation">{{ location }}</button>
</template>
```

Son olarak, inject eden bileşenin `provide` ile aktarılan veriyi değiştirmesini önlemek istiyorsanız sağladığınız değeri [`readonly()`](/api/reactivity-core#readonly) ile sarmalayabilirsiniz.

```vue
<script setup>
import { ref, provide, readonly } from 'vue'

const count = ref(0)
provide('read-only-count', readonly(count))
</script>
```

</div>

<div class="options-api">

Inject edilen değerlerle bu değerleri sağlayan bileşen arasında tepkisel bir bağ kurmak için [computed()](/api/reactivity-core#computed) fonksiyonunu kullanarak hesaplanan özellik (computed property) sağlamamız gerekir:

```js{12}
import { computed } from 'vue'

export default {
  data() {
    return {
      message: 'merhaba!'
    }
  },
  provide() {
    return {
      // hesaplanan özelliği açıkça sağlayın
      message: computed(() => this.message)
    }
  }
}
```

[Tepkisellik içeren eksiksiz provide + inject örneği](https://play.vuejs.org/#eNqNUctqwzAQ/JVFFyeQ2nfjGEoPPfULqh5UaxOrWA/kdSgI/3uR5ThxG6hPYjWzs7OzgT07l18GZCWr+sYrRzU3SjvrCV5a1Uk4eashy4upitRsIQRorHYDoYRx5iWcG/yeGBJPYugIAjcwka1BQ30JYVYfDxGRgsRun1gAHmnw5loBaOx7ccYSMo2+FZ8iS8gYnyTgvL0oiRs0ro53uz0ca6BW9fkM7u9luRm5qYolE24qQu06QVhHQqWMGwguT9pK7I6czSKcJTitV9RRZGlkB7bE+CjxVy+MXMd++8o3Z5v2uHVuW+hu+F/baxsr74/sKPOFDZXwns2xZB//znd18v2WOoAsnONUaOLYEkK4XhHG6UZV4X75HH8Avtz2tQ==)

`computed()` fonksiyonu genellikle Composition API bileşenlerinde kullanılır. Options API'de de bazı kullanım senaryolarını tamamlamak için kullanılabilir. Kullanımı hakkında daha fazla bilgi için API Tercihi'ni Composition API olarak ayarlayıp [Tepkiselliğin Temelleri](/guide/essentials/reactivity-fundamentals) ve [Hesaplanan Özellikler](/guide/essentials/computed) sayfalarını okuyabilirsiniz.

</div>

## Symbol Anahtarlarıyla Çalışma {#working-with-symbol-keys}

Buraya kadarki örneklerde enjeksiyon anahtarı olarak dize kullandık. Çok sayıda bağımlılık sağlayıcısı olan büyük bir uygulama üzerinde çalışıyorsanız veya başka geliştiricilerin kullanacağı bileşenler yazıyorsanız olası anahtar çakışmalarını önlemek için enjeksiyon anahtarı olarak [Symbol](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Symbol) kullanmak en iyi yaklaşımdır.

Symbol değerlerini bu iş için ayrılmış bir dosyadan dışa aktarmanızı öneririz:

```js [keys.js]
export const myInjectionKey = Symbol()
```

<div class="composition-api">

```js
// değeri sağlayan bileşende
import { provide } from 'vue'
import { myInjectionKey } from './keys.js'

provide(myInjectionKey, {
  /* sağlanacak veri */
})
```

```js
// değeri inject eden bileşende
import { inject } from 'vue'
import { myInjectionKey } from './keys.js'

const injected = inject(myInjectionKey)
```

Ayrıca bakınız: [Provide / Inject'e Tür Verme](/guide/typescript/composition-api#typing-provide-inject) <sup class="vt-badge ts" />

</div>

<div class="options-api">

```js
// değeri sağlayan bileşende
import { myInjectionKey } from './keys.js'

export default {
  provide() {
    return {
      [myInjectionKey]: {
        /* sağlanacak veri */
      }
    }
  }
}
```

```js
// değeri inject eden bileşende
import { myInjectionKey } from './keys.js'

export default {
  inject: {
    injected: { from: myInjectionKey }
  }
}
```

</div>
