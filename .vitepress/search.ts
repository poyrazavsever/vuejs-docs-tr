/**
 * Türkçe yerel arama ayarları (VitePress'in minisearch tabanlı araması).
 *
 * `processTerm` tarayıcıya metin olarak gönderilir, bu yüzden dışarıdaki
 * hiçbir değişkeni kullanamaz.
 */
export const search = {
  provider: 'local',
  options: {
    // Sayfaları tekrar çalıştırmak canlı demolarla sorun çıkardığı için kapalı
    disableDetailedView: true,
    miniSearch: {
      options: {
        // Büyük I/İ, ı ve Türkçe harfler aynı sayılır: "bilesen" yazan da
        // "Bileşen" sonuçlarını bulur.
        processTerm: (term: string) =>
          term
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/ı/g, 'i')
      }
    },
    translations: {
      button: { buttonText: 'Ara', buttonAriaLabel: 'Ara' },
      modal: {
        displayDetails: 'Ayrıntılı listeyi göster',
        resetButtonTitle: 'Aramayı temizle',
        backButtonTitle: 'Aramayı kapat',
        noResultsText: 'Sonuç bulunamadı:',
        footer: {
          selectText: 'seç',
          selectKeyAriaLabel: 'enter',
          navigateText: 'gezin',
          navigateUpKeyAriaLabel: 'yukarı ok',
          navigateDownKeyAriaLabel: 'aşağı ok',
          closeText: 'kapat',
          closeKeyAriaLabel: 'escape'
        }
      }
    }
  }
}
