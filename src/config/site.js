// Tek noktadan değiştirilecek etkinlik ayarları.
// Metinler (çevrilebilir içerik) src/locales altındadır; burada yalnızca dile bağlı olmayan veriler durur.

export const site = {
  name: 'Themis Courts',
  fullName: 'Themis Court Simulations',
  // Geri sayımın hedefi (ISO 8601, saat dilimiyle birlikte)
  eventDate: '2027-02-05T09:00:00+03:00',
  // false iken sayaç 00:00:00:00'da sabit durur. Tarih kesinleşince true yapın.
  countdownActive: true,
  // Başvurular açılınca: applyUrl'e gerçek form linkini yazıp applyOpen'ı true yapın.
  // false iken tüm başvuru butonları tıklanamayan "Yakında" etiketine dönüşür.
  applyOpen: false,
  applyUrl: 'https://forms.gle/your-application-form',
  // Footer'daki "Kulüp Tüzüğü" bağlantısı
  charterUrl: 'https://docs.google.com/document/d/1nAA3f2t6FAhb3iMXEuS_TLHiAGFtLt3P/mobilebasic',
  // Formspree, Getform vb. bir uç nokta. Boş bırakılırsa form, seçilen departmanın adresine e-posta taslağı açar.
  contactEndpoint: '',
  // Google Maps araması (API anahtarı gerekmez)
  mapQuery: 'Kadir Has Üniversitesi Cibali Kampüsü, Fatih, İstanbul',
  emails: [
    { department: 'general', address: 'directorythemis@gmail.com' },
    { department: 'pr', address: 'publicr.tcs@gmail.com' },
    { department: 'sponsorship', address: 'themisponsorship@gmail.com' },
  ],
  socials: {
    instagram: 'https://instagram.com/themiscourts',
    // Değiştirirseniz index.html'deki JSON-LD "sameAs" listesini de güncelleyin
    linkedin: 'https://www.linkedin.com/company/themiscourtsimulations/',
  },
};
