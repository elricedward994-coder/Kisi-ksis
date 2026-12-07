import { SejarahTopicDomain } from './sejarahData';

export interface SejarahMotionBeat {
  id: string;
  label: string;
  durationSec: number;
  narration: string;
  headline: string;
  highlightFormulaOrRule: string;
  keyTakeaways: string[];
}

export interface SejarahMotionChapter {
  id: string;
  index: number;
  title: string;
  shortTitle: string;
  topic: SejarahTopicDomain;
  accentColor: string;
  kisiNumbers: number[];
  summary: string;
  beats: SejarahMotionBeat[];
}

export const SEJARAH_CHAPTERS: SejarahMotionChapter[] = [
  {
    id: 'sej-konsep-dasar',
    index: 0,
    title: '01. Sejarah sebagai Ilmu, Manusia, Ruang & Waktu',
    shortTitle: 'Ilmu & Unsur',
    topic: 'konsep',
    accentColor: '#D97706',
    kisiNumbers: [1, 2, 3, 4, 5, 6],
    summary:
      'Memahami sejarah sebagai ilmu empiris yang bersandar pada unsur manusia (pelaku, saksi, penggerak), dimensi ruang, dan dimensi waktu.',
    beats: [
      {
        id: 'sej-beat-ilmu',
        label: 'Sejarah sebagai Ilmu',
        durationSec: 13,
        headline: 'Empat Ciri Utama Sejarah sebagai Ilmu',
        highlightFormulaOrRule: 'Empiris · Memiliki Objek · Memiliki Teori · Memiliki Metode',
        narration:
          'Sejarah sebagai ilmu mengkaji peristiwa masa lalu secara sistematis dan objektif berdasarkan bukti nyata. Empat cirinya adalah bersifat empiris, memiliki objek manusia dalam waktu, memiliki teori, dan menggunakan metode penelitian ilmiah.',
        keyTakeaways: [
          'Sejarah sebagai ilmu bersifat objektif, sistematis, dan berbasis fakta.',
          '4 Ciri: Empiris, Memiliki Objek, Memiliki Teori, Memiliki Metode.',
          'Tidak bersifat fiktif atau rekaan bebas tanpa bukti sejarah.',
        ],
      },
      {
        id: 'sej-beat-unsur',
        label: 'Manusia, Ruang & Waktu',
        durationSec: 15,
        headline: 'Tiga Unsur Pokok & Peran Manusia',
        highlightFormulaOrRule: 'Manusia (Pelaku · Saksi · Penggerak) + Ruang + Waktu',
        narration:
          'Manusia menjadi unsur utama dalam sejarah yang berperan sebagai pelaku, saksi, maupun penggerak peristiwa. Konsep ruang menunjukkan tempat terjadinya peristiwa, sedangkan konsep waktu menunjukkan urutan kronologis serta perubahan dari masa lalu ke masa depan.',
        keyTakeaways: [
          'Manusia = pelaku (terlibat), saksi (melihat langsung), penggerak (pendorong perubahan).',
          'Konsep Ruang = lokasi geografis terjadinya peristiwa sejarah.',
          'Konsep Waktu = kronologi, kesinambungan, perkembangan, dan perubahan.',
        ],
      },
    ],
  },
  {
    id: 'sej-diakronik-sinkronik',
    index: 1,
    title: '02. Berpikir Diakronis vs Berpikir Sinkronik',
    shortTitle: 'Diakronis & Sinkronik',
    topic: 'konsep',
    accentColor: '#0284C7',
    kisiNumbers: [7, 8, 9, 10, 11],
    summary:
      'Membandingkan cara berpikir diakronis (memanjang dalam waktu, menyempit dalam ruang) dan sinkronik (meluas dalam ruang, berbagai sudut pandang).',
    beats: [
      {
        id: 'sej-beat-diakronik-sinkronik',
        label: 'Sumbu Waktu vs Ruang',
        durationSec: 16,
        headline: 'Memanjang dalam Waktu vs Meluas dalam Ruang',
        highlightFormulaOrRule: 'Diakronis (Waktu Panjang · 1 Sudut) | Sinkronik (Ruang Luas · Multi Sudut)',
        narration:
          'Berpikir diakronis menelusuri peristiwa secara kronologis, memanjang dalam waktu tetapi menyempit dalam ruang dari satu sudut pandang. Sebaliknya, berpikir sinkronik meluas dalam ruang pada waktu tertentu dengan menganalisis peristiwa dari berbagai sudut pandang seperti ekonomi, politik, dan sosial.',
        keyTakeaways: [
          'Diakronis: memanjang dalam waktu, menyempit dalam ruang, kronologis dari 1 sudut pandang.',
          'Sinkronik: meluas dalam ruang, menyempit dalam waktu, dari berbagai sudut pandang.',
          'Keduanya saling melengkapi dalam penulisan sejarah modern.',
        ],
      },
    ],
  },
  {
    id: 'sej-penelitian',
    index: 2,
    title: '03. Tahapan Penelitian Sejarah & Historiografi',
    shortTitle: 'Metode Sejarah',
    topic: 'penelitian',
    accentColor: '#059669',
    kisiNumbers: [12, 13, 14, 15, 16, 17],
    summary:
      'Menguasai urutan kerja sejarawan: Heuristik, Verifikasi (Kritik Eksternal & Internal serta perbandingan sumber), dan Historiografi.',
    beats: [
      {
        id: 'sej-beat-heuristik-kritik',
        label: 'Heuristik & Kritik Sumber',
        durationSec: 16,
        headline: 'Mengumpulkan Sumber lalu Menguji Keabsahan',
        highlightFormulaOrRule: 'Heuristik (Kumpul) → Kritik Eksternal (Fisik) & Internal (Isi)',
        narration:
          'Tahap heuristik bertujuan mencari dan mengumpulkan sumber sejarah. Selanjutnya tahap verifikasi menguji keaslian sumber: kritik eksternal memeriksa keaslian fisik luar dokumen, kritik internal menguji kebenaran isi inti sumber, lalu hasilnya dibandingkan dengan sumber lain.',
        keyTakeaways: [
          'Heuristik = mengumpulkan jejak dan sumber sejarah yang relevan.',
          'Kritik Eksternal = menguji keaslian fisik/luar sumber (kertas, tinta, aksara).',
          'Kritik Internal = menguji kebenaran/kredibilitas isi inti sumber, lalu dibanding sumber lain.',
        ],
      },
      {
        id: 'sej-beat-historiografi',
        label: 'Historiografi',
        durationSec: 12,
        headline: 'Menyajikan Hasil Penelitian Sejarah',
        highlightFormulaOrRule: 'Interpretasi Fakta → Historiografi (Penulisan Kisah Sejarah)',
        narration:
          'Setelah sumber lolos kritik dan ditafsirkan, tahapan terakhir adalah historiografi. Tujuan historiografi adalah menuliskan serta menyajikan hasil penelitian sejarah menjadi karya yang runtut dan dapat dipertanggungjawabkan.',
        keyTakeaways: [
          'Historiografi adalah tahap akhir berupa penulisan sejarah.',
          'Tujuannya menyajikan hasil penelitian sejarah secara logis dan kronologis.',
        ],
      },
    ],
  },
  {
    id: 'sej-teori-hindu-buddha',
    index: 3,
    title: '04. Teori Masuknya Hindu-Buddha ke Nusantara',
    shortTitle: 'Teori Hindu-Buddha',
    topic: 'hindubuddha',
    accentColor: '#EA580C',
    kisiNumbers: [18, 19, 20, 21, 22, 23, 24],
    summary:
      'Menelaah pemicu hubungan dagang awal Indonesia-India serta perbedaan Teori Brahmana, Ksatria, Waisya (N.J. Krom), Sudra, dan Arus Balik.',
    beats: [
      {
        id: 'sej-beat-hubungan-awal',
        label: 'Jalur Dagang & 4+1 Teori',
        durationSec: 18,
        headline: 'Jalur Maritim India–Nusantara & Lima Teori',
        highlightFormulaOrRule: 'Brahmana · Ksatria · Waisya (N.J. Krom) · Sudra · Arus Balik',
        narration:
          'Hubungan awal Indonesia dan India dipicu perdagangan laut yang memanfaatkan angin muson. Ada lima teori penyebaran Hindu-Buddha: Teori Brahmana oleh kaum pendeta pemegang kitab Weda, Teori Ksatria oleh prajurit, Teori Waisya oleh N.J. Krom tentang pedagang, Teori Sudra oleh kaum rakyat kecil, dan Teori Arus Balik tentang peran aktif pelajar Nusantara.',
        keyTakeaways: [
          'Penyebab hubungan awal: jalur perdagangan maritim strategis & rempah-rempah.',
          'Brahmana (pendeta/Weda) · Ksatria (prajurit) · Waisya (N.J. Krom/pedagang) · Sudra (rakyat kecil).',
          'Arus Balik: bangsa Indonesia aktif belajar ke India lalu menyebarkannya kembali.',
        ],
      },
    ],
  },
  {
    id: 'sej-kerajaan-awal',
    index: 4,
    title: '05. Kutai, Tarumanegara, Sriwijaya & Mataram Kuno',
    shortTitle: 'Kerajaan Awal',
    topic: 'kerajaan_awal',
    accentColor: '#2563EB',
    kisiNumbers: [25, 26, 27, 28, 29, 30, 31, 32, 33, 35, 40],
    summary:
      'Menjelajahi jejak Kutai, Prasasti Ciaruteun Tarumanegara, kejayaan maritim Sriwijaya, Mataram Kuno (Borobudur & Prambanan), kasta, Pralaya, dan Arjunawiwaha.',
    beats: [
      {
        id: 'sej-beat-kutai-sriwijaya',
        label: 'Kutai, Tarumanegara & Sriwijaya',
        durationSec: 17,
        headline: 'Kerajaan Hindu Pertama hingga Maritim Buddha',
        highlightFormulaOrRule: 'Kutai (Hindu 1) · Tarumanegara (Wisnu) · Sriwijaya (Buddha Maritim)',
        narration:
          'Pengaruh India di bidang politik melahirkan sistem kerajaan turun-temurun dan sistem kasta. Kutai adalah kerajaan Hindu pertama, Prasasti Ciaruteun Tarumanegara bergambar telapak kaki Raja Purnawarman bak Dewa Wisnu, dan Sriwijaya menjadi kerajaan Buddha terbesar sekaligus kerajaan maritim karena letaknya dekat jalur pelayaran.',
        keyTakeaways: [
          'Kutai = kerajaan Hindu pertama; Sriwijaya = kerajaan Buddha terbesar & maritim (dekat jalur laut).',
          'Prasasti Ciaruteun Tarumanegara = telapak kaki Raja Purnawarman (Dewa Wisnu).',
          'Pengaruh politik: sistem kerajaan turun-temurun; Sosial-budaya: sistem kasta.',
        ],
      },
      {
        id: 'sej-beat-mataram-akulturasi',
        label: 'Mataram Kuno, Pralaya & Borobudur',
        durationSec: 17,
        headline: 'Punden Berundak, Arjunawiwaha & Pralaya',
        highlightFormulaOrRule: 'Borobudur & Prambanan · Mpu Kanwa (Arjunawiwaha) · Pralaya',
        narration:
          'Kerajaan Mataram Kuno mewariskan Candi Borobudur dan Candi Prambanan. Candi Borobudur mencerminkan akulturasi punden berundak bertingkat dengan ajaran seni Buddha. Sementara di Jawa Timur lahir karya sastra Arjunawiwaha oleh Mpu Kanwa, serta Peristiwa Pralaya yang bermakna kehancuran atau malapetaka kerajaan.',
        keyTakeaways: [
          'Mataram Kuno: Candi Borobudur & Candi Prambanan.',
          'Akulturasi Borobudur: punden berundak bertingkat + ajaran dan seni Buddha.',
          'Mpu Kanwa mengarang kitab Arjunawiwaha; Pralaya = kehancuran/malapetaka.',
        ],
      },
    ],
  },
  {
    id: 'sej-singasari-majapahit',
    index: 5,
    title: '06. Airlangga, Singasari, Majapahit & Candra Sengkala',
    shortTitle: 'Singasari–Majapahit',
    topic: 'singasari_majapahit',
    accentColor: '#7C3AED',
    kisiNumbers: [34, 36, 37, 38, 39],
    summary:
      'Memahami pembagian Panjalu–Janggala, gelar Ken Arok, Ekspedisi Pamalayu, Sumpah Palapa Majapahit, serta konversi Candra Sengkala (+78).',
    beats: [
      {
        id: 'sej-beat-dinasti-rajasa',
        label: 'Airlangga, Singasari & Majapahit',
        durationSec: 17,
        headline: 'Dari Panjalu-Janggala hingga Sumpah Palapa',
        highlightFormulaOrRule: 'Ken Arok = Sri Ranggah Rajasa · Pamalayu · Sumpah Palapa',
        narration:
          'Raja Airlangga membagi kerajaan menjadi Panjalu dan Janggala agar kedua anaknya tidak saling iri dengki. Pendiri Singasari, Ken Arok, bergelar Sri Ranggah Rajasa Sang Amurwabhumi, dan Kertanegara mengirim Ekspedisi Pamalayu untuk memperkuat hubungan politik Singasari. Di Majapahit, Sumpah Palapa mengikrarkan tekad menyatukan Nusantara.',
        keyTakeaways: [
          'Airlangga membagi Panjalu & Janggala agar anaknya tidak saling iri dengki.',
          'Ken Arok bergelar Sri Ranggah Rajasa Sang Amurwabhumi.',
          'Ekspedisi Pamalayu = memperkuat politik Singasari; Sumpah Palapa = satukan Nusantara di bawah Majapahit.',
        ],
      },
      {
        id: 'sej-beat-sengkala',
        label: 'Konversi Candra Sengkala',
        durationSec: 12,
        headline: 'Mengubah Tahun Saka menjadi Masehi',
        highlightFormulaOrRule: 'Tahun Saka (Candra Sengkala) + 78 = Tahun Masehi',
        narration:
          'Tahun Saka yang tertera dalam Candra Sengkala dimulai pada tahun 78 Masehi. Jadi untuk mengubah angka Tahun Saka menjadi Tahun Masehi, cukup tambahkan angka 78 pada tahun tersebut.',
        keyTakeaways: [
          'Rumus konversi: Tahun Saka + 78 = Tahun Masehi.',
          'Contoh: Candra Sengkala tahun 1200 Saka = 1200 + 78 = 1278 Masehi.',
        ],
      },
    ],
  },
];
