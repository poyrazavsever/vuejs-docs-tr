# Composition API: Yaşam Döngüsü Kancaları {#composition-api-lifecycle-hooks}

:::info Kullanım Notu
Bu sayfada listelenen tüm API'leri bileşenin `setup()` aşamasında senkron olarak çağırmanız gerekir. Daha fazla ayrıntı için [Rehber - Yaşam Döngüsü Kancaları](/guide/essentials/lifecycle) sayfasına bakın.
:::

## onMounted() {#onmounted}

Bileşen mount edildikten sonra çağrılacak bir callback kaydeder.

- **Tür**

  ```ts
  function onMounted(callback: () => void, target?: ComponentInternalInstance | null): void
  ```

- **Ayrıntılar**

  Bir bileşen şu koşullar sağlandığında mount edilmiş sayılır:

  - Tüm senkron alt bileşenleri mount edilmiştir. Asenkron bileşenler (async component) ve `<Suspense>` ağaçlarının içindeki bileşenler buna dahil değildir.

  - Kendi DOM ağacı oluşturulmuş ve üst kapsayıcıya eklenmiştir. Bileşenin DOM ağacının belgede yer alması ancak uygulamanın kök kapsayıcısı da belgedeyse garanti edilir.

  Bu yaşam döngüsü kancası (lifecycle hook) genellikle bileşenin render edilmiş DOM'una erişmesi gereken yan etkileri (side effect) gerçekleştirmek veya [sunucu tarafında render edilen bir uygulamada](/guide/scaling-up/ssr) DOM ile ilgili kodu istemciyle sınırlamak için kullanılır.

  **Bu kanca sunucu tarafında render etme (SSR) sırasında çağrılmaz.**

- **Örnek**

  Şablon ref'i (template ref) ile bir elemente erişme:

  ```vue
  <script setup>
  import { ref, onMounted } from 'vue'

  const el = ref()

  onMounted(() => {
    el.value // <div>
  })
  </script>

  <template>
    <div ref="el"></div>
  </template>
  ```

## onUpdated() {#onupdated}

Bileşen, tepkisel bir durum (state) değişikliği nedeniyle DOM ağacını güncelledikten sonra çağrılacak bir callback kaydeder.

- **Tür**

  ```ts
  function onUpdated(callback: () => void, target?: ComponentInternalInstance | null): void
  ```

- **Ayrıntılar**

  Üst bileşenin `updated` kancası, alt bileşenlerin `updated` kancalarından sonra çağrılır.

  Bu kanca, bileşenin her DOM güncellemesinden sonra çağrılır. Vue, performansı artırmak için birden fazla durum değişikliğini tek bir render döngüsünde toplayabilir. Bu yüzden aynı DOM güncellemesi farklı durum değişikliklerinden kaynaklanabilir. Belirli bir durum değişikliğinden sonra güncellenmiş DOM'a erişmeniz gerekiyorsa bunun yerine [nextTick()](/api/general#nexttick) kullanın.

  **Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

  :::warning
  `updated` kancasında bileşen durumunu değiştirmeyin. Bu, büyük olasılıkla sonsuz bir güncelleme döngüsüne yol açar!
  :::

- **Örnek**

  Güncellenmiş DOM'a erişme:

  ```vue
  <script setup>
  import { ref, onUpdated } from 'vue'

  const count = ref(0)

  onUpdated(() => {
    // metin içeriği şu anki `count.value` ile aynı olmalıdır
    console.log(document.getElementById('count').textContent)
  })
  </script>

  <template>
    <button id="count" @click="count++">{{ count }}</button>
  </template>
  ```

## onUnmounted() {#onunmounted}

Bileşen unmount edildikten sonra çağrılacak bir callback kaydeder.

- **Tür**

  ```ts
  function onUnmounted(callback: () => void, target?: ComponentInternalInstance | null): void
  ```

- **Ayrıntılar**

  Bir bileşen şu koşullar sağlandığında unmount edilmiş sayılır:

  - Tüm alt bileşenleri unmount edilmiştir.

  - Bileşenle ilişkili tüm tepkisel etkiler durdurulmuştur. Bunlar render etkisi ile `setup()` sırasında oluşturulan hesaplanan özellikler (computed property) ve izleyicilerdir (watcher).

  Zamanlayıcılar, DOM olay dinleyicileri veya sunucu bağlantıları gibi elle oluşturulan yan etkileri temizlemek için bu kancayı kullanın.

  **Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

- **Örnek**

  ```vue
  <script setup>
  import { onMounted, onUnmounted } from 'vue'

  let intervalId
  onMounted(() => {
    intervalId = setInterval(() => {
      // ...
    })
  })

  onUnmounted(() => clearInterval(intervalId))
  </script>
  ```

## onBeforeMount() {#onbeforemount}

Bileşen mount edilmeden hemen önce çağrılacak bir kanca kaydeder.

- **Tür**

  ```ts
  function onBeforeMount(callback: () => void, target?: ComponentInternalInstance | null): void
  ```

- **Ayrıntılar**

  Bu kanca çağrıldığında bileşenin tepkisel durumu hazırdır ancak henüz hiçbir DOM düğümü oluşturulmamıştır. Bileşen, DOM render etkisini ilk kez çalıştırmak üzeredir.

  **Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

## onBeforeUpdate() {#onbeforeupdate}

Bileşen, tepkisel bir durum değişikliği nedeniyle DOM ağacını güncellemeden hemen önce çağrılacak bir kanca kaydeder.

- **Tür**

  ```ts
  function onBeforeUpdate(callback: () => void, target?: ComponentInternalInstance | null): void
  ```

- **Ayrıntılar**

  Bu kanca, Vue DOM'u güncellemeden önce DOM'un durumuna erişmek için kullanılabilir. Bileşen durumunu bu kancanın içinde değiştirmek de güvenlidir.

  **Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

## onBeforeUnmount() {#onbeforeunmount}

Bir bileşen örneği (instance) unmount edilmeden hemen önce çağrılacak bir kanca kaydeder.

- **Tür**

  ```ts
  function onBeforeUnmount(callback: () => void, target?: ComponentInternalInstance | null): void
  ```

- **Ayrıntılar**

  Bu kanca çağrıldığında bileşen örneği hâlâ tamamen işlevseldir.

  **Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

## onErrorCaptured() {#onerrorcaptured}

Alt ağaçtaki bir bileşenden yayılan bir hata yakalandığında çağrılacak bir kanca kaydeder.

- **Tür**

  ```ts
  function onErrorCaptured(callback: ErrorCapturedHook): void

  type ErrorCapturedHook = (
    err: unknown,
    instance: ComponentPublicInstance | null,
    info: string
  ) => boolean | void
  ```

- **Ayrıntılar**

  Şu kaynaklardan gelen hatalar yakalanabilir:

  - Bileşen render işlemleri
  - Olay işleyicileri
  - Yaşam döngüsü kancaları
  - `setup()` fonksiyonu
  - İzleyiciler
  - Özel yönerge kancaları
  - Geçiş kancaları

  Kanca üç argüman alır: hata, hatayı tetikleyen bileşen örneği ve hata kaynağının türünü belirten bir dize.

  :::tip
  Üretim ortamında (production) üçüncü argüman (`info`) tam bilgi metni yerine kısa bir koddur. Kodların metin karşılıklarını [Üretim Hata Kodu Referansı](/error-reference/#runtime-errors) sayfasında bulabilirsiniz.
  :::

  Kullanıcıya bir hata durumu göstermek için `onErrorCaptured()` içinde bileşenin durumunu değiştirebilirsiniz. Ancak bileşen hata durumundayken hataya neden olan içeriği yeniden render etmemelidir. Aksi hâlde bileşen sonsuz bir render döngüsüne girer.

  Kanca, hatanın daha fazla yayılmasını durdurmak için `false` döndürebilir. Hata yayılımının ayrıntıları aşağıdadır.

  **Hata Yayılım Kuralları**

  - Uygulama düzeyinde [`app.config.errorHandler`](/api/application#app-config-errorhandler) tanımlıysa varsayılan olarak tüm hatalar bu işleyiciye de gönderilir. Böylece tüm hataları bir analiz hizmetine tek bir yerden bildirebilirsiniz.

  - Bir bileşenin kalıtım zincirinde veya üst bileşen zincirinde birden fazla `errorCaptured` kancası varsa aynı hata için hepsi aşağıdan yukarıya doğru sırayla çağrılır. Bu, native DOM olaylarındaki yukarı yayılma (bubbling) mekanizmasına benzer.

  - `errorCaptured` kancasının kendisi hata fırlatırsa hem bu hata hem de yakalanan asıl hata `app.config.errorHandler` işleyicisine gönderilir.

  - Bir `errorCaptured` kancası, hatanın daha fazla yayılmasını önlemek için `false` döndürebilir. Bu, "Bu hata ele alındı ve yok sayılmalı" anlamına gelir. Böylece bu hata için başka hiçbir `errorCaptured` kancası veya `app.config.errorHandler` işleyicisi çağrılmaz.

## onRenderTracked() <sup class="vt-badge dev-only" /> {#onrendertracked}

Bileşenin render etkisi tepkisel bir bağımlılığı takibe aldığında çağrılacak bir hata ayıklama kancası kaydeder.

**Bu kanca yalnızca geliştirme modunda çalışır ve sunucu tarafında render etme sırasında çağrılmaz.**

- **Tür**

  ```ts
  function onRenderTracked(callback: DebuggerHook): void

  type DebuggerHook = (e: DebuggerEvent) => void

  type DebuggerEvent = {
    effect: ReactiveEffect
    target: object
    type: TrackOpTypes /* 'get' | 'has' | 'iterate' */
    key: any
  }
  ```

- **Ayrıca bakınız** [Derinlemesine Tepkisellik](/guide/extras/reactivity-in-depth)

## onRenderTriggered() <sup class="vt-badge dev-only" /> {#onrendertriggered}

Tepkisel bir bağımlılık, bileşenin render etkisinin yeniden çalışmasını tetiklediğinde çağrılacak bir hata ayıklama kancası kaydeder.

**Bu kanca yalnızca geliştirme modunda çalışır ve sunucu tarafında render etme sırasında çağrılmaz.**

- **Tür**

  ```ts
  function onRenderTriggered(callback: DebuggerHook): void

  type DebuggerHook = (e: DebuggerEvent) => void

  type DebuggerEvent = {
    effect: ReactiveEffect
    target: object
    type: TriggerOpTypes /* 'set' | 'add' | 'delete' | 'clear' */
    key: any
    newValue?: any
    oldValue?: any
    oldTarget?: Map<any, any> | Set<any>
  }
  ```

- **Ayrıca bakınız** [Derinlemesine Tepkisellik](/guide/extras/reactivity-in-depth)

## onActivated() {#onactivated}

Bileşen örneği, [`<KeepAlive>`](/api/built-in-components#keepalive) ile önbelleğe alınan bir ağacın parçası olarak DOM'a eklendikten sonra çağrılacak bir callback kaydeder.

**Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

- **Tür**

  ```ts
  function onActivated(callback: () => void, target?: ComponentInternalInstance | null): void
  ```

- **Ayrıca bakınız** [Rehber - Önbelleğe Alınan Örneğin Yaşam Döngüsü](/guide/built-ins/keep-alive#lifecycle-of-cached-instance)

## onDeactivated() {#ondeactivated}

Bileşen örneği, [`<KeepAlive>`](/api/built-in-components#keepalive) ile önbelleğe alınan bir ağacın parçası olarak DOM'dan çıkarıldıktan sonra çağrılacak bir callback kaydeder.

**Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

- **Tür**

  ```ts
  function onDeactivated(callback: () => void, target?: ComponentInternalInstance | null): void
  ```

- **Ayrıca bakınız** [Rehber - Önbelleğe Alınan Örneğin Yaşam Döngüsü](/guide/built-ins/keep-alive#lifecycle-of-cached-instance)

## onServerPrefetch() <sup class="vt-badge" data-text="SSR only" /> {#onserverprefetch}

Bileşen örneği sunucuda render edilmeden önce çalışmasını tamamlayacak asenkron bir fonksiyon kaydeder.

- **Tür**

  ```ts
  function onServerPrefetch(callback: () => Promise<any>): void
  ```

- **Ayrıntılar**

  Callback bir Promise döndürürse sunucu render edicisi, bileşeni render etmeden önce Promise çözümlenene kadar bekler.

  Bu kanca yalnızca sunucu tarafında render etme sırasında çağrılır ve yalnızca sunucuda yapılacak veri çekme işlemleri için kullanılabilir.

- **Örnek**

  ```vue
  <script setup>
  import { ref, onServerPrefetch, onMounted } from 'vue'

  const data = ref(null)

  onServerPrefetch(async () => {
    // bileşen ilk isteğin parçası olarak render edilir
    // istemcidekinden daha hızlı olduğu için veriyi sunucuda önceden çekin
    data.value = await fetchOnServer(/* ... */)
  })

  onMounted(async () => {
    if (!data.value) {
      // mount sırasında data null ise bileşen istemcide
      // dinamik olarak render ediliyor demektir. Bu durumda
      // veriyi sunucu yerine istemcide çekin.
      data.value = await fetchOnClient(/* ... */)
    }
  })
  </script>
  ```

- **Ayrıca bakınız** [Sunucu Tarafında Render Etme (SSR)](/guide/scaling-up/ssr)
