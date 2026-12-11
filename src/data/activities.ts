export interface Activity {
  slug: string
  title: string
  description: string
  image: string
}

function activityPhoto(filename: string) {
  return `/images/kegiatan/${encodeURIComponent(filename)}`
}

export const activities: Activity[] = [
  {
    slug: 'persiapan-paket-jumat-berkah',
    title: 'Persiapan Paket Sembako Isra Mi’raj',
    description: 'Paket sembako disiapkan untuk dibagikan kepada anak-anak yatim YAMESTA.',
    image: activityPhoto('IMG_20260206_193412.jpg'),
  },
  {
    slug: 'santunan-dan-bekal-ramadan',
    title: 'Santunan dan Bekal Ramadan',
    description: 'Santunan dan paket Ramadan dibagikan untuk menyambut bulan suci dengan kebersamaan.',
    image: activityPhoto('IMG_20260208_093128.jpg'),
  },
  {
    slug: 'kebersamaan-dalam-pengajian',
    title: 'Kebersamaan dalam Berbuka Puasa',
    description: 'Anak yatim dan civitas berkumpul dalam kegiatan berbuka puasa dengan berbagai hidangan yang disajikan.',
    image: activityPhoto('IMG_20260221_181748.jpg'),
  },
  {
    slug: 'belajar-mengaji-di-tpq',
    title: 'Belajar Mengaji di TPQ',
    description: 'Anak-anak belajar membaca Al-Qur’an dan mengikuti kegiatan belajar di TPQ.',
    image: activityPhoto('IMG_20260223_163316.jpg'),
  },
  {
    slug: 'gotong-royong-daging-qurban',
    title: 'Gotong Royong Mengolah Daging Qurban',
    description: 'Relawan bekerja bersama menyiapkan daging hewan qurban untuk dibagikan kepada masyarakat.',
    image: activityPhoto('IMG_20260527_112639.jpg'),
  },
  {
    slug: 'penyaluran-daging-qurban',
    title: 'Penyaluran Daging Qurban',
    description: 'Daging qurban dikemas dan disalurkan kepada warga yang berhak menerima.',
    image: activityPhoto('IMG_20260527_143329.jpg'),
  },
  {
    slug: 'paket-qurban-untuk-masyarakat',
    title: 'Paket Qurban untuk Masyarakat',
    description: 'Paket daging qurban disiapkan bersama untuk kemudian dibagikan kepada masyarakat.',
    image: activityPhoto('IMG_20260527_145027.jpg'),
  },
  {
    slug: 'santunan-yatim-piatu',
    title: 'Santunan Yatim Piatu',
    description: 'Kegiatan santunan dan kebersamaan bersama anak-anak yatim piatu.',
    image: activityPhoto('IMG_20260705_123457.jpg'),
  },
  {
    slug: 'pengajian-bersama-anak-yatim',
    title: 'Santunan Muharram 1448',
    description: 'Mengawali tahun baru Hijriah dengan berbagi kebahagiaan bersama adik-adik yatim.',
    image: activityPhoto('IMG_20260705_151145.jpg'),
  },
  {
    slug: 'santunan-maulid-nabi',
    title: 'Santunan Peringatan Maulid Nabi',
    description: 'Santunan disalurkan dalam kegiatan peringatan Maulid Nabi bersama masyarakat.',
    image: activityPhoto('IMG_20260828_162643.jpg'),
  },
  {
    slug: 'doa-bersama-maulid-nabi',
    title: 'Doa Bersama dalam Peringatan Maulid',
    description: 'Anak-anak dan warga berkumpul untuk mengikuti pengajian serta doa bersama.',
    image: activityPhoto('IMG_20260906_101325.jpg'),
  },
  {
    slug: 'isra-miraj-dan-bekal-ramadan',
    title: 'Peringatan Isra Mi’raj dan Bekal Ramadhan',
    description: 'Kegiatan keagamaan dan berbagi bekal Ramadhan bersama adik-adik yatim YAMESTA.',
    image: activityPhoto('WhatsApp Image 2026-02-08 at 16.34.37.jpeg'),
  },
  {
    slug: 'berbagi-paket-ramadan',
    title: 'Berbagi Paket Isra Mi’raj',
    description: 'Paket disiapkan dan dibagikan untuk adik-adik YAMESTA Cabang Jonggol.',
    image: activityPhoto('WhatsApp Image 2026-02-14 at 17.44.39.jpeg'),
  },
  {
    slug: 'penyaluran-sembako-untuk-warga',
    title: 'Penyaluran Paket Lebaran',
    description: 'Paket Lebaran diserahkan kepada adik-adik yatim YAMESTA Pusat sebagai wujud kepedulian dan berbagi.',
    image: activityPhoto('WhatsApp Image 2026-03-15 at 12.09.23.jpeg'),
  },
  {
    slug: 'jumat-berkah-bersama-penerima-manfaat',
    title: 'Santunan Paket Lebaran',
    description: 'Paket Lebaran diserahkan kepada dhuafa sekitar YAMESTA Cabang Cikarang sebagai wujud kepedulian dan berbagi.',
    image: activityPhoto('WhatsApp Image 2026-03-15 at 17.48.24.jpeg'),
  },
  {
    slug: 'paket-berbagi-untuk-keluarga',
    title: 'Penyaluran Paket Lebaran dan Santunan',
    description: 'Paket Lebaran dan santunan diserahkan kepada adik-adik yatim YAMESTA Cabang Cimahi sebagai wujud kepedulian dan berbagi.',
    image: activityPhoto('WhatsApp Image 2026-03-15 at 21.29.42.jpeg'),
  },
  {
    slug: 'santunan-dan-paket-ramadan',
    title: 'Santunan dan Paket Ramadan',
    description: 'Santunan dan paket kebutuhan dibagikan kepada anak-anak dan keluarga penerima manfaat.',
    image: activityPhoto('WhatsApp Image 2026-03-16 at 20.15.55.jpeg'),
  },
  {
    slug: 'persiapan-distribusi-daging-qurban',
    title: 'Persiapan Distribusi Daging Qurban',
    description: 'Relawan bergotong royong menyiapkan daging qurban sebelum proses pembagian.',
    image: activityPhoto('WhatsApp Image 2026-05-27 at 17.18.11.jpeg'),
  },
  {
    slug: 'pembagian-daging-qurban',
    title: 'Pembagian Daging Qurban',
    description: 'Paket daging qurban dibagikan kepada masyarakat dalam kegiatan Idul Adha.',
    image: activityPhoto('WhatsApp Image 2026-05-28 at 19.53.40 (1).jpeg'),
  },
  {
    slug: 'berbagi-bersama-anak-anak',
    title: 'Berbagi Bersama Anak-anak',
    description: 'Kegiatan berbagi dan kebersamaan bersama anak-anak di lingkungan sekitar.',
    image: activityPhoto('WhatsApp Image 2026-05-29 at 20.00.03.jpeg'),
  },
  {
    slug: 'sedekah-mushaf-untuk-santri',
    title: 'Sedekah Mushaf Al-Qur’an untuk Santri',
    description: 'Mushaf Al-Qur’an disalurkan untuk mendukung kegiatan belajar para santri.',
    image: activityPhoto('WhatsApp Image 2026-08-07 at 10.24.26.jpeg'),
  },
  {
    slug: 'serah-terima-mushaf-al-quran',
    title: 'Serah Terima Mushaf Al-Qur’an',
    description: 'Mushaf diserahkan kepada penerima untuk digunakan dalam kegiatan belajar dan mengaji.',
    image: activityPhoto('WhatsApp Image 2026-08-07 at 10.24.48.jpeg'),
  },
  {
    slug: 'belajar-membaca-al-quran',
    title: 'Belajar Membaca Al-Qur’an',
    description: 'Para santri belajar membaca Al-Qur’an bersama dalam kegiatan pendidikan keagamaan.',
    image: activityPhoto('WhatsApp Image 2026-08-07 at 10.25.03.jpeg'),
  },
  {
    slug: 'penyaluran-mushaf-untuk-peserta-didik',
    title: 'Penyaluran Mushaf untuk Peserta Didik',
    description: 'Mushaf dibagikan kepada peserta didik agar dapat digunakan untuk belajar dan membaca.',
    image: activityPhoto('WhatsApp Image 2026-08-07 at 10.26.07.jpeg'),
  },
  {
    slug: 'berbagi-mushaf-al-quran',
    title: 'Berbagi Mushaf Al-Qur’an',
    description: 'Kegiatan berbagi mushaf untuk mendukung kebiasaan membaca dan mempelajari Al-Qur’an.',
    image: activityPhoto('WhatsApp Image 2026-08-07 at 10.26.12 (1).jpeg'),
  },
  {
    slug: 'layanan-air-bersih-untuk-warga',
    title: 'Layanan Air Bersih untuk Warga',
    description: 'Relawan membantu menyiapkan dan membagikan air bersih bagi warga di lingkungan sekitar.',
    image: activityPhoto('WhatsApp Image 2026-10-30 at 17.32.16 (1).jpeg'),
  },
  {
    slug: 'berbagi-air-bersih-bersama-masyarakat',
    title: 'Berbagi Air Bersih bersama Masyarakat',
    description: 'Warga dan relawan bekerja bersama dalam kegiatan berbagi air bersih.',
    image: activityPhoto('WhatsApp Image 2026-10-30 at 17.32.16 (2).jpeg'),
  },
]

export const featuredActivities = activities.slice(0, 6)
