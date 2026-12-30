# 📖 Terim Sözlüğü

Çevirideki terimlerin tek kaynağı bu dosyadır. Nasıl kullanılacakları [çeviri kurallarında](translation/TR-CEVIRI-KURALLARI-VE-ISLEYIS.md#2-terimler) yazar. `pnpm ceviri:kontrol <dosya>` ilk tabloyu okur, bu yüzden tablo biçimini bozmayın.

## Parantezle açıklanan kavramlar

Sayfada düz metinde ilk geçtiği yerde İngilizcesi parantez içinde verilir: "yaşam döngüsü (lifecycle)". Sonrasında yalnızca Türkçesi yazılır.

| İngilizce | Türkçe | Notlar |
| :--- | :--- | :--- |
| accessibility | erişilebilirlik | |
| async component | asenkron bileşen | |
| build step | derleme adımı | |
| bundler | paketleyici | Vite, webpack gibi araçlar |
| computed property | hesaplanan özellik | |
| declarative | bildirimsel | |
| dependency injection | bağımlılık enjeksiyonu | |
| dependency tracking | bağımlılık takibi | |
| destructure | yapı bozumu | |
| directive | yönerge | "Direktif" yazılmaz |
| fallthrough attribute | aktarılan nitelik | |
| functional component | fonksiyonel bileşen | |
| imperative | buyurgan | Bildirimselin karşıtı |
| instance | örnek | Uygulama örneği, bileşen örneği |
| interpolation | interpolasyon | Metin interpolasyonu |
| lifecycle | yaşam döngüsü | |
| lifecycle hook | yaşam döngüsü kancası | Tek başına "hook" da "kanca" olur |
| modifier | değiştirici | `.prevent`, `.trim` gibi |
| reactivity | tepkisellik | |
| render function | render fonksiyonu | |
| scoped slot | kapsamlı slot | |
| side effect | yan etki | |
| Single-File Component | Tek Dosyalı Bileşen | Kısaltması SFC olarak kalır |
| state | durum | |
| state management | durum yönetimi | |
| template ref | şablon ref'i | |
| two-way binding | çift yönlü bağlama | |
| type inference | tür çıkarımı | "Type" her zaman "tür" olur, "tip" yazılmaz |
| watcher | izleyici | |

## Parantezsiz yazılan Türkçe terimler

Herkesin bildiği veya anlamı açık olan terimler. Her yerde yalnızca Türkçesi yazılır.

| İngilizce | Türkçe | Notlar |
| :--- | :--- | :--- |
| argument | argüman | Fonksiyona verilen değer. `v-on:click` içindeki `click` için de geçerli |
| attribute | nitelik | HTML niteliği. "Öznitelik" yazılmaz |
| binding | bağlama | |
| built-in | yerleşik | |
| child component | alt bileşen | |
| compiler | derleyici | |
| component | bileşen | |
| conditional rendering | koşullu render etme | |
| custom directive | özel yönerge | |
| dynamic component | dinamik bileşen | |
| event | olay | |
| event handler | olay işleyicisi | |
| event listener | olay dinleyicisi | |
| inline | satır içi | |
| list rendering | liste render etme | |
| method | metot | "Yöntem" yazılmaz. Eklerde "metodu", "metotlar" |
| named slot | isimli slot | |
| parent component | üst bileşen | "Ebeveyn" yazılmaz |
| property | özellik | |
| reactive | tepkisel | "Reaktif" yazılmaz |
| reusability | yeniden kullanılabilirlik | |
| root component | kök bileşen | |
| runtime | çalışma zamanı | |
| style guide | stil rehberi | |
| template | şablon | |

## İngilizcesi kullanılan terimler

Yazılımcılar arasında böyle yerleştikleri için çevrilmez. Türkçe ekler kesme işaretiyle gelir: "prop'lar", "slot'un", "ref'i". Fiilleri "etmek" ile kurulur.

| İngilizce | Kullanım | Notlar |
| :--- | :--- | :--- |
| backend | backend | "Arka uç" yazılmaz |
| boilerplate | boilerplate | |
| bundle | bundle | Çıktı dosyası. Araç için "paketleyici" |
| callback | callback | |
| composable | composable | |
| Composition API | Composition API | |
| custom element | custom element | Web standardının adı |
| devtools | devtools | |
| emit | emit etmek | |
| framework | framework | "Çerçeve" yazılmaz |
| frontend | frontend | "Ön uç" yazılmaz |
| getter / setter | getter / setter | |
| hoisting | hoisting | |
| hydration | hydration, hydrate etmek | |
| mount / unmount | mount etmek / unmount etmek | |
| Options API | Options API | |
| patch | patch etmek | |
| playground | playground | |
| plugin | plugin | "Eklenti" yalnızca tarayıcı ve editör eklentileri için |
| prop | prop, prop'lar | Bir seçenek olarak `props` |
| provide / inject | provide / inject | Fiil olarak "sağlamak" ve "inject etmek" |
| proxy | proxy | |
| ref | ref | |
| render | render etmek | |
| router / routing | router / yönlendirme | |
| slot | slot | "Yuva" yazılmaz |
| native | native | "native DOM olayı", "native HTML elementi". "Yerel" yalnızca "local" karşılığıdır |
| SSR / SSG / SPA | SSR / SSG / SPA | Açılımı ilk geçişte Türkçe verilir: "sunucu tarafında render etme (SSR)" |
| store | store | |
| Suspense, Teleport, Transition, KeepAlive | aynı | Yerleşik bileşen adlarıdır, çevrilmez |
| tree-shaking | tree-shaking | |
| virtual DOM | sanal DOM | |

## Sık geçen diğer karşılıklar

| İngilizce | Türkçe |
| :--- | :--- |
| API reference | API referansı |
| Related (sayfa sonu) | İlgili Bağlantılar |
| Try it in the Playground | Playground'da Deneyin |
| Single-Page Application (SPA) | Tek Sayfalık Uygulama (SPA) |
| Static Site Generation (SSG) | Statik Site Üretimi (SSG) |
| test runner | test yürütücüsü |
| lazy loading | tembel yükleme |
| separation of concerns | sorumlulukların ayrılması |
| type annotation / type guard | tür anotasyonu / tür koruyucusu |
| inheritance | kalıtım |
| React Hooks | React Hook'ları (özel ad, çevrilmez) |
| pass (prop, argüman) | aktarmak |
| children | alt elementler / alt düğümler |
| typing X (başlık ve link) | X'e Tür Verme |
| type augmentation | tür genişletme |
| synchronous / asynchronous | senkron / asenkron |
| compile-time flag | derleme zamanı bayrağı |
| compiler macro | derleyici makrosu |
| syntactic sugar | söz dizimi kolaylığı |
| effect / reactive effect | etki / tepkisel etki |
| effect scope | etki kapsamı |
| flush timing | çalışma zamanlaması |
| cleanup | temizleme |
| unwrap (ref) | otomatik açmak |
| scheduler | zamanlayıcı |
| hydration mismatch | hydration uyuşmazlığı |
| Compiler-Informed Virtual DOM | Derleyici Bilgisine Dayalı Sanal DOM |
| truthy / falsy | doğru değerli / yanlış değerli |
| statement | deyim |
| whitespace | boşluk karakteri |
| casing | isimlendirme stili |
| string template | dize şablonu |
| self-closing | kendiliğinden kapanan |
| factory function | fabrika fonksiyonu |
| custom block | özel blok |
| pseudo-class | sözde sınıf |
| top-level | üst düzey |
| minor / major / patch | minör / majör / yama |
| Details / See also / Guide (API etiketleri) | Ayrıntılar / Ayrıca bakınız / Rehber |
| caveat | dikkat edilmesi gereken nokta |
| arrow function | ok fonksiyonu |
| call stack | çağrı yığını |
| custom | özel |
| custom renderer | özel render edici |
| debugging | hata ayıklama |
| default value | varsayılan değer |
| deprecated | kullanımdan kaldırılacak |
| DOM node / element | DOM düğümü / elementi |
| edge case | uç durum |
| expose | dışa açmak |
| fallback content | yedek içerik |
| global / local | global / yerel |
| equivalent | eş değer |
| prefix | ön ek |
| official | resmî |
| original | özgün |
| in-DOM template | DOM içi şablon |
| nested | iç içe |
| opt-in / opt-out | isteğe bağlı etkinleştirme / devre dışı bırakma |
| out of the box | hazır olarak |
| performance overhead | performans maliyeti |
| progressive framework | aşamalı framework |
| shorthand | kısa yazım |
| syntax | söz dizimi |
| trade-off | ödünleşim |
| under the hood | arka planda |
| use case | kullanım senaryosu |
| utility | yardımcı |
