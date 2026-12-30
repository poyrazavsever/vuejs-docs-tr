# Çeviri kuralları ve işleyiş

Sayfaları çeviren herkes, insan ya da yapay zekâ, bu kurallara uyar. İki kural çelişirse üstteki geçerlidir. Terimlerin listesi [`GLOSSARY.md`](../GLOSSARY.md), PR ve commit kuralları [`CONTRIBUTING.md`](../.github/CONTRIBUTING.md) dosyasındadır.

## 1. Anlam ve dil

1. **Teknik anlam eksiksiz aktarılır.** Cümle atlanmaz, bilgi eklenmez, özetlenmez. "May", "should" ve "must" arasındaki fark korunur: "-ebilir", "-meli" ve "gerekir".
2. **Cümle Türkçe düşünülür.** Kelime sırası ve cümle bölünmesi değişebilir. Uzun İngilizce cümle iki kısa cümle olabilir. Yüksek sesle okununca çeviri olduğu anlaşılmamalı.
3. **Okuyucuya "siz" denir.** Talimat "Düğmeye tıklayın" biçiminde yazılır. "We recommend" "öneririz" olur.
4. **Geniş zaman ve etken çatı tercih edilir:** "Vue bileşeni yeniden render eder". "-mektedir" ve "tarafından" zincirlerinden kaçınılır.
5. **Deyimler anlamıyla çevrilir.** "One size fits all" için "herkese uyan tek beden" değil, "her duruma uyan tek yaklaşım" yazılır.
6. **Zorluğu küçümseyen kelimeler yazılmaz:** "kolayca", "basitçe", "sadece ... yapmanız yeterli". Sınır anlatan "only" için "yalnızca" kullanılır.
7. **Ünlem ve vurgu aslındaki kadar kalır.** Uzun çizgi yerine virgül, iki nokta veya yeni cümle kullanılabilir.
8. **Kesme işareti özel adlara ve İngilizce bırakılan terimlere gelen eklerde kullanılır:** "Vue'nun", "prop'ları", "API'si". Ek, kelimenin okunuşuna uyar: "Vite'ın", "`ref()`'in", "SFC'ler".

## 2. Terimler

1. **Sözlüğün ilk tablosundaki kavramlar Türkçe yazılır ve sayfada düz metinde ilk geçtiği yerde İngilizcesi parantez içinde verilir:** "Her örnek (instance) bir yaşam döngüsünden (lifecycle) geçer." Parantez, sözlükteki gibi küçük harfle ve tekil yazılır. "Bileşen" ve "olay" gibi ikinci tablodaki terimler parantezsiz yazılır. Kısaltması olan terimde kısaltma kalır: "Tek Dosyalı Bileşen (SFC)".
2. **Sonraki geçişlerde yalnızca Türkçesi yazılır.** Aynı parantez sayfada ikinci kez açılmaz.
3. **Başlıklara, tablo başlıklarına ve link metinlerine parantez konmaz.** İlk geçiş bunlardaysa parantez, ardından gelen ilk cümleye konur.
4. **Birleşik terimde parantez terimin tamamına açılır:** "yaşam döngüsü kancası (lifecycle hook)". Parçalar ayrıca açıklanmaz.
5. **İngilizcesi kullanılan terimler çevrilmez ve parantezle açıklanmaz:** prop, slot, ref, composable, framework.
6. **API adları asla çevrilmez:** `computed()`, `<Transition>`, `v-model`, `setup()`, seçenek ve dosya adları. Aslında kod biçiminde yazılan her şey öyle kalır.
7. **Sözlükte olmayan terim için sırayla:** diğer Türkçe sayfalarda nasıl kullanıldığına bakılır. Yoksa yerleşik bir Türkçesi varsa o ve ilk geçişte parantez, yoksa İngilizcesi kullanılır. Birden fazla sayfada geçecekse sözlüğe eklenir.

## 3. Dokunulmayacaklar

1. **Anchor'lar ve başlık işaretleri:** `## Hesaplanan Özellikler \*\* {#computed-properties}` içindeki `\*\*` ve `{#...}` aynen kalır. Başlık seviyesi değişmez.
2. **Link yolları.** Yalnızca görünen metin çevrilir.
3. **Kod.** Yalnızca yorum satırları ve ekrana yazılan metinler çevrilir. Metinleri elle değil, [`kod-metinleri.json`](./kod-metinleri.json) tablosuna ekleyip `node .github/scripts/ceviri.mjs kod <dosya>` ile çevirin. Böylece aynı metin her yerde aynı kalır, kontrol de kodun değişmediğini doğrular. Kelime kodda bir değer olarak kullanılıyorsa (`'Bir'` gibi) değer de tabloda olmalı. Değişken adları, girintiler, `// ...` işaretleri, `{2-4}` gibi satır vurguları ve blok etiketleri aynen kalır.
4. **Yapı.** `:::` kutuları, `<div class="composition-api">` gibi sarmalayıcılar, boş satırlar, liste ve tablo düzeni, HTML yorumları, `<script>` ve `<style>` blokları korunur. Kutu başlığı varsa çevrilir (`::: tip Not`), yoksa eklenmez.
5. **Frontmatter anahtarları.** Yalnızca `title` ve `description` gibi görünen değerler çevrilir.

## 4. Bölüme özel kurallar

- **API sayfaları:** kalıp etiketler hep aynıdır: Type → Tür, Details → Ayrıntılar, Example → Örnek, Usage → Kullanım, See also → Ayrıca bakınız, Arguments → Argümanlar, Expects → Beklenen değer, Shorthand → Kısa yazım, Default → Varsayılan. TypeScript tanımları koddur, yalnızca yorumları çevrilir.
- **İki nokta:** İngilizce cümle kod veya listeden önce iki nokta ile bitiyorsa Türkçesi de iki nokta ile biter.
- **Sürüm notları:** "Only available / supported in 3.4+" her yerde "Yalnızca 3.4+ sürümlerinde kullanılabilir / desteklenir" olur.
- **Tutorial ve örnekler:** `description` dosyaları, yorumlar ve ekrana yazılan metinler çevrilir.
- **Görseller:** diyagramların içindeki yazılar Türkçedir. Ekran görüntüleri İngilizce kalır, bu yüzden `accessibility.md` içinde görüntüyle eşleşen etiketler tabloda `haric` tutulur.
- **Yönlendirmeler:** "Try it" gibi ifadeler ekrandaki düğme adlarıyla uyumlu olmalı.
- **Style guide:** kural adları ve "Bad / Good" → "Kötü / İyi".
- **Sayfa adları:** sayfa başlığı ve o sayfaya verilen linkler, `.vitepress/config.ts` menüsündeki Türkçe adı kullanır. Link cümlenin içindeyse cümleye uyacak biçimde çekimlenir.
- **Görseller:** görsel dosyası değiştirilmez, `alt` metni çevrilir. İçinde metin olan diyagramlar ayrı bir iştir.
- **Hukuki ve topluluk metinleri** (davranış kuralları, gizlilik): serbest çeviri yapılmaz, aslına yakın kalınır.
- **Çevrilmeyen sayfalar:** `src/partners/`, `src/ecosystem/themes`, `src/about/team` içindeki kişi ve şirket verileri.

## 5. Bir sayfanın bitmiş sayılması

1. `pnpm ceviri:kontrol` hatasız geçer. Uyarılar okunur, haklı olanlar düzeltilir.
2. `node .github/scripts/ceviri.mjs kalan <dosya>` boş döner veya kalan satırlar bilerek İngilizcedir.
3. Sayfa, İngilizcesi yanında açıkken baştan sona ikinci kez okunur: önce anlam, sonra Türkçe.
4. Sayfa başlığı `.vitepress/config.ts` menüsündeki adıyla uyuşur.
5. `pnpm build` geçer.

## 6. Yapay zekâ ile toplu çeviri

1. Her sayfa ayrı bir işte, bu dosya, sözlük ve İngilizce aslı okunarak çevrilir. Aynı dosyaya iki iş birden yazmaz.
2. Çeviren ile kontrol eden ayrıdır. İkinci iş yalnızca İngilizceyle karşılaştırır ve düzeltir.
3. Bölüm başına bir PR açılır. PR açılmadan önce 5. maddedeki koşullar sağlanır.
4. Bir katkıcının üstlendiği sayfa, açık bir PR'ı varsa çevrilmez.
5. İngilizce metinde hata görülürse çeviride düzeltilmez, PR açıklamasında belirtilir.
