// logo: public/ altındaki görsel yolu; verilmezse isimden oluşan wordmark gösterilir.
// main: kademesiz sponsorlar (başlıksız büyük grid). gold/silver/bronze: kademeli sponsorlar.
// Bir grup boş bırakılırsa gösterilmez; hepsi boşsa "sponsorluk görüşmelerimiz devam ediyor" kutusu görünür.
export const sponsors = {
  main: [
    { name: 'Taşkesti', logo: '/images/sponsors/taskesti.png', url: 'https://www.taskesti.com' },
    { name: 'Deercase', logo: '/images/sponsors/deercase.png', url: 'https://www.deercase.com' },
    { name: 'Porty', logo: '/images/sponsors/porty.png', url: 'https://porty.tech' },
    { name: 'Yapı Kredi Yayınları', logo: '/images/sponsors/yapi-kredi-yayinlari.png', url: 'https://www.ykykultur.com.tr' },
  ],
  gold: [],
  silver: [],
  bronze: [],
};
