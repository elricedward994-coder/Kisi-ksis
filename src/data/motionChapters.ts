import { TopicDomain } from './pjokData';

export interface MotionBeat {
  id: string;
  label: string;
  durationSec: number;
  narration: string;
  headline: string;
  highlightFormulaOrRule: string;
  keyTakeaways: string[];
}

export interface MotionChapter {
  id: string;
  index: number;
  title: string;
  shortTitle: string;
  topic: TopicDomain | 'strategi';
  accentColor: string;
  kisiNumbers: number[];
  summary: string;
  beats: MotionBeat[];
}

export const MOTION_CHAPTERS: MotionChapter[] = [
  {
    id: 'kebugaran-tkji',
    index: 0,
    title: '01. Kebugaran Jasmani, Kecepatan & TKJI',
    shortTitle: 'Kebugaran & TKJI',
    topic: 'kebugaran',
    accentColor: '#0284C7',
    kisiNumbers: [1, 3, 17, 25, 31, 34, 37],
    summary:
      'Memahami daya tahan jantung-paru (VO₂max), komponen kebugaran jasmani, latihan kecepatan sprint, beban & cross country, serta 5 item tes TKJI.',
    beats: [
      {
        id: 'beat-1-cardio',
        label: 'Daya Tahan Jantung-Paru',
        durationSec: 12,
        headline: 'Mesin Oksigen Atlet di Menit Akhir',
        highlightFormulaOrRule: 'VO₂max · Lari Santai · Bersepeda (30–45 mnt)',
        narration:
          'Daya tahan jantung dan paru-paru menentukan kemampuan atlet mempertahankan performa hingga akhir pertandingan. Latihan aerobik seperti jogging dan bersepeda memompa suplai oksigen lebih efisien ke otot.',
        keyTakeaways: [
          'Daya tahan kardiorespirasi membedakan stamina atlet di babak akhir.',
          'Jogging & bersepeda rutin meningkatkan kapasitas aerobik jantung-paru.',
          'Komponen kebugaran mencakup daya tahan, kekuatan, kelentukan, kecepatan, dan kelincahan.',
        ],
      },
      {
        id: 'beat-2-speed-load',
        label: 'Kecepatan, Beban & Cross Country',
        durationSec: 12,
        headline: 'Akselerasi Cepat & Medan Lintas Alam',
        highlightFormulaOrRule: 'Sprint 30–60 m · Weight Training · Cross Country',
        narration:
          'Untuk meningkatkan kecepatan lari jarak pendek, atlet berlatih interval sprint 30 sampai 60 meter. Sementara latihan beban membangun kekuatan otot dan lari lintas alam menguatkan daya tahan aerobik di medan menanjak.',
        keyTakeaways: [
          'Kecepatan sprinter dilatih lewat interval sprint jarak pendek & akselerasi.',
          'Latihan beban terprogram memperkuat otot & menjaga stabilitas sendi.',
          'Cross country melatih daya tahan jantung-paru, tungkai, dan ketangguhan medan.',
        ],
      },
      {
        id: 'beat-3-tkji',
        label: '5 Item Tes TKJI SMA',
        durationSec: 14,
        headline: 'Pemetaan Tes Kebugaran Jasmani Indonesia',
        highlightFormulaOrRule: '60 m · Pull Up · Sit Up 60s · Vertical Jump · 1200/1000 m',
        narration:
          'Tes Kebugaran Jasmani Indonesia untuk remaja SMA terdiri dari lima rangkaian: lari 60 meter untuk kecepatan, gantung angkat tubuh untuk otot lengan bahu, baring duduk untuk otot perut, loncat tegak untuk daya ledak tungkai, dan lari seribu dua ratus atau seribu meter untuk daya tahan.',
        keyTakeaways: [
          'Lari 60 m -> Kecepatan | Loncat Tegak -> Power Otot Tungkai.',
          'Pull Up / Gantung Siku Tekuk -> Kekuatan & Daya Tahan Lengan-Bahu.',
          'Sit Up 60 detik -> Otot Perut | Lari 1200m (Pa)/1000m (Pi) -> Kardiorespirasi.',
        ],
      },
    ],
  },
  {
    id: 'imt-gizi',
    index: 1,
    title: '02. Indeks Massa Tubuh (IMT) & Risiko Obesitas',
    shortTitle: 'IMT & Komposisi',
    topic: 'kesehatan',
    accentColor: '#059669',
    kisiNumbers: [2, 9, 11, 14, 26, 32],
    summary:
      'Menguasai rumus perhitungan IMT, klasifikasi status gizi, keterbatasan komposisi otot vs lemak, serta dampak kesehatan dari obesitas.',
    beats: [
      {
        id: 'beat-1-formula',
        label: 'Rumus & Klasifikasi IMT',
        durationSec: 13,
        headline: 'Menghitung Status Gizi Secara Presisi',
        highlightFormulaOrRule: 'IMT = Berat Badan (kg) ÷ [Tinggi Badan (m)]²',
        narration:
          'Indeks Massa Tubuh dihitung dengan membagi berat badan dalam kilogram dengan kuadrat tinggi badan dalam satuan meter. Angka di bawah 18,5 tergolong kurus, 18,5 hingga 24,9 normal, dan 30 ke atas masuk kategori obesitas.',
        keyTakeaways: [
          'Pastikan tinggi badan diubah dari sentimeter ke meter sebelum dikuadratkan.',
          'Contoh Soal 9: BB 50 kg, TB 1,70 m -> IMT 17,30 kg/m² (Kurus).',
          'Contoh Soal 14: BB 80 kg, TB 1,60 m -> IMT 31,25 kg/m² (Obesitas).',
        ],
      },
      {
        id: 'beat-2-limitation',
        label: 'Keterbatasan & Risiko Obesitas',
        durationSec: 13,
        headline: 'Massa Otot vs Lemak & Bahaya Obesitas',
        highlightFormulaOrRule: 'IMT ≠ Pengukur Lemak Langsung · Risiko Penyakit Metabolik',
        narration:
          'IMT memiliki keterbatasan karena tidak membedakan berat massa otot dari massa lemak, sehingga atlet kekar bisa tercatat tinggi. Namun pada kondisi obesitas lemak berlebih, risiko diabetes tipe dua, hipertensi, dan penyakit jantung koroner meningkat tajam.',
        keyTakeaways: [
          'IMT tidak membedakan massa otot, tulang, dan lemak tubuh.',
          'Atlet angkat besi dapat ber-IMT tinggi meski persentase lemak rendah.',
          'Obesitas memicu risiko Diabetes Melitus tipe 2, Hipertensi, & Jantung Koroner.',
        ],
      },
    ],
  },
  {
    id: 'pola-hidup-7-kebiasaan',
    index: 2,
    title: '03. Bahaya Rokok, Narkotika & 7 Kebiasaan Hebat',
    shortTitle: 'Pola Hidup Sehat',
    topic: 'kesehatan',
    accentColor: '#DC2626',
    kisiNumbers: [4, 6, 23, 24, 29],
    summary:
      'Memahami dampak nikotin & racun rokok, pencegahan narkotika, pola hidup sehat holistik remaja, serta Gerakan 7 Kebiasaan Anak Indonesia Hebat.',
    beats: [
      {
        id: 'beat-1-smoke-drugs',
        label: 'Bahaya Rokok & Anti-Narkotika',
        durationSec: 13,
        headline: 'Benteng Diri dari Nikotin & Zat Adiktif',
        highlightFormulaOrRule: 'Nikotin (Adiktif) · Tar (Karsinogen) · CO (Ikat O₂)',
        narration:
          'Nikotin membuat remaja kecanduan dan mengganggu perkembangan otak, sedangkan tar dan karbon monoksida merusak paru serta menghambat ikatan oksigen darah. Pencegahannya adalah aktif berolahraga, memilih pergaulan sehat, dan berani menolak ajakan negatif.',
        keyTakeaways: [
          'Nikotin mengganggu perkembangan otak remaja & memicu kecanduan.',
          'Pencegahan: olahraga aktif, komunikasi asertif menolak, lingkungan positif.',
          'Kelola stres sehat melalui ibadah, hobi, dan konseling orang tua/guru BK.',
        ],
      },
      {
        id: 'beat-2-7habits',
        label: '7 Kebiasaan Anak Indonesia Hebat',
        durationSec: 14,
        headline: 'Tujuh Kebiasaan & Kesehatan Holistik Remaja',
        highlightFormulaOrRule: 'Bangun Pagi · Ibadah · Olahraga · Gizi · Belajar · Sosial · Tidur Cepat',
        narration:
          'Pola hidup sehat remaja menyatukan gizi seimbang, olahraga teratur, tidur cukup, dan kesehatan mental. Gerakan tujuh kebiasaan anak Indonesia hebat mencakup bangun pagi, beribadah, berolahraga, makan sehat bergizi, gemar belajar, bermasyarakat, dan tidur cepat.',
        keyTakeaways: [
          '7 Kebiasaan: Bangun pagi, Ibadah, Olahraga, Makan sehat, Gemar belajar, Bermasyarakat, Tidur cepat.',
          'Pembiasaan membutuhkan sinergi konsisten keluarga dan sekolah.',
          'Kesehatan remaja mencakup fisik, mental, sosial, serta bebas zat berbahaya.',
        ],
      },
    ],
  },
  {
    id: 'atletik-start-estafet',
    index: 3,
    title: '04. Atletik: Sejarah, Start Jongkok & Estafet',
    shortTitle: 'Atletik',
    topic: 'atletik',
    accentColor: '#D97706',
    kisiNumbers: [5, 7, 8, 12, 22, 28, 33],
    summary:
      'Menelusuri tujuan atletik manusia primitif, rumpun nomor atletik, mekanika start jongkok, serta nomor estafet 4×100 meter.',
    beats: [
      {
        id: 'beat-1-history-events',
        label: 'Sejarah & 4 Rumpun Nomor',
        durationSec: 12,
        headline: 'Dari Survival Primitif ke Arena Olimpiade',
        highlightFormulaOrRule: 'Jalan Cepat · Lari · Lompat · Lempar',
        narration:
          'Pada masa manusia primitif, berlari, melompat, dan melempar bertujuan untuk bertahan hidup, berburu makanan, dan menghindari bahaya. Kini atletik dibagi menjadi empat rumpun resmi yaitu jalan cepat, lari, lompat, dan lempar.',
        keyTakeaways: [
          'Masa primitif: lari, lompat, lempar untuk bertahan hidup & berburu.',
          'Rumpun atletik: Jalan (jalan cepat), Lari (sprint/estafet), Lompat (jauh/tinggi), Lempar (lembing/peluru).',
          'Tujuan lompat jauh ialah mencapai jarak horizontal sejauh-jauhnya.',
        ],
      },
      {
        id: 'beat-2-start-relay',
        label: 'Start Jongkok & Estafet 4×100 m',
        durationSec: 14,
        headline: 'Presisi Blok Start & Tongkat Estafet',
        highlightFormulaOrRule: 'Short · Medium · Long Start | Aba-aba Bersedia – Siap – Ya',
        narration:
          'Pelari jarak pendek memakai start jongkok dengan variasi pendek, menengah, atau panjang. Pada aba-aba Siap, pinggul diangkat lebih tinggi dari bahu. Sedangkan nomor estafet empat ratus meter bernama empat kali seratus meter, dengan tiap pelari menempuh seratus meter.',
        keyTakeaways: [
          'Medium Start: lutut kaki belakang sejajar lekukan/ujung kaki depan (±15–30 cm).',
          'Aba-aba "Siap": panggul diangkat lebih tinggi dari bahu, badan condong ke depan.',
          'Estafet 400 m = Nomor 4 × 100 meter (4 pelari, masing-masing menempuh 100 m).',
        ],
      },
    ],
  },
  {
    id: 'basket-invasi',
    index: 4,
    title: '05. Bola Basket, Teknik Dasar & Permainan Invasi',
    shortTitle: 'Bola Basket',
    topic: 'basket',
    accentColor: '#EA580C',
    kisiNumbers: [10, 15, 16, 20, 21, 36, 40],
    summary:
      'Memahami perbedaan permainan invasi dan net, aturan dasar bola basket, chest/bounce pass, dribbling pandangan depan, shooting BEEF, serta lay-up.',
    beats: [
      {
        id: 'beat-1-invasion-rules',
        label: 'Invasi vs Net & Aturan Basket',
        durationSec: 13,
        headline: 'Menerobos Ruang vs Menyeberangi Jaring',
        highlightFormulaOrRule: '5 Pemain/Tim · Traveling · Double Dribble',
        narration:
          'Permainan invasi seperti bola basket bertujuan menembus area lawan untuk mencetak poin ke ring, berbeda dengan permainan net yang dipisahkan jaring tanpa kontak langsung. Setiap regu basket menurunkan lima pemain di lapangan dan dilarang melakukan pelanggaran traveling.',
        keyTakeaways: [
          'Permainan invasi: menerobos wilayah lawan mencetak angka ke ring/gawang.',
          'Permainan net: dipisahkan net tanpa kontak langsung perebutan ruang.',
          'Basket resmi: 5 pemain di lapangan; melangkah tanpa dribble = traveling.',
        ],
      },
      {
        id: 'beat-2-techniques',
        label: 'Passing, Dribbling & Shooting BEEF',
        durationSec: 14,
        headline: 'Visi Lapangan, Operan & Akurasi Tembakan',
        highlightFormulaOrRule: 'Chest Pass · Bounce Pass · Dribble Pinggang · BEEF & Lay-up',
        narration:
          'Chest pass mendorong bola lurus setinggi dada, sedangkan bounce pass memantul melewati penjagaan lawan. Saat menggiring bola, pantulkan setinggi pinggang dengan kepala menatap ke depan. Saat menembak, terapkan teknik BEEF serta dua langkah lay-up ketika jalur ring terbuka.',
        keyTakeaways: [
          'Chest pass: dorongan lurus dua tangan dari dada ke dada rekan.',
          'Dribbling: pantulan jari setinggi pinggang + pandangan wajib ke depan.',
          'Shooting BEEF: Balance, Eyes, Elbow lurus ke ring, Follow-through lecutan.',
        ],
      },
    ],
  },
  {
    id: 'voli-kerjasama',
    index: 5,
    title: '06. Bola Voli: Sejarah, Teknik, FIVB & Kerja Sama',
    shortTitle: 'Bola Voli',
    topic: 'voli',
    accentColor: '#2563EB',
    kisiNumbers: [13, 18, 19, 27, 30, 35, 38, 39],
    summary:
      'Mengenal sejarah penciptaan bola voli 1895, perbaikan servis bawah & passing bawah, passing atas jari mangkuk, aturan sentuhan block FIVB, dan kekompakan tim.',
    beats: [
      {
        id: 'beat-1-history-fivb',
        label: 'Sejarah 1895 & Aturan FIVB',
        durationSec: 13,
        headline: 'Dari Mintonette ke Peraturan Resmi FIVB',
        highlightFormulaOrRule: 'William G. Morgan · 1895 · YMCA Holyoke · Mintonette',
        narration:
          'Bola voli diciptakan oleh William G. Morgan pada tahun 1895 di YMCA Holyoke, Massachusetts, dengan nama awal Mintonette. Menurut aturan FIVB, tim mendapat jatah tiga sentuhan, dan sentuhan saat melakukan block tidak dihitung dalam kuota tiga sentuhan tersebut.',
        keyTakeaways: [
          'Pencipta: William G. Morgan (1895) di YMCA Holyoke, Massachusetts, AS.',
          'Nama awal permainan bola voli adalah Mintonette.',
          'Aturan FIVB: Sentuhan block TIDAK dihitung ke dalam 3 sentuhan tim.',
        ],
      },
      {
        id: 'beat-2-skills-teamwork',
        label: 'Servis, Passing & Kekompakan Tim',
        durationSec: 14,
        headline: 'Sudut Servis, Lutut Mengeper & Komunikasi Tim',
        highlightFormulaOrRule: 'Lengan Lurus Rapat · Lutut Mengeper · Komunikasi Aktif',
        narration:
          'Agar servis bawah melewati net, lambungkan bola ideal dan ayunkan lengan ke depan atas membentuk sudut parabola. Pada passing bawah, luruskan kedua lengan rapat sambil menekuk lutut mengeper, sementara passing atas memakai jari terbuka seperti mangkuk. Komunikasi aktif mencegah pemain bertabrakan di lapangan.',
        keyTakeaways: [
          'Servis bawah gagal lewati net akibat lambungan rendah & ayunan mendatar.',
          'Passing bawah: lengan lurus rapat, lutut ditekuk mengeper; Passing atas: jari mangkuk di atas dahi.',
          'Komunikasi ("Saya!") & saling mendukung mencegah salah paham area bermain.',
        ],
      },
    ],
  },
  {
    id: 'strategi-ujian',
    index: 6,
    title: '07. Pemetaan Format Ujian (40 Soal Sesuai Kisi-Kisi)',
    shortTitle: 'Strategi Ujian',
    topic: 'strategi',
    accentColor: '#0F172A',
    kisiNumbers: Array.from({ length: 40 }, (_, i) => i + 1),
    summary:
      'Ringkasan strategi menaklukkan 40 soal PJOK Kelas X/E dalam 90 menit sesuai proporsi Pilihan Ganda, Benar/Salah, dan Pilihan Ganda Kompleks.',
    beats: [
      {
        id: 'beat-1-exam-map',
        label: '3 Bentuk Soal Kisi-Kisi',
        durationSec: 11,
        headline: 'Siap Hadapi 40 Soal dalam 90 Menit',
        highlightFormulaOrRule: 'No 1–20 PG · No 21–30 Benar/Salah · No 31–40 PG Kompleks',
        narration:
          'Ujian resmi terdiri atas 40 soal selama 90 menit. Soal nomor 1 sampai 20 berupa pilihan ganda, nomor 21 sampai 30 berupa benar atau salah, dan nomor 31 sampai 40 berupa pilihan ganda kompleks dengan lebih dari satu jawaban benar. Silakan lanjut ke Kuis Cepat atau Simulasi Ujian!',
        keyTakeaways: [
          'Nomor 1–20: Pilihan Ganda (pilih 1 jawaban paling tepat).',
          'Nomor 21–30: Benar / Salah (cermati setiap klausa pernyataan!).',
          'Nomor 31–40: Pilihan Ganda Kompleks (centang semua pernyataan yang benar).',
        ],
      },
    ],
  },
];
