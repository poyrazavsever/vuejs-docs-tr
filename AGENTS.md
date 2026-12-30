# Vue.js Türkçe Dokümantasyon

`vuejs/docs` deposunun Türkçe çevirisi. Sayfalar İngilizce aslıyla aynı yolda, `src/` altında durur.

Bir sayfaya dokunmadan önce oku:

- `translation/TR-CEVIRI-KURALLARI-VE-ISLEYIS.md`: çeviri kuralları, hepsi zorunlu
- `GLOSSARY.md`: terimlerin tek kaynağı

Komutlar:

- `node .github/scripts/ceviri.mjs kontrol <dosya>`: bozulan yapı, kod, terim
- `node .github/scripts/ceviri.mjs kod <dosya>`: kodda ekrana yazılan metinleri `translation/kod-metinleri.json` tablosuyla çevirir
- `node .github/scripts/ceviri.mjs kalan <dosya>`: İngilizce kalan satırlar
- `node .github/scripts/ceviri.mjs asil <dosya>`: sayfanın eşitlendiğimiz İngilizce aslı
- `pnpm build`: site derlemesi

Dal, commit ve PR kuralları `.github/CONTRIBUTING.md` dosyasındadır.
