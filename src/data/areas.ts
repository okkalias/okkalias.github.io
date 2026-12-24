export type Area = {
  no: string
  title: string
  image: string
  position: string
  short: string
  scope: string
  highlight?: string
  services: string[]
}

export const areas: Area[] = [
  {
    no: '01', title: 'Gayrimenkul & Emlak', image: './img/emlak.webp', position: '60% 50%',
    short: 'Alım-satım, kiralama, arsa geliştirme ve kat karşılığı sözleşmeler.',
    scope: 'Konut ve ticari gayrimenkulde alım, satım ve kiralama; arsada geliştirme ve kat karşılığı sürecinin baştan sona yönetimi.',
    highlight: 'Kat karşılığı sözleşme aracılığı ve arsa-müteahhit eşleştirmesi',
    services: ['Konut ve ticari alım-satım', 'Kiralama', 'Arsa geliştirme', 'Süreç danışmanlığı'],
  },
  {
    no: '02', title: 'İnşaat', image: './img/insaat.webp', position: '50% 50%',
    short: 'Yapı, taahhüt, kentsel dönüşüm ve proje uygulama.',
    scope: 'Yapı ve taahhüt işlerinin, kentsel dönüşüm projelerinin ve uygulama süreçlerinin tek elden yürütülmesi.',
    services: ['Yapı ve taahhüt', 'Kentsel dönüşüm', 'Proje uygulama'],
  },
  {
    no: '03', title: 'Mimarlık', image: './img/mimarlik.webp', position: '50% 50%',
    short: 'Mimari konsept, iç mimari, projelendirme ve uygulama danışmanlığı.',
    scope: 'İlk konseptten uygulamaya kadar mimari ve iç mimari tasarımın bütün aşamaları.',
    services: ['Mimari konsept', 'İç mimari tasarım', 'Projelendirme', 'Uygulama danışmanlığı'],
  },
  {
    no: '04', title: 'Otomotiv', image: './img/otomotiv.webp', position: '50% 60%',
    short: 'Araç alım-satım, filo ve otomotiv çözümleri.',
    scope: 'Bireysel ve kurumsal müşteriler için araç alım-satımı ve filo ihtiyaçlarına yönelik çözümler.',
    services: ['Araç alım-satım', 'Filo çözümleri', 'Otomotiv çözümleri'],
  },
  {
    no: '05', title: 'Sigorta', image: './img/sigorta.webp', position: '50% 50%',
    short: 'Konut, araç, iş yeri ve sağlık için risk yönetimi.',
    scope: 'Bireysel ve kurumsal risklerin belirlenmesi ve doğru sigorta çözümüyle güvence altına alınması.',
    services: ['Konut sigortası', 'Araç sigortası: kasko ve trafik', 'İş yeri sigortası', 'Sağlık sigortası', 'Bireysel ve kurumsal risk yönetimi'],
  },
]

export const contact = {
  /** Gerçek adresi yazınca iletişim bölümünde kendiliğinden görünür. Boşken satır çıkmaz. */
  email: '',
  phone: '0532 312 39 70',
  phoneHref: 'tel:+905323123970',
  instagram: { url: 'https://www.instagram.com/okkali.as/', handle: '@okkali.as' },
  address: 'Yuvaköy Mah. Şehit Kaymakam Muhammed Fatih Safitürk Bulvarı, Yenimahalle / Ankara',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=40.0025929%2C32.7073571&destination_place_id=ChIJZ36Avx830xQR7KualMxIAV0',
}
