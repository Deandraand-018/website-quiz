/**
 * Bank Soal QUIZ DUEL
 * Total: 45 soal pilihan ganda (9 soal per kategori, 3 soal per tingkat kesulitan).
 * Kategori: DKV, Pengetahuan Umum, Teknologi, Seni dan Kreativitas, Sejarah
 * Kesulitan: Mudah, Sedang, Sulit
 */

const QUIZ_QUESTIONS = [
  // ==================== DKV (Desain Komunikasi Visual) ====================
  {
    id: 1,
    category: "DKV",
    difficulty: "Mudah",
    question: "Model warna yang umum digunakan untuk kebutuhan cetak (printing) pada media fisik adalah...",
    options: {
      A: "RGB",
      B: "CMYK",
      C: "HSB",
      D: "HEX"
    },
    answer: "B"
  },
  {
    id: 2,
    category: "DKV",
    difficulty: "Mudah",
    question: "Dalam tipografi, jenis huruf yang memiliki kait kecil di ujung setiap goresan hurufnya disebut...",
    options: {
      A: "Sans-serif",
      B: "Script",
      C: "Serif",
      D: "Monospace"
    },
    answer: "C"
  },
  {
    id: 3,
    category: "DKV",
    difficulty: "Mudah",
    question: "Area kosong di sekitar elemen desain yang berfungsi memberi ruang bernapas secara visual disebut...",
    options: {
      A: "Bleed",
      B: "Whitespace",
      C: "Gradient",
      D: "Tracking"
    },
    answer: "B"
  },
  {
    id: 4,
    category: "DKV",
    difficulty: "Sedang",
    question: "Istilah tipografi untuk mengatur jarak spasi secara spesifik antara dua huruf yang bersebelahan disebut...",
    options: {
      A: "Leading",
      B: "Kerning",
      C: "Alignment",
      D: "Baseline"
    },
    answer: "B"
  },
  {
    id: 5,
    category: "DKV",
    difficulty: "Sedang",
    question: "Perbedaan utama antara gambar grafis berbasis vektor dan raster (bitmap) terletak pada...",
    options: {
      A: "Vektor tersusun dari rumus matematis kurva dan garis sehingga tidak pecah saat diperbesar",
      B: "Vektor hanya bisa menyimpan warna hitam dan putih saja",
      C: "Raster memiliki ukuran file yang selalu lebih kecil daripada vektor",
      D: "Raster tidak mendukung transparansi latar belakang"
    },
    answer: "A"
  },
  {
    id: 6,
    category: "DKV",
    difficulty: "Sedang",
    question: "Dalam prinsip Gestalt, kecenderungan mata manusia mengelompokkan objek yang letaknya berdekatan disebut prinsip...",
    options: {
      A: "Closure",
      B: "Continuity",
      C: "Proximity",
      D: "Figure-Ground"
    },
    answer: "C"
  },
  {
    id: 7,
    category: "DKV",
    difficulty: "Sulit",
    question: "Area lebih di luar batas ukuran potong (trim) pada desain cetak agar warna tidak menyisakan tepi putih setelah dipotong disebut...",
    options: {
      A: "Slug",
      B: "Margin",
      C: "Gutter",
      D: "Bleed"
    },
    answer: "D"
  },
  {
    id: 8,
    category: "DKV",
    difficulty: "Sulit",
    question: "Aliran desain grafis asal Swiss tahun 1950-an yang menekankan grid matematis, asimetri, dan tipografi sans-serif bersih dikenal sebagai...",
    options: {
      A: "Art Nouveau",
      B: "International Typographic Style",
      C: "De Stijl",
      D: "Memphis Group"
    },
    answer: "B"
  },
  {
    id: 9,
    category: "DKV",
    difficulty: "Sulit",
    question: "Dalam teori warna, kombinasi tiga warna yang berjarak sama membentuk segitiga sama sisi pada roda warna disebut skema...",
    options: {
      A: "Split-Complementary",
      B: "Analogous",
      C: "Triadic",
      D: "Tetradic"
    },
    answer: "C"
  },

  // ==================== PENGETAHUAN UMUM ====================
  {
    id: 10,
    category: "Pengetahuan Umum",
    difficulty: "Mudah",
    question: "Planet terbesar di tata surya kita yang memiliki bintik merah raksasa adalah...",
    options: {
      A: "Saturnus",
      B: "Jupiter",
      C: "Uranus",
      D: "Neptunus"
    },
    answer: "B"
  },
  {
    id: 11,
    category: "Pengetahuan Umum",
    difficulty: "Mudah",
    question: "Gas yang memiliki persentase terbesar di atmosfer Bumi (sekitar 78%) adalah...",
    options: {
      A: "Oksigen",
      B: "Karbon dioksida",
      C: "Nitrogen",
      D: "Argon"
    },
    answer: "C"
  },
  {
    id: 12,
    category: "Pengetahuan Umum",
    difficulty: "Mudah",
    question: "Ibu kota negara Australia adalah...",
    options: {
      A: "Sydney",
      B: "Melbourne",
      C: "Canberra",
      D: "Perth"
    },
    answer: "C"
  },
  {
    id: 13,
    category: "Pengetahuan Umum",
    difficulty: "Sedang",
    question: "Selat yang memisahkan Pulau Jawa dan Pulau Sumatra adalah...",
    options: {
      A: "Selat Malaka",
      B: "Selat Sunda",
      C: "Selat Bali",
      D: "Selat Karimata"
    },
    answer: "B"
  },
  {
    id: 14,
    category: "Pengetahuan Umum",
    difficulty: "Sedang",
    question: "Dalam tabel periodik unsur kimia, simbol 'Au' melambangkan unsur...",
    options: {
      A: "Perak",
      B: "Aluminium",
      C: "Emas",
      D: "Argon"
    },
    answer: "C"
  },
  {
    id: 15,
    category: "Pengetahuan Umum",
    difficulty: "Sedang",
    question: "Organ tubuh manusia yang berfungsi utama memproduksi cairan empedu untuk membantu pencernaan lemak adalah...",
    options: {
      A: "Pankreas",
      B: "Hati",
      C: "Limpa",
      D: "Ginjal"
    },
    answer: "B"
  },
  {
    id: 16,
    category: "Pengetahuan Umum",
    difficulty: "Sulit",
    question: "Titik terdalam di lautan Bumi yang dikenal sebagai Challenger Deep terletak di...",
    options: {
      A: "Palung Jawa",
      B: "Palung Tonga",
      C: "Palung Mariana",
      D: "Palung Puerto Riko"
    },
    answer: "C"
  },
  {
    id: 17,
    category: "Pengetahuan Umum",
    difficulty: "Sulit",
    question: "Satuan SI (Sistem Internasional) untuk mengukur fluks magnetik adalah...",
    options: {
      A: "Tesla",
      B: "Weber",
      C: "Henry",
      D: "Gauss"
    },
    answer: "B"
  },
  {
    id: 18,
    category: "Pengetahuan Umum",
    difficulty: "Sulit",
    question: "Negara di dunia yang memiliki garis pantai terpanjang adalah...",
    options: {
      A: "Rusia",
      B: "Indonesia",
      C: "Kanada",
      D: "Australia"
    },
    answer: "C"
  },

  // ==================== TEKNOLOGI ====================
  {
    id: 19,
    category: "Teknologi",
    difficulty: "Mudah",
    question: "Kepanjangan dari singkatan 'HTML' dalam pengembangan web adalah...",
    options: {
      A: "Hyper Text Markup Language",
      B: "High Transfer Machine Language",
      C: "Hyperlink Text Management Logic",
      D: "Home Tool Markup Language"
    },
    answer: "A"
  },
  {
    id: 20,
    category: "Teknologi",
    difficulty: "Mudah",
    question: "Satu byte dalam sistem komputasi digital terdiri dari berapa bit?",
    options: {
      A: "4 bit",
      B: "8 bit",
      C: "16 bit",
      D: "32 bit"
    },
    answer: "B"
  },
  {
    id: 21,
    category: "Teknologi",
    difficulty: "Mudah",
    question: "Perangkat keras komputer yang berfungsi sebagai memori jangka pendek sementara saat program berjalan adalah...",
    options: {
      A: "SSD",
      B: "ROM",
      C: "RAM",
      D: "GPU"
    },
    answer: "C"
  },
  {
    id: 22,
    category: "Teknologi",
    difficulty: "Sedang",
    question: "Protokol standar yang digunakan untuk mengenkripsi komunikasi web antara browser dan server adalah...",
    options: {
      A: "FTP",
      B: "HTTP",
      C: "HTTPS",
      D: "SMTP"
    },
    answer: "C"
  },
  {
    id: 23,
    category: "Teknologi",
    difficulty: "Sedang",
    question: "Sistem kontrol versi terdistribusi yang diciptakan oleh Linus Torvalds pada tahun 2005 adalah...",
    options: {
      A: "Subversion",
      B: "Git",
      C: "Docker",
      D: "Mercurial"
    },
    answer: "B"
  },
  {
    id: 24,
    category: "Teknologi",
    difficulty: "Sedang",
    question: "Layanan internet yang menerjemahkan nama domain seperti 'example.com' menjadi alamat IP numerik disebut...",
    options: {
      A: "DHCP",
      B: "NAT",
      C: "DNS",
      D: "VPN"
    },
    answer: "C"
  },
  {
    id: 25,
    category: "Teknologi",
    difficulty: "Sulit",
    question: "Pada kode status HTTP, kode 429 menandakan kondisi...",
    options: {
      A: "Unauthorized (belum terautentikasi)",
      B: "Too Many Requests (melebihi batas permintaan)",
      C: "Gateway Timeout",
      D: "Payload Too Large"
    },
    answer: "B"
  },
  {
    id: 26,
    category: "Teknologi",
    difficulty: "Sulit",
    question: "Kompleksitas waktu rata-rata dari algoritma pencarian biner (Binary Search) pada array terurut berukuran n adalah...",
    options: {
      A: "O(1)",
      B: "O(log n)",
      C: "O(n)",
      D: "O(n log n)"
    },
    answer: "B"
  },
  {
    id: 27,
    category: "Teknologi",
    difficulty: "Sulit",
    question: "Dalam arsitektur jaringan komputer model OSI, lapisan ke-4 yang mengatur pengiriman data ujung-ke-ujung seperti TCP dan UDP adalah...",
    options: {
      A: "Network Layer",
      B: "Session Layer",
      C: "Transport Layer",
      D: "Data Link Layer"
    },
    answer: "C"
  },

  // ==================== SENI DAN KREATIVITAS ====================
  {
    id: 28,
    category: "Seni dan Kreativitas",
    difficulty: "Mudah",
    question: "Lukisan terkenal 'The Starry Night' dengan sapuan kuas langit malam berputar diciptakan oleh...",
    options: {
      A: "Claude Monet",
      B: "Pablo Picasso",
      C: "Vincent van Gogh",
      D: "Salvador Dali"
    },
    answer: "C"
  },
  {
    id: 29,
    category: "Seni dan Kreativitas",
    difficulty: "Mudah",
    question: "Seni melipat kertas tradisional dari Jepang tanpa memotong atau mengelem disebut...",
    options: {
      A: "Ikebana",
      B: "Origami",
      C: "Kintsugi",
      D: "Ukiyo-e"
    },
    answer: "B"
  },
  {
    id: 30,
    category: "Seni dan Kreativitas",
    difficulty: "Mudah",
    question: "Dalam seni rupa tradisional, tiga warna primer pigmen/cat (RYB) adalah...",
    options: {
      A: "Merah, Kuning, Biru",
      B: "Merah, Hijau, Biru",
      C: "Oranye, Ungu, Hijau",
      D: "Hitam, Putih, Abu-abu"
    },
    answer: "A"
  },
  {
    id: 31,
    category: "Seni dan Kreativitas",
    difficulty: "Sedang",
    question: "Teknik melukis dinding dengan cara mengaplikasikan pigmen warna pada plester kapur yang masih basah disebut...",
    options: {
      A: "Impasto",
      B: "Fresco",
      C: "Pointilisme",
      D: "Tempera"
    },
    answer: "B"
  },
  {
    id: 32,
    category: "Seni dan Kreativitas",
    difficulty: "Sedang",
    question: "Alat tradisional berupa wadah bertangkai dari tembaga untuk menorehkan malam panas pada kain batik tulis adalah...",
    options: {
      A: "Canting",
      B: "Gawangan",
      C: "Cap",
      D: "Pahat"
    },
    answer: "A"
  },
  {
    id: 33,
    category: "Seni dan Kreativitas",
    difficulty: "Sedang",
    question: "Metode berpikir kreatif 'Six Thinking Hats' untuk melihat masalah dari enam sudut pandang berbeda diperkenalkan oleh...",
    options: {
      A: "Alex Osborn",
      B: "Edward de Bono",
      C: "Donald Norman",
      D: "Dieter Rams"
    },
    answer: "B"
  },
  {
    id: 34,
    category: "Seni dan Kreativitas",
    difficulty: "Sulit",
    question: "Teknik pencahayaan dalam lukisan Renaisans dan Barok yang menciptakan kontras dramatis antara area sangat terang dan sangat gelap disebut...",
    options: {
      A: "Sfumato",
      B: "Chiaroscuro",
      C: "Trompe-l'oeil",
      D: "Frottage"
    },
    answer: "B"
  },
  {
    id: 35,
    category: "Seni dan Kreativitas",
    difficulty: "Sulit",
    question: "Sekolah seni, desain, dan arsitektur berpengaruh di Jerman (1919-1933) yang didirikan oleh Walter Gropius adalah...",
    options: {
      A: "Bauhaus",
      B: "Futurisme",
      C: "Konstruktivisme",
      D: "Dadaisme"
    },
    answer: "A"
  },
  {
    id: 36,
    category: "Seni dan Kreativitas",
    difficulty: "Sulit",
    question: "Dalam teknik cetak grafis (printmaking), seni cetak tinggi dengan memahat permukaan papan kayu atau linoleum sehingga bagian yang tersisa mencetak tinta disebut...",
    options: {
      A: "Intaglio / Etsa",
      B: "Litografi",
      C: "Relief Print (Cukil Kayu)",
      D: "Serigrafi"
    },
    answer: "C"
  },

  // ==================== SEJARAH ====================
  {
    id: 37,
    category: "Sejarah",
    difficulty: "Mudah",
    question: "Naskah Proklamasi Kemerdekaan Indonesia diketik oleh...",
    options: {
      A: "Mohammad Hatta",
      B: "Sayuti Melik",
      C: "Achmad Soebardjo",
      D: "Sukarni"
    },
    answer: "B"
  },
  {
    id: 38,
    category: "Sejarah",
    difficulty: "Mudah",
    question: "Kerajaan maritim bercorak Buddha yang berpusat di Sumatra dan berjaya menguasai jalur perdagangan Selat Malaka adalah...",
    options: {
      A: "Majapahit",
      B: "Sriwijaya",
      C: "Singasari",
      D: "Tarumanegara"
    },
    answer: "B"
  },
  {
    id: 39,
    category: "Sejarah",
    difficulty: "Mudah",
    question: "Peristiwa penculikan Soekarno dan Hatta oleh golongan muda ke luar Jakarta menjelang proklamasi dikenal sebagai peristiwa...",
    options: {
      A: "Bandung Lautan Api",
      B: "Rengasdengklok",
      C: "Sumpah Pemuda",
      D: "Serangan Umum 1 Maret"
    },
    answer: "B"
  },
  {
    id: 40,
    category: "Sejarah",
    difficulty: "Sedang",
    question: "Penemuan mesin cetak bergerak di Eropa sekitar tahun 1440 yang merevolusi penyebaran literasi dipelopori oleh...",
    options: {
      A: "Johannes Gutenberg",
      B: "Galileo Galilei",
      C: "James Watt",
      D: "Leonardo da Vinci"
    },
    answer: "A"
  },
  {
    id: 41,
    category: "Sejarah",
    difficulty: "Sedang",
    question: "Kongres Pemuda II yang melahirkan ikrar Sumpah Pemuda diselenggarakan di Jakarta pada tanggal...",
    options: {
      A: "20 Mei 1908",
      B: "28 Oktober 1928",
      C: "17 Agustus 1945",
      D: "10 November 1945"
    },
    answer: "B"
  },
  {
    id: 42,
    category: "Sejarah",
    difficulty: "Sedang",
    question: "Peradaban kuno di kawasan Lembah Sungai Tigris dan Efrat yang melahirkan sistem tulisan paku (cuneiform) berada di wilayah...",
    options: {
      A: "Mesir Kuno",
      B: "Mesopotamia",
      C: "Lembah Indus",
      D: "Yunani Kuno"
    },
    answer: "B"
  },
  {
    id: 43,
    category: "Sejarah",
    difficulty: "Sulit",
    question: "Prasasti tertua peninggalan Kerajaan Kutai di Kalimantan Timur yang ditulis dengan aksara Pallawa dan bahasa Sanskerta disebut...",
    options: {
      A: "Prasasti Yupa",
      B: "Prasasti Kedukan Bukit",
      C: "Prasasti Ciaruteun",
      D: "Prasasti Canggal"
    },
    answer: "A"
  },
  {
    id: 44,
    category: "Sejarah",
    difficulty: "Sulit",
    question: "Konferensi Asia-Afrika (KAA) pertama yang melahirkan Dasasila Bandung diselenggarakan pada tahun...",
    options: {
      A: "1949",
      B: "1955",
      C: "1961",
      D: "1965"
    },
    answer: "B"
  },
  {
    id: 45,
    category: "Sejarah",
    difficulty: "Sulit",
    question: "Batu bertulis kuno dengan tiga jenis aksara (Hieroglif Mesir, Demotik, dan Yunani Kuno) yang menjadi kunci penerjemahan hieroglif adalah...",
    options: {
      A: "Kodeks Hammurabi",
      B: "Batu Rosetta",
      C: "Gulungan Laut Mati",
      D: "Silinder Koresh"
    },
    answer: "B"
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { QUIZ_QUESTIONS };
}
