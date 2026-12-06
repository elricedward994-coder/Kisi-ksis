export type TopicDomain = 'kebugaran' | 'kesehatan' | 'atletik' | 'basket' | 'voli';
export type QuestionType = 'pg' | 'bs' | 'pgk';
export type CognitiveLevel = 'C2' | 'C3' | 'C4';

export interface KisiKisiMeta {
  jenisSekolah: string;
  mataPelajaran: string;
  kurikulum: string;
  kelasFase: string;
  alokasiWaktuMenit: number;
  jumlahSoal: number;
  bentukSoal: string;
  tahunPelajaran: string;
  tanggalDokumen: string;
  kepalaSekolah: string;
  nipKepalaSekolah: string;
  penulis: string;
  nipPenulis: string;
}

export interface ExamQuestion {
  id: number;
  type: QuestionType;
  topic: TopicDomain;
  topicLabel: string;
  competency: string;
  cognitiveLevel: CognitiveLevel;
  indicator: string;
  chapterIndex: number;
  prompt: string;
  visualAid?: 'chest_pass' | 'start_medium' | 'imt_formula';
  options: string[];
  correctAnswers: number[];
  explanation: string;
}

export const KISI_KISI_META: KisiKisiMeta = {
  jenisSekolah: 'SMA / MA',
  mataPelajaran: 'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)',
  kurikulum: 'Kurikulum Merdeka',
  kelasFase: 'X / E',
  alokasiWaktuMenit: 90,
  jumlahSoal: 40,
  bentukSoal: 'Pilihan Ganda 1-20, Benar/Salah 21-30, Pilihan Ganda Kompleks 31-40',
  tahunPelajaran: '2026 - 2027',
  tanggalDokumen: 'Garut, 18 November 2026',
  kepalaSekolah: 'Sopyan Nurjaman, M.Pd.',
  nipKepalaSekolah: '197808152002121005',
  penulis: 'Rama Hikmah Maulud, S. Pd.',
  nipPenulis: '198710302020121006',
};

export const TOPIC_LABELS: Record<TopicDomain, string> = {
  kebugaran: 'Kebugaran Jasmani & TKJI',
  kesehatan: 'Kesehatan, IMT & Gaya Hidup',
  atletik: 'Atletik',
  basket: 'Bola Basket & Invasi',
  voli: 'Bola Voli & Kerja Sama',
};

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 1,
    type: 'pg',
    topic: 'kebugaran',
    topicLabel: 'Kebugaran jasmani – Daya tahan jantung-paru',
    competency: 'Menganalisis komponen kebugaran jasmani berdasarkan daya tahan kerja jantung dan paru-paru atlet',
    cognitiveLevel: 'C4',
    indicator: 'Menentukan komponen kebugaran yang membedakan kemampuan atlet mempertahankan performa selama pertandingan',
    chapterIndex: 0,
    prompt:
      'Dua atlet sepak bola memiliki kecepatan lari dan teknik menggiring bola yang sama baiknya di babak pertama. Namun, pada 20 menit akhir babak kedua, atlet A masih mampu melakukan pressing secara konsisten sedangkan atlet B mengalami penurunan performa drastis dan napas tersengal. Komponen kebugaran jasmani utama yang membedakan kemampuan keduanya adalah...',
    options: [
      'Kelentukan sendi panggul dan punggung',
      'Daya tahan jantung dan paru-paru (kardiorespirasi)',
      'Keseimbangan statis saat berdiri satu kaki',
      'Kekuatan maksimal otot lengan',
      'Waktu reaksi sesaat setelah aba-aba',
    ],
    correctAnswers: [1],
    explanation:
      'Daya tahan jantung-paru (daya tahan kardiorespirasi / VO₂max) menentukan seberapa efisien sistem peredaran darah dan pernapasan menyuplai oksigen ke otot selama aktivitas berintensitas tinggi dan berdurasi lama.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – Indeks Massa Tubuh (IMT)',
    competency: 'Memahami karakteristik dan keterbatasan Indeks Massa Tubuh (IMT)',
    cognitiveLevel: 'C2',
    indicator: 'Mengidentifikasi alasan IMT perlu ditafsirkan dengan mempertimbangkan perbedaan komposisi tubuh',
    chapterIndex: 1,
    prompt:
      'Seorang atlet angkat besi memiliki nilai Indeks Massa Tubuh (IMT) sebesar 27,8 kg/m², tetapi persentase lemak tubuhnya sangat rendah dan fisiknya tampak kekar. Mengapa hasil pengukuran IMT perlu ditafsirkan dengan mempertimbangkan komposisi tubuh?',
    options: [
      'Karena IMT hanya berlaku bagi remaja berusia di bawah 15 tahun',
      'Karena rumus IMT mengukur lingkar pinggang dan panjang tungkai secara bersamaan',
      'Karena IMT hanya membandingkan berat badan total terhadap tinggi badan kuadrat tanpa membedakan massa otot dan lemak',
      'Karena alat ukur tinggi badan selalu menghasilkan kesalahan pembulatan yang besar',
      'Karena massa otot memiliki volume jauh lebih besar dibandingkan jaringan lemak',
    ],
    correctAnswers: [2],
    explanation:
      'Keterbatasan utama IMT adalah tidak membedakan antara berat yang berasal dari massa otot, massa tulang, dan massa lemak. Atlet berotot padat dapat tergolong gemuk/obesitas secara angka IMT meskipun kadar lemaknya rendah.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'kebugaran',
    topicLabel: 'Kebugaran jasmani – Daya tahan',
    competency: 'Memahami komponen kebugaran jasmani berupa daya tahan',
    cognitiveLevel: 'C2',
    indicator: 'Menentukan komponen kebugaran yang ditingkatkan melalui aktivitas lari santai atau bersepeda',
    chapterIndex: 0,
    prompt:
      'Aktivitas aerobik berdurasi 30–45 menit dengan intensitas sedang seperti lari santai (jogging) atau bersepeda jarak jauh secara rutin terutama bermanfaat untuk meningkatkan...',
    options: [
      'Daya ledak otot tungkai secara instan',
      'Daya tahan kardiovaskular dan pernapasan',
      'Kelincahan mengubah arah dalam waktu singkat',
      'Kecepatan reaksi terhadap rangsangan visual',
      'Ketepatan melempar sasaran diam',
    ],
    correctAnswers: [1],
    explanation:
      'Jogging dan bersepeda merupakan latihan aerobik ritmis yang melatih kerja jantung dan paru-paru memompa darah beroksigen dalam waktu lama sehingga meningkatkan daya tahan kardiorespirasi.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – Bahaya merokok',
    competency: 'Mengidentifikasi upaya pencegahan kebiasaan merokok pada remaja',
    cognitiveLevel: 'C3',
    indicator: 'Memilih kombinasi tindakan preventif agar remaja terhindar dari kebiasaan merokok',
    chapterIndex: 2,
    prompt:
      'Manakah kombinasi tindakan preventif paling efektif yang dapat diterapkan oleh remaja agar terhindar dari kebiasaan merokok di lingkungan pergaulan?',
    options: [
      'Mencoba rokok elektrik sebagai pengganti rokok tembakau agar terlihat modern',
      'Aktif mengikuti kegiatan olahraga sekolah, memilih pergaulan positif, dan berani menolak ajakan merokok secara asertif',
      'Menghindari semua kegiatan ekstrakurikuler dan mengurung diri di kamar setiap sore',
      'Mengonsumsi permen nikotin setiap kali melihat teman sebaya merokok',
      'Hanya merokok saat akhir pekan agar tidak ketergantungan secara fisik',
    ],
    correctAnswers: [1],
    explanation:
      'Pencegahan kebiasaan merokok pada remaja efektif dilakukan melalui penyaluran energi ke aktivitas positif (olahraga/ekstrakurikuler), lingkungan pertemanan sehat, serta kemampuan komunikasi asertif untuk menolak tekanan teman sebaya.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'atletik',
    topicLabel: 'Atletik – Sejarah dan tujuan',
    competency: 'Memahami tujuan aktivitas atletik pada masa manusia primitif',
    cognitiveLevel: 'C2',
    indicator: 'Menentukan tujuan utama aktivitas berlari, melompat, dan melempar pada masa primitif',
    chapterIndex: 3,
    prompt:
      'Pada masa manusia primitif (prasejarah), gerak dasar atletik seperti berlari cepat, melompati rintangan, dan melempar tombak dilakukan dengan tujuan utama untuk...',
    options: [
      'Memperebutkan medali dalam pesta olahraga antar suku',
      'Mengisi waktu luang setelah musim panen berakhir',
      'Bertahan hidup, berburu makanan, dan menyelamatkan diri dari ancaman binatang buas atau bahaya alam',
      'Memenuhi standar tes kebugaran jasmani di sekolah',
      'Menciptakan cabang olahraga baru untuk dipertandingkan secara profesional',
    ],
    correctAnswers: [2],
    explanation:
      'Sebelum menjadi olahraga terstruktur, gerak jalan, lari, lompat, dan lempar merupakan keterampilan bertahan hidup (survival) manusia purba untuk berburu serta menghindar dari predator maupun bahaya alam.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – Pencegahan penyalahgunaan narkotika',
    competency: 'Mengidentifikasi upaya pencegahan penyalahgunaan narkotika',
    cognitiveLevel: 'C3',
    indicator: 'Memilih perilaku positif untuk menghindari penyalahgunaan narkotika',
    chapterIndex: 2,
    prompt:
      'Ketika menghadapi tekanan belajar atau masalah pribadi, perilaku positif yang mencerminkan upaya pencegahan penyalahgunaan narkotika dan zat adiktif adalah...',
    options: [
      'Mencari obat penenang tanpa resep dokter dari kenalan di media sosial',
      'Mengelola stres melalui olahraga teratur, beribadah, dan berkonsultasi dengan orang tua atau guru BK',
      'Menarik diri dari keluarga dan mengikuti ajakan pesta tanpa pengawasan',
      'Menganggap penggunaan zat adiktif ringan aman selama hanya dicoba satu kali',
      'Mengganti waktu tidur malam dengan konsumsi stimulan berlebih',
    ],
    correctAnswers: [1],
    explanation:
      'Penyalahgunaan narkotika sering berawal dari pelarian terhadap stres dan pengaruh lingkungan. Manajemen stres sehat (olahraga, spiritualitas, dukungan keluarga/konselor) membentengi remaja dari ketergantungan zat terlarang.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'atletik',
    topicLabel: 'Atletik – Lari estafet',
    competency: 'Memahami nomor dan jarak lari estafet',
    cognitiveLevel: 'C2',
    indicator: 'Menentukan nama nomor estafet 400 meter dan jarak yang ditempuh setiap pelari',
    chapterIndex: 3,
    prompt:
      'Dalam perlombaan atletik nomor lari estafet dengan total jarak tempuh tim sejauh 400 meter, nama resmi nomor perlombaan dan jarak yang ditempuh masing-masing pelari secara berturut-turut adalah...',
    options: [
      'Estafet 4 × 50 meter dengan jarak 50 meter per pelari',
      'Estafet 4 × 100 meter dengan jarak 100 meter per pelari',
      'Estafet 4 × 200 meter dengan jarak 100 meter per pelari',
      'Estafet 4 × 400 meter dengan jarak 400 meter per pelari',
      'Estafet 2 × 200 meter dengan jarak 200 meter per pelari',
    ],
    correctAnswers: [1],
    explanation:
      'Nomor estafet 400 meter terdiri atas satu regu berisi 4 pelari (4 × 100 meter), di mana tiap pelari menempuh lintasan 100 meter sambil membawa dan menyerahkan tongkat estafet di zona pergantian (wissel).',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'atletik',
    topicLabel: 'Atletik – Nomor perlombaan',
    competency: 'Mengidentifikasi nomor-nomor dalam olahraga atletik',
    cognitiveLevel: 'C2',
    indicator: 'Memilih cabang nomor atletik berdasarkan jenis aktivitas jalan, lari, lompat, dan lempar',
    chapterIndex: 3,
    prompt:
      'Pasangan cabang nomor atletik yang tepat mewakili keempat kelompok gerak dasar atletik (jalan, lari, lompat, dan lempar) adalah...',
    options: [
      'Jalan santai, lari 100 meter, lompat tali, dan lempar bola basket',
      'Jalan cepat, lari estafet 4 × 100 meter, lompat jauh, dan lempar lembing',
      'Jalan mundur, lari maraton, loncat indah, dan tolak peluru',
      'Jalan cepat, renang estafet, lompat tinggi, dan lempar cakram',
      'Jalan santai, lari gawang, lompat jangkit, dan servis bola voli',
    ],
    correctAnswers: [1],
    explanation:
      'Atletik resmi terbagi menjadi empat rumpun: Jalan (jalan cepat), Lari (sprint, estafet, gawang, jarak menengah/jauh), Lompat (lompat jauh, tinggi, jangkit, galah), dan Lempar (lempar lembing, cakram, martil, tolak peluru).',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – Indeks Massa Tubuh (IMT)',
    competency: 'Menghitung dan mengklasifikasikan Indeks Massa Tubuh (IMT)',
    cognitiveLevel: 'C3',
    indicator: 'Menentukan kategori IMT berdasarkan data tinggi dan berat badan',
    chapterIndex: 1,
    prompt:
      'Seorang peserta didik kelas X memiliki berat badan 50 kg dan tinggi badan 170 cm (1,70 m). Berdasarkan perhitungan Indeks Massa Tubuh (IMT), status kategori berat badan peserta didik tersebut adalah...',
    options: [
      'Sangat Kurus / Kurus (IMT ≈ 17,30 kg/m²)',
      'Normal / Ideal (IMT ≈ 20,50 kg/m²)',
      'Kelebihan berat badan ringan (IMT ≈ 25,80 kg/m²)',
      'Obesitas tingkat I (IMT ≈ 29,41 kg/m²)',
      'Obesitas tingkat II (IMT ≈ 34,00 kg/m²)',
    ],
    correctAnswers: [0],
    explanation:
      'IMT = BB / TB² = 50 / (1,70 × 1,70) = 50 / 2,89 ≈ 17,30 kg/m². Nilai IMT di bawah 18,5 kg/m² termasuk kategori Kurus (kekurangan berat badan).',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'basket',
    topicLabel: 'Bola basket – Teknik passing',
    competency: 'Mengidentifikasi teknik passing dalam permainan bola basket',
    cognitiveLevel: 'C2',
    indicator: 'Menentukan nama teknik passing berdasarkan gambar gerakan',
    chapterIndex: 4,
    visualAid: 'chest_pass',
    prompt:
      'Perhatikan ilustrasi gerakan operan bola basket berikut: kedua tangan memegang bola di depan dada, siku sedikit terbuka, lalu bola didorong lurus ke depan sejajar dada penerima dengan akhiran lecutan pergelangan tangan. Teknik passing yang ditunjukkan adalah...',
    options: [
      'Bounce pass (operan pantul)',
      'Overhead pass (operan di atas kepala)',
      'Chest pass (operan setinggi dada)',
      'Baseball pass (operan jarak jauh satu tangan)',
      'Hook pass (operan kaitan samping)',
    ],
    correctAnswers: [2],
    explanation:
      'Chest pass dilakukan dengan mendorong bola lurus dari depan dada menuju dada rekan satu tim tanpa memantul ke lantai terlebih dahulu. Teknik ini cepat dan akurat untuk jarak pendek hingga menengah.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – IMT dan risiko obesitas',
    competency: 'Memahami dampak obesitas terhadap kesehatan',
    cognitiveLevel: 'C2',
    indicator: 'Menentukan risiko penyakit yang mungkin terjadi pada individu dengan IMT sangat tinggi',
    chapterIndex: 1,
    prompt:
      'Individu dengan nilai IMT sangat tinggi (obesitas) dalam jangka panjang memiliki peningkatan risiko terhadap penyakit tidak menular serius, yaitu...',
    options: [
      'Rabun jauh, sariawan, dan radang telinga',
      'Diabetes melitus tipe 2, hipertensi, dan penyakit jantung koroner',
      'Tifus, demam berdarah, dan cacar air',
      'Buta warna, anemia defisiensi besi, dan karies gigi',
      'Malaria, tuberkulosis, dan campak',
    ],
    correctAnswers: [1],
    explanation:
      'Penumpukan lemak viseral pada penderita obesitas memicu resistensi insulin dan penyempitan pembuluh darah sehingga meningkatkan risiko diabetes melitus tipe 2, hipertensi, stroke, dan penyakit jantung koroner.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'atletik',
    topicLabel: 'Atletik – Teknik start jongkok',
    competency: 'Memahami teknik start jongkok pada lari jarak pendek',
    cognitiveLevel: 'C2',
    indicator: 'Mengidentifikasi jenis start berdasarkan posisi awal pelari',
    chapterIndex: 3,
    visualAid: 'start_medium',
    prompt:
      'Perhatikan diagram posisi kaki pada start jongkok berikut: saat aba-aba "Bersedia", lutut kaki belakang diletakkan sejajar dengan lekukan/ujung jari kaki depan dengan jarak antar kaki sekitar satu kepal (15–30 cm). Jenis start jongkok tersebut adalah...',
    options: [
      'Start pendek (Bunch / Short start)',
      'Start menengah (Medium start)',
      'Start panjang (Long start)',
      'Start berdiri (Standing start)',
      'Start melayang (Flying start)',
    ],
    correctAnswers: [1],
    explanation:
      'Pada start menengah (medium start), posisi lutut kaki belakang saat jongkok sejajar dengan ujung atau lekukan telapak kaki depan. Pada short start ujung kaki belakang lebih dekat ke tumit depan, sedangkan pada long start lutut kaki belakang berada lebih jauh di belakang tumit kaki depan.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'voli',
    topicLabel: 'Bola voli – Servis bawah',
    competency: 'Menganalisis kesalahan teknik servis bawah bola voli',
    cognitiveLevel: 'C3',
    indicator: 'Menentukan kesalahan utama yang menyebabkan bola tidak melewati net saat servis bawah',
    chapterIndex: 5,
    prompt:
      'Saat melakukan servis bawah bola voli, bola sering kali membentur bagian tengah atau bawah net dan gagal menyeberang ke lapangan lawan. Kesalahan teknik utama yang paling sering menyebabkan kegagalan tersebut adalah...',
    options: [
      'Lambungan bola terlalu rendah dan ayunan lengan pemukul terlalu mendatar sehingga tidak menghasilkan sudut elevasi ke atas',
      'Pandangan mata terlalu fokus memperhatikan posisi pemain lawan di area belakang',
      'Kedua kaki berdiri di belakang garis akhir lapangan dengan posisi melangkah',
      'Perkenaan bola tepat mengenai pangkal telapak tangan yang dikepalkan rapat',
      'Lutut kaki depan ditekuk ringan untuk menjaga keseimbangan tubuh',
    ],
    correctAnswers: [0],
    explanation:
      'Agar bola melambung melewati net, lambungan bola harus cukup ideal di depan badan (setinggi pinggang-dada) dan ayunan lengan dari belakang bawah menuju depan atas membentuk lintasan parabola, bukan mendatar atau terlalu lambat.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – Indeks Massa Tubuh (IMT)',
    competency: 'Menghitung dan mengklasifikasikan Indeks Massa Tubuh (IMT)',
    cognitiveLevel: 'C3',
    indicator: 'Menentukan kategori IMT berdasarkan data tinggi dan berat badan',
    chapterIndex: 1,
    prompt:
      'Seorang siswa memiliki berat badan 80 kg dengan tinggi badan 160 cm (1,60 m). Setelah dihitung menggunakan rumus IMT, klasifikasi status gizi siswa tersebut masuk ke dalam kategori...',
    options: [
      'Kurus (IMT = 17,50 kg/m²)',
      'Normal (IMT = 22,25 kg/m²)',
      'Batas normal atas (IMT = 24,50 kg/m²)',
      'Gemuk ringan (IMT = 25,40 kg/m²)',
      'Obesitas (IMT = 31,25 kg/m²)',
    ],
    correctAnswers: [4],
    explanation:
      'IMT = 80 / (1,60 × 1,60) = 80 / 2,56 = 31,25 kg/m². Angka ≥ 30,0 kg/m² (maupun ≥ 27,0 menurut Kemenkes RI) tergolong kategori Obesitas.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'basket',
    topicLabel: 'Bola basket – Dribbling',
    competency: 'Menganalisis dan memperbaiki teknik dribbling bola basket',
    cognitiveLevel: 'C3',
    indicator: 'Menentukan perbaikan gerak menggiring bola agar pemain tetap dapat mengamati situasi permainan',
    chapterIndex: 4,
    prompt:
      'Seorang pemain bola basket sering kehilangan bola saat melakukan dribble karena ia terus menunduk melihat bola sehingga tidak melihat rekan yang bebas maupun lawan yang menghadang. Perbaikan teknik yang paling tepat adalah...',
    options: [
      'Memukul bola dengan telapak tangan terbuka selebar mungkin sambil berlari kencang',
      'Memantulkan bola dengan ujung jari setinggi pinggang dan mengarahkan pandangan ke depan untuk membaca posisi lapangan',
      'Menggiring bola setinggi bahu agar lawan kesulitan merebut dari bawah',
      'Menggunakan kedua tangan secara bergantian dalam satu gerakan pantulan bersamaan',
      'Berhenti total setiap dua langkah sambil memeluk bola sebelum memantulkannya lagi',
    ],
    correctAnswers: [1],
    explanation:
      'Dribbling yang baik menggunakan dorongan jari-jari dan pergelangan tangan (bukan menampar dengan telapak), pantulan stabil setinggi pinggang, serta kepala tegak memandang ke depan agar visi permainan tetap terjaga.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'basket',
    topicLabel: 'Bola basket – Shooting',
    competency: 'Menganalisis teknik shooting dalam permainan bola basket',
    cognitiveLevel: 'C3',
    indicator: 'Menentukan aspek teknik yang perlu diperbaiki ketika tembakan tidak tepat sasaran',
    chapterIndex: 4,
    prompt:
      'Ketika melakukan tembakan (shooting) ke arah ring basket, arah bola milik Andi selalu melenceng ke samping dan pantulannya keras tanpa putaran balik (backspin). Aspek teknik yang perlu segera diperbaiki adalah...',
    options: [
      'Melompat mundur sejauh mungkin sebelum melepaskan bola dari tangan',
      'Meluruskan arah siku tangan penembak sejajar ring, memfokuskan pandangan ke target, serta melakukan lecutan pergelangan tangan (follow-through)',
      'Menembak menggunakan kedua tangan dari bawah pinggang agar tenaga lebih besar',
      'Menutup mata sesaat setelah bola lepas untuk menjaga konsentrasi suara',
      'Mendorong bola datar lurus seperti gerakan chest pass ke papan pantul',
    ],
    correctAnswers: [1],
    explanation:
      'Prinsip shooting yang akurat dikenal dengan konsep BEEF (Balance, Eyes, Elbow, Follow-through). Siku harus mengarah lurus ke ring dan jari melakukan lecutan pergelangan ke bawah (follow-through) agar tercipta lengkungan parabola dan backspin yang lembut.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'kebugaran',
    topicLabel: 'Kebugaran jasmani – Kecepatan',
    competency: 'Menentukan bentuk latihan untuk meningkatkan kecepatan lari',
    cognitiveLevel: 'C3',
    indicator: 'Memilih latihan yang tepat untuk meningkatkan kecepatan lari jarak pendek',
    chapterIndex: 0,
    prompt:
      'Seorang pelari jarak pendek (sprinter 100 meter) ingin meningkatkan kecepatan maksimal dan akselerasi awalnya. Bentuk program latihan yang paling tepat dipilih adalah...',
    options: [
      'Jogging santai mengelilingi lapangan selama 60 menit tanpa variasi kecepatan',
      'Latihan interval lari cepat jarak 30–60 meter (sprint berulang) dengan waktu istirahat pemulihan penuh',
      'Duduk melakukan peregangan statis selama 30 menit setiap hari',
      'Berjalan santai membawa beban berat sejauh 5 kilometer',
      'Senam irama berintensitas ringan tanpa fase lari cepat',
    ],
    correctAnswers: [1],
    explanation:
      'Kecepatan lari jarak pendek membutuhkan kontraksi serabut otot cepat (fast-twitch) dan frekuensi langkah maksimal, sehingga dilatih melalui lari akselerasi dan interval sprint jarak pendek (30–60 m) berintensitas maksimal.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'voli',
    topicLabel: 'Bola voli – Passing bawah',
    competency: 'Menganalisis kesalahan dan perbaikan teknik passing bawah bola voli',
    cognitiveLevel: 'C3',
    indicator: 'Menentukan perbaikan posisi lutut dan kontrol lengan saat melakukan passing bawah',
    chapterIndex: 5,
    prompt:
      'Saat menerima servis lawan dengan passing bawah, bola sering memantul liar ke belakang karena siku tangan pemain menekuk saat perkenaan dan kedua kaki berdiri kaku lurus. Perbaikan teknik yang benar adalah...',
    options: [
      'Meluruskan dan merapatkan kedua lengan di depan badan sambil menekuk kedua lutut agar tubuh mengeper saat menyongsong bola',
      'Menekuk kedua siku setinggi dada sambil meluruskan kaki agar ayunan lebih kaku',
      'Membuka jarak antar lengan selebar bahu dan memukul bola dengan kepalan tangan secara keras',
      'Mengayunkan kedua lengan lurus sampai melewati atas kepala secara cepat',
      'Mencondongkan badan ke belakang dengan kedua lutut terkunci rapat',
    ],
    correctAnswers: [0],
    explanation:
      'Pada passing bawah bola voli, kedua lengan harus lurus dan rapat membentuk bidang pantul datar di lengan bawah (proksimal pergelangan), sementara kedua lutut ditekuk rendah untuk menghasilkan dorongan mengeper yang terkontrol.',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'voli',
    topicLabel: 'Bola voli – Kerja sama tim',
    competency: 'Memahami pentingnya kerja sama dan komunikasi dalam permainan bola voli',
    cognitiveLevel: 'C3',
    indicator: 'Menentukan aspek kerja sama tim yang perlu ditingkatkan berdasarkan permasalahan permainan',
    chapterIndex: 5,
    prompt:
      'Dalam pertandingan bola voli, dua pemain satu tim saling bertabrakan ketika mengejar bola di tengah lapangan, bahkan di lain momen bola dibiarkan jatuh karena masing-masing mengira rekannya yang akan mengambil. Aspek kerja sama tim yang paling mendesak untuk ditingkatkan adalah...',
    options: [
      'Menambah tinggi lompatan vertikal masing-masing pemain secara individual',
      'Komunikasi verbal/isyarat memanggil bola secara jelas serta pembagian tanggung jawab area (cover)',
      'Mengubah ukuran lapangan dan tinggi net selama latihan berlangsung',
      'Membatasi jumlah operan maksimal hanya satu kali sebelum diseberangkan',
      'Melakukan servis keras tanpa memperhatikan posisi rekan setim',
    ],
    correctAnswers: [1],
    explanation:
      'Tabrakan antar pemain dan bola jatuh tanpa pengambil terjadi akibat minimnya komunikasi aktif ("Saya!" / "Out!") serta kurang jelasnya pembagian zona tanggung jawab saat bertahan.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'basket',
    topicLabel: 'Permainan bola besar – Permainan invasi dan net',
    competency: 'Membedakan karakteristik permainan invasi dan permainan net',
    cognitiveLevel: 'C2',
    indicator: 'Menentukan perbedaan tujuan permainan invasi dan permainan net',
    chapterIndex: 4,
    prompt:
      'Perbedaan mendasar antara tujuan permainan invasi (seperti bola basket dan sepak bola) dengan permainan net (seperti bola voli dan bulu tangkis) terletak pada...',
    options: [
      'Permainan invasi melarang kerja sama tim, sedangkan permainan net wajib dilakukan beregu',
      'Permainan invasi bertujuan memasuki area pertahanan lawan untuk mencetak angka ke sasaran (ring/gawang), sedangkan permainan net bertujuan menyeberangkan bola melewati net agar jatuh dan tidak dapat dikembalikan lawan',
      'Permainan invasi selalu dimainkan di lapangan berpasir, sedangkan permainan net selalu di dalam ruangan',
      'Permainan invasi tidak menggunakan bola, sedangkan permainan net selalu memakai raket',
      'Permainan invasi tidak memiliki batas waktu dan skor, sedangkan permainan net memiliki batasan kuarter',
    ],
    correctAnswers: [1],
    explanation:
      'Dalam permainan invasi, pemain berbagi ruang yang sama dengan lawan dan menerobos area pertahanan untuk mencetak gol/poin. Dalam permainan net, kedua tim dipisahkan oleh net sehingga tidak terjadi kontak fisik langsung perebutan ruang.',
  },

  // ================== BENAR / SALAH (21-30) ==================
  {
    id: 21,
    type: 'bs',
    topic: 'basket',
    topicLabel: 'Bola basket – Peraturan permainan',
    competency: 'Memahami aturan dasar permainan bola basket',
    cognitiveLevel: 'C2',
    indicator: 'Menilai kesesuaian pernyataan tentang jumlah pemain, teknik dasar, dan pelanggaran dalam bola basket',
    chapterIndex: 4,
    prompt:
      'Tentukan apakah pernyataan berikut Benar atau Salah: Dalam permainan bola basket resmi, setiap regu menurunkan 5 pemain di lapangan, menggunakan teknik dasar seperti passing, dribbling, serta shooting, dan membawa bola melangkah melebihi ketentuan tanpa memantulkannya dianggap sebagai pelanggaran traveling.',
    options: ['Benar', 'Salah'],
    correctAnswers: [0],
    explanation:
      'Pernyataan tersebut BENAR. Satu tim bola basket di lapangan berjumlah 5 pemain, teknik utamanya meliputi passing-dribbling-shooting, dan melangkah membawa bola tanpa mendribble adalah pelanggaran traveling.',
  },
  {
    id: 22,
    type: 'bs',
    topic: 'atletik',
    topicLabel: 'Atletik – Nomor dan teknik dasar',
    competency: 'Memahami nomor dan teknik dasar dalam cabang olahraga atletik',
    cognitiveLevel: 'C2',
    indicator: 'Menilai kesesuaian pernyataan tentang start lari jarak pendek, tujuan lompat jauh, dan nomor atletik',
    chapterIndex: 3,
    prompt:
      'Tentukan apakah pernyataan berikut Benar atau Salah: Dalam cabang olahraga atletik, pelari jarak pendek (100 meter) wajib menggunakan teknik start berdiri, sedangkan nomor lompat jauh bertujuan utama melompat setinggi mungkin ke atas vertikal.',
    options: ['Benar', 'Salah'],
    correctAnswers: [1],
    explanation:
      'Pernyataan tersebut SALAH. Lari jarak pendek (100 m, 200 m, 400 m) menggunakan start jongkok (bukan start berdiri), dan tujuan utama lompat jauh adalah mencapai jarak lompatan horizontal sejauh-jauhnya ke bak pasir.',
  },
  {
    id: 23,
    type: 'bs',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – Bahaya rokok dan nikotin',
    competency: 'Memahami bahaya rokok terhadap pertumbuhan dan perkembangan remaja',
    cognitiveLevel: 'C2',
    indicator: 'Menilai kesesuaian pernyataan tentang pengaruh nikotin dan zat beracun rokok terhadap remaja',
    chapterIndex: 2,
    prompt:
      'Tentukan apakah pernyataan berikut Benar atau Salah: Kandungan nikotin pada rokok bersifat adiktif dan mengganggu perkembangan otak remaja, sementara tar serta karbon monoksida merusak jaringan paru-paru dan menghambat pengikatan oksigen dalam darah.',
    options: ['Benar', 'Salah'],
    correctAnswers: [0],
    explanation:
      'Pernyataan tersebut BENAR. Nikotin memicu kecanduan dan mengganggu konsentrasi/perkembangan otak yang masih tumbuh pada remaja, tar bersifat karsinogenik, dan karbon monoksida mengikat hemoglobin jauh lebih kuat daripada oksigen.',
  },
  {
    id: 24,
    type: 'bs',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – 7 Kebiasaan Anak Indonesia Hebat',
    competency: 'Memahami Gerakan 7 Kebiasaan Anak Indonesia Hebat',
    cognitiveLevel: 'C2',
    indicator: 'Menilai kesesuaian pernyataan tentang pembiasaan perilaku positif dan peran keluarga serta sekolah',
    chapterIndex: 2,
    prompt:
      'Tentukan apakah pernyataan berikut Benar atau Salah: Gerakan 7 Kebiasaan Anak Indonesia Hebat (bangun pagi, beribadah, berolahraga, makan sehat dan bergizi, gemar belajar, bermasyarakat, dan tidur cepat) membutuhkan pembiasaan konsisten dengan dukungan peran aktif keluarga dan sekolah.',
    options: ['Benar', 'Salah'],
    correctAnswers: [0],
    explanation:
      'Pernyataan tersebut BENAR. Keberhasilan tujuh kebiasaan positif tersebut memerlukan sinergi keteladanan dan pembiasaan antara rumah (keluarga), sekolah, dan lingkungan masyarakat.',
  },
  {
    id: 25,
    type: 'bs',
    topic: 'kebugaran',
    topicLabel: 'Kebugaran jasmani – Konsep dan komponen',
    competency: 'Memahami pengertian dan komponen kebugaran jasmani',
    cognitiveLevel: 'C2',
    indicator: 'Menilai kesesuaian pernyataan tentang manfaat serta komponen kebugaran jasmani',
    chapterIndex: 0,
    prompt:
      'Tentukan apakah pernyataan berikut Benar atau Salah: Kebugaran jasmani semata-mata ditentukan oleh besarnya otot lengan, sedangkan kelentukan sendi dan daya tahan jantung-paru tidak termasuk komponen kebugaran jasmani.',
    options: ['Benar', 'Salah'],
    correctAnswers: [1],
    explanation:
      'Pernyataan tersebut SALAH. Kebugaran jasmani adalah kemampuan tubuh menjalankan aktivitas sehari-hari tanpa kelelahan berlebih dan tetap memiliki cadangan energi; daya tahan jantung-paru, kekuatan, kelentukan, kecepatan, dan komposisi tubuh merupakan komponen intinya.',
  },
  {
    id: 26,
    type: 'bs',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – Indeks Massa Tubuh (IMT)',
    competency: 'Memahami rumus, klasifikasi, dan keterbatasan IMT',
    cognitiveLevel: 'C2',
    indicator: 'Menilai kesesuaian pernyataan tentang rumus perhitungan, klasifikasi, dan keterbatasan IMT',
    chapterIndex: 1,
    prompt:
      'Tentukan apakah pernyataan berikut Benar atau Salah: Rumus IMT dihitung dengan membagi berat badan (kg) dengan kuadrat tinggi badan dalam satuan meter, dan hasilnya memiliki keterbatasan karena belum mampu memisahkan persentase lemak tubuh dari massa otot.',
    options: ['Benar', 'Salah'],
    correctAnswers: [0],
    explanation:
      'Pernyataan tersebut BENAR. Rumus baku IMT adalah BB (kg) / [TB (m)]², dan interpretasinya perlu hati-hati pada individu berotot tinggi maupun lansia karena tidak mengukur komposisi lemak secara langsung.',
  },
  {
    id: 27,
    type: 'bs',
    topic: 'voli',
    topicLabel: 'Bola voli – Peraturan permainan (FIVB)',
    competency: 'Memahami peraturan resmi permainan bola voli',
    cognitiveLevel: 'C2',
    indicator: 'Menilai kesesuaian pernyataan tentang servis, penggunaan anggota tubuh, dan sentuhan saat block',
    chapterIndex: 5,
    prompt:
      'Tentukan apakah pernyataan berikut Benar atau Salah: Menurut peraturan resmi FIVB, sentuhan bola oleh pemain yang melakukan block di atas net selalu dihitung sebagai sentuhan pertama sehingga tim hanya tersisa dua kali sentuhan lagi untuk mengembalikan bola.',
    options: ['Benar', 'Salah'],
    correctAnswers: [1],
    explanation:
      'Pernyataan tersebut SALAH. Dalam aturan resmi FIVB, sentuhan block TIDAK dihitung sebagai sentuhan tim; setelah melakukan block, tim tersebut tetap berhak melakukan maksimal tiga kali sentuhan lagi.',
  },
  {
    id: 28,
    type: 'bs',
    topic: 'atletik',
    topicLabel: 'Atletik – Teknik start jongkok',
    competency: 'Memahami tahapan pelaksanaan start jongkok',
    cognitiveLevel: 'C2',
    indicator: 'Menilai kesesuaian pernyataan tentang tujuan serta posisi tubuh pada aba-aba bersedia dan siap',
    chapterIndex: 3,
    prompt:
      'Tentukan apakah pernyataan berikut Benar atau Salah: Pada start jongkok lari jarak pendek, saat aba-aba "Siap" panggul diangkat hingga posisi pinggul sedikit lebih tinggi dari bahu dengan berat badan condong ke depan dan pandangan ke arah lintasan di depan garis start.',
    options: ['Benar', 'Salah'],
    correctAnswers: [0],
    explanation:
      'Pernyataan tersebut BENAR. Pada aba-aba "Bersedia" pelari menempatkan kaki di blok dan lutut belakang menyentuh tanah, lalu saat "Siap" pinggul diangkat lebih tinggi dari bahu agar tercipta daya dorong eksplosif saat aba-aba "Ya/bunyi pistol".',
  },
  {
    id: 29,
    type: 'bs',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – Pola hidup sehat remaja',
    competency: 'Memahami penerapan pola hidup sehat pada masa remaja',
    cognitiveLevel: 'C2',
    indicator: 'Menilai kesesuaian pernyataan tentang gizi, olahraga, kebiasaan buruk, dan kesehatan mental',
    chapterIndex: 2,
    prompt:
      'Tentukan apakah pernyataan berikut Benar atau Salah: Pola hidup sehat remaja hanya cukup mengatur asupan gizi makanan tanpa perlu berolahraga teratur, menghindari kebiasaan begadang, ataupun menjaga kesehatan mental.',
    options: ['Benar', 'Salah'],
    correctAnswers: [1],
    explanation:
      'Pernyataan tersebut SALAH. Pola hidup sehat remaja bersifat holistik: mengombinasikan gizi seimbang, aktivitas fisik/olahraga teratur, tidur cukup, menjauhi rokok/narkotika, serta menjaga kestabilan kesehatan mental.',
  },
  {
    id: 30,
    type: 'bs',
    topic: 'voli',
    topicLabel: 'Bola voli – Teknik dasar',
    competency: 'Memahami teknik dasar permainan bola voli',
    cognitiveLevel: 'C2',
    indicator: 'Menilai kesesuaian pernyataan tentang teknik passing bawah, passing atas, dan servis',
    chapterIndex: 5,
    prompt:
      'Tentukan apakah pernyataan berikut Benar atau Salah: Dalam permainan bola voli, servis digunakan untuk memulai permainan sekaligus serangan awal, passing bawah umumnya dipakai menerima bola keras/rendah dengan lengan bawah rapat, dan passing atas digunakan mengumpan bola di atas kepala dengan dorongan jari-jari tangan.',
    options: ['Benar', 'Salah'],
    correctAnswers: [0],
    explanation:
      'Pernyataan tersebut BENAR. Ketiga teknik dasar (servis, passing bawah, dan passing atas) memiliki fungsi dan posisi perkenaan spesifik sebagaimana dijelaskan.',
  },

  // ================== PILIHAN GANDA KOMPLEKS (31-40) ==================
  {
    id: 31,
    type: 'pgk',
    topic: 'kebugaran',
    topicLabel: 'Kebugaran jasmani – Komponen kebugaran',
    competency: 'Mengidentifikasi komponen-komponen kebugaran jasmani',
    cognitiveLevel: 'C2',
    indicator: 'Memilih lebih dari satu komponen yang termasuk dalam kebugaran jasmani',
    chapterIndex: 0,
    prompt:
      'Pilihlah lebih dari satu komponen di bawah ini yang termasuk ke dalam komponen kebugaran jasmani!',
    options: [
      'Daya tahan jantung dan paru-paru',
      'Kekuatan dan daya tahan otot',
      'Kelentukan (fleksibilitas) persendian',
      'Kemampuan menghafal regulasi pertandingan secara lisan',
      'Kecepatan (speed) dan kelincahan (agility)',
    ],
    correctAnswers: [0, 1, 2, 4],
    explanation:
      'Komponen kebugaran jasmani meliputi aspek kesehatan (daya tahan jantung-paru, kekuatan otot, daya tahan otot, kelentukan, komposisi tubuh) dan aspek keterampilan (kecepatan, kelincahan, keseimbangan, koordinasi, daya ledak, reaksi). Menghafal regulasi termasuk aspek kognitif pengetahuan aturan, bukan komponen fisik kebugaran jasmani.',
  },
  {
    id: 32,
    type: 'pgk',
    topic: 'kesehatan',
    topicLabel: 'Kesehatan – Indeks Massa Tubuh (IMT)',
    competency: 'Menganalisis karakteristik, rumus, dan keterbatasan IMT',
    cognitiveLevel: 'C3',
    indicator: 'Memilih pernyataan yang benar mengenai rumus, klasifikasi, dan keterbatasan pengukuran IMT',
    chapterIndex: 1,
    prompt:
      'Pilihlah pernyataan-pernyataan yang BENAR mengenai rumus, klasifikasi, dan keterbatasan pengukuran Indeks Massa Tubuh (IMT)!',
    options: [
      'IMT dihitung menggunakan rumus Berat Badan (kg) dibagi Tinggi Badan (meter) pangkat dua',
      'Tinggi badan dalam rumus IMT harus dimasukkan dalam satuan sentimeter tanpa dikonversi ke meter',
      'Individu dengan hasil IMT ≥ 30 kg/m² diklasifikasikan mengalami obesitas',
      'IMT memiliki keterbatasan karena tidak dapat membedakan berat massa otot dan massa lemak tubuh',
      'IMT dapat langsung mendiagnosis penyakit jantung secara akurat tanpa pemeriksaan medis lain',
    ],
    correctAnswers: [0, 2, 3],
    explanation:
      'Rumus resmi IMT memakai TB dalam satuan meter kuadrat (BB/TB²). Kategori ≥ 30 kg/m² menandakan obesitas, dan keterbatasan utamanya ialah tidak membedakan komposisi otot versus lemak.',
  },
  {
    id: 33,
    type: 'pgk',
    topic: 'atletik',
    topicLabel: 'Atletik – Nomor perlombaan',
    competency: 'Mengidentifikasi nomor-nomor dalam cabang olahraga atletik',
    cognitiveLevel: 'C2',
    indicator: 'Memilih lebih dari satu nomor yang termasuk dalam cabang olahraga atletik',
    chapterIndex: 3,
    prompt:
      'Pilihlah beberapa nomor perlombaan berikut yang secara resmi termasuk dalam cabang olahraga atletik!',
    options: [
      'Lari estafet 4 × 100 meter',
      'Lompat jauh (long jump)',
      'Renang gaya kupu-kupu 100 meter',
      'Tolak peluru (shot put)',
      'Jalan cepat (race walking)',
    ],
    correctAnswers: [0, 1, 3, 4],
    explanation:
      'Lari estafet 4×100 m, lompat jauh, tolak peluru, dan jalan cepat merupakan nomor resmi cabang olahraga atletik (PASI / World Athletics), sedangkan renang termasuk cabang akuatik.',
  },
  {
    id: 34,
    type: 'pgk',
    topic: 'kebugaran',
    topicLabel: 'Kebugaran jasmani – Latihan beban dan cross country',
    competency: 'Menganalisis tujuan dan prinsip program latihan kebugaran jasmani',
    cognitiveLevel: 'C4',
    indicator: 'Memilih pernyataan yang tepat tentang manfaat latihan beban dan lari lintas alam bagi atlet',
    chapterIndex: 0,
    prompt:
      'Seorang pelatih menyusun program latihan kombinasi beban (weight training) dan lari lintas alam (cross country). Pilihlah pernyataan-pernyataan yang TEPAT mengenai manfaat dan prinsip kedua latihan tersebut bagi atlet!',
    options: [
      'Latihan beban terprogram meningkatkan kekuatan, daya tahan otot, dan stabilitas sendi penunjang gerak olahraga',
      'Lari lintas alam (cross country) di medan bervariasi melatih daya tahan aerobik jantung-paru sekaligus kekuatan otot tungkai',
      'Latihan beban harus langsung dimulai dari beban terberat maksimal tanpa pemanasan atau adaptasi',
      'Cross country membantu adaptasi mental dan daya tahan tubuh menghadapi perubahan kontur medan menanjak serta menurun',
      'Cross country hanya bertujuan melatih kelentukan pergelangan tangan atlet',
    ],
    correctAnswers: [0, 1, 3],
    explanation:
      'Weight training meningkatkan kekuatan & daya tahan otot secara progresif (dengan pemanasan dan beban bertahap), sementara cross country membangun kapasitas aerobik, daya tahan otot tungkai, dan ketangguhan mental pada medan bervariasi.',
  },
  {
    id: 35,
    type: 'pgk',
    topic: 'voli',
    topicLabel: 'Bola voli – Passing bawah dan passing atas',
    competency: 'Memahami teknik dasar passing dalam permainan bola voli',
    cognitiveLevel: 'C2',
    indicator: 'Memilih pernyataan yang benar tentang posisi lengan, lutut, dan penggunaan jari saat passing',
    chapterIndex: 5,
    prompt:
      'Pilihlah pernyataan-pernyataan yang BENAR tentang teknik pelaksanaan passing bawah dan passing atas bola voli!',
    options: [
      'Pada passing bawah, kedua lengan diluruskan dan dirapatkan sejajar dengan perkenaan bola di lengan bawah',
      'Pada passing bawah, kedua lutut ditekuk ringan dan bergerak mengeper ke atas saat menyongsong datangnya bola',
      'Pada passing atas, jari-jari kedua tangan dibuka membentuk mangkuk di atas dahi untuk mendorong bola dengan lentur',
      'Pada passing atas, bola harus ditangkap terlebih dahulu di depan dada baru dilemparkan ke atas',
      'Pada passing bawah, siku ditekuk 90 derajat ke belakang agar pantulan bola melambung tinggi',
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'Passing bawah membutuhkan lengan lurus rapat dan lutut mengeper, sedangkan passing atas menggunakan ruas jari terbuka menyerupai mangkuk di atas depan dahi dengan pantulan cepat tanpa menangkap bola.',
  },
  {
    id: 36,
    type: 'pgk',
    topic: 'basket',
    topicLabel: 'Bola basket – Passing, dribbling, shooting, dan lay-up',
    competency: 'Menganalisis penerapan teknik dasar untuk meningkatkan permainan bola basket',
    cognitiveLevel: 'C3',
    indicator: 'Memilih tindakan yang tepat dalam penggunaan operan, tembakan, dan lay-up saat menyerang',
    chapterIndex: 4,
    prompt:
      'Dalam situasi menyerang pada permainan bola basket, pilihlah tindakan penerapan teknik dasar yang TEPAT dilakukan oleh pemain!',
    options: [
      'Menggunakan bounce pass (operan pantul) ketika jalur operan setinggi dada dihadang oleh pemain bertahan lawan bertubuh tinggi',
      'Melakukan lay-up shoot dengan melangkah dua langkah mendekati ring saat jalur penetrasi menuju bawah ring terbuka',
      'Menerapkan prinsip BEEF (Balance, Eyes, Elbow, Follow-through) ketika mengeksekusi jump shot atau free throw',
      'Menunduk melihat bola terus-menerus selama menggiring bola agar pantulan tidak terlepas',
      'Melempar bola dengan kedua tangan dari belakang kepala sambil membelakangi ring pada setiap serangan',
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'Bounce pass efektif melewati jangkauan tangan lawan yang rapat, lay-up memaksimalkan peluang poin jarak dekat setelah dua langkah legal, dan prinsip BEEF menjaga akurasi tembakan.',
  },
  {
    id: 37,
    type: 'pgk',
    topic: 'kebugaran',
    topicLabel: 'Kebugaran jasmani – Tes Kebugaran Jasmani Indonesia (TKJI)',
    competency: 'Memahami bentuk dan tujuan tes kebugaran jasmani Indonesia (TKJI)',
    cognitiveLevel: 'C2',
    indicator: 'Memilih pernyataan yang benar mengenai komponen yang diukur melalui bentuk-bentuk tes TKJI',
    chapterIndex: 0,
    prompt:
      'Pilihlah pernyataan-pernyataan yang BENAR mengenai pasangan bentuk tes dan komponen yang diukur dalam Tes Kebugaran Jasmani Indonesia (TKJI) untuk kelompok usia remaja SMA!',
    options: [
      'Lari cepat 60 meter digunakan untuk mengukur komponen kecepatan',
      'Gantung angkat tubuh (pull up) / gantung siku tekuk digunakan untuk mengukur kekuatan dan daya tahan otot lengan serta bahu',
      'Baring duduk (sit up) 60 detik digunakan untuk mengukur kekuatan dan daya tahan otot perut',
      'Loncat tegak (vertical jump) digunakan untuk mengukur daya ledak (power) otot tungkai',
      'Lari jarak 1.200 meter (putra) / 1.000 meter (putri) digunakan untuk mengukur kelentukan persendian jari',
    ],
    correctAnswers: [0, 1, 2, 3],
    explanation:
      'Rangkaian 5 item TKJI SMA meliputi: lari 60 m (kecepatan), gantung angkat tubuh/siku tekuk (otot lengan-bahu), baring duduk 60 detik (otot perut), loncat tegak (power tungkai), dan lari 1.200 m/1.000 m (daya tahan jantung-paru—bukan kelentukan jari!).',
  },
  {
    id: 38,
    type: 'pgk',
    topic: 'voli',
    topicLabel: 'Permainan beregu – Kerja sama dan komunikasi tim',
    competency: 'Menganalisis perilaku yang menunjukkan kekompakan dalam permainan beregu',
    cognitiveLevel: 'C3',
    indicator: 'Memilih tindakan yang mencerminkan dukungan, komunikasi, dan saling menghargai dalam tim',
    chapterIndex: 5,
    prompt:
      'Pilihlah tindakan-tindakan nyata yang mencerminkan dukungan, komunikasi positif, dan saling menghargai untuk membangun kekompakan dalam permainan beregu!',
    options: [
      'Memberikan semangat dan tepuk tangan suportif ketika rekan setim gagal melakukan eksekusi teknik',
      'Berkomunikasi dengan panggilan singkat dan jelas saat bergerak mengambil bola atau menjaga zona lawan',
      'Menerima arahan strategi kapten/pelatih serta menghargai kontribusi seluruh pemain termasuk pemain cadangan',
      'Menyalahkan dan memarahi rekan setim secara terbuka di tengah lapangan ketika tim tertinggal poin',
      'Bermain individualistis tidak mau mengoper bola meskipun rekan dalam posisi lebih menguntungkan',
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'Kekompakan tim beregu dibangun melalui komunikasi konstruktif, dukungan emosional saat terjadi kesalahan, dan rasa saling menghargai peran setiap anggota tim.',
  },
  {
    id: 39,
    type: 'pgk',
    topic: 'voli',
    topicLabel: 'Bola voli – Sejarah permainan',
    competency: 'Memahami sejarah perkembangan permainan bola voli',
    cognitiveLevel: 'C2',
    indicator: 'Memilih pernyataan yang benar mengenai pencipta, tahun, tempat, dan nama awal permainan bola voli',
    chapterIndex: 5,
    prompt:
      'Pilihlah pernyataan-pernyataan sejarah perkembangan permainan bola voli di bawah ini yang BENAR!',
    options: [
      'Permainan bola voli diciptakan oleh William G. Morgan',
      'Permainan ini pertama kali diperkenalkan pada tahun 1895',
      'Tempat penciptaannya berada di gedung YMCA Holyoke, Massachusetts, Amerika Serikat',
      'Nama awal permainan bola voli sebelum berganti nama adalah Mintonette',
      'Permainan ini diciptakan oleh Dr. James Naismith sebagai variasi permainan rugby',
    ],
    correctAnswers: [0, 1, 2, 3],
    explanation:
      'William G. Morgan (instruktur pendidikan jasmani YMCA di Holyoke, Massachusetts, AS) menciptakan permainan ini pada tahun 1895 dengan nama awal Mintonette sebelum dinamai Volleyball oleh Alfred Halstead. (Dr. James Naismith adalah pencipta bola basket pada tahun 1891).',
  },
  {
    id: 40,
    type: 'pgk',
    topic: 'basket',
    topicLabel: 'Permainan bola besar – Permainan invasi dan net',
    competency: 'Membedakan karakteristik permainan invasi dan permainan net',
    cognitiveLevel: 'C2',
    indicator: 'Memilih pernyataan yang benar mengenai tujuan, ciri, dan kebutuhan kerja sama dalam permainan invasi dan net',
    chapterIndex: 4,
    prompt:
      'Pilihlah pernyataan-pernyataan yang BENAR mengenai perbandingan tujuan, ciri khas, dan kebutuhan kerja sama dalam permainan invasi dan permainan net!',
    options: [
      'Permainan invasi ditandai dengan upaya menguasai ruang dan menerobos area pertahanan lawan untuk mencetak skor ke gawang atau ring',
      'Permainan net memisahkan wilayah kedua tim dengan jaring sehingga tidak terjadi kontak fisik perebutan bola secara langsung',
      'Baik permainan invasi maupun permainan net beregu sama-sama membutuhkan kerja sama tim dalam transisi menyerang dan bertahan',
      'Dalam permainan net resmi, pemain diperbolehkan bebas menyeberangi net masuk ke lapangan lawan untuk memblokir serangan',
      'Permainan invasi sama sekali tidak membutuhkan strategi pertahanan karena hanya fokus menyerang',
    ],
    correctAnswers: [0, 1, 2],
    explanation:
      'Permainan invasi berfokus pada penetrasi wilayah dan skor ke sasaran dalam ruang bersama, sedangkan permainan net dibatasi net tanpa kontak fisik lintas lapangan. Keduanya tetap menuntut kerja sama taktik menyerang dan bertahan.',
  },
];
