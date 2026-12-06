// Tek noktadan değiştirilecek etkinlik ayarları.
// Metinler (çevrilebilir içerik) src/locales altındadır; burada yalnızca dile bağlı olmayan veriler durur.

function englishCourtForms() {
  return [
    { role: 'advocate', url: 'https://docs.google.com/forms/d/e/1FAIpQLSdAViwuBvQ6grnkU60gea9lpbGrj_WKZzOhsQ40uuEFVuGx4g/viewform' },
    { role: 'judge', url: 'https://docs.google.com/forms/d/e/1FAIpQLSd4KeKKUALGt2KyTro5Vgt2974ao_FbO0BXGS6oWsXdCyc_Mg/viewform' },
  ];
}

export const site = {
  name: 'Themis Courts',
  fullName: 'Themis Court Simulations',
  // Geri sayımın hedefi (ISO 8601, saat dilimiyle birlikte)
  eventDate: '2027-02-05T09:00:00+03:00',
  // false iken sayaç 00:00:00:00'da sabit durur. Tarih kesinleşince true yapın.
  countdownActive: true,
  // false yapılırsa tüm başvuru butonları tıklanamayan "Yakında" etiketine dönüşür.
  applyOpen: true,
  // Mahkeme kartlarındaki başvuru formları (anahtar: src/data/courts.js içindeki id).
  // Tek link → tek "Başvur" butonu; liste → her rol için ayrı buton (rol metni: locales courts.roles.<role>).
  applyForms: {
    cas: 'https://docs.google.com/forms/d/e/1FAIpQLSezmBunxD2g5Hoybb16221gaAhEQux9RaFiEfg_RH8bY0-uYw/viewform',
    istac: 'https://docs.google.com/forms/d/e/1FAIpQLSdhIDUNi2BEruIJyfssgX-WXK4HYVYteyh6lJwpC_A5xQMQYg/viewform',
    acm: 'https://docs.google.com/forms/d/e/1FAIpQLSdKoP8r-uEkNV_VINbW4L0e4kE3cGEfUUCL9ntPBNERX68zsg/viewform',
    aym: 'https://docs.google.com/forms/d/e/1FAIpQLScWerWRjBXo8erkq3fJtfL3s_wvWdZTL8o6OtzYSZvZ7g6JJQ/viewform',
    // WIPO ve ECHR aynı iki formu kullanır
    echr: englishCourtForms(),
    wipo: englishCourtForms(),
  },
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
