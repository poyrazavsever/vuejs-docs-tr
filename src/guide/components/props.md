# Props {#props}

> Bu sayfa, [Bileşenlerin Temelleri](/guide/essentials/component-basics) sayfasını okuduğunuzu varsayar. Bileşenlerle yeni tanışıyorsanız önce o sayfayı okuyun.

<div class="options-api">
  <VueSchoolLink href="https://vueschool.io/lessons/vue-3-reusable-components-with-props" title="Ücretsiz Vue.js Props Dersi"/>
</div>

## Prop'ları Tanımlama {#props-declaration}

Vue bileşenlerinde prop'ların açıkça tanımlanması gerekir. Vue, bileşene dışarıdan verilen prop'lardan hangilerini aktarılan nitelik (fallthrough attribute) olarak ele alacağını böylece bilir. Bu konuyu [kendi bölümünde](/guide/components/attrs) ele alacağız.

<div class="composition-api">

`<script setup>` kullanan Tek Dosyalı Bileşenlerde (SFC) prop'ları `defineProps()` makrosuyla tanımlayabilirsiniz:

```vue
<script setup>
const props = defineProps(['foo'])

console.log(props.foo)
</script>
```

`<script setup>` kullanmayan bileşenlerde prop'lar [`props`](/api/options-state#props) seçeneğiyle tanımlanır:

```js
export default {
  props: ['foo'],
  setup(props) {
    // setup(), props'u ilk argüman olarak alır.
    console.log(props.foo)
  }
}
```

`defineProps()` makrosuna aktarılan argümanın `props` seçeneğine verilen değerle aynı olduğuna dikkat edin. İki tanımlama biçimi de aynı props seçenekleri API'sini kullanır.

</div>

<div class="options-api">

Prop'lar [`props`](/api/options-state#props) seçeneğiyle tanımlanır:

```js
export default {
  props: ['foo'],
  created() {
    // prop'lara `this` üzerinden erişilir
    console.log(this.foo)
  }
}
```

</div>

Prop'ları dizelerden oluşan bir diziyle tanımlamanın yanı sıra nesne söz dizimini de kullanabiliriz:

<div class="options-api">

```js
export default {
  props: {
    title: String,
    likes: Number
  }
}
```

</div>
<div class="composition-api">

```js
// <script setup> içinde
defineProps({
  title: String,
  likes: Number
})
```

```js
// <script setup> kullanılmayan bileşenlerde
export default {
  props: {
    title: String,
    likes: Number
  }
}
```

</div>

Nesneyle tanımlama söz dizimindeki her özellikte anahtar prop'un adıdır. Değer ise beklenen türün yapıcı fonksiyonu olmalıdır.

Bu tanım bileşeninizi belgeler. Ayrıca bileşeni kullanan diğer geliştiricileri, yanlış türde bir değer aktardıklarında tarayıcı konsolunda uyarır. [Prop doğrulama](#prop-validation) konusunu bu sayfanın ilerleyen bölümlerinde daha ayrıntılı ele alacağız.

<div class="options-api">

Ayrıca bakınız: [Bileşen Prop'larına Tür Verme](/guide/typescript/options-api#typing-component-props) <sup class="vt-badge ts" />

</div>

<div class="composition-api">

`<script setup>` ile TypeScript kullanıyorsanız prop'ları yalnızca tür anotasyonlarıyla da tanımlayabilirsiniz:

```vue
<script setup lang="ts">
defineProps<{
  title?: string
  likes?: number
}>()
</script>
```

Daha fazla ayrıntı: [Bileşen Prop'larına Tür Verme](/guide/typescript/composition-api#typing-component-props) <sup class="vt-badge ts" />

</div>

<div class="composition-api">

## Tepkisel Prop'larda Yapı Bozumu <sup class="vt-badge" data-text="3.5+" /> \*\* {#reactive-props-destructure}

Vue'nun tepkisellik (reactivity) sistemi, durum (state) kullanımını özellik erişimlerine göre izler. Örneğin bir hesaplanan özelliğin (computed property) getter'ında veya bir izleyicide (watcher) `props.foo` değerine eriştiğinizde `foo` prop'u bağımlılık olarak izlenir.

Aşağıdaki kodu ele alalım:

```js
const { foo } = defineProps(['foo'])

watchEffect(() => {
  // 3.5 öncesinde yalnızca bir kez çalışır
  // 3.5+ sürümlerinde "foo" prop'u değiştiğinde yeniden çalışır
  console.log(foo)
})
```

3.4 ve altındaki sürümlerde `foo` gerçek bir sabittir ve hiçbir zaman değişmez. 3.5 ve üzerindeki sürümlerde ise aynı `<script setup>` bloğundaki kod, `defineProps` üzerinden yapı bozumuyla (destructure) alınan değişkenlere eriştiğinde Vue'nun derleyicisi başlarına otomatik olarak `props.` ekler. Bu nedenle yukarıdaki kod aşağıdakine eş değer hâle gelir:

```js {5}
const props = defineProps(['foo'])

watchEffect(() => {
  // derleyici `foo` ifadesini `props.foo` biçimine dönüştürür
  console.log(props.foo)
})
```

Ayrıca prop'ların varsayılan değerlerini JavaScript'in kendi varsayılan değer söz dizimiyle tanımlayabilirsiniz. Bu, özellikle prop'ları tür tabanlı tanımlarken kullanışlıdır:

```ts
const { foo = 'merhaba' } = defineProps<{ foo?: string }>()
```

Yapı bozumuyla alınan prop'ların IDE'nizde normal değişkenlerden görsel olarak daha kolay ayırt edilmesini isterseniz Vue'nun VSCode eklentisinde bu prop'lar için satır içi ipuçlarını (inlay hints) etkinleştiren bir ayar vardır.

### Yapı Bozumuyla Alınan Prop'ları Fonksiyonlara Aktarma {#passing-destructured-props-into-functions}

Yapı bozumuyla alınan bir prop'u bir fonksiyona aktardığımızı düşünelim:

```js
const { foo } = defineProps(['foo'])

watch(foo, /* ... */)
```

Bu kod beklendiği gibi çalışmaz çünkü `watch(props.foo, ...)` ile eş değerdir: `watch` fonksiyonuna tepkisel bir veri kaynağı yerine bir değer aktarıyoruz. Vue'nun derleyicisi bu tür durumları yakalar ve uyarı verir.

Normal bir prop'u `watch(() => props.foo, ...)` ile izleyebildiğimiz gibi, yapı bozumuyla alınan bir prop'u da bir getter ile sarmalayarak izleyebiliriz:

```js
watch(() => foo, /* ... */)
```

Yapı bozumuyla alınan bir prop'u tepkiselliği koruyarak harici bir fonksiyona aktarmamız gerektiğinde de önerilen yaklaşım budur:

```js
useComposable(() => foo)
```

Harici fonksiyon, sağlanan prop'taki değişiklikleri izlemesi gerektiğinde bu getter'ı çağırabilir (veya [toValue](/api/reactivity-utilities.html#tovalue) ile normalleştirebilir). Bunu örneğin bir hesaplanan özelliğin veya izleyicinin getter'ında yapabilir.

</div>

## Prop Aktarmanın Ayrıntıları {#prop-passing-details}

### Prop Adlarında Büyük/Küçük Harf Kullanımı {#prop-name-casing}

Uzun prop adlarını camelCase ile tanımlarız. Böylece bu adları özellik anahtarı olarak kullanırken tırnak işareti yazmamız gerekmez. Bu adlar geçerli JavaScript tanımlayıcıları olduğu için onlara şablon ifadelerinde doğrudan başvurabiliriz:

<div class="composition-api">

```js
defineProps({
  greetingMessage: String
})
```

</div>
<div class="options-api">

```js
export default {
  props: {
    greetingMessage: String
  }
}
```

</div>

```vue-html
<span>{{ greetingMessage }}</span>
```

Teknik olarak prop'ları bir alt bileşene aktarırken de camelCase kullanabilirsiniz ([DOM içi şablonlar](/guide/essentials/component-basics#in-dom-template-parsing-caveats) hariç). Ancak yaygın kural, HTML nitelikleriyle uyumlu olması için her durumda kebab-case kullanmaktır:

```vue-html
<MyComponent greeting-message="merhaba" />
```

Mümkün olduğunda [bileşen etiketlerinde PascalCase](/guide/components/registration#component-name-casing) kullanırız. Bu, Vue bileşenlerini yerleşik elementlerden ayırarak şablonun okunabilirliğini artırır. Prop aktarırken camelCase kullanmanın ise o kadar pratik bir faydası yoktur. Bu nedenle her dilin kendi kurallarına uymayı tercih ederiz.

### Statik ve Dinamik Prop'lar {#static-vs-dynamic-props}

Şimdiye kadar prop'ların aşağıdaki gibi statik değerler olarak aktarıldığını gördünüz:

```vue-html
<BlogPost title="Vue ile yolculuğum" />
```

Prop'ların `v-bind` veya kısa yazımı olan `:` ile dinamik olarak atandığını da gördünüz:

```vue-html
<!-- Bir değişkenin değerini dinamik olarak ata -->
<BlogPost :title="post.title" />

<!-- Karmaşık bir ifadenin değerini dinamik olarak ata -->
<BlogPost :title="post.title + ' by ' + post.author.name" />
```

### Farklı Türde Değerler Aktarma {#passing-different-value-types}

Yukarıdaki iki örnekte dize değerler aktardık ancak bir prop'a _herhangi bir_ türde değer aktarılabilir.

#### Sayı {#number}

```vue-html
<!-- `42` statik olsa bile, Vue'ya bunun bir dize değil                     -->
<!-- JavaScript ifadesi olduğunu belirtmek için v-bind kullanmamız gerekir. -->
<BlogPost :likes="42" />

<!-- Bir değişkenin değerini dinamik olarak ata. -->
<BlogPost :likes="post.likes" />
```

#### Boolean {#boolean}

```vue-html
<!-- Prop'u değer vermeden yazmak `true` anlamına gelir. -->
<BlogPost is-published />

<!-- `false` statik olsa bile, Vue'ya bunun bir dize değil                  -->
<!-- JavaScript ifadesi olduğunu belirtmek için v-bind kullanmamız gerekir. -->
<BlogPost :is-published="false" />

<!-- Bir değişkenin değerini dinamik olarak ata. -->
<BlogPost :is-published="post.isPublished" />
```

#### Dizi {#array}

```vue-html
<!-- Dizi statik olsa bile, Vue'ya bunun bir dize değil                     -->
<!-- JavaScript ifadesi olduğunu belirtmek için v-bind kullanmamız gerekir. -->
<BlogPost :comment-ids="[234, 266, 273]" />

<!-- Bir değişkenin değerini dinamik olarak ata. -->
<BlogPost :comment-ids="post.commentIds" />
```

#### Nesne {#object}

```vue-html
<!-- Nesne statik olsa bile, Vue'ya bunun bir dize değil                    -->
<!-- JavaScript ifadesi olduğunu belirtmek için v-bind kullanmamız gerekir. -->
<BlogPost
  :author="{
    name: 'Veronica',
    company: 'Veridian Dynamics'
  }"
 />

<!-- Bir değişkenin değerini dinamik olarak ata. -->
<BlogPost :author="post.author" />
```

### Bir Nesneyle Birden Fazla Özellik Bağlama {#binding-multiple-properties-using-an-object}

Bir nesnenin tüm özelliklerini prop olarak aktarmak istiyorsanız [`v-bind`'ı argümansız](/guide/essentials/template-syntax#dynamically-binding-multiple-attributes) kullanabilirsiniz (`:prop-name` yerine `v-bind`). Örneğin elimizde bir `post` nesnesi olsun:

<div class="options-api">

```js
export default {
  data() {
    return {
      post: {
        id: 1,
        title: 'Vue ile Yolculuğum'
      }
    }
  }
}
```

</div>
<div class="composition-api">

```js
const post = {
  id: 1,
  title: 'Vue ile Yolculuğum'
}
```

</div>

Aşağıdaki şablon:

```vue-html
<BlogPost v-bind="post" />
```

Şununla eş değerdir:

```vue-html
<BlogPost :id="post.id" :title="post.title" />
```

### Bağlamalar Birleştirilirken Uygulanan Kurallar {#merge-behavior-when-combining-bindings}

`v-bind` aynı bileşen üzerinde açıkça yazılmış bağlamalarla birlikte kullanıldığında Vue, bunları birleştirmek için dahili olarak `mergeProps()` fonksiyonunu çağırır. Birleştirme yöntemi anahtarın türüne göre değişir:

- **Normal prop'lar:** Son değer geçerli olur:

```vue-html
<!-- title === 'bar' -->
<BlogPost title="foo" v-bind="{ title: 'bar' }" />
```

- **Olay dinleyicileri:** Dinleyicileri bir `v-bind` nesnesiyle aktarırken [`onEventName` anahtar biçimini kullanın](/guide/extras/render-function#v-on). Aynı olayın tüm işleyicileri çağrılır (bakınız [`v-on` Dinleyicilerinin Kalıtımı](/guide/components/attrs#v-on-listener-inheritance)):

```vue-html
<!-- 1 ve 2 değerlerini loglar -->
<BlogPost @click="console.log(1)" v-bind="{ onClick: () => console.log(2) }" />
```

- **`class` ve `style`** benzer bir yöntemle birleştirilir (bakınız [`class` ve `style` Değerlerini Birleştirme](/guide/components/attrs#class-and-style-merging)).

:::tip
Birleştirme kurallarının tamamı [`mergeProps()`](/api/render-function#mergeprops) API referansında açıklanmıştır.
:::

## Tek Yönlü Veri Akışı {#one-way-data-flow}

Tüm prop'lar, alt bileşendeki özellik ile üst bileşendeki özellik arasında **yukarıdan aşağıya tek yönlü bir bağlama** oluşturur. Üst bileşendeki özellik güncellendiğinde değişiklik alt bileşene akar ancak bunun tersi olmaz. Bu, alt bileşenlerin yanlışlıkla üst bileşenin durumunu değiştirmesini ve uygulamanızdaki veri akışının zor anlaşılır hâle gelmesini önler.

Ayrıca üst bileşen her güncellendiğinde alt bileşendeki tüm prop'lar en güncel değerleriyle yenilenir. Bu nedenle bir prop'u alt bileşen içinde değiştirmeye **çalışmamalısınız**. Çalışırsanız Vue sizi konsolda uyarır:

<div class="composition-api">

```js
const props = defineProps(['foo'])

// ❌ uyarı, prop'lar salt okunurdur!
props.foo = 'bar'
```

</div>
<div class="options-api">

```js
export default {
  props: ['foo'],
  created() {
    // ❌ uyarı, prop'lar salt okunurdur!
    this.foo = 'bar'
  }
}
```

</div>

Bir prop'u değiştirmenin cazip göründüğü genellikle iki durum vardır:

1. **Prop bir başlangıç değeri aktarmak için kullanılır, alt bileşen de onu sonrasında yerel bir veri özelliği olarak kullanmak ister.** Bu durumda en iyisi, başlangıç değerini prop'tan alan yerel bir veri özelliği tanımlamaktır:

   <div class="composition-api">

   ```js
   const props = defineProps(['initialCounter'])

   // counter, props.initialCounter değerini yalnızca başlangıç değeri olarak kullanır;
   // sonraki prop güncellemeleriyle bağlantılı değildir.
   const counter = ref(props.initialCounter)
   ```

   </div>
   <div class="options-api">

   ```js
   export default {
     props: ['initialCounter'],
     data() {
       return {
         // counter, this.initialCounter değerini yalnızca başlangıç değeri olarak kullanır;
         // sonraki prop güncellemeleriyle bağlantılı değildir.
         counter: this.initialCounter
       }
     }
   }
   ```

   </div>

2. **Prop, dönüştürülmesi gereken ham bir değer olarak aktarılır.** Bu durumda en iyisi, prop'un değerini kullanan bir hesaplanan özellik tanımlamaktır:

   <div class="composition-api">

   ```js
   const props = defineProps(['size'])

   // prop değiştiğinde otomatik olarak güncellenen hesaplanan özellik
   const normalizedSize = computed(() => props.size.trim().toLowerCase())
   ```

   </div>
   <div class="options-api">

   ```js
   export default {
     props: ['size'],
     computed: {
       // prop değiştiğinde otomatik olarak güncellenen hesaplanan özellik
       normalizedSize() {
         return this.size.trim().toLowerCase()
       }
     }
   }
   ```

   </div>

### Nesne / Dizi Türündeki Prop'ları Değiştirme {#mutating-object-array-props}

Nesneler ve diziler prop olarak aktarıldığında alt bileşen prop bağlamasını değiştiremez ancak nesnenin veya dizinin iç içe özelliklerini **değiştirebilir**. Bunun nedeni, JavaScript'te nesnelerin ve dizilerin referansla aktarılmasıdır. Vue'nun bu tür değişiklikleri engellemesinin maliyeti ise makul olmayacak kadar yüksektir.

Bu tür değişikliklerin temel sakıncası, alt bileşenin üst bileşendeki durumu üst bileşen açısından belirgin olmayan bir şekilde etkileyebilmesidir. Bu da ileride veri akışını anlamayı zorlaştırabilir. Üst ve alt bileşen tasarım gereği birbirine sıkıca bağlı değilse bu tür değişikliklerden kaçınmalısınız. Çoğu durumda alt bileşen [bir olay emit etmeli](/guide/components/events) ve değişikliği üst bileşene bırakmalıdır.

## Prop Doğrulama {#prop-validation}

Bileşenler prop'ları için, daha önce gördüğünüz türler gibi gereksinimler belirleyebilir. Bir gereksinim karşılanmazsa Vue sizi tarayıcının JavaScript konsolunda uyarır. Bu, özellikle başkalarının kullanması için bir bileşen geliştirirken faydalıdır.

Prop doğrulamalarını belirtmek için <span class="composition-api">`defineProps()` makrosuna</span><span class="options-api">`props` seçeneğine</span> dizelerden oluşan bir dizi yerine doğrulama gereksinimlerini içeren bir nesne verebilirsiniz. Örneğin:

<div class="composition-api">

```js
defineProps({
  // Temel tür kontrolü
  // (`null` ve `undefined` değerleri her türü kabul eder)
  propA: Number,
  // Birden fazla olası tür
  propB: [String, Number],
  // Zorunlu dize
  propC: {
    type: String,
    required: true
  },
  // Zorunlu ama null olabilen dize
  propD: {
    type: [String, null],
    required: true
  },
  // Varsayılan değeri olan sayı
  propE: {
    type: Number,
    default: 100
  },
  // Varsayılan değeri olan nesne
  propF: {
    type: Object,
    // Nesne veya dizi varsayılanları bir fabrika fonksiyonundan
    // (factory function) döndürülmelidir. Bu fonksiyon, bileşenin
    // aldığı ham prop'ları argüman olarak alır.
    default(rawProps) {
      return { message: 'merhaba' }
    }
  },
  // Özel doğrulama fonksiyonu
  // 3.4+ sürümlerinde tüm prop'lar 2. argüman olarak aktarılır
  propG: {
    validator(value, props) {
      // Değer şu dizelerden biri olmalıdır
      return ['success', 'warning', 'danger'].includes(value)
    }
  },
  // Varsayılan değeri olan fonksiyon
  propH: {
    type: Function,
    // Nesne veya dizi varsayılanından farklı olarak bu bir fabrika
    // fonksiyonu değil, varsayılan değer olarak kullanılacak fonksiyondur
    default() {
      return 'Varsayılan fonksiyon'
    }
  }
})
```

:::tip
`defineProps()` argümanının içindeki kod, **`<script setup>` içinde tanımlanan diğer değişkenlere erişemez** çünkü ifadenin tamamı derleme sırasında dıştaki bir fonksiyon kapsamına taşınır.
:::

</div>
<div class="options-api">

```js
export default {
  props: {
    // Temel tür kontrolü
    // (`null` ve `undefined` değerleri her türü kabul eder)
    propA: Number,
    // Birden fazla olası tür
    propB: [String, Number],
    // Zorunlu dize
    propC: {
      type: String,
      required: true
    },
    // Zorunlu ama null olabilen dize
    propD: {
      type: [String, null],
      required: true
    },
    // Varsayılan değeri olan sayı
    propE: {
      type: Number,
      default: 100
    },
    // Varsayılan değeri olan nesne
    propF: {
      type: Object,
      // Nesne veya dizi varsayılanları bir fabrika fonksiyonundan
      // (factory function) döndürülmelidir. Bu fonksiyon, bileşenin
      // aldığı ham prop'ları argüman olarak alır.
      default(rawProps) {
        return { message: 'merhaba' }
      }
    },
    // Özel doğrulama fonksiyonu
    // 3.4+ sürümlerinde tüm prop'lar 2. argüman olarak aktarılır
    propG: {
      validator(value, props) {
        // Değer şu dizelerden biri olmalıdır
        return ['success', 'warning', 'danger'].includes(value)
      }
    },
    // Varsayılan değeri olan fonksiyon
    propH: {
      type: Function,
      // Nesne veya dizi varsayılanından farklı olarak bu bir fabrika
      // fonksiyonu değil, varsayılan değer olarak kullanılacak fonksiyondur
      default() {
        return 'Varsayılan fonksiyon'
      }
    }
  }
}
```

</div>

Ek ayrıntılar:

- `required: true` belirtilmediği sürece tüm prop'lar varsayılan olarak isteğe bağlıdır.

- `Boolean` dışındaki isteğe bağlı bir prop aktarılmadığında değeri `undefined` olur.

- Aktarılmayan `Boolean` prop'ları `false` değerine dönüştürülür. Prop için bir `default` belirleyerek bunu değiştirebilirsiniz. Örneğin `default: undefined`, prop'un Boolean olmayan bir prop gibi davranmasını sağlar.

- Bir `default` değeri belirtilmişse prop'un çözümlenen değeri `undefined` olduğunda bu değer kullanılır. Bu, hem prop'un aktarılmadığı hem de açıkça `undefined` değerinin aktarıldığı durumları kapsar.

Prop doğrulaması başarısız olduğunda Vue, geliştirme sürümünü kullanıyorsanız konsolda bir uyarı verir.

<div class="composition-api">

[Tür tabanlı prop tanımları](/api/sfc-script-setup#type-only-props-emit-declarations) <sup class="vt-badge ts" /> kullanıyorsanız Vue, tür anotasyonlarını eş değer çalışma zamanı prop tanımlarına derlemek için elinden geleni yapar. Örneğin `defineProps<{ msg: string }>`, `{ msg: { type: String, required: true }}` olarak derlenir.

</div>
<div class="options-api">

::: tip Not
Prop'ların, bileşen örneği (instance) oluşturulmadan **önce** doğrulandığını unutmayın. Bu nedenle örneğin özellikleri (`data`, `computed` vb.) `default` veya `validator` fonksiyonlarının içinde kullanılamaz.
:::

</div>

### Çalışma Zamanı Tür Kontrolleri {#runtime-type-checks}

`type` aşağıdaki yerleşik yapıcı fonksiyonlardan biri olabilir:

- `String`
- `Number`
- `Boolean`
- `Array`
- `Object`
- `Date`
- `Function`
- `Symbol`
- `Error`

Ayrıca `type` özel bir sınıf veya yapıcı fonksiyon da olabilir. Bu durumda kontrol `instanceof` ile yapılır. Örneğin aşağıdaki sınıfı ele alalım:

```js
class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName
    this.lastName = lastName
  }
}
```

Bu sınıfı bir prop'un türü olarak kullanabilirsiniz:

<div class="composition-api">

```js
defineProps({
  author: Person
})
```

</div>
<div class="options-api">

```js
export default {
  props: {
    author: Person
  }
}
```

</div>

Vue, `author` prop'unun değerinin gerçekten `Person` sınıfının bir örneği olup olmadığını `instanceof Person` ile doğrular.

### Null Olabilen Tür {#nullable-type}

Değer zorunluysa ama null olabiliyorsa `null` içeren dizi söz dizimini kullanabilirsiniz:

<div class="composition-api">

```js
defineProps({
  id: {
    type: [String, null],
    required: true
  }
})
```

</div>
<div class="options-api">

```js
export default {
  props: {
    id: {
      type: [String, null],
      required: true
    }
  }
}
```

</div>

Dizi söz dizimini kullanmadan `type` için yalnızca `null` yazarsanız her türün kabul edileceğini unutmayın.

## Boolean Dönüştürme {#boolean-casting}

`Boolean` türündeki prop'ların, yerleşik boolean niteliklerin davranışını taklit eden özel dönüştürme kuralları vardır. Aşağıdaki tanıma sahip bir `<MyComponent>` düşünün:

<div class="composition-api">

```js
defineProps({
  disabled: Boolean
})
```

</div>
<div class="options-api">

```js
export default {
  props: {
    disabled: Boolean
  }
}
```

</div>

Bileşen şu şekilde kullanılabilir:

```vue-html
<!-- :disabled="true" ile aynı anlama gelir -->
<MyComponent disabled />

<!-- :disabled="false" ile aynı anlama gelir -->
<MyComponent />
```

Bir prop birden fazla türü kabul edecek şekilde tanımlandığında `Boolean` dönüştürme kuralları da uygulanır. Ancak hem `String` hem de `Boolean` kabul edildiğinde bir uç durum vardır: Boolean dönüştürme kuralı yalnızca Boolean, String'den önce yazılmışsa uygulanır:

<div class="composition-api">

```js
// disabled, true değerine dönüştürülür
defineProps({
  disabled: [Boolean, Number]
})

// disabled, true değerine dönüştürülür
defineProps({
  disabled: [Boolean, String]
})

// disabled, true değerine dönüştürülür
defineProps({
  disabled: [Number, Boolean]
})

// disabled, boş bir dize olarak ayrıştırılır (disabled="")
defineProps({
  disabled: [String, Boolean]
})
```

</div>
<div class="options-api">

```js
// disabled, true değerine dönüştürülür
export default {
  props: {
    disabled: [Boolean, Number]
  }
}

// disabled, true değerine dönüştürülür
export default {
  props: {
    disabled: [Boolean, String]
  }
}

// disabled, true değerine dönüştürülür
export default {
  props: {
    disabled: [Number, Boolean]
  }
}

// disabled, boş bir dize olarak ayrıştırılır (disabled="")
export default {
  props: {
    disabled: [String, Boolean]
  }
}
```

</div>
