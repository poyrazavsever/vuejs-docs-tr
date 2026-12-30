# Katkı rehberi

Yardımınız için teşekkürler! 🎉 Bu rehber sizi klonlamadan PR'a kadar götürür.

- [Nasıl yardım edebilirsiniz?](#nasıl-yardım-edebilirsiniz)
- [Kurulum](#kurulum)
- [İlk PR'ınız](#ilk-prınız)
- [Çeviri kuralları](#çeviri-kuralları)
- [Commit mesajları](#commit-mesajları)
- [Sonra ne olur?](#sonra-ne-olur)
- [Bakımcılar için](#bakımcılar-için)

## Nasıl yardım edebilirsiniz?

- 🌐 **Bir sayfa çevirin.** Boştaki sayfalar [`status: ready`](https://github.com/poyrazavsever/vuejs-docs-tr/issues?q=is%3Aissue+is%3Aopen+no%3Aassignee+label%3A%22status%3A+ready%22) etiketli issue'lardadır.
- 🐛 **Bir çeviri hatası düzeltin** veya [bildirin](https://github.com/poyrazavsever/vuejs-docs-tr/issues/new/choose).
- 👀 **Açık PR'ları okuyun.** İkinci bir göz çeviriyi her zaman iyileştirir.
- 💬 **Soru sorun** veya terim önerin: [Discussions](https://github.com/poyrazavsever/vuejs-docs-tr/discussions).

## Kurulum

[Node.js](https://nodejs.org) 22 veya üzeri ve [pnpm](https://pnpm.io) gerekir.

```sh
git clone https://github.com/<kullanici-adiniz>/vuejs-docs-tr.git
cd vuejs-docs-tr
git remote add upstream https://github.com/vuejs/docs.git
git fetch upstream main
pnpm install
pnpm dev
```

`upstream`, çevirinizi İngilizce aslıyla karşılaştıran komutlar için gereklidir.

| Komut                 | Ne yapar?                                                   |
| --------------------- | ----------------------------------------------------------- |
| `pnpm ceviri:durum`   | Hangi sayfanın ne kadar çevrildiğini gösterir               |
| `pnpm ceviri:kontrol` | Bozulan anchor'ları, linkleri ve kod bloklarını bulur       |
| `pnpm build`          | Siteyi derler, kırık iç linklerde hata verir                |

## İlk PR'ınız

1. 🙋 **Sayfayı üstlenin.** Issue'nun altına "Bunu ben alıyorum" yazın, size atayalım. Böylece iki kişi aynı sayfayı çevirmez.
2. 🍴 **Fork'layın** ve değişikliğe uygun adla bir dal açın: `ceviri/computed` veya `fix/props-kirik-link`.
3. ✍️ **Tek sayfa çevirin.** İki sayfa iki PR demektir, ikisi de daha çabuk birleşir.
4. 🧪 **Kontrol edin:** `pnpm ceviri:kontrol` ve `pnpm build`.
5. 🚀 **PR açın** ve şablonu doldurun. `Closes #123` yazarsanız issue kendiliğinden kapanır.

Yapay zekâ yardımıyla yapılan çeviriler kabul edilir. Yazarı sizsiniz: her satırı İngilizce aslıyla karşılaştırarak okuyun ve sorulara cevap vermeye hazır olun.

## Çeviri kuralları

- **Anlamı çevirin, kelimeyi değil.** Cümle Türkçe düşünülmüş gibi okunmalı.
- **Terimler [`GLOSSARY.md`](../GLOSSARY.md) dosyasından gelir.** Listede olmayan bir terim için aynı PR'da sözlüğe ekleme önerebilirsiniz.
- **"Sadece", "kolayca", "basitçe" yazmayın.** O adımda zorlanan okuyucuyu kötü hissettirir.
- **Anchor'ları koruyun.** `## Hesaplanan Özellikler {#computed-properties}` içindeki `{#...}` ve başlık sonundaki `\*` işaretleri aynen kalır.
- **Link yollarını koruyun.** Yalnızca görünen metni çevirin.
- **Kodu değiştirmeyin.** Yalnızca yorum satırlarını çevirin. Ekrana yazılan metinler `translation/kod-metinleri.json` tablosundan gelir.

Görseller ve ayrıntılar için [`translation/TR-CEVIRI-KURALLARI-VE-ISLEYIS.md`](../translation/TR-CEVIRI-KURALLARI-VE-ISLEYIS.md) dosyasına bakın.

## Commit mesajları

PR'lar tek bir commit olarak birleştirilir (squash) ve **PR'ın başlığı commit mesajı olur**. Dalınızdaki commit'ler istediğiniz gibi olabilir, yalnızca başlık önemlidir. **Başlık İngilizce yazılır**, PR açıklaması Türkçe olabilir:

```
🌐 i18n(essentials): translate the computed page
🐛 fix(components): repair a broken link on the props page
📝 docs: explain the setup steps
```

Biçim `emoji tür(kapsam): what changed` şeklindedir. Bir kontrol başlığı okur ve eksik varsa söyler. Emojiyi yazmayabilirsiniz, birleştirirken biz ekleriz.

| Emoji | Tür        | Ne için?                                        |
| ----- | ---------- | ----------------------------------------------- |
| 🌐    | `i18n`     | Yeni çevrilen sayfa veya bölüm                  |
| 🐛    | `fix`      | Çeviri hatası, kırık link, bozuk görünüm        |
| ✨    | `feat`     | Siteye eklenen yeni bir özellik                 |
| 📝    | `docs`     | README, katkı rehberi, sözlük                   |
| 💄    | `style`    | Sitenin görünümü                                |
| ♻️    | `refactor` | Aynı işi yapan daha düzenli kod                 |
| ✅    | `test`     | Yalnızca testler                                |
| 👷    | `ci`       | GitHub Actions ve otomasyon                     |
| 🔨    | `chore`    | Geri kalan bakım işleri                         |

İki kapsamın kendi emojisi vardır: 🔄 `chore(sync)` ve ⬆️ `chore(deps)`.

- **Kapsam isteğe bağlıdır.** Sayfanın bölümünü küçük harfle ve Türkçe karakter kullanmadan yazın: `essentials`, `components`, `reusability`, `built-ins`, `scaling-up`, `best-practices`, `typescript`, `extras`, `api`, `tutorial`, `examples`, `style-guide`, `about`.
- **Ne değiştiğini İngilizce söyleyin** ve fiille başlayın: "translate", "fix", "add". Sona nokta koymayın.
- Eski commit'ler Türkçedir, onları değiştirmiyoruz.

## Sonra ne olur?

- CI kontrolleri çalıştırır. Biri kalırsa kaydında ne yapacağınız yazar, istediğiniz kadar yeniden push'layabilirsiniz.
- Bir bakımcı çeviriyi okur ve değişiklik isteyebilir. Yorumlar metinle ilgilidir, sizinle değil.
- Birleşince site kendiliğinden güncellenir ve commit'te adınız yer alır.

## Bakımcılar için

### İngilizce dokümantasyonla eşitleme

Her pazartesi bir iş, `vuejs/docs` ile aradaki farkı tek bir issue'da listeler. Eşitlemek için:

```sh
git fetch upstream main
git switch -c chore/upstream-sync main
git merge upstream/main
```

Çakışmalarda Türkçe metni koruyup İngilizcedeki değişikliği çevirin, sonra `pnpm ceviri:kontrol` ve `pnpm build` çalıştırın.

> [!IMPORTANT]
> Eşitleme PR'ları squash ile değil, **"Create a merge commit"** ile birleştirilir. Squash, `vuejs/docs` geçmişiyle olan bağı koparır: GitHub geride görünmeye devam eder ve bir sonraki eşitlemede aynı çakışmalar yeniden çıkar. Diğer bütün PR'lar squash ile birleştirilir.

### Birleştirme

- Fork'tan gelen PR'larda emojiyi ve etiketi elle ekleyin, orada otomasyonun yazma izni yoktur.
- Çeviri birleştikten sonra `pnpm ceviri:durum --yaz` dosya listesindeki kutuları günceller.
