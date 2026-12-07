export type SejarahTopicDomain =
  | 'konsep'
  | 'penelitian'
  | 'hindubuddha'
  | 'kerajaan_awal'
  | 'singasari_majapahit';

export interface SejarahQuestion {
  id: number;
  type: 'pg' | 'bs' | 'pgk';
  topic: SejarahTopicDomain;
  topicLabel: string;
  competency: string;
  cognitiveLevel: 'C2' | 'C3' | 'C4';
  indicator: string;
  chapterIndex: number;
  prompt: string;
  options: string[];
  correctAnswers: number[];
  explanation: string;
}

export const SEJARAH_META = {
  jenisSekolah: 'SMA / MA',
  mataPelajaran: 'Sejarah',
  kurikulum: 'Kurikulum Merdeka',
  kelasFase: 'X / E',
  alokasiWaktuMenit: 90,
  jumlahSoal: 40,
  bentukSoal: 'Pilihan Ganda 1–40 Sesuai Kisi-Kisi (Rabu, 25 November 2026)',
  tahunPelajaran: '2026 - 2027',
  tanggalDokumen: 'Rabu, 25 November 2026',
};

export const SEJARAH_TOPIC_LABELS: Record<SejarahTopicDomain, string> = {
  konsep: 'Konsep Sejarah, Ruang & Waktu',
  penelitian: 'Tahapan Penelitian Sejarah',
  hindubuddha: 'Teori & Pengaruh Hindu-Buddha',
  kerajaan_awal: 'Kutai, Tarumanegara, Sriwijaya & Mataram',
  singasari_majapahit: 'Singasari, Majapahit & Sengkala',
};

export const SEJARAH_QUESTIONS: SejarahQuestion[] = [
  {
    id: 1,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Pengertian sejarah sebagai ilmu',
    competency: 'Memahami pengertian sejarah sebagai ilmu',
    cognitiveLevel: 'C2',
    indicator: '1. Pengertian sejarah sebagai ilmu',
    chapterIndex: 0,
    prompt:
      'Pengertian sejarah sebagai ilmu pengetahuan adalah suatu kajian tentang peristiwa masa lampau manusia yang disusun secara...',
    options: [
      'Bebas berdasarkan imajinasi penulis untuk menghibur pembaca',
      'Sistematis menggunakan metode penelitian ilmiah berdasarkan bukti dan fakta objektif',
      'Turun-temurun secara lisan tanpa memerlukan pengujian sumber tertulis',
      'Acak sesuai kepentingan penguasa pada masa tertentu',
      'Fiktif dengan menekankan keindahan gaya bahasa sastra semata',
    ],
    correctAnswers: [1],
    explanation:
      'Sejarah sebagai ilmu berarti peristiwa masa lampau dikaji secara sistematis, objektif, dan rasional melalui metode penelitian sejarah serta didukung bukti nyata.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Ciri-ciri sejarah sebagai ilmu',
    competency: 'Mengidentifikasi ciri-ciri sejarah sebagai ilmu',
    cognitiveLevel: 'C2',
    indicator: '2. Ciri-ciri sejarah sebagai ilmu',
    chapterIndex: 0,
    prompt:
      'Berikut ini yang merupakan ciri-ciri utama sejarah sebagai ilmu adalah...',
    options: [
      'Bersifat fiktif, tidak membutuhkan bukti, dan subjektif sepenuhnya',
      'Bersifat empiris, memiliki objek, memiliki teori, dan memiliki metode',
      'Hanya membahas mitos, legenda, dan cerita rakyat setempat',
      'Dapat diulang kembali secara persis di dalam laboratorium',
      'Mengutamakan ramalan kejadian masa depan tanpa melihat masa lalu',
    ],
    correctAnswers: [1],
    explanation:
      'Empat ciri utama sejarah sebagai ilmu menurut Kuntowijoyo adalah bersifat empiris (berdasarkan pengalaman/bukti), memiliki objek (aktivitas manusia dalam waktu), memiliki teori, dan memiliki metode ilmiah.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Manusia sebagai unsur utama sejarah',
    competency: 'Memahami kedudukan manusia dalam peristiwa sejarah',
    cognitiveLevel: 'C2',
    indicator: '3. Manusia menjadi unsur utama dalam peristiwa sejarah',
    chapterIndex: 0,
    prompt:
      'Mengapa manusia menjadi unsur utama sekaligus sentral dalam setiap peristiwa sejarah?',
    options: [
      'Karena manusia dapat menciptakan ruang dan waktu secara fisik',
      'Karena sejarah mengisahkan tindakan, gagasan, dan interaksi manusia di masa lampau',
      'Karena peristiwa alam tanpa keterlibatan manusia selalu dicatat sebagai sejarah utama',
      'Karena hanya manusia yang mampu hidup di zaman prasejarah',
      'Karena semua benda peninggalan dibuat oleh alam tanpa campur tangan manusia',
    ],
    correctAnswers: [1],
    explanation:
      'Unsur sejarah terdiri atas manusia, ruang, dan waktu. Manusia menjadi unsur utama karena merekalah subjek pelaku yang menggerakkan, mengalami, dan menuliskan peristiwa sejarah.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Konsep ruang dalam sejarah',
    competency: 'Memahami pengertian konsep ruang dalam sejarah',
    cognitiveLevel: 'C2',
    indicator: '4. Pengertian konsep ruang dalam sejarah',
    chapterIndex: 0,
    prompt:
      'Konsep ruang (dimensi spasial) dalam kajian sejarah merujuk pada...',
    options: [
      'Lamanya durasi sebuah kerajaan berdiri dari awal hingga runtuh',
      'Tempat atau lokasi geografis terjadinya suatu peristiwa sejarah',
      'Urutan kronologis kejadian dari tahun ke tahun',
      'Perasaan atau emosi tokoh sejarah saat mengambil keputusan',
      'Tahapan penulisan laporan penelitian sejarah',
    ],
    correctAnswers: [1],
    explanation:
      'Konsep ruang menjelaskan di mana suatu peristiwa sejarah berlangsung (aspek lokasi/geografis), yang membantu membedakan peristiwa sejarah lokal, nasional, hingga global.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Konsep waktu dalam sejarah',
    competency: 'Menjelaskan konsep waktu dalam sejarah',
    cognitiveLevel: 'C2',
    indicator: '5. Menjelaskan konsep waktu dalam sejarah',
    chapterIndex: 0,
    prompt:
      'Dalam kajian sejarah, konsep waktu berperan penting karena menunjukkan...',
    options: [
      'Lokasi geografis sebuah prasasti ditemukan pertama kali',
      'Kesinambungan, perkembangan, pengulangan, dan perubahan peristiwa dari masa lalu, masa kini, ke masa depan',
      'Jumlah populasi penduduk di suatu negara pada satu hari saja',
      'Jenis material batu yang digunakan untuk membangun candi',
      'Latar belakang ekonomi penulis buku sejarah modern',
    ],
    correctAnswers: [1],
    explanation:
      'Konsep waktu (dimensi temporal) menandai kapan peristiwa terjadi serta memperlihatkan perkembangan, kesinambungan, pengulangan, dan perubahan dalam perjalanan hidup manusia.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Peran manusia dalam sejarah',
    competency: 'Membedakan peran manusia sebagai pelaku, saksi, dan penggerak sejarah',
    cognitiveLevel: 'C3',
    indicator: '6. Membedakan peran manusia sebagai pelaku, saksi, dan penggerak sejarah',
    chapterIndex: 0,
    prompt:
      'Soekarno dan Hatta membacakan teks Proklamasi Kemerdekaan Indonesia, sedangkan seorang wartawan hadir menyaksikan langsung upacara tersebut dari halaman Jalan Pegangsaan Timur 56. Peran yang tepat secara berturut-turut adalah...',
    options: [
      'Soekarno-Hatta sebagai saksi sejarah dan wartawan sebagai penggerak sejarah',
      'Soekarno-Hatta sebagai pelaku sekaligus penggerak sejarah, sedangkan wartawan sebagai saksi sejarah',
      'Soekarno-Hatta sebagai penonton dan wartawan sebagai pelaku utama',
      'Keduanya sama-sama hanya berperan sebagai peneliti sejarah',
      'Wartawan sebagai penggerak sejarah dan Soekarno-Hatta sebagai sumber sekunder',
    ],
    correctAnswers: [1],
    explanation:
      'Pelaku adalah orang yang terlibat langsung menjalankan peristiwa; penggerak adalah tokoh pemrakarsa yang mendorong perubahan besar; sedangkan saksi adalah orang yang melihat/mendengar langsung terjadinya peristiwa tanpa menjadi pemeran utama.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Pengertian berpikir diakronis',
    competency: 'Menjelaskan pengertian berpikir diakronis',
    cognitiveLevel: 'C2',
    indicator: '7. Menjelaskan pengertian berpikir diakronis (menyempit dalam ruang)',
    chapterIndex: 1,
    prompt:
      'Cara berpikir diakronis dalam mempelajari sejarah berarti menelusuri peristiwa secara...',
    options: [
      'Meluas dalam ruang dan menyempit dalam waktu',
      'Memanjang dalam waktu tetapi menyempit atau terbatas dalam ruang',
      'Melebar ke seluruh aspek sosial budaya pada satu detik tertentu',
      'Acak tanpa memperhatikan urutan tahun kejadian',
      'Hanya membandingkan struktur ekonomi antarbenua di tahun yang sama',
    ],
    correctAnswers: [1],
    explanation:
      'Diakronis (dia = melintas, chronos = waktu) berarti berpikir kronologis memanjang dalam dimensi waktu namun menyempit/terfokus pada satu lingkup ruang atau topik peristiwa.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Ciri-ciri berpikir diakronis',
    competency: 'Mengidentifikasi ciri-ciri berpikir diakronis',
    cognitiveLevel: 'C2',
    indicator: '8. Ciri-ciri berpikir diakronis (dari satu sudut pandang)',
    chapterIndex: 1,
    prompt:
      'Manakah pernyataan yang menggambarkan ciri-ciri berpikir diakronis sesuai kaidah penulisan sejarah?',
    options: [
      'Mengkaji suatu peristiwa dari berbagai sudut pandang ilmu sosial secara bersamaan',
      'Menekankan analisis struktur masyarakat tanpa memperhatikan urutan waktu',
      'Mengkaji peristiwa secara kronologis berurutan dalam waktu dan cenderung dari satu sudut pandang alur sejarah',
      'Bersifat statis dan berhenti pada satu momentum waktu tertentu',
      'Mengabaikan hubungan sebab akibat antarperiode waktu',
    ],
    correctAnswers: [2],
    explanation:
      'Ciri berpikir diakronis adalah bersifat vertikal/dinamis sepanjang waktu, disusun kronologis, menelusuri proses sebab-akibat antarwaktu, serta memandang satu rangkaian peristiwa dari satu sudut pandang alur waktu.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Pengertian berpikir sinkronik',
    competency: 'Menjelaskan pengertian berpikir sinkronik',
    cognitiveLevel: 'C2',
    indicator: '9. Pengertian berpikir sinkronik (meluas dalam ruang)',
    chapterIndex: 1,
    prompt:
      'Berpikir sinkronik dalam ilmu sejarah memiliki pengertian...',
    options: [
      'Menceritakan silsilah raja dari abad ke-4 hingga abad ke-15 secara berurutan',
      'Mengkaji peristiwa sejarah secara meluas dalam ruang namun terbatas atau menyempit dalam waktu',
      'Menyusun garis waktu kronologis perang kemerdekaan selama lima tahun',
      'Menghitung umur artefak menggunakan metode penanggalan karbon',
      'Mengumpulkan sumber tertulis dari berbagai arsip negara lain',
    ],
    correctAnswers: [1],
    explanation:
      'Sinkronis (syn = dengan, chronos = waktu) berarti meluas dalam ruang dan mendalam pada satu titik waktu tertentu tanpa menelusuri perjalanan waktu yang panjang.',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Ciri-ciri berpikir sinkronik',
    competency: 'Mengidentifikasi ciri-ciri berpikir sinkronik',
    cognitiveLevel: 'C2',
    indicator: '10. Ciri-ciri berpikir sinkronik (dari berbagai sudut pandang)',
    chapterIndex: 1,
    prompt:
      'Ciri khas pendekatan berpikir sinkronik ketika menganalisis peristiwa seperti krisis moneter tahun 1998 adalah...',
    options: [
      'Hanya mencatat tanggal kejadian dari bulan Januari sampai Mei tanpa analisis penyebab',
      'Mengkaji kondisi tersebut dari berbagai sudut pandang (ekonomi, politik, sosial, dan budaya) pada kurun waktu yang sama',
      'Menelusuri sejarah berdirinya kerajaan Majapahit hingga masa kolonial',
      'Membatasi pembahasan hanya pada biografi satu tokoh tunggal',
      'Menghindari penggunaan konsep ilmu sosial seperti sosiologi dan ekonomi',
    ],
    correctAnswers: [1],
    explanation:
      'Berpikir sinkronik bersifat horizontal, mendalam, dan melihat satu peristiwa pada kurun waktu tertentu dari berbagai sudut pandang multidisipliner (politik, ekonomi, sosial, budaya).',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'konsep',
    topicLabel: 'Perbedaan diakronis & sinkronik',
    competency: 'Membedakan berpikir diakronis dan sinkronik',
    cognitiveLevel: 'C3',
    indicator: '11. Perbedaan dari diakronis dan sinkronik',
    chapterIndex: 1,
    prompt:
      'Perbedaan paling mendasar antara cara berpikir diakronis dan sinkronik dalam sejarah terletak pada...',
    options: [
      'Diakronis hanya dipakai untuk sejarah Indonesia, sedangkan sinkronik khusus sejarah Eropa',
      'Diakronis memanjang dalam waktu & menyempit dalam ruang, sedangkan sinkronik meluas dalam ruang & menyempit dalam waktu',
      'Diakronis tidak memerlukan fakta sejarah, sedangkan sinkronik wajib memakai prasasti batu',
      'Diakronis menganalisis dari berbagai sudut pandang, sedangkan sinkronik menolak analisis sebab-akibat',
      'Diakronis membahas masa depan, sedangkan sinkronik membahas masa prasejarah saja',
    ],
    correctAnswers: [1],
    explanation:
      'Diakronis memanjang dalam dimensi waktu (kronologis, satu alur), sedangkan sinkronik meluas dalam dimensi ruang pada waktu tertentu (multiperspektif/ilmu sosial).',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'penelitian',
    topicLabel: 'Tahapan Heuristik',
    competency: 'Memahami tujuan tahapan heuristik dalam penelitian sejarah',
    cognitiveLevel: 'C2',
    indicator: '12. Tujuan tahapan Heuristik -> mengumpulkan',
    chapterIndex: 2,
    prompt:
      'Dalam metode penelitian sejarah, tujuan utama dari tahapan heuristik adalah...',
    options: [
      'Menuliskan laporan akhir hasil penelitian menjadi buku sejarah',
      'Mencari dan mengumpulkan berbagai sumber atau jejak sejarah yang relevan dengan topik penelitian',
      'Menafsirkan makna tersembunyi di balik fakta-fakta sejarah',
      'Menguji keaslian kertas dan tinta sebuah dokumen kuno',
      'Membandingkan dua cerita rakyat yang saling bertentangan',
    ],
    correctAnswers: [1],
    explanation:
      'Heuristik (dari bahasa Yunani heuriskein = menemukan) adalah langkah awal penelitian sejarah untuk mencari, menemukan, dan mengumpulkan sumber primer maupun sekunder.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'penelitian',
    topicLabel: 'Verifikasi / pengujian sumber sejarah',
    competency: 'Mengidentifikasi contoh kegiatan pengujian keaslian sumber sejarah',
    cognitiveLevel: 'C2',
    indicator: '13. Contoh kegiatan pengujian sumber sejarah -> proses menguji keaslian',
    chapterIndex: 2,
    prompt:
      'Seorang sejarawan memeriksa jenis kertas, tinta, gaya tulisan, dan cap stempel sebuah naskah perjanjian abad ke-19 sebelum menjadikannya bahan kajian. Kegiatan tersebut merupakan contoh tahapan...',
    options: [
      'Heuristik (pengumpulan sumber)',
      'Verifikasi atau kritik sumber untuk menguji keaslian dan kebenarannya',
      'Historiografi (penulisan karya sejarah)',
      'Pemilihan topik penelitian awal',
      'Periodisasi sejarah nasional',
    ],
    correctAnswers: [1],
    explanation:
      'Proses menguji keaslian fisik dan kredibilitas isi sumber setelah dikumpulkan merupakan tahap Verifikasi (kritik sumber).',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'penelitian',
    topicLabel: 'Tujuan kritik eksternal',
    competency: 'Memahami tujuan kritik eksternal',
    cognitiveLevel: 'C2',
    indicator: '14. Apa tujuan kritik eksternal -> menguji kebenaran dan keaslian sumber',
    chapterIndex: 2,
    prompt:
      'Tujuan dilakukannya kritik eksternal terhadap suatu sumber sejarah adalah untuk...',
    options: [
      'Menguji keaslian dan kebenaran unsur fisik luar sumber (bahan, tinta, aksara, usia dokumen)',
      'Menilai tingkat kejujuran dan sudut pandang penulis isi berita',
      'Mengelompokkan peristiwa ke dalam bab-bab buku sejarah',
      'Menentukan jumlah pembaca yang tertarik pada topik sejarah tersebut',
      'Menghubungkan fakta satu dengan fakta lain dalam sebuah narasi',
    ],
    correctAnswers: [0],
    explanation:
      'Kritik eksternal meneliti aspek luar/fisik sumber untuk memastikan sumber tersebut asli (otentik) dan bukan barang palsu atau tiruan.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'penelitian',
    topicLabel: 'Tujuan kritik internal',
    competency: 'Memahami tujuan kritik internal',
    cognitiveLevel: 'C2',
    indicator: '15. Tujuan kritik internal -> menguji kebenaran isi inti dalam sumber sejarah',
    chapterIndex: 2,
    prompt:
      'Berbeda dengan kritik eksternal, kritik internal dalam penelitian sejarah bertujuan untuk...',
    options: [
      'Mengukur berat dan ketebalan batu prasasti yang ditemukan',
      'Menguji kebenaran, kredibilitas, dan keakuratan isi atau inti informasi di dalam sumber sejarah',
      'Mencari lokasi arsip nasional tempat dokumen disimpan',
      'Menghitung biaya penerbitan buku hasil penelitian',
      'Menerjemahkan bahasa daerah ke bahasa asing secara bebas',
    ],
    correctAnswers: [1],
    explanation:
      'Kritik internal berfokus pada isi/konten sumber untuk menguji apakah kesaksian atau informasi di dalam sumber tersebut dapat dipercaya (kredibel).',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'penelitian',
    topicLabel: 'Langkah verifikasi keabsahan informasi',
    competency: 'Menjelaskan langkah verifikasi keabsahan informasi sejarah',
    cognitiveLevel: 'C3',
    indicator: '16. Langkah verifikasi untuk menguji keabsahan informasi sejarah (kritik eksternal & internal lalu dibandingkan dengan sumber lain)',
    chapterIndex: 2,
    prompt:
      'Langkah verifikasi paling tepat untuk menguji keabsahan suatu informasi sejarah sebelum menjadi fakta sejarah adalah...',
    options: [
      'Langsung menyalin isi sumber pertama ke dalam bab penutup tanpa diperiksa',
      'Melakukan kritik eksternal dan kritik internal, kemudian membandingkannya dengan sumber sejarah lain yang sejaman',
      'Memilih hanya sumber yang sesuai dengan pendapat pribadi peneliti',
      'Mengganti informasi yang sulit dipahami dengan cerita fiksi populer',
      'Membuang semua sumber tertulis dan hanya memakai satu sumber lisan',
    ],
    correctAnswers: [1],
    explanation:
      'Keabsahan fakta sejarah diuji lewat kritik eksternal (keaslian fisik) dan kritik internal (kredibilitas isi), lalu dilakukan koroborasi yaitu membandingkannya dengan sumber lain yang independen.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'penelitian',
    topicLabel: 'Tujuan historiografi',
    competency: 'Memahami tujuan tahapan historiografi',
    cognitiveLevel: 'C2',
    indicator: '17. Tujuan historiografi -> menyajikan hasil penelitian sejarah',
    chapterIndex: 2,
    prompt:
      'Tahapan akhir dalam metode penelitian sejarah adalah historiografi, yang memiliki tujuan utama untuk...',
    options: [
      'Mengumpulkan arsip foto dan rekaman suara di lapangan',
      'Menyajikan dan menuliskan hasil penelitian sejarah menjadi kisah sejarah yang kronologis, logis, dan mudah dipahami',
      'Menghancurkan dokumen yang tidak terpakai dalam penelitian',
      'Mengukur kadar keasaman kertas naskah kuno',
      'Mencari sponsor pendanaan sebelum pergi ke lokasi situs',
    ],
    correctAnswers: [1],
    explanation:
      'Historiografi adalah tahap penulisan sejarah untuk merekonstruksi dan menyajikan temuan fakta sejarah secara sistematis kepada publik.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'hindubuddha',
    topicLabel: 'Teori Brahmana',
    competency: 'Menjelaskan teori Brahmana masuknya Hindu-Buddha',
    cognitiveLevel: 'C2',
    indicator: '18. Bagaimana teori Brahmana menjelaskan masuknya Hindu-Buddha ke Nusantara',
    chapterIndex: 3,
    prompt:
      'Bagaimana Teori Brahmana (yang didukung J.C. van Leur) menjelaskan proses masuk dan berkembangnya agama Hindu di Nusantara?',
    options: [
      'Disebarkan oleh para prajurit India yang kalah perang dan menaklukkan kerajaan di Nusantara',
      'Disebarkan oleh kaum pendeta/Brahmana yang datang atas undangan penguasa lokal karena hanya Brahmana yang memahami kitab suci Weda dan aksara Pallawa-Sanskerta',
      'Dibawa oleh kaum buruh dan rakyat jelata yang mencari pekerjaan baru',
      'Disebarkan secara paksa oleh pedagang rempah-rempah di pelabuhan',
      'Dibawa langsung oleh masyarakat Nusantara yang berlayar menuntut ilmu di Cina',
    ],
    correctAnswers: [1],
    explanation:
      'Teori Brahmana menyatakan kaum pendeta (Brahmana) berperan utama karena penguasaan bahasa Sanskerta, huruf Pallawa, serta hak memimpin upacara keagamaan (seperti upacara Vratyastoma) atas undangan raja-raja Nusantara.',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'hindubuddha',
    topicLabel: 'Teori Ksatria',
    competency: 'Mengidentifikasi tokoh pendukung dan kelompok dalam Teori Ksatria',
    cognitiveLevel: 'C2',
    indicator: '19. Siapa tokoh pendukung Teori Ksatria -> prajurit',
    chapterIndex: 3,
    prompt:
      'Dalam Teori Ksatria (dikemukakan oleh C.C. Berg, F.D.K. Bosch, dan R.C. Majumdar), pihak yang disebut membawa pengaruh Hindu-Buddha ke Nusantara adalah...',
    options: [
      'Kaum pendeta dan pemuka agama istana',
      'Para prajurit, bangsawan, atau kesatria dari India yang melarikan diri akibat kekacauan perang maupun melakukan ekspansi',
      'Para pedagang kain dan rempah yang menetap di pesisir',
      'Golongan petani dan pekerja kasar (kaum bawah)',
      'Para pelajar pribumi yang pulang dari Universitas Nalanda',
    ],
    correctAnswers: [1],
    explanation:
      'Teori Ksatria menekankan peran golongan prajurit/bangsawan India yang datang ke Nusantara akibat konflik politik di India lalu mendirikan koloni atau menikahi putri penguasa lokal.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'hindubuddha',
    topicLabel: 'Tokoh Teori Waisya',
    competency: 'Mengidentifikasi tokoh pencetus Teori Waisya',
    cognitiveLevel: 'C2',
    indicator: '20. Tokoh dari teori Waisya -> Nicolaas Johannes Krom',
    chapterIndex: 3,
    prompt:
      'Tokoh sejarawan yang mencetuskan Teori Waisya—yang menyatakan bahwa agama Hindu-Buddha masuk ke Nusantara dibawa oleh kaum pedagang—adalah...',
    options: [
      'J.C. van Leur',
      'Nicolaas Johannes Krom (N.J. Krom)',
      'van Faber',
      'C.C. Berg',
      'J.L. Moens',
    ],
    correctAnswers: [1],
    explanation:
      'Nicolaas Johannes Krom (N.J. Krom) mengemukakan Teori Waisya: para pedagang India berinteraksi dan menikah dengan penduduk lokal di pelabuhan Nusantara sambil menunggu perubahan angin musim.',
  },
  {
    id: 21,
    type: 'pg',
    topic: 'hindubuddha',
    topicLabel: 'Teori Sudra',
    competency: 'Memahami inti Teori Sudra',
    cognitiveLevel: 'C2',
    indicator: '21. Teori Sudra -> para kaum rakyat kecil (bawah)',
    chapterIndex: 3,
    prompt:
      'Teori Sudra yang dikemukakan oleh van Faber berpendapat bahwa penyebaran kebudayaan Hindu di Nusantara dilakukan oleh...',
    options: [
      'Para raja dan panglima perang yang menang pertempuran',
      'Golongan rakyat kecil atau kaum bawah (pekerja kasar dan budak) dari India yang bermigrasi mencari kehidupan lebih baik',
      'Kaum Brahmana yang diundang ke upacara penobatan raja',
      'Saudagar kaya pemilik kapal dagang samudra',
      'Biksu senior dari Kerajaan Sriwijaya',
    ],
    correctAnswers: [1],
    explanation:
      'Teori Sudra menilai kaum rakyat kecil/golongan bawah (kasta Sudra) pergi meninggalkan India untuk memperbaiki nasib di Nusantara dan membaur dengan masyarakat setempat.',
  },
  {
    id: 22,
    type: 'pg',
    topic: 'hindubuddha',
    topicLabel: 'Gagasan Teori Arus Balik',
    competency: 'Memahami gagasan utama Teori Arus Balik',
    cognitiveLevel: 'C2',
    indicator: '22. Gagasan teori Arus Balik',
    chapterIndex: 3,
    prompt:
      'Gagasan utama dari Teori Arus Balik yang dikemukakan oleh F.D.K. Bosch adalah...',
    options: [
      'Bangsa Indonesia bersifat pasif dan hanya menerima budaya India tanpa seleksi',
      'Bangsa Indonesia berperan aktif belajar agama dan ilmu langsung ke India (seperti ke Nalanda), lalu kembali ke Nusantara untuk menyebarkannya',
      'Orang India dipaksa datang ke Nusantara oleh armada Majapahit',
      'Agama Buddha pertama kali lahir di Sumatra sebelum dibawa ke India',
      'Pedagang India pulang ke negaranya tanpa meninggalkan jejak budaya apa pun',
    ],
    correctAnswers: [1],
    explanation:
      'Teori Arus Balik menegaskan peran aktif masyarakat Nusantara (cendekiawan dan pelajar lokal) yang pergi belajar ke pusat pendidikan di India lalu pulang menyebarkan dan mengolah ajaran tersebut sesuai budaya lokal.',
  },
  {
    id: 23,
    type: 'pg',
    topic: 'hindubuddha',
    topicLabel: 'Perbedaan ke-4 teori Hindu-Buddha',
    competency: 'Membandingkan perbedaan keempat teori masuknya Hindu-Buddha',
    cognitiveLevel: 'C3',
    indicator: '23. Perbedaan dari ke-4 teori',
    chapterIndex: 3,
    prompt:
      'Perbedaan utama antara keempat teori masuknya Hindu-Buddha (Brahmana, Ksatria, Waisya, dan Sudra) terletak pada...',
    options: [
      'Negara asal kedatangan agama yang berbeda-beda antarbenua',
      'Golongan kasta atau pelaku sosial yang dianggap paling berperan menyebarkan ajaran dari India ke Nusantara',
      'Abad masuknya agama yang berselisih hingga seribu tahun',
      'Kitab suci yang diajarkan sama sekali bukan bagian dari agama Hindu',
      'Bentuk candi yang hanya dibangun oleh teori Sudra saja',
    ],
    correctAnswers: [1],
    explanation:
      'Keempat teori dibedakan berdasarkan aktor pembawanya: Brahmana (pendeta/cendekiawan), Ksatria (prajurit/bangsawan), Waisya (pedagang), dan Sudra (kaum rakyat kecil/pekerja).',
  },
  {
    id: 24,
    type: 'pg',
    topic: 'hindubuddha',
    topicLabel: 'Penyebab hubungan awal Indonesia dan India',
    competency: 'Mengidentifikasi faktor penyebab hubungan awal Indonesia dan India',
    cognitiveLevel: 'C2',
    indicator: '24. Penyebab hubungan awal Indonesia dan India',
    chapterIndex: 3,
    prompt:
      'Faktor utama yang menyebabkan terjalinnya hubungan awal antara masyarakat Nusantara (Indonesia) dan India pada abad-abad awal Masehi adalah...',
    options: [
      'Penaklukan militer kerajaan India terhadap seluruh pulau di Nusantara',
      'Aktivitas perdagangan maritim internasional yang memanfaatkan angin muson serta kekayaan komoditas rempah-rempah dan hasil hutan Nusantara',
      'Kesamaan bahasa daerah sejak zaman prasejarah',
      'Misi pencarian tambang batu bara oleh kerajaan Kutai di India',
      'Perjanjian batas wilayah laut modern antara India dan Majapahit',
    ],
    correctAnswers: [1],
    explanation:
      'Letak Nusantara yang strategis di jalur pelayaran antara India dan Tiongkok serta kekayaan komoditas perdagangan (kapur barus, kayu cendana, lada, emas) mendorong interaksi dagang awal yang membuka masuknya budaya India.',
  },
  {
    id: 25,
    type: 'pg',
    topic: 'hindubuddha',
    topicLabel: 'Bukti pengaruh Hindu-Buddha di bidang politik',
    competency: 'Mengidentifikasi bukti pengaruh Hindu-Buddha di bidang politik',
    cognitiveLevel: 'C2',
    indicator: '25. Bukti pengaruh Hindu-Buddha di bidang politik',
    chapterIndex: 4,
    prompt:
      'Bukti nyata pengaruh kebudayaan Hindu-Buddha dalam bidang politik dan pemerintahan di Indonesia adalah...',
    options: [
      'Digantikannya sistem pemilihan kepala suku (primus interpares) menjadi sistem kerajaan turun-temurun dengan konsep raja sebagai titisan dewa',
      'Berlakunya sistem pemilu multipartai di seluruh wilayah Nusantara',
      'Dihapusnya seluruh jabatan raja dan diganti dewan desa tanpa pemimpin',
      'Penggunaan sistem mata uang kertas modern dalam pajak kerajaan',
      'Pembuatan benteng beton bertulang di setiap pelabuhan',
    ],
    correctAnswers: [0],
    explanation:
      'Sebelum Hindu-Buddha, pemimpin dipilih secara primus interpares (yang paling cakap/kuat). Pengaruh India memperkenalkan sistem kerajaan (monarki dinasti turun-temurun) serta legitimasi raja sebagai dewaraja/titisan dewa.',
  },
  {
    id: 26,
    type: 'pg',
    topic: 'kerajaan_awal',
    topicLabel: 'Prasasti Ciaruteun Tarumanegara',
    competency: 'Mengetahui informasi penting dalam Prasasti Kerajaan Tarumanegara',
    cognitiveLevel: 'C2',
    indicator: '26. Informasi penting dalam prasasti Tarumanegara -> Prasasti Ciaruteun raja Purnawarman (telapak kaki dewa Wisnu)',
    chapterIndex: 4,
    prompt:
      'Informasi penting yang terdapat pada Prasasti Ciaruteun peninggalan Kerajaan Tarumanegara adalah...',
    options: [
      'Berisi Sumpah Palapa yang diucapkan oleh Mahapatih Gajah Mada',
      'Terdapat pahatan sepasang telapak kaki Raja Purnawarman yang diibaratkan sebagai telapak kaki Dewa Wisnu',
      'Menceritakan pembangunan tujuh buah yupa oleh Raja Mulawarman di Kalimantan',
      'Menyebutkan pembagian kerajaan menjadi Panjalu dan Janggala oleh Airlangga',
      'Berisi catatan ekspedisi laut menuju Semenanjung Malaya oleh Kertanegara',
    ],
    correctAnswers: [1],
    explanation:
      'Prasasti Ciaruteun (Bogor) ditulis dalam aksara Pallawa dan bahasa Sanskerta, memuat gambar sepasang telapak kaki Raja Purnawarman yang disamakan dengan telapak kaki Dewa Wisnu sebagai lambang penguasa yang melindungi rakyat.',
  },
  {
    id: 27,
    type: 'pg',
    topic: 'kerajaan_awal',
    topicLabel: 'Peninggalan Kerajaan Mataram Kuno',
    competency: 'Mengidentifikasi peninggalan Kerajaan Mataram Kuno',
    cognitiveLevel: 'C2',
    indicator: '27. Peninggalan kerajaan Mataram Kuno -> Candi Borobudur, Prambanan',
    chapterIndex: 4,
    prompt:
      'Pasangan peninggalan arsitektur monumental yang berasal dari masa Kerajaan Mataram Kuno (Wangsa Syailendra dan Sanjaya) adalah...',
    options: [
      'Candi Muara Takus dan Prasasti Kedukan Bukit',
      'Candi Borobudur dan Candi Prambanan',
      'Candi Singosari dan Gapura Bajang Ratu',
      'Prasasti Yupa dan Candi Brahu',
      'Candi Penataran dan Gapura Wringin Lawang',
    ],
    correctAnswers: [1],
    explanation:
      'Kerajaan Mataram Kuno mewariskan candi-candi megah di Jawa Tengah dan Yogyakarta, terutama Candi Borobudur (bercorak Buddha, Wangsa Syailendra) dan Candi Prambanan (bercorak Hindu, Wangsa Sanjaya).',
  },
  {
    id: 28,
    type: 'pg',
    topic: 'kerajaan_awal',
    topicLabel: 'Kerajaan bercorak Buddha di Indonesia',
    competency: 'Mengidentifikasi kerajaan bercorak Buddha di Indonesia',
    cognitiveLevel: 'C2',
    indicator: '28. Kerajaan yang bercorak Buddha di Indonesia -> Sriwijaya',
    chapterIndex: 4,
    prompt:
      'Kerajaan di Sumatra yang bercorak agama Buddha dan bahkan menjadi pusat pembelajaran agama Buddha bertaraf internasional di Asia Tenggara adalah...',
    options: [
      'Kerajaan Kutai Martadipura',
      'Kerajaan Tarumanegara',
      'Kerajaan Sriwijaya',
      'Kerajaan Majapahit',
      'Kerajaan Singasari',
    ],
    correctAnswers: [2],
    explanation:
      'Kerajaan Sriwijaya merupakan kerajaan bercorak Buddha Mahayana yang memiliki guru besar ternama seperti Sakyakirti dan Dharmapala, sebagaimana dicatat oleh musafir Tiongkok I-Tsing.',
  },
  {
    id: 29,
    type: 'pg',
    topic: 'kerajaan_awal',
    topicLabel: 'Kerajaan Hindu pertama di Indonesia',
    competency: 'Mengidentifikasi kerajaan Hindu pertama di Indonesia',
    cognitiveLevel: 'C2',
    indicator: '29. Kerajaan Hindu pertama -> Kutai',
    chapterIndex: 4,
    prompt:
      'Kerajaan bercorak Hindu tertua (pertama) di Indonesia yang dibuktikan dengan penemuan tujuh buah prasasti Yupa di tepi Sungai Mahakam, Kalimantan Timur, adalah...',
    options: [
      'Kerajaan Sriwijaya',
      'Kerajaan Tarumanegara',
      'Kerajaan Kutai',
      'Kerajaan Kalingga',
      'Kerajaan Mataram Kuno',
    ],
    correctAnswers: [2],
    explanation:
      'Kerajaan Kutai (sekitar abad ke-4 M) adalah kerajaan Hindu tertua di Nusantara, dengan raja terkenal Mulawarman yang tertulis pada tujuh buah Yupa.',
  },
  {
    id: 30,
    type: 'pg',
    topic: 'kerajaan_awal',
    topicLabel: 'Sriwijaya sebagai kerajaan maritim',
    competency: 'Menganalisis alasan Sriwijaya disebut sebagai kerajaan maritim',
    cognitiveLevel: 'C3',
    indicator: '30. Mengapa kerajaan Sriwijaya disebut kerajaan maritim -> karena lokasinya dekat pelayaran/lautan',
    chapterIndex: 4,
    prompt:
      'Mengapa Kerajaan Sriwijaya dijuluki sebagai kerajaan maritim terbesar pada masanya?',
    options: [
      'Karena seluruh wilayah kekuasaannya berada di dataran tinggi pegunungan pedalaman',
      'Karena letaknya strategis dekat jalur pelayaran internasional (Selat Malaka dan lautan), menguasai armada laut kuat, serta menggantungkan ekonomi pada perdagangan laut',
      'Karena masyarakat Sriwijaya hanya bekerja sebagai petani padi sawah irigasi',
      'Karena raja Sriwijaya melarang seluruh kapal dagang asing singgah di pelabuhannya',
      'Karena pusat pemerintahannya berada di kawasan gurun pasir',
    ],
    correctAnswers: [1],
    explanation:
      'Lokasi geografis Sriwijaya di dekat lautan dan jalur pelayaran Selat Malaka membuatnya mengontrol lalu lintas niaga laut India–Tiongkok dengan dukungan armada laut yang tangguh.',
  },
  {
    id: 31,
    type: 'pg',
    topic: 'kerajaan_awal',
    topicLabel: 'Peristiwa Pralaya',
    competency: 'Memahami makna Peristiwa Pralaya',
    cognitiveLevel: 'C2',
    indicator: '31. Peristiwa Pralaya -> kehancuran / malapetaka',
    chapterIndex: 4,
    prompt:
      'Dalam sejarah Kerajaan Medang di Jawa Timur pada tahun 1016 M, istilah "Peristiwa Pralaya" yang menimpa istana Raja Dharmawangsa Teguh memiliki arti...',
    options: [
      'Pesta perayaan panen raya tahunan kerajaan',
      'Kehancuran atau malapetaka besar yang meluluhlantakkan pusat kerajaan akibat serangan mendadak',
      'Upacara pengangkatan putra mahkota baru secara damai',
      'Ekspedisi pelayaran dagang menuju Pulau Kalimantan',
      'Pembangunan bendungan besar untuk mengairi sawah rakyat',
    ],
    correctAnswers: [1],
    explanation:
      'Pralaya berarti kehancuran atau malapetaka besar. Serangan Raja Wurawari pada saat pesta pernikahan putri Dharmawangsa Teguh menghancurkan istana Medang, sebelum akhirnya dibangun kembali oleh Airlangga.',
  },
  {
    id: 32,
    type: 'pg',
    topic: 'hindubuddha',
    topicLabel: 'Pengaruh sosial budaya India dalam sistem kasta',
    competency: 'Memahami pengaruh sosial budaya India dalam sistem kasta',
    cognitiveLevel: 'C2',
    indicator: '32. Pengaruh sosial budaya India di Indonesia dalam sistem kasta',
    chapterIndex: 4,
    prompt:
      'Pengaruh sosial budaya India dalam bentuk sistem kasta (Catur Warna) yang diperkenalkan di Indonesia membagi masyarakat menjadi empat golongan utama, yaitu...',
    options: [
      'Raja, Gubernur, Bupati, dan Kepala Desa',
      'Brahmana (pendeta), Ksatria (bangsawan/prajurit), Waisya (pedagang), dan Sudra (rakyat jelata/pekerja)',
      'Seniman, Nelayan, Pedagang, dan Pelaut',
      'Santri, Abangan, Priyayi, dan Saudagar',
      'Patih, Senopati, Adipati, dan Tumenggung',
    ],
    correctAnswers: [1],
    explanation:
      'Sistem kasta (Catur Warna) mengelompokkan masyarakat menurut fungsi sosial-keagamaan: Brahmana, Ksatria, Waisya, dan Sudra—meski penerapannya di Indonesia lebih luwes dibandingkan di India.',
  },
  {
    id: 33,
    type: 'pg',
    topic: 'kerajaan_awal',
    topicLabel: 'Pengarang Kitab Arjunawiwaha',
    competency: 'Mengidentifikasi pengarang kitab Arjunawiwaha',
    cognitiveLevel: 'C2',
    indicator: '33. Pengarang kitab Arjunawiwaha -> Mpu Kanwa',
    chapterIndex: 4,
    prompt:
      'Karya sastra kakawin terkenal berjudul "Arjunawiwaha" yang ditulis pada masa pemerintahan Raja Airlangga dikarang oleh...',
    options: [
      'Mpu Prapanca',
      'Mpu Tantular',
      'Mpu Kanwa',
      'Mpu Sedah',
      'Mpu Panuluh',
    ],
    correctAnswers: [2],
    explanation:
      'Kakawin Arjunawiwaha dikarang oleh Mpu Kanwa pada abad ke-11 sebagai kiasan perjalanan hidup dan perjuangan Raja Airlangga.',
  },
  {
    id: 34,
    type: 'pg',
    topic: 'singasari_majapahit',
    topicLabel: 'Gelar Ken Arok setelah menjadi raja',
    competency: 'Mengetahui gelar resmi Ken Arok setelah mendirikan Kerajaan Singasari',
    cognitiveLevel: 'C2',
    indicator: '34. Gelar Ken Arok setelah menjadi raja -> Sri Ranggah Rajasa Sang Amurwabhumi',
    chapterIndex: 5,
    prompt:
      'Setelah berhasil mengalahkan Kertajaya dari Kediri dan mendirikan Kerajaan Singasari pada tahun 1222 M, Ken Arok naik takhta dengan gelar resmi...',
    options: [
      'Sri Maharaja Kertanegara Wikrama Dharmatunggadewa',
      'Sri Ranggah Rajasa Sang Amurwabhumi',
      'Kertarajasa Jayawardhana',
      'Sri Rajasanagara Hayam Wuruk',
      'Sri Maharaja Balaputradewa',
    ],
    correctAnswers: [1],
    explanation:
      'Ken Arok bergelar Sri Ranggah Rajasa Sang Amurwabhumi dan menjadi cikal bakal Wangsa Rajasa yang kelak menurunkan raja-raja Singasari hingga Majapahit.',
  },
  {
    id: 35,
    type: 'pg',
    topic: 'kerajaan_awal',
    topicLabel: 'Unsur akulturasi Candi Borobudur',
    competency: 'Menganalisis unsur akulturasi budaya pada Candi Borobudur',
    cognitiveLevel: 'C3',
    indicator: '35. Unsur akulturasi budaya dalam Candi Borobudur -> bangunan bertingkat/punden berundak dengan ajaran dan seni Buddha',
    chapterIndex: 4,
    prompt:
      'Wujud akulturasi budaya lokal Nusantara dengan budaya India yang tampak jelas pada arsitektur Candi Borobudur adalah...',
    options: [
      'Atap limas dari kayu jati yang dipadukan dengan menara bergaya Eropa',
      'Struktur bangunan bertingkat seperti punden berundak (tradisi megalitikum Nusantara) yang dipadukan dengan stupa, relief, dan ajaran seni Buddha',
      'Bentuk kubah setengah lingkaran yang sepenuhnya tanpa tingkatan teras',
      'Gapura besi bergaya arsitektur Tiongkok tanpa relief cerita keagamaan',
      'Penggunaan menara masjid di keempat sudut halaman candi',
    ],
    correctAnswers: [1],
    explanation:
      'Candi Borobudur memadukan tradisi asli Indonesia berupa punden berundak (bangunan bertingkat untuk pemujaan) dengan konsep ajaran serta seni pahat/stupa agama Buddha Mahayana dari India.',
  },
  {
    id: 36,
    type: 'pg',
    topic: 'singasari_majapahit',
    topicLabel: 'Tujuan Sumpah Palapa',
    competency: 'Memahami tujuan Sumpah Palapa Gajah Mada',
    cognitiveLevel: 'C2',
    indicator: '36. Tujuan Sumpah Palapa -> tekad untuk menyatukan wilayah Nusantara di bawah pengaruh Majapahit',
    chapterIndex: 5,
    prompt:
      'Sumpah Palapa yang diikrarkan oleh Mahapatih Gajah Mada di hadapan Ratu Tribhuwana Tunggadewi bertujuan untuk...',
    options: [
      'Menutup seluruh pelabuhan Majapahit dari kapal dagang luar pulau Jawa',
      'Menyatakan tekad pantang menikmati kenikmatan duniawi sebelum berhasil menyatukan wilayah-wilayah Nusantara di bawah pengaruh Majapahit',
      'Membagi Kerajaan Majapahit menjadi dua wilayah kekuasaan yang terpisah',
      'Memindahkan ibu kota Majapahit dari Jawa Timur ke Kalimantan Barat',
      'Menghapus seluruh penggunaan bahasa Sanskerta di lingkungan istana',
    ],
    correctAnswers: [1],
    explanation:
      'Sumpah Palapa adalah tekad politik Gajah Mada untuk menyatukan wilayah Nusantara di bawah naungan/pengaruh Kerajaan Majapahit.',
  },
  {
    id: 37,
    type: 'pg',
    topic: 'singasari_majapahit',
    topicLabel: 'Pembagian kerajaan oleh Airlangga',
    competency: 'Menganalisis alasan Airlangga membagi kerajaan menjadi Panjalu dan Janggala',
    cognitiveLevel: 'C3',
    indicator: '37. Mengapa Airlangga membagi kerajaan menjadi Panjalu dan Janggala -> agar anaknya tidak saling iri dengki',
    chapterIndex: 5,
    prompt:
      'Menjelang turun takhta pada tahun 1041 M, Raja Airlangga membagi kerajaannya menjadi dua bagian (Panjalu/Kediri dan Janggala) dengan bantuan Mpu Bharada. Alasan utama pembagian tersebut adalah...',
    options: [
      'Karena wilayah kerajaan terlalu kecil sehingga harus dipersempit lagi',
      'Agar kedua putranya tidak saling iri dengki dan berperang saudara memperebutkan takhta kerajaan',
      'Karena mendapat perintah langsung dari Kerajaan Sriwijaya di Sumatra',
      'Untuk menyerahkan salah satu wilayah kepada pasukan Tiongkok secara gratis',
      'Karena kedua wilayah tersebut memiliki agama yang saling bermusuhan',
    ],
    correctAnswers: [1],
    explanation:
      'Putri mahkota Sanggramawijaya memilih menjadi pertapa (Dewi Kilisuci), sehingga demi mencegah rasa iri dengki dan perang saudara antara kedua putranya, Airlangga membagi kerajaan menjadi Panjalu dan Janggala.',
  },
  {
    id: 38,
    type: 'pg',
    topic: 'singasari_majapahit',
    topicLabel: 'Tujuan Ekspedisi Pamalayu',
    competency: 'Memahami tujuan Ekspedisi Pamalayu Kerajaan Singasari',
    cognitiveLevel: 'C2',
    indicator: '38. Tujuan Ekspedisi Pamalayu -> untuk memperkuat hubungan politik Singasari',
    chapterIndex: 5,
    prompt:
      'Pada masa pemerintahan Raja Kertanegara tahun 1275 M, Kerajaan Singasari mengirimkan Ekspedisi Pamalayu ke Sumatra dengan tujuan utama...',
    options: [
      'Menyerahkan seluruh wilayah Pulau Jawa kepada kerajaan di Sumatra',
      'Memperkuat hubungan politik dan persahabatan Singasari dengan kerajaan-kerajaan di Sumatra (Melayu) sekaligus membendung ancaman ekspansi Kekaisaran Mongol (Kubilai Khan)',
      'Mencari lokasi baru untuk memindahkan Candi Borobudur',
      'Melatih prajurit Singasari agar melupakan wilayah maritim',
      'Menghentikan seluruh perdagangan lada di kawasan Selat Malaka',
    ],
    correctAnswers: [1],
    explanation:
      'Ekspedisi Pamalayu dikirim Kertanegara untuk mempererat aliansi politik Singasari dengan Kerajaan Melayu (Dharmasraya) guna membendung pengaruh Kubilai Khan dari Dinasti Yuan.',
  },
  {
    id: 39,
    type: 'pg',
    topic: 'singasari_majapahit',
    topicLabel: 'Mengubah Candra Sengkala ke Tahun Masehi',
    competency: 'Menghitung konversi tahun Candra Sengkala (Saka) ke tahun Masehi',
    cognitiveLevel: 'C3',
    indicator: '39. Mengubah Candra Sengkala (Tahun Saka) menjadi tahun Masehi -> ditambah 78',
    chapterIndex: 5,
    prompt:
      'Sebuah prasasti atau kronogram Candra Sengkala mencantumkan angka Tahun Saka. Untuk mengubah tahun tersebut menjadi Tahun Masehi, perhitungan yang tepat adalah...',
    options: [
      'Dikurangi 78 tahun',
      'Ditambah 78 tahun',
      'Ditambah 100 tahun',
      'Dikali 2 lalu dikurangi 50 tahun',
      'Dikurangi 578 tahun',
    ],
    correctAnswers: [1],
    explanation:
      'Tahun 1 Saka dimulai pada tahun 78 Masehi. Oleh karena itu, untuk mengonversi angka Tahun Saka (Candra Sengkala) ke Tahun Masehi, rumusnya adalah: Tahun Saka + 78 = Tahun Masehi.',
  },
  {
    id: 40,
    type: 'pg',
    topic: 'kerajaan_awal',
    topicLabel: 'Kerajaan Buddha terbesar di Nusantara',
    competency: 'Mengidentifikasi kerajaan Buddha terbesar yang berpengaruh di Nusantara',
    cognitiveLevel: 'C2',
    indicator: '40. Kerajaan Buddha terbesar yang berpengaruh di Nusantara -> Sriwijaya',
    chapterIndex: 4,
    prompt:
      'Kerajaan bercorak Buddha terbesar yang memiliki pengaruh politik, maritim, serta keagamaan paling luas di Nusantara pada abad ke-7 hingga ke-11 M adalah...',
    options: [
      'Kerajaan Kutai',
      'Kerajaan Tarumanegara',
      'Kerajaan Sriwijaya',
      'Kerajaan Kediri',
      'Kerajaan Sunda Pajajaran',
    ],
    correctAnswers: [2],
    explanation:
      'Kerajaan Sriwijaya mencapai puncak kejayaan sebagai kerajaan Buddha terbesar dan pusat perdagangan maritim berpengaruh di Nusantara hingga Asia Tenggara.',
  },
];
