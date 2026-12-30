# Seçenekler: Yaşam Döngüsü {#options-lifecycle}

:::info Ayrıca bakınız
Yaşam döngüsü kancalarının (lifecycle hook) ortak kullanımı için [Rehber - Yaşam Döngüsü Kancaları](/guide/essentials/lifecycle) sayfasına bakın.
:::

## beforeCreate {#beforecreate}

Örnek (instance) başlatıldığında çağrılır.

- **Tür**

  ```ts
  interface ComponentOptions {
    beforeCreate?(this: ComponentPublicInstance): void
  }
  ```

- **Ayrıntılar**

  Örnek başlatılıp prop'lar çözümlendiğinde hemen çağrılır.

  Ardından prop'lar tepkisel özellikler olarak tanımlanır ve `data()` veya `computed` gibi seçeneklerle bileşenin durumu (state) hazırlanır.

  Composition API'nin `setup()` kancası, `beforeCreate()` dahil tüm Options API kancalarından önce çağrılır.

## created {#created}

Örnek, durumla ilgili tüm seçenekleri işlemeyi tamamladıktan sonra çağrılır.

- **Tür**

  ```ts
  interface ComponentOptions {
    created?(this: ComponentPublicInstance): void
  }
  ```

- **Ayrıntılar**

  Bu kanca çağrıldığında tepkisel veriler, hesaplanan özellikler (computed property), metotlar ve izleyiciler (watcher) hazırdır. Ancak mount aşaması henüz başlamamıştır ve `$el` özelliği kullanılamaz.

## beforeMount {#beforemount}

Bileşen mount edilmeden hemen önce çağrılır.

- **Tür**

  ```ts
  interface ComponentOptions {
    beforeMount?(this: ComponentPublicInstance): void
  }
  ```

- **Ayrıntılar**

  Bu kanca çağrıldığında bileşenin tepkisel durumu hazırdır ancak henüz hiçbir DOM düğümü oluşturulmamıştır. Bileşen, DOM render etkisini ilk kez çalıştırmak üzeredir.

  **Bu kanca sunucu tarafında render etme (SSR) sırasında çağrılmaz.**

## mounted {#mounted}

Bileşen mount edildikten sonra çağrılır.

- **Tür**

  ```ts
  interface ComponentOptions {
    mounted?(this: ComponentPublicInstance): void
  }
  ```

- **Ayrıntılar**

  Bir bileşen şu koşullar sağlandığında mount edilmiş sayılır:

  - Tüm senkron alt bileşenleri mount edilmiştir. Asenkron bileşenler (async component) ve `<Suspense>` ağaçlarının içindeki bileşenler buna dahil değildir.

  - Kendi DOM ağacı oluşturulmuş ve üst kapsayıcıya eklenmiştir. Bileşenin DOM ağacının belgede yer alması, yalnızca uygulamanın kök kapsayıcısı da belgedeyse garanti edilir.

  Bu kanca genellikle bileşenin render edilmiş DOM'una erişmesi gereken yan etkileri (side effect) gerçekleştirmek veya [sunucu tarafında render edilen bir uygulamada](/guide/scaling-up/ssr) DOM ile ilgili kodu istemciyle sınırlamak için kullanılır.

  **Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

## beforeUpdate {#beforeupdate}

Bileşen, tepkisel bir durum değişikliği nedeniyle DOM ağacını güncellemeden hemen önce çağrılır.

- **Tür**

  ```ts
  interface ComponentOptions {
    beforeUpdate?(this: ComponentPublicInstance): void
  }
  ```

- **Ayrıntılar**

  Vue DOM'u güncellemeden önce, DOM'un o anki durumuna erişmek için bu kancayı kullanabilirsiniz. Bu kancanın içinde bileşen durumunu değiştirmek de güvenlidir.

  **Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

## updated {#updated}

Bileşen, tepkisel bir durum değişikliği nedeniyle DOM ağacını güncelledikten sonra çağrılır.

- **Tür**

  ```ts
  interface ComponentOptions {
    updated?(this: ComponentPublicInstance): void
  }
  ```

- **Ayrıntılar**

  Önce alt bileşenlerin, ardından üst bileşenin `updated` kancası çağrılır.

  Bu kanca, bileşenin her DOM güncellemesinden sonra çağrılır. Bu güncellemelere farklı durum değişiklikleri yol açabilir. Belirli bir durum değişikliğinden sonra güncellenmiş DOM'a erişmeniz gerekiyorsa bunun yerine [nextTick()](/api/general#nexttick) kullanın.

  **Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

  :::warning
  `updated` kancasında bileşenin durumunu değiştirmeyin. Bu, büyük olasılıkla sonsuz bir güncelleme döngüsüne yol açar!
  :::

## beforeUnmount {#beforeunmount}

Bileşen örneği unmount edilmeden hemen önce çağrılır.

- **Tür**

  ```ts
  interface ComponentOptions {
    beforeUnmount?(this: ComponentPublicInstance): void
  }
  ```

- **Ayrıntılar**

  Bu kanca çağrıldığında bileşen örneği hâlâ tamamen işlevseldir.

  **Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

## unmounted {#unmounted}

Bileşen unmount edildikten sonra çağrılır.

- **Tür**

  ```ts
  interface ComponentOptions {
    unmounted?(this: ComponentPublicInstance): void
  }
  ```

- **Ayrıntılar**

  Bir bileşen şu koşullar sağlandığında unmount edilmiş sayılır:

  - Tüm alt bileşenleri unmount edilmiştir.

  - Bileşenle ilişkili tüm tepkisel etkiler durdurulmuştur. Bunlar render etkisi ile `setup()` sırasında oluşturulan hesaplanan özellikler ve izleyicilerdir.

  Zamanlayıcılar, DOM olay dinleyicileri veya sunucu bağlantıları gibi elle oluşturulmuş yan etkileri temizlemek için bu kancayı kullanın.

  **Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

## errorCaptured {#errorcaptured}

Alt ağaçtaki bir bileşenden yayılan hata yakalandığında çağrılır.

- **Tür**

  ```ts
  interface ComponentOptions {
    errorCaptured?(
      this: ComponentPublicInstance,
      err: unknown,
      instance: ComponentPublicInstance | null,
      info: string
    ): boolean | void
  }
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

  Kanca üç argüman alır: hata, hatayı tetikleyen bileşen örneği ve hata kaynağının türünü belirten bir dize (string).

  :::tip
  Üretim ortamında (production) üçüncü argüman (`info`) tam bilgi metni yerine kısa bir koddur. Kodların metin karşılıklarını [Üretim Hata Kodu Referansı](/error-reference/#runtime-errors) sayfasında bulabilirsiniz.
  :::

  Kullanıcıya bir hata durumu göstermek için `errorCaptured()` içinde bileşenin durumunu değiştirebilirsiniz. Ancak bileşen hata durumundayken hataya neden olan asıl içeriği yeniden render etmemelidir. Aksi hâlde bileşen sonsuz bir render döngüsüne girer.

  Kanca, hatanın daha fazla yayılmasını durdurmak için `false` döndürebilir. Hata yayılımının ayrıntıları aşağıdadır.

  **Hata Yayılım Kuralları**

  - Uygulama düzeyinde [`app.config.errorHandler`](/api/application#app-config-errorhandler) tanımlıysa varsayılan olarak tüm hatalar bu işleyiciye de gönderilir. Böylece tüm hataları bir analiz hizmetine tek bir yerden bildirebilirsiniz.

  - Bileşenin kalıtım zincirinde veya üst bileşen zincirinde birden fazla `errorCaptured` kancası varsa hepsi aynı hata için aşağıdan yukarıya doğru sırayla çağrılır. Bu, native DOM olaylarındaki yukarı yayılma (bubbling) mekanizmasına benzer.

  - `errorCaptured` kancasının kendisi hata fırlatırsa hem bu hata hem de yakalanan asıl hata `app.config.errorHandler` işleyicisine gönderilir.

  - `errorCaptured` kancası, hatanın daha fazla yayılmasını önlemek için `false` döndürebilir. Bu aslında "bu hata ele alındı ve yok sayılmalı" demektir. Bu hata için başka `errorCaptured` kancalarının veya `app.config.errorHandler` işleyicisinin çağrılmasını önler.

  **Hata Yakalarken Dikkat Edilmesi Gereken Noktalar**
  
  - Üst düzey `await` içeren asenkron bir `setup()` fonksiyonu kullanan bileşenlerde Vue, `setup()` hata fırlatsa bile bileşenin şablonunu **her zaman** render etmeye çalışır. `setup()` başarısız olduğunda şablon, render sırasında `setup()` bağlamında bulunmayan özelliklere erişmeye çalışabilir. Bu, büyük olasılıkla başka hatalara da yol açar. Bu tür bileşenlerde hata yakalarken hem asenkron `setup()` fonksiyonunda hem de render sırasında oluşan hataları ele almaya hazır olun. Her zaman önce `setup()` hataları gelir.

  - <sup class="vt-badge" data-text="SSR only"></sup> `<Suspense>` ağacının derinliklerinde yer alan bir üst bileşende, hata veren alt bileşenin yerine başka bir bileşen kullanmak SSR sırasında hydration uyuşmazlıklarına yol açar. Bunun yerine, alt bileşenin `setup()` fonksiyonunda hata fırlatabilecek kodu ayrı bir fonksiyona taşımayı deneyin. Bu fonksiyonu üst bileşenin `setup()` fonksiyonunda çağırın. Böylece çağrıyı güvenle `try/catch` içine alabilir ve gerekirse asıl alt bileşeni render etmeden önce yerine başka bir bileşen koyabilirsiniz.

## renderTracked <sup class="vt-badge dev-only" /> {#rendertracked}

Bileşenin render etkisi tepkisel bir bağımlılığı takip ettiğinde çağrılır.

**Bu kanca yalnızca geliştirme modunda çalışır ve sunucu tarafında render etme sırasında çağrılmaz.**

- **Tür**

  ```ts
  interface ComponentOptions {
    renderTracked?(this: ComponentPublicInstance, e: DebuggerEvent): void
  }

  type DebuggerEvent = {
    effect: ReactiveEffect
    target: object
    type: TrackOpTypes /* 'get' | 'has' | 'iterate' */
    key: any
  }
  ```

- **Ayrıca bakınız** [Derinlemesine Tepkisellik](/guide/extras/reactivity-in-depth)

## renderTriggered <sup class="vt-badge dev-only" /> {#rendertriggered}

Tepkisel bir bağımlılık, bileşenin render etkisinin yeniden çalışmasını tetiklediğinde çağrılır.

**Bu kanca yalnızca geliştirme modunda çalışır ve sunucu tarafında render etme sırasında çağrılmaz.**

- **Tür**

  ```ts
  interface ComponentOptions {
    renderTriggered?(this: ComponentPublicInstance, e: DebuggerEvent): void
  }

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

## activated {#activated}

Bileşen örneği, [`<KeepAlive>`](/api/built-in-components#keepalive) ile önbelleğe alınmış bir ağacın parçası olarak DOM'a eklendikten sonra çağrılır.

**Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

- **Tür**

  ```ts
  interface ComponentOptions {
    activated?(this: ComponentPublicInstance): void
  }
  ```

- **Ayrıca bakınız** [Rehber - Önbelleğe Alınan Örneğin Yaşam Döngüsü](/guide/built-ins/keep-alive#lifecycle-of-cached-instance)

## deactivated {#deactivated}

Bileşen örneği, [`<KeepAlive>`](/api/built-in-components#keepalive) ile önbelleğe alınmış bir ağacın parçası olarak DOM'dan çıkarıldıktan sonra çağrılır.

**Bu kanca sunucu tarafında render etme sırasında çağrılmaz.**

- **Tür**

  ```ts
  interface ComponentOptions {
    deactivated?(this: ComponentPublicInstance): void
  }
  ```

- **Ayrıca bakınız** [Rehber - Önbelleğe Alınan Örneğin Yaşam Döngüsü](/guide/built-ins/keep-alive#lifecycle-of-cached-instance)

## serverPrefetch <sup class="vt-badge" data-text="SSR only" /> {#serverprefetch}

Bileşen örneği sunucuda render edilmeden önce çözümlenecek asenkron fonksiyon.

- **Tür**

  ```ts
  interface ComponentOptions {
    serverPrefetch?(this: ComponentPublicInstance): Promise<any>
  }
  ```

- **Ayrıntılar**

  Kanca bir Promise döndürürse sunucu render edicisi, bileşeni render etmeden önce Promise'in çözümlenmesini bekler.

  Bu kanca yalnızca sunucu tarafında render etme sırasında çağrılır ve yalnızca sunucuda yapılacak veri çekme işlemleri için kullanılabilir.

- **Örnek**

  ```js
  export default {
    data() {
      return {
        data: null
      }
    },
    async serverPrefetch() {
      // bileşen ilk isteğin parçası olarak render edilir
      // istemcide çekmekten daha hızlı olduğu için veriyi sunucuda önceden çek
      this.data = await fetchOnServer(/* ... */)
    },
    async mounted() {
      if (!this.data) {
        // mount sırasında data null ise bileşen
        // istemcide dinamik olarak render edilmiş demektir.
        // Bunun yerine veriyi istemci tarafında çek.
        this.data = await fetchOnClient(/* ... */)
      }
    }
  }
  ```

- **Ayrıca bakınız** [Sunucu Tarafında Render Etme (SSR)](/guide/scaling-up/ssr)
