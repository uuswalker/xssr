import type { Artikel } from "./artikel";

export interface PerumahanOwsSpec {
  slug: string;
  nama: string; // e.g. "Perumahan Tegal Asri"
  namaPendek: string; // e.g. "Tegal Asri"
  kelurahan: string;
  kecamatan: string;
  kota: "Karanganyar" | "Sukoharjo" | "Boyolali" | "Surakarta";
  kotaFull: "Kabupaten Karanganyar" | "Kabupaten Sukoharjo" | "Kabupaten Boyolali" | "Kota Surakarta";
  landmarks: string;
  karakter: string;
  profilWarga: string;
  kecamatanSlug: string;
  kecamatanLabel: string;
  kotaSlug: string;
  kotaLabel: string;
  tetangga: { href: string; label: string }[];
  extraKeywords: string[];
}

const PERUMAHAN_OWS_PRIORITAS_1: PerumahanOwsSpec[] = [
  // ================= KARANGANYAR KOTA =================
  {
    slug: "pasang-wifi-perumahan-tegal-asri-bejen",
    nama: "Perumahan Tegal Asri",
    namaPendek: "Tegal Asri",
    kelurahan: "Bejen",
    kecamatan: "Karanganyar",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "Alun-Alun Karanganyar, Taman Pancasila, RSUD Karanganyar, dan koridor Jl. Lawu",
    karakter: "salah satu kompleks hunian terbesar dan terpadat di jantung Kecamatan Karanganyar Kota dengan akses cepat menuju pusat pemerintahan serta jalur wisata Tawangmangu",
    profilWarga: "keluarga ASN, profesional WFH, pelaku bisnis lokal, hingga pelajar yang membutuhkan koneksi stabil sepanjang hari",
    kecamatanSlug: "pasang-wifi-xl-home-karanganyar-kota",
    kecamatanLabel: "Pasang WiFi Karanganyar Kota",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-ringin-asri-bejen/", label: "WiFi Perum Ringin Asri Bejen" },
      { href: "/pasang-wifi-perumahan-jungke-permai-cangakan/", label: "WiFi Perum Jungke Permai" },
      { href: "/pasang-wifi-perumahan-korpri-popongan/", label: "WiFi Perum Korpri Popongan" },
    ],
    extraKeywords: ["wifi bejen karanganyar", "internet perum tegal asri karanganyar", "pasang wifi dekat alun alun karanganyar"],
  },
  {
    slug: "pasang-wifi-perumahan-ringin-asri-bejen",
    nama: "Perumahan Ringin Asri",
    namaPendek: "Ringin Asri",
    kelurahan: "Bejen",
    kecamatan: "Karanganyar",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "kawasan Bejen, Jl. Lawu Karanganyar, Alun-Alun Karanganyar, dan pusat perkantoran Pemkab Karanganyar",
    karakter: "lingkungan perumahan keluarga yang tertata rapi di Bejen dengan kepadatan hunian aktif dan akses mudah ke fasilitas pendidikan maupun layanan kesehatan",
    profilWarga: "keluarga muda, pegawai kantor pemerintahan, serta pengguna smart TV dan CCTV rumah 24 jam",
    kecamatanSlug: "pasang-wifi-xl-home-karanganyar-kota",
    kecamatanLabel: "Pasang WiFi Karanganyar Kota",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-tegal-asri-bejen/", label: "WiFi Perum Tegal Asri Bejen" },
      { href: "/pasang-wifi-perumahan-jungke-permai-cangakan/", label: "WiFi Perum Jungke Permai" },
      { href: "/pasang-wifi-xl-home-cangakan-karanganyar/", label: "Pasang WiFi Cangakan Karanganyar" },
    ],
    extraKeywords: ["wifi perum ringin asri bejen", "pasang wifi bejen karanganyar", "xl home ringin asri karanganyar"],
  },
  {
    slug: "pasang-wifi-perumahan-jungke-permai-cangakan",
    nama: "Perumahan Jungke Permai",
    namaPendek: "Jungke Permai",
    kelurahan: "Cangakan",
    kecamatan: "Karanganyar",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "Pasar Jungke, Jl. Lawu Cangakan, RSUD Karanganyar, dan kompleks perkantoran pusat Karanganyar",
    karakter: "kawasan hunian strategis di Kelurahan Cangakan yang sangat dekat dengan pusat perdagangan Pasar Jungke dan akses utama Solo–Karanganyar",
    profilWarga: "pelaku usaha UMKM, seller online live streaming, dan keluarga dengan banyak perangkat aktif di rumah",
    kecamatanSlug: "pasang-wifi-xl-home-cangakan-karanganyar",
    kecamatanLabel: "Pasang WiFi Cangakan Karanganyar",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-tegal-asri-bejen/", label: "WiFi Perum Tegal Asri Bejen" },
      { href: "/pasang-wifi-perumahan-ringin-asri-bejen/", label: "WiFi Perum Ringin Asri Bejen" },
      { href: "/pasang-wifi-xl-home-karanganyar-kota/", label: "Pasang WiFi Karanganyar Kota" },
    ],
    extraKeywords: ["wifi jungke permai cangakan", "pasang wifi dekat pasar jungke karanganyar", "xl home cangakan karanganyar"],
  },

  // ================= JATEN, KARANGANYAR =================
  {
    slug: "pasang-wifi-perumahan-puri-kahuripan-jati-jaten",
    nama: "Perumahan Puri Kahuripan",
    namaPendek: "Puri Kahuripan",
    kelurahan: "Jati",
    kecamatan: "Jaten",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "Palur Plasa, Flyover Palur, Jl. Raya Solo–Sragen, dan koridor menuju UNS Kentingan",
    karakter: "klaster hunian modern berskala besar di Desa Jati, Jaten yang berkembang sangat cepat sebagai penyangga timur Kota Solo",
    profilWarga: "keluarga pekerja komuter Solo–Karanganyar, pekerja remote WFH, dan penghuni rumah modern dengan perangkat smart home",
    kecamatanSlug: "pasang-wifi-xl-home-jaten",
    kecamatanLabel: "Pasang WiFi Jaten Karanganyar",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-graha-jati-indah-jaten/", label: "WiFi Graha Jati Indah" },
      { href: "/pasang-wifi-perumahan-uns-jati-jaten/", label: "WiFi Perum UNS Jati" },
      { href: "/pasang-wifi-perumahan-josroyo-indah-jaten/", label: "WiFi Perum Josroyo Indah" },
    ],
    extraKeywords: ["wifi puri kahuripan jati jaten", "pasang wifi jati jaten karanganyar", "xl home puri kahuripan jaten"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-karya-sejahtera-4-brujul",
    nama: "Perumahan Griya Karya Sejahtera 4",
    namaPendek: "Griya Karya Sejahtera 4",
    kelurahan: "Brujul",
    kecamatan: "Jaten",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "jalur Jl. Raya Solo–Tawangmangu, kawasan industri & niaga Palur, serta perbatasan Jaten–Tasikmadu",
    karakter: "perumahan berkembang dengan ratusan unit rumah aktif di Brujul, Jaten yang menjadi pilihan utama keluarga muda di timur Solo",
    profilWarga: "keluarga milenial, pekerja swasta area Palur–Solo, dan anak sekolah yang rutin belajar online serta streaming",
    kecamatanSlug: "pasang-wifi-xl-home-jaten",
    kecamatanLabel: "Pasang WiFi Jaten Karanganyar",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-puri-kahuripan-jati-jaten/", label: "WiFi Puri Kahuripan Jati" },
      { href: "/pasang-wifi-perumahan-griya-adi-sawahan-jaten/", label: "WiFi Griya Adi Sawahan" },
      { href: "/pasang-wifi-perumahan-jaten-permai-indah/", label: "WiFi Jaten Permai Indah" },
    ],
    extraKeywords: ["wifi griya karya sejahtera 4 brujul", "pasang wifi brujul jaten karanganyar", "xl home brujul jaten"],
  },
  {
    slug: "pasang-wifi-perumahan-graha-jati-indah-jaten",
    nama: "Perumahan Graha Jati Indah",
    namaPendek: "Graha Jati Indah",
    kelurahan: "Jati",
    kecamatan: "Jaten",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "koridor Jati–Palur, Flyover Palur, RS PKU Muhammadiyah Karanganyar, dan Jl. Raya Solo–Tawangmangu",
    karakter: "lingkungan perumahan mapan dan tenang di Desa Jati dengan jalan lingkungan rapi dan akses langsung ke jalur utama Solo–Karanganyar",
    profilWarga: "keluarga besar, profesional WFH, dan pengguna internet intensif untuk streaming 4K maupun video conference",
    kecamatanSlug: "pasang-wifi-xl-home-jaten",
    kecamatanLabel: "Pasang WiFi Jaten Karanganyar",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-puri-kahuripan-jati-jaten/", label: "WiFi Puri Kahuripan Jati" },
      { href: "/pasang-wifi-perumahan-uns-jati-jaten/", label: "WiFi Perum UNS Jati" },
      { href: "/pasang-wifi-perumahan-graha-pesona-jaten/", label: "WiFi Graha Pesona Jaten" },
    ],
    extraKeywords: ["wifi graha jati indah jaten", "pasang wifi jati jaten", "provider internet graha jati indah"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-adi-sawahan-jaten",
    nama: "Perumahan Griya Adi Sawahan",
    namaPendek: "Griya Adi Sawahan",
    kelurahan: "Jaten",
    kecamatan: "Jaten",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "kawasan Sawahan Jaten, Jl. Raya Palur–Karanganyar, dan pusat aktivitas niaga Kecamatan Jaten",
    karakter: "klaster hunian nyaman di Desa Jaten yang diminati keluarga pekerja karena akses dekat ke Palur, UNS, dan pusat kota Karanganyar",
    profilWarga: "keluarga produktif, pelaku UMKM rumahan, dan pengguna smart TV serta CCTV WiFi",
    kecamatanSlug: "pasang-wifi-xl-home-jaten",
    kecamatanLabel: "Pasang WiFi Jaten Karanganyar",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-jaten-permai-indah/", label: "WiFi Jaten Permai Indah" },
      { href: "/pasang-wifi-perumahan-bumi-graha-jaten/", label: "WiFi Bumi Graha Jaten" },
      { href: "/pasang-wifi-xl-home-palur/", label: "Pasang WiFi Palur" },
    ],
    extraKeywords: ["wifi griya adi sawahan jaten", "pasang wifi sawahan jaten karanganyar", "xl home sawahan jaten"],
  },
  {
    slug: "pasang-wifi-perumahan-uns-jati-jaten",
    nama: "Perumahan UNS Jati",
    namaPendek: "Perum UNS Jati",
    kelurahan: "Jati",
    kecamatan: "Jaten",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "Kampus Universitas Sebelas Maret (UNS) Kentingan, Jembatan Jurug, Palur Plasa, dan kawasan Jati Jaten",
    karakter: "perumahan akademisi dan keluarga di Desa Jati yang sangat dekat dengan Kampus UNS serta pusat pendidikan di Solo Timur",
    profilWarga: "dosen, tenaga pendidik, peneliti, mahasiswa pascasarjana, dan keluarga yang butuh upload simetris kencang untuk Zoom serta riset",
    kecamatanSlug: "pasang-wifi-xl-home-jaten",
    kecamatanLabel: "Pasang WiFi Jaten Karanganyar",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-puri-kahuripan-jati-jaten/", label: "WiFi Puri Kahuripan Jati" },
      { href: "/pasang-wifi-perumahan-graha-jati-indah-jaten/", label: "WiFi Graha Jati Indah" },
      { href: "/pasang-wifi-perumahan-inna-graha-bowan-uns/", label: "WiFi Inna Graha Bowan UNS" },
    ],
    extraKeywords: ["wifi perum uns jati jaten", "pasang wifi dekat uns jati karanganyar", "xl home perum uns jati"],
  },

  // ================= TASIKMADU, KARANGANYAR =================
  {
    slug: "pasang-wifi-perumahan-safira-asri-buran-tasikmadu",
    nama: "Perumahan Safira Asri",
    namaPendek: "Safira Asri",
    kelurahan: "Buran",
    kecamatan: "Tasikmadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "Agrowisata Sondokoro PG Tasikmadu, jalur Buran–Palur, dan akses cepat menuju pusat Karanganyar Kota",
    karakter: "perumahan favorit di Buran, Tasikmadu dengan lingkungan asri, akses jalan lebar, dan hunian aktif yang padat",
    profilWarga: "keluarga modern, profesional yang bekerja di Solo maupun Karanganyar, dan pelajar aktif",
    kecamatanSlug: "pasang-wifi-xl-home-karanganyar-kota",
    kecamatanLabel: "Pasang WiFi Karanganyar Kota",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-bumi-saraswati-tasikmadu/", label: "WiFi Bumi Saraswati Tasikmadu" },
      { href: "/pasang-wifi-perumahan-puri-papahan-tasikmadu/", label: "WiFi Puri Papahan Tasikmadu" },
      { href: "/pasang-wifi-perumahan-bsb-tasikmadu/", label: "WiFi Perum BSB Tasikmadu" },
    ],
    extraKeywords: ["wifi safira asri buran tasikmadu", "pasang wifi buran tasikmadu karanganyar", "xl home safira asri tasikmadu"],
  },

  // ================= COLOMADU, KARANGANYAR =================
  {
    slug: "pasang-wifi-perumahan-permata-hijau-blulukan-colomadu",
    nama: "Perumahan Permata Hijau",
    namaPendek: "Permata Hijau",
    kelurahan: "Blulukan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "Jl. Adi Sucipto, De Tjolomadoe, Bandara Adi Soemarmo, dan perbatasan Jajar–Laweyan Solo",
    karakter: "kompleks hunian strategis di Blulukan, Colomadu yang hanya hitungan menit dari barat Kota Solo dan akses gerbang tol",
    profilWarga: "eksekutif muda, pebisnis, keluarga WFH, dan pengguna internet berkecepatan tinggi tanpa kompromi",
    kecamatanSlug: "pasang-wifi-xl-home-blulukan-colomadu",
    kecamatanLabel: "Pasang WiFi Blulukan Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-griya-padma-blulukan-colomadu/", label: "WiFi Griya Padma Blulukan" },
      { href: "/pasang-wifi-perumahan-permata-buana-blulukan-colomadu/", label: "WiFi Permata Buana Blulukan" },
      { href: "/pasang-wifi-perumahan-blulukan-regency-colomadu/", label: "WiFi Blulukan Regency" },
    ],
    extraKeywords: ["wifi permata hijau blulukan colomadu", "pasang wifi blulukan colomadu", "xl home permata hijau colomadu"],
  },
  {
    slug: "pasang-wifi-perumahan-madu-asri-gawanan-colomadu",
    nama: "Perumahan Madu Asri",
    namaPendek: "Madu Asri",
    kelurahan: "Gawanan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "De Tjolomadoe, Jl. Adi Sucipto Colomadu, Exit Tol Colomadu, dan kawasan komersial Gawanan",
    karakter: "salah satu perumahan besar dan ikonik di Gawanan, Colomadu dengan puluhan blok hunian yang hidup dan berkembang",
    profilWarga: "keluarga besar, pekerja bandara & korporasi, hingga pemilik usaha online rumahan",
    kecamatanSlug: "pasang-wifi-xl-home-colomadu",
    kecamatanLabel: "Pasang WiFi Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-gawanan-indah-colomadu/", label: "WiFi Perum Gawanan Indah" },
      { href: "/pasang-wifi-perumahan-puri-angkasa-1-gawanan-colomadu/", label: "WiFi Puri Angkasa 1 Gawanan" },
      { href: "/pasang-wifi-perumahan-balemadu-colomadu/", label: "WiFi Balemadu Colomadu" },
    ],
    extraKeywords: ["wifi perum madu asri gawanan colomadu", "pasang wifi gawanan colomadu", "xl home madu asri colomadu"],
  },
  {
    slug: "pasang-wifi-perumahan-gawanan-indah-colomadu",
    nama: "Perumahan Gawanan Indah",
    namaPendek: "Gawanan Indah",
    kelurahan: "Gawanan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "koridor Jl. Adi Sucipto, De Tjolomadoe, Bandara Adi Soemarmo, dan akses Tol Trans Jawa",
    karakter: "kawasan perumahan mapan di Gawanan, Colomadu yang dikenal nyaman, aman, dan berjarak dekat dengan pusat kuliner serta pendidikan",
    profilWarga: "keluarga mapan, profesional WFH, dan penghuni dengan kebutuhan streaming TV 4K serta CCTV online",
    kecamatanSlug: "pasang-wifi-xl-home-colomadu",
    kecamatanLabel: "Pasang WiFi Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-madu-asri-gawanan-colomadu/", label: "WiFi Perum Madu Asri" },
      { href: "/pasang-wifi-perumahan-puri-angkasa-1-gawanan-colomadu/", label: "WiFi Puri Angkasa 1" },
      { href: "/pasang-wifi-perumahan-gedongan-indah-colomadu/", label: "WiFi Gedongan Indah Colomadu" },
    ],
    extraKeywords: ["wifi gawanan indah colomadu", "pasang wifi perum gawanan indah", "xl home gawanan colomadu"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-padma-blulukan-colomadu",
    nama: "Perumahan Griya Padma",
    namaPendek: "Griya Padma",
    kelurahan: "Blulukan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "Jl. Adi Sucipto Blulukan, Solo Square, Hotel Alila/Lor In, dan akses cepat menuju pusat Kota Solo",
    karakter: "klaster hunian modern di Blulukan, Colomadu yang sangat strategis di pintu gerbang barat Kota Solo",
    profilWarga: "keluarga muda modern, pekerja remote, dan content creator yang butuh upload stabil",
    kecamatanSlug: "pasang-wifi-xl-home-blulukan-colomadu",
    kecamatanLabel: "Pasang WiFi Blulukan Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-permata-hijau-blulukan-colomadu/", label: "WiFi Permata Hijau Blulukan" },
      { href: "/pasang-wifi-perumahan-palm-permata-blulukan-colomadu/", label: "WiFi Palm Permata Blulukan" },
      { href: "/pasang-wifi-perumahan-blulukan-regency-colomadu/", label: "WiFi Blulukan Regency" },
    ],
    extraKeywords: ["wifi griya padma blulukan colomadu", "pasang wifi griya padma colomadu", "xl home blulukan colomadu"],
  },
  {
    slug: "pasang-wifi-perumahan-permata-buana-blulukan-colomadu",
    nama: "Perumahan Permata Buana",
    namaPendek: "Permata Buana",
    kelurahan: "Blulukan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "Jl. Adi Sucipto, kawasan perhotelan Colomadu, RS JIH Solo, dan perbatasan Laweyan",
    karakter: "hunian eksklusif di Blulukan, Colomadu dengan tata lingkungan modern dan kebutuhan konektivitas rumah pintar yang tinggi",
    profilWarga: "keluarga eksekutif, dokter, pengusaha, dan pekerja hybrid di Solo Raya",
    kecamatanSlug: "pasang-wifi-xl-home-blulukan-colomadu",
    kecamatanLabel: "Pasang WiFi Blulukan Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-permata-hijau-blulukan-colomadu/", label: "WiFi Permata Hijau Blulukan" },
      { href: "/pasang-wifi-perumahan-palm-permata-blulukan-colomadu/", label: "WiFi Palm Permata Blulukan" },
      { href: "/pasang-wifi-perumahan-griya-padma-blulukan-colomadu/", label: "WiFi Griya Padma Blulukan" },
    ],
    extraKeywords: ["wifi permata buana blulukan colomadu", "pasang wifi permata buana colomadu", "internet fiber blulukan"],
  },
  {
    slug: "pasang-wifi-perumahan-palm-permata-blulukan-colomadu",
    nama: "Perumahan Palm Permata",
    namaPendek: "Palm Permata",
    kelurahan: "Blulukan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "koridor Blulukan–Jajar, Jl. Adi Sucipto, RS JIH Solo, dan akses menuju Bandara Adi Soemarmo",
    karakter: "perumahan tertata rapi di Blulukan, Colomadu yang memadukan ketenangan hunian dengan kemudahan akses menuju pusat bisnis Solo",
    profilWarga: "keluarga modern, profesional WFH, dan pengguna layanan hiburan digital 4K serta gaming",
    kecamatanSlug: "pasang-wifi-xl-home-blulukan-colomadu",
    kecamatanLabel: "Pasang WiFi Blulukan Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-permata-buana-blulukan-colomadu/", label: "WiFi Permata Buana Blulukan" },
      { href: "/pasang-wifi-perumahan-permata-hijau-blulukan-colomadu/", label: "WiFi Permata Hijau Blulukan" },
      { href: "/pasang-wifi-perumahan-griya-padma-blulukan-colomadu/", label: "WiFi Griya Padma Blulukan" },
    ],
    extraKeywords: ["wifi palm permata blulukan colomadu", "pasang wifi palm permata colomadu", "xl home palm permata"],
  },
  {
    slug: "pasang-wifi-perumahan-permata-puri-tohudan-colomadu",
    nama: "Perumahan Permata Puri",
    namaPendek: "Permata Puri",
    kelurahan: "Tohudan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "kawasan Tohudan, Exit Tol Ngemplak, De Tjolomadoe, dan jalur penghubung Colomadu–Banjarsari",
    karakter: "perumahan berkembang di Tohudan, Colomadu dengan akses super mudah ke pintu tol dan kawasan utara Kota Solo",
    profilWarga: "keluarga komuter antar-kota, pekerja remote, dan pemilik usaha digital",
    kecamatanSlug: "pasang-wifi-xl-home-colomadu",
    kecamatanLabel: "Pasang WiFi Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-graha-indah-baturan-colomadu/", label: "WiFi Graha Indah Baturan" },
      { href: "/pasang-wifi-perumahan-klodran-indah-colomadu/", label: "WiFi Klodran Indah Colomadu" },
      { href: "/pasang-wifi-perumahan-madu-asri-gawanan-colomadu/", label: "WiFi Madu Asri Gawanan" },
    ],
    extraKeywords: ["wifi permata puri tohudan colomadu", "pasang wifi tohudan colomadu", "xl home permata puri tohudan"],
  },
  {
    slug: "pasang-wifi-perumahan-graha-indah-baturan-colomadu",
    nama: "Perumahan Graha Indah Baturan",
    namaPendek: "Graha Indah Baturan",
    kelurahan: "Baturan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "kawasan Baturan, Fajar Indah, Jl. Adi Sumarmo, RS JIH Solo, dan perbatasan Sumber–Banjarsari",
    karakter: "perumahan populer di Baturan, Colomadu yang berbatasan langsung dengan kawasan elite Sumber dan Fajar Indah Solo",
    profilWarga: "keluarga urban, profesional WFH, hingga pengusaha yang mengandalkan koneksi fiber stabil setiap hari",
    kecamatanSlug: "pasang-wifi-xl-home-colomadu",
    kecamatanLabel: "Pasang WiFi Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-griyan-baru-baturan/", label: "WiFi Griyan Baru Baturan" },
      { href: "/pasang-wifi-perumahan-fajar-indah-jajar/", label: "WiFi Fajar Indah Jajar" },
      { href: "/pasang-wifi-perumahan-permata-puri-tohudan-colomadu/", label: "WiFi Permata Puri Tohudan" },
    ],
    extraKeywords: ["wifi graha indah baturan colomadu", "pasang wifi baturan colomadu", "xl home baturan colomadu"],
  },
  {
    slug: "pasang-wifi-perumahan-puri-pondok-indah-1-malangjiwan",
    nama: "Perumahan Puri Pondok Indah 1",
    namaPendek: "Puri Pondok Indah 1",
    kelurahan: "Malangjiwan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "De Tjolomadoe, Jl. Adi Sucipto Malangjiwan, Bandara Adi Soemarmo, dan Simpang Colomadu",
    karakter: "lingkungan perumahan nyaman di Malangjiwan, Colomadu yang dekat dengan pusat kuliner, sekolah, dan jalur utama menuju Bandara",
    profilWarga: "keluarga aktif, pekerja penerbangan/perhotelan, serta pengguna internet untuk WFH dan hiburan keluarga",
    kecamatanSlug: "pasang-wifi-xl-home-colomadu",
    kecamatanLabel: "Pasang WiFi Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-madu-asri-gawanan-colomadu/", label: "WiFi Madu Asri Gawanan" },
      { href: "/pasang-wifi-perumahan-taman-paulan-colomadu/", label: "WiFi Taman Paulan Colomadu" },
      { href: "/promo-wifi-pondok-permai-colomadu/", label: "WiFi Pondok Permai Colomadu" },
    ],
    extraKeywords: ["wifi puri pondok indah 1 malangjiwan", "pasang wifi malangjiwan colomadu", "xl home malangjiwan colomadu"],
  },
  {
    slug: "pasang-wifi-perumahan-puri-angkasa-1-gawanan-colomadu",
    nama: "Perumahan Puri Angkasa 1",
    namaPendek: "Puri Angkasa 1",
    kelurahan: "Gawanan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    kotaFull: "Kabupaten Karanganyar",
    landmarks: "Bandara Internasional Adi Soemarmo, De Tjolomadoe, Jl. Adi Sucipto, dan kawasan Gawanan Colomadu",
    karakter: "perumahan strategis di Gawanan, Colomadu yang dikenal dekat dengan kawasan bandara dan koridor bisnis Solo Barat",
    profilWarga: "keluarga pegawai bandara/TNI AU, profesional WFH, dan rumah tangga modern",
    kecamatanSlug: "pasang-wifi-xl-home-colomadu",
    kecamatanLabel: "Pasang WiFi Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-gawanan-indah-colomadu/", label: "WiFi Gawanan Indah Colomadu" },
      { href: "/pasang-wifi-perumahan-madu-asri-gawanan-colomadu/", label: "WiFi Madu Asri Gawanan" },
      { href: "/pasang-wifi-perumahan-kopassus-bolon/", label: "WiFi Perum Kopassus Bolon" },
    ],
    extraKeywords: ["wifi puri angkasa 1 gawanan colomadu", "pasang wifi dekat bandara adi soemarmo", "xl home puri angkasa colomadu"],
  },

  // ================= KARTASURA, SUKOHARJO =================
  {
    slug: "pasang-wifi-perumahan-gumpang-agung-kartasura",
    nama: "Perumahan Gumpang Agung",
    namaPendek: "Gumpang Agung",
    kelurahan: "Gumpang",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Transmart Pabelan, Kampus UMS, Jl. Ahmad Yani Kartasura, dan perbatasan Makamhaji–Pajang Solo",
    karakter: "perumahan besar dan padat di Desa Gumpang, Kartasura dengan akses super dekat ke pusat perbelanjaan, kampus UMS, dan barat Kota Solo",
    profilWarga: "keluarga muda, dosen/karyawan UMS, pebisnis online, dan penghuni rumah kos eksklusif",
    kecamatanSlug: "pasang-wifi-xl-home-kartasura",
    kecamatanLabel: "Pasang WiFi Kartasura",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-griya-pratama-gumpang-kartasura/", label: "WiFi Griya Pratama Gumpang" },
      { href: "/pasang-wifi-perumahan-griya-keira-gumpang-kartasura/", label: "WiFi Griya Keira Gumpang" },
      { href: "/pasang-wifi-perumahan-griya-gumpang-kartasura/", label: "WiFi Griya Gumpang Kartasura" },
    ],
    extraKeywords: ["wifi perum gumpang agung kartasura", "pasang wifi gumpang kartasura", "xl home gumpang agung"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-pratama-gumpang-kartasura",
    nama: "Perumahan Griya Pratama Gumpang",
    namaPendek: "Griya Pratama Gumpang",
    kelurahan: "Gumpang",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Transmart Pabelan, UMS Surakarta, Jl. Slamet Riyadi Kartasura, dan akses ke Pajang Solo",
    karakter: "klaster hunian populer di Gumpang, Kartasura dengan kepadatan rumah tangga aktif dan kebutuhan internet cepat tanpa lemot",
    profilWarga: "keluarga pekerja kantoran, freelancer digital, dan mahasiswa/penghuni sewa rumah area Pabelan–Gumpang",
    kecamatanSlug: "pasang-wifi-xl-home-kartasura",
    kecamatanLabel: "Pasang WiFi Kartasura",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-gumpang-agung-kartasura/", label: "WiFi Perum Gumpang Agung" },
      { href: "/pasang-wifi-perumahan-mutiara-regency-gumpang-kartasura/", label: "WiFi Mutiara Regency Gumpang" },
      { href: "/pasang-wifi-perumahan-pondok-asri-gumpang/", label: "WiFi Pondok Asri Gumpang" },
    ],
    extraKeywords: ["wifi griya pratama gumpang kartasura", "pasang wifi griya pratama gumpang", "internet fiber gumpang kartasura"],
  },
  {
    slug: "pasang-wifi-perumahan-ostium-regency-pucangan-kartasura",
    nama: "Perumahan Ostium Regency",
    namaPendek: "Ostium Regency",
    kelurahan: "Pucangan",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Kampus UIN Raden Mas Said Surakarta, Simpang Kartasura, Terminal Kartasura, dan akses Tol Solo–Jogja",
    karakter: "perumahan modern di Pucangan, Kartasura yang berada tepat di kawasan berkembang dekat kampus UIN dan pintu masuk barat Solo Raya",
    profilWarga: "keluarga muda modern, dosen & civitas UIN, pelaku bisnis online, serta pekerja WFH",
    kecamatanSlug: "pasang-wifi-xl-home-kartasura",
    kecamatanLabel: "Pasang WiFi Kartasura",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-puri-cantika-1-ngemplak-kartasura/", label: "WiFi Puri Cantika 1 Kartasura" },
      { href: "/pasang-wifi-perumahan-taman-anggrek-kartasura/", label: "WiFi Taman Anggrek Kartasura" },
      { href: "/pasang-wifi-perumahan-singopuran-kartasura/", label: "WiFi Singopuran Kartasura" },
    ],
    extraKeywords: ["wifi ostium regency pucangan kartasura", "pasang wifi pucangan kartasura", "xl home dekat uin kartasura"],
  },
  {
    slug: "pasang-wifi-perumahan-puri-cantika-1-ngemplak-kartasura",
    nama: "Perumahan Puri Cantika 1",
    namaPendek: "Puri Cantika 1",
    kelurahan: "Ngemplak",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "jalur Ngemplak–Kartasura, Kampus UMS, Exit Tol Colomadu/Kartasura, dan Jl. Ahmad Yani",
    karakter: "klaster hunian modern dan tenang di Ngemplak, Kartasura dengan lingkungan yang ramah keluarga serta konektivitas strategis ke Solo & Jogja",
    profilWarga: "keluarga milenial, pekerja remote, dan pengguna smart home/CCTV rumah",
    kecamatanSlug: "pasang-wifi-xl-home-kartasura",
    kecamatanLabel: "Pasang WiFi Kartasura",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-ostium-regency-pucangan-kartasura/", label: "WiFi Ostium Regency Pucangan" },
      { href: "/pasang-wifi-perumahan-gumpang-agung-kartasura/", label: "WiFi Gumpang Agung Kartasura" },
      { href: "/pasang-wifi-perumahan-bale-singopuran/", label: "WiFi Bale Singopuran" },
    ],
    extraKeywords: ["wifi puri cantika 1 ngemplak kartasura", "pasang wifi ngemplak kartasura", "xl home puri cantika kartasura"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-keira-gumpang-kartasura",
    nama: "Perumahan Griya Keira",
    namaPendek: "Griya Keira",
    kelurahan: "Gumpang",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "kawasan Gumpang, Transmart Pabelan, Kampus UMS, dan RS Ortopedi Prof. Dr. R. Soeharso",
    karakter: "klaster hunian minimalis modern di Gumpang, Kartasura yang digemari keluarga muda karena lokasi dekat pusat perbelanjaan dan akses kota Solo",
    profilWarga: "keluarga muda, pekerja hybrid/WFH, dan pengguna streaming hiburan 4K",
    kecamatanSlug: "pasang-wifi-xl-home-kartasura",
    kecamatanLabel: "Pasang WiFi Kartasura",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-gumpang-agung-kartasura/", label: "WiFi Gumpang Agung" },
      { href: "/pasang-wifi-perumahan-griya-pratama-gumpang-kartasura/", label: "WiFi Griya Pratama Gumpang" },
      { href: "/pasang-wifi-perumahan-mutiara-regency-gumpang-kartasura/", label: "WiFi Mutiara Regency Gumpang" },
    ],
    extraKeywords: ["wifi griya keira gumpang kartasura", "pasang wifi griya keira kartasura", "xl home griya keira"],
  },
  {
    slug: "pasang-wifi-perumahan-mutiara-regency-gumpang-kartasura",
    nama: "Perumahan Mutiara Regency",
    namaPendek: "Mutiara Regency",
    kelurahan: "Gumpang",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Transmart Pabelan, Kampus UMS, Jl. Raya Solo–Kartasura, dan kawasan niaga Gumpang",
    karakter: "hunian eksklusif dan rapi di Gumpang, Kartasura dengan lingkungan aman satu gerbang (one gate system)",
    profilWarga: "keluarga mapan, profesional korporat, dan pelaku bisnis digital",
    kecamatanSlug: "pasang-wifi-xl-home-kartasura",
    kecamatanLabel: "Pasang WiFi Kartasura",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-gumpang-agung-kartasura/", label: "WiFi Gumpang Agung" },
      { href: "/pasang-wifi-perumahan-griya-keira-gumpang-kartasura/", label: "WiFi Griya Keira Gumpang" },
      { href: "/pasang-wifi-perumahan-pondok-asri-gumpang/", label: "WiFi Pondok Asri Gumpang" },
    ],
    extraKeywords: ["wifi mutiara regency gumpang kartasura", "pasang wifi mutiara regency kartasura", "xl home mutiara regency gumpang"],
  },

  // ================= GROGOL / SOLO BARU, SUKOHARJO =================
  {
    slug: "pasang-wifi-perumahan-griya-permata-asri-3-parangjoro",
    nama: "Perumahan Griya Permata Asri 3",
    namaPendek: "Griya Permata Asri 3",
    kelurahan: "Parangjoro",
    kecamatan: "Grogol",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Kawasan Solo Baru, The Park Mall, Pakuwon Mall Solo Baru, RS Indriati, dan Jl. Raya Telukan–Grogol",
    karakter: "perumahan besar yang berkembang pesat di Parangjoro, Grogol dengan akses mudah ke pusat bisnis Solo Baru",
    profilWarga: "keluarga modern, pekerja swasta Solo Baru–Solo, dan pelaku bisnis online rumahan",
    kecamatanSlug: "pasang-wifi-xl-home-grogol",
    kecamatanLabel: "Pasang WiFi Grogol Sukoharjo",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-solo-baru-sektor-10-gedangan/", label: "WiFi Solo Baru Sektor 10" },
      { href: "/pasang-wifi-perumahan-grogol-green-garden-telukan/", label: "WiFi Grogol Green Garden" },
      { href: "/pasang-wifi-xl-home-solo-baru/", label: "Pasang WiFi Solo Baru" },
    ],
    extraKeywords: ["wifi griya permata asri 3 parangjoro", "pasang wifi parangjoro grogol sukoharjo", "xl home parangjoro grogol"],
  },
  {
    slug: "pasang-wifi-perumahan-solo-baru-sektor-10-gedangan",
    nama: "Perumahan Solo Baru Sektor 10",
    namaPendek: "Solo Baru Sektor 10",
    kelurahan: "Gedangan",
    kecamatan: "Grogol",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "The Park Mall Solo Baru, Pakuwon Mall Solo Baru, Bundaran Pandawa, RS Indriati, dan RS Dr. Oen Solo Baru",
    karakter: "kawasan hunian prestisius di Sektor 10 Solo Baru (Gedangan, Grogol) yang terkenal sebagai pusat gaya hidup modern selatan Kota Solo",
    profilWarga: "keluarga eksekutif, pengusaha, profesional WFH, dan rumah tangga dengan banyak perangkat smart TV, CCTV, serta gadget aktif",
    kecamatanSlug: "pasang-wifi-xl-home-solo-baru",
    kecamatanLabel: "Pasang WiFi Solo Baru",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-madegondo-permai-grogol/", label: "WiFi Madegondo Permai" },
      { href: "/pasang-wifi-perumahan-kwarasan-permai-grogol/", label: "WiFi Kwarasan Permai" },
      { href: "/pasang-wifi-perumahan-viena-solo-baru/", label: "WiFi Viena Solo Baru" },
    ],
    extraKeywords: ["wifi solo baru sektor 10 gedangan", "pasang wifi gedangan grogol sukoharjo", "xl home solo baru sektor 10"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-alam-asri-3-kadokan-grogol",
    nama: "Perumahan Griya Alam Asri 3",
    namaPendek: "Griya Alam Asri 3",
    kelurahan: "Kadokan",
    kecamatan: "Grogol",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Jembatan Bacem, kawasan Solo Baru, RS Dr. Oen Solo Baru, dan akses cepat menuju Pasar Kliwon Solo",
    karakter: "perumahan tertata rapi di Kadokan, Grogol yang lokasinya sangat dekat dengan perbatasan selatan Kota Solo dan kawasan bisnis Solo Baru",
    profilWarga: "keluarga produktif, pelaku UMKM & online shop, serta pekerja kantoran Solo Raya",
    kecamatanSlug: "pasang-wifi-xl-home-grogol",
    kecamatanLabel: "Pasang WiFi Grogol Sukoharjo",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-griya-gading-makmur-grogol/", label: "WiFi Griya Gading Makmur" },
      { href: "/pasang-wifi-perumahan-gading-permai-grogol/", label: "WiFi Gading Permai Grogol" },
      { href: "/pasang-wifi-xl-home-solo-baru/", label: "Pasang WiFi Solo Baru" },
    ],
    extraKeywords: ["wifi griya alam asri 3 kadokan grogol", "pasang wifi kadokan grogol sukoharjo", "xl home kadokan grogol"],
  },
  {
    slug: "pasang-wifi-perumahan-ottawa-telukan-grogol",
    nama: "Perumahan Ottawa Telukan",
    namaPendek: "Perum Ottawa Telukan",
    kelurahan: "Telukan",
    kecamatan: "Grogol",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Jl. Raya Telukan, kawasan industri & komersial Grogol, The Park Mall Solo Baru, dan RS Indriati",
    karakter: "klaster hunian modern di Telukan, Grogol yang diminati keluarga muda berkat akses strategis antara Solo Baru dan Sukoharjo Kota",
    profilWarga: "keluarga muda, pekerja profesional, dan gamer/streamer yang butuh latency ping rendah",
    kecamatanSlug: "pasang-wifi-xl-home-grogol",
    kecamatanLabel: "Pasang WiFi Grogol Sukoharjo",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-grogol-green-garden-telukan/", label: "WiFi Grogol Green Garden" },
      { href: "/pasang-wifi-perumahan-grogol-indah-telukan/", label: "WiFi Grogol Indah Telukan" },
      { href: "/pasang-wifi-perumahan-brentwood-telukan/", label: "WiFi Brentwood Telukan" },
    ],
    extraKeywords: ["wifi perum ottawa telukan grogol", "pasang wifi telukan grogol sukoharjo", "xl home ottawa telukan"],
  },
  {
    slug: "pasang-wifi-perumahan-madegondo-permai-grogol",
    nama: "Perumahan Madegondo Permai",
    namaPendek: "Madegondo Permai",
    kelurahan: "Madegondo",
    kecamatan: "Grogol",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "The Park Mall Solo Baru, Pakuwon Mall, RS Indriati, Jl. Ir. Soekarno Solo Baru, dan Bundaran Pandawa",
    karakter: "perumahan mapan tepat di jantung Madegondo, Solo Baru yang dikelilingi mall, rumah sakit internasional, dan pusat kuliner",
    profilWarga: "keluarga urban, pebisnis, tenaga medis, dan pekerja WFH yang membutuhkan WiFi super stabil tanpa FUP",
    kecamatanSlug: "pasang-wifi-xl-home-solo-baru",
    kecamatanLabel: "Pasang WiFi Solo Baru",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-solo-baru-sektor-10-gedangan/", label: "WiFi Solo Baru Sektor 10" },
      { href: "/pasang-wifi-perumahan-kwarasan-permai-grogol/", label: "WiFi Kwarasan Permai" },
      { href: "/pasang-wifi-tirtamaya-residence-solo-baru/", label: "WiFi Tirtamaya Residence" },
    ],
    extraKeywords: ["wifi madegondo permai grogol", "pasang wifi madegondo solo baru", "xl home madegondo permai"],
  },
  {
    slug: "pasang-wifi-perumahan-kwarasan-permai-grogol",
    nama: "Perumahan Kwarasan Permai",
    namaPendek: "Kwarasan Permai",
    kelurahan: "Kwarasan",
    kecamatan: "Grogol",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "kawasan Kwarasan Solo Baru, RS Dr. Oen Solo Baru, The Park Mall, dan koridor menuju Cemani–Serengan Solo",
    karakter: "lingkungan perumahan nyaman dan strategis di Kwarasan, Grogol yang hanya beberapa menit dari pusat Solo Baru maupun Kota Solo",
    profilWarga: "keluarga mapan, pelaku usaha online, dan penghuni rumah dengan kebutuhan internet cepat 24 jam",
    kecamatanSlug: "pasang-wifi-xl-home-grogol",
    kecamatanLabel: "Pasang WiFi Grogol Sukoharjo",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-madegondo-permai-grogol/", label: "WiFi Madegondo Permai" },
      { href: "/pasang-wifi-perumahan-solo-baru-sektor-10-gedangan/", label: "WiFi Solo Baru Sektor 10" },
      { href: "/pasang-wifi-xl-home-cemani/", label: "Pasang WiFi Cemani" },
    ],
    extraKeywords: ["wifi kwarasan permai grogol", "pasang wifi kwarasan solo baru", "xl home kwarasan grogol"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-gading-makmur-grogol",
    nama: "Perumahan Griya Gading Makmur",
    namaPendek: "Griya Gading Makmur",
    kelurahan: "Grogol",
    kecamatan: "Grogol",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Jl. Raya Grogol, kawasan bisnis Solo Baru, Bundaran Pandawa, dan perbatasan Serengan Kota Solo",
    karakter: "perumahan tertata di pusat Kecamatan Grogol dengan akses langsung ke jalur utama Solo–Sukoharjo",
    profilWarga: "keluarga pekerja, pelaku UMKM rumahan, dan pengguna smart TV/CCTV",
    kecamatanSlug: "pasang-wifi-xl-home-grogol",
    kecamatanLabel: "Pasang WiFi Grogol Sukoharjo",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-gading-permai-grogol/", label: "WiFi Gading Permai Grogol" },
      { href: "/pasang-wifi-perumahan-griya-alam-asri-3-kadokan-grogol/", label: "WiFi Griya Alam Asri 3" },
      { href: "/pasang-wifi-xl-home-solo-baru/", label: "Pasang WiFi Solo Baru" },
    ],
    extraKeywords: ["wifi griya gading makmur grogol", "pasang wifi grogol sukoharjo", "xl home griya gading makmur"],
  },
  {
    slug: "pasang-wifi-perumahan-grogol-green-garden-telukan",
    nama: "Perumahan Grogol Green Garden",
    namaPendek: "Grogol Green Garden",
    kelurahan: "Telukan",
    kecamatan: "Grogol",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Jl. Raya Telukan–Solo Baru, RS Indriati, Pakuwon Mall Solo Baru, dan kawasan niaga Grogol",
    karakter: "klaster hunian modern berkonsep asri di Telukan, Grogol yang menjadi pilihan keluarga muda di koridor selatan Solo Baru",
    profilWarga: "keluarga muda, pekerja remote/WFH, dan penghuni rumah modern dengan perangkat terhubung banyak",
    kecamatanSlug: "pasang-wifi-xl-home-grogol",
    kecamatanLabel: "Pasang WiFi Grogol Sukoharjo",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-ottawa-telukan-grogol/", label: "WiFi Perum Ottawa Telukan" },
      { href: "/pasang-wifi-perumahan-grogol-indah-telukan/", label: "WiFi Grogol Indah Telukan" },
      { href: "/pasang-wifi-perumahan-seroja-telukan/", label: "WiFi Seroja Telukan" },
    ],
    extraKeywords: ["wifi grogol green garden telukan", "pasang wifi grogol green garden", "xl home telukan grogol"],
  },

  // ================= MOJOLABAN, SUKOHARJO =================
  {
    slug: "pasang-wifi-perumahan-taman-plumbon-indah-mojolaban",
    nama: "Perumahan Taman Plumbon Indah",
    namaPendek: "Taman Plumbon Indah",
    kelurahan: "Plumbon",
    kecamatan: "Mojolaban",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Jl. Raya Bekonang–Palur, kawasan Mojolaban, akses cepat ke Jembatan Jurug/UNS, dan perbatasan Solo Timur",
    karakter: "perumahan besar dan rindang di Plumbon, Mojolaban dengan lingkungan kekeluargaan yang aktif dan terus berkembang",
    profilWarga: "keluarga pekerja Solo–Sukoharjo, pelaku usaha rumahan, dan pelajar yang membutuhkan koneksi stabil",
    kecamatanSlug: "pasang-wifi-xl-home-mojolaban",
    kecamatanLabel: "Pasang WiFi Mojolaban",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-griya-mutiara-demakan-mojolaban/", label: "WiFi Griya Mutiara Demakan" },
      { href: "/pasang-wifi-perumahan-joho-mojolaban/", label: "WiFi Perum Joho Mojolaban" },
      { href: "/pasang-wifi-perumahan-gardena-palm-asri-mojolaban/", label: "WiFi Gardena Palm Asri" },
    ],
    extraKeywords: ["wifi taman plumbon indah mojolaban", "pasang wifi plumbon mojolaban sukoharjo", "xl home taman plumbon indah"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-mutiara-demakan-mojolaban",
    nama: "Perumahan Griya Mutiara Demakan",
    namaPendek: "Griya Mutiara Demakan",
    kelurahan: "Demakan",
    kecamatan: "Mojolaban",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "kawasan Demakan Mojolaban, Jl. Raya Bekonang–Solo, Jembatan Bacem, dan akses ke Semanggi/Pasar Kliwon Solo",
    karakter: "perumahan nyaman di Desa Demakan, Mojolaban yang berjarak dekat dari timur Kota Solo dan pusat niaga Bekonang",
    profilWarga: "keluarga muda, pengusaha lokal, dan pengguna internet untuk WFH, sekolah online, serta hiburan",
    kecamatanSlug: "pasang-wifi-xl-home-mojolaban",
    kecamatanLabel: "Pasang WiFi Mojolaban",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-taman-plumbon-indah-mojolaban/", label: "WiFi Taman Plumbon Indah" },
      { href: "/pasang-wifi-perumahan-griya-klumprit-mojolaban/", label: "WiFi Griya Klumprit Mojolaban" },
      { href: "/pasang-wifi-perumahan-joho-mojolaban/", label: "WiFi Perum Joho Mojolaban" },
    ],
    extraKeywords: ["wifi griya mutiara demakan mojolaban", "pasang wifi demakan mojolaban sukoharjo", "xl home demakan mojolaban"],
  },

  // ================= SUKOHARJO KOTA & POLOKARTO =================
  {
    slug: "pasang-wifi-perumahan-griya-alta-mutiara-bulakan-sukoharjo",
    nama: "Perumahan Griya Alta Mutiara",
    namaPendek: "Griya Alta Mutiara",
    kelurahan: "Bulakan",
    kecamatan: "Sukoharjo",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Alun-Alun Satya Negara Sukoharjo, RSUD Ir. Soekarno, Kampus Univet Bantara, dan Jl. Jenderal Sudirman",
    karakter: "perumahan modern di Kelurahan Bulakan yang dekat dengan pusat pemerintahan, rumah sakit, dan sentra pendidikan Sukoharjo Kota",
    profilWarga: "keluarga ASN, tenaga kesehatan, dosen/mahasiswa Univet, dan pelaku usaha lokal",
    kecamatanSlug: "pasang-wifi-xl-home-sukoharjo-kota",
    kecamatanLabel: "Pasang WiFi Sukoharjo Kota",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-zada-regency-1-bulakan-sukoharjo/", label: "WiFi Zada Regency 1 Bulakan" },
      { href: "/pasang-wifi-perumahan-permata-tegal-sari-bulakrejo/", label: "WiFi Permata Tegalsari Bulakrejo" },
      { href: "/pasang-wifi-perumahan-bulakrejo-sukoharjo/", label: "WiFi Perum Bulakrejo" },
    ],
    extraKeywords: ["wifi griya alta mutiara bulakan sukoharjo", "pasang wifi bulakan sukoharjo", "xl home bulakan sukoharjo"],
  },
  {
    slug: "pasang-wifi-perumahan-permata-tegal-sari-bulakrejo",
    nama: "Perumahan Permata Tegalsari",
    namaPendek: "Permata Tegalsari",
    kelurahan: "Bulakrejo",
    kecamatan: "Sukoharjo",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "kawasan Bulakrejo, jalur utama Solo–Sukoharjo (Jl. Jenderal Sudirman), dan RS Nirmala Suri",
    karakter: "perumahan strategis di Bulakrejo yang menjadi pintu masuk utara Sukoharjo Kota dengan akses cepat menuju Solo Baru",
    profilWarga: "keluarga komuter Sukoharjo–Solo, pekerja WFH, dan penghuni rumah modern",
    kecamatanSlug: "pasang-wifi-xl-home-sukoharjo-kota",
    kecamatanLabel: "Pasang WiFi Sukoharjo Kota",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-bulakrejo-sukoharjo/", label: "WiFi Perum Bulakrejo" },
      { href: "/pasang-wifi-perumahan-griya-alta-mutiara-bulakan-sukoharjo/", label: "WiFi Griya Alta Mutiara" },
      { href: "/pasang-wifi-perumahan-zada-regency-1-bulakan-sukoharjo/", label: "WiFi Zada Regency 1" },
    ],
    extraKeywords: ["wifi permata tegalsari bulakrejo sukoharjo", "pasang wifi bulakrejo sukoharjo", "xl home permata tegalsari"],
  },
  {
    slug: "pasang-wifi-perumahan-zada-regency-1-bulakan-sukoharjo",
    nama: "Perumahan Zada Regency 1",
    namaPendek: "Zada Regency 1",
    kelurahan: "Bulakan",
    kecamatan: "Sukoharjo",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "Alun-Alun Satya Negara, Kampus Univet Bantara Sukoharjo, dan pusat perkantoran Sukoharjo Kota",
    karakter: "klaster hunian minimalis modern di Bulakan, Sukoharjo Kota dengan tata blok rapi dan lingkungan yang nyaman untuk keluarga",
    profilWarga: "keluarga muda modern, pegawai kantoran, dan pelaku bisnis online di Sukoharjo",
    kecamatanSlug: "pasang-wifi-xl-home-sukoharjo-kota",
    kecamatanLabel: "Pasang WiFi Sukoharjo Kota",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-griya-alta-mutiara-bulakan-sukoharjo/", label: "WiFi Griya Alta Mutiara" },
      { href: "/pasang-wifi-perumahan-permata-tegal-sari-bulakrejo/", label: "WiFi Permata Tegalsari" },
      { href: "/pasang-wifi-perumahan-bulakrejo-sukoharjo/", label: "WiFi Perum Bulakrejo" },
    ],
    extraKeywords: ["wifi zada regency 1 bulakan sukoharjo", "pasang wifi zada regency sukoharjo", "xl home zada regency"],
  },
  {
    slug: "pasang-wifi-perumahan-citra-jaya-wonorejo-polokarto",
    nama: "Perumahan Citra Jaya Wonorejo",
    namaPendek: "Citra Jaya Wonorejo",
    kelurahan: "Wonorejo",
    kecamatan: "Polokarto",
    kota: "Sukoharjo",
    kotaFull: "Kabupaten Sukoharjo",
    landmarks: "jalur Jl. Raya Sukoharjo–Karanganyar, kawasan Bekonang, dan akses cepat menuju Sukoharjo Kota",
    karakter: "perumahan berkembang di Wonorejo, Polokarto yang sudah dilengkapi infrastruktur jaringan fiber optik FTTH aktif untuk kebutuhan rumah tangga modern",
    profilWarga: "keluarga produktif, pelaku UMKM lokal, pelajar, dan pekerja komuter Sukoharjo–Karanganyar",
    kecamatanSlug: "pasang-wifi-xl-home-sukoharjo-kota",
    kecamatanLabel: "Pasang WiFi Sukoharjo Kota",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-griya-alta-mutiara-bulakan-sukoharjo/", label: "WiFi Griya Alta Mutiara" },
      { href: "/pasang-wifi-perumahan-taman-plumbon-indah-mojolaban/", label: "WiFi Taman Plumbon Indah" },
      { href: "/pasang-wifi-xl-home-mojolaban/", label: "Pasang WiFi Mojolaban" },
    ],
    extraKeywords: ["wifi perum citra jaya wonorejo polokarto", "pasang wifi polokarto sukoharjo", "xl home wonorejo polokarto"],
  },
];

export function buildPerumahanArticle(p: PerumahanOwsSpec): Artikel {
  const waBase = "https://wa.me/6287778999141?text=";
  const waCek = waBase + encodeURIComponent(`Halo Sales Resmi XL Home Solo, saya warga ${p.nama} (${p.kelurahan}, ${p.kecamatan}) mau cek tiang fiber FTTH & promo pasang baru`);
  const wa20 = waBase + encodeURIComponent(`Halo Sales XL Home, saya warga ${p.namaPendek} ${p.kelurahan} mau pasang Paket Starter 20 Mbps (Rp 185.000/bln)`);
  const wa250 = waBase + encodeURIComponent(`Halo Sales XL Home, saya warga ${p.namaPendek} ${p.kelurahan} mau pasang Paket Spark 250 Mbps (Rp 229.000/bln, Gratis Pasang Rp 0)`);
  const wa400 = waBase + encodeURIComponent(`Halo Sales XL Home, saya warga ${p.namaPendek} ${p.kelurahan} mau pasang Paket Spark 400 Mbps (Rp 299.000/bln, Gratis Pasang Rp 0)`);

  const title = `Pasang WiFi Fiber di ${p.nama} ${p.kelurahan} ${p.kota} Mulai 185rb ⚡ Bebas FUP`;
  const description = `Jaringan FTTH 100% Fiber Optik XL Home resmi aktif di ${p.nama}, ${p.kelurahan}, ${p.kecamatan}, ${p.kota}! Mulai Rp 185rb/bln bebas FUP & Gratis Pasang Rp 0 (paket 250 Mbps+). WA: 0877-7899-9141.`;
  const keywords = [
    `pasang wifi ${p.namaPendek.toLowerCase()}`,
    `wifi ${p.nama.toLowerCase()}`,
    `pasang wifi ${p.kelurahan.toLowerCase()} ${p.kecamatan.toLowerCase()}`,
    `xl home ${p.namaPendek.toLowerCase()} ${p.kota.toLowerCase()}`,
    `internet fiber ${p.namaPendek.toLowerCase()}`,
    `wifi tanpa fup ${p.kecamatan.toLowerCase()} ${p.kota.toLowerCase()}`,
    ...p.extraKeywords,
  ];

  const faqs = [
    {
      q: `Apakah ${p.nama} ${p.kelurahan} sudah tercover jaringan fiber optik (FTTH) XL Home?`,
      a: `Ya, ${p.nama} di ${p.kelurahan}, Kecamatan ${p.kecamatan}, ${p.kotaFull} sudah terverifikasi masuk cakupan jaringan 100% FTTH (Fiber To The Home) XL Home. Anda dapat langsung mengirim share location dan nomor blok/rumah ke WhatsApp sales resmi 0877-7899-9141 untuk pengecekan port tiang ODP/FAT terdekat secara instan.`,
    },
    {
      q: `Berapa harga paket dan biaya pasang WiFi XL Home di ${p.nama}?`,
      a: `Tersedia Paket Starter 20 Mbps seharga Rp 185.000/bulan (belum PPN 11%) dengan biaya instalasi Rp 100.000 (sekali bayar). Untuk paket favorit keluarga Spark 250 Mbps (Rp 229.000/bulan belum PPN 11%) dan Spark 400 Mbps (Rp 299.000/bulan belum PPN 11%), biaya pemasangan GRATIS Rp 0 dan sudah dipinjamkan modem router WiFi fiber.`,
    },
    {
      q: `Apakah internet XL Home di ${p.namaPendek} ada batasan kuota (FUP)?`,
      a: `Tidak ada FUP sama sekali (100% Unlimited murni). Kecepatan download dan upload simetris 1:1 tetap stabil sepanjang bulan meski dipakai streaming 4K, Zoom WFH, CCTV online, dan gaming bersamaan di jam sibuk malam hari.`,
    },
    {
      q: `Berapa lama proses pemasangan baru WiFi di ${p.nama}?`,
      a: `Setelah lokasi dan ketersediaan port ODP terkonfirmasi, pendaftaran dilakukan secara online via WhatsApp sales resmi (tanpa perlu datang ke kantor). Teknisi akan menghubungi Anda untuk jadwal tarikan kabel fiber dan instalasi biasanya selesai dalam 1–2 hari kerja (khusus pemasangan baru).`,
    },
  ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `Pasang WiFi Fiber di ${p.nama} ${p.kelurahan} ${p.kota}: 100% FTTH Tanpa FUP`,
      description,
      author: { "@type": "Organization", name: "XL Home Solo Raya" },
      publisher: { "@type": "Organization", name: "XL Home Solo Raya" },
      datePublished: "2026-11-29",
      dateModified: "2026-11-29",
      mainEntityOfPage: `https://xlhomesolo.com/${p.slug}/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const tetanggaHtml = p.tetangga
    .map(
      (t) =>
        `<a href="${t.href}" style="background:#f1f5f9; color:#0f172a; padding:6px 12px; border-radius:6px; font-size:13px; text-decoration:none;">${t.label}</a>`
    )
    .join("");

  const bodyHtml = `
    <div class="featured-snippet-box" style="background:#f0fdf4; border:1.5px solid #037e64; border-radius:12px; padding:18px 20px; margin:16px 0 24px;">
      <p style="margin:0 0 10px; font-size:16px; font-weight:800; color:#0f172a;">
        📌 Ringkasan Cepat: Pasang WiFi XL Home di ${p.nama} (${p.kelurahan}, ${p.kecamatan})
      </p>
      <ul style="margin:0; padding-left:20px; font-size:14px; color:#334155; line-height:1.7;">
        <li><strong>Status Jaringan:</strong> Terverifikasi <strong>100% FTTH (Fiber Optic)</strong> aktif di kawasan ${p.nama}, ${p.kelurahan}.</li>
        <li><strong>Paket Paling Hemat:</strong> <strong>Starter 20 Mbps</strong> — Rp 185.000/bln (belum PPN 11%), biaya pasang Rp 100.000.</li>
        <li><strong>Paket Best Seller Keluarga:</strong> <strong>Spark 250 Mbps</strong> — Rp 229.000/bln (belum PPN 11%), <strong>Gratis Biaya Pasang Rp 0</strong>.</li>
        <li><strong>Keunggulan Utama:</strong> Unlimited murni <strong>tanpa FUP</strong>, kecepatan simetris 1:1, dan pendaftaran pasang baru 100% online via WhatsApp Sales Resmi <strong>0877-7899-9141</strong>.</li>
      </ul>
    </div>

    <h2>Internet 100% Fiber Optik (FTTH) Resmi Aktif di ${p.nama} ${p.kelurahan}</h2>
    <p><strong>${p.nama}</strong> di ${p.kelurahan}, Kecamatan ${p.kecamatan}, ${p.kotaFull} merupakan ${p.karakter}. Lokasinya yang dekat dengan <strong>${p.landmarks}</strong> membuat kawasan ini dihuni oleh ${p.profilWarga}.</p>

    <p>Kabar baik bagi seluruh warga ${p.namaPendek}: jaringan <strong>XL Home Fiber (100% FTTH / Fiber To The Home)</strong> kini sudah tergelar langsung menggunakan kabel serat optik murni hingga ke rumah — bukan jaringan tembaga lama ataupun koneksi wireless yang rentan gangguan cuaca. Dengan kecepatan simetris 1:1 dan jaminan <strong>bebas FUP</strong>, koneksi tetap ngebut baik pagi saat WFH maupun malam saat jam sibuk keluarga.</p>

    <div class="info-box" style="background:#f0fdf4; border-left:4px solid #037e64; padding:16px 20px; border-radius:8px; margin:24px 0;">
      <strong style="color:#037e64; font-size:16px;">Kenapa Warga ${p.namaPendek} Memilih XL Home Fiber?</strong>
      <ul style="margin:8px 0 0 18px; line-height:1.7; font-size:14px; color:#333;">
        <li><strong>100% Fiber Optik Murni (FTTH):</strong> Ping stabil rendah untuk gaming, video call Zoom/Teams, dan live streaming jualan tanpa buffering.</li>
        <li><strong>Bebas Batas Kuota (Zero FUP):</strong> Kecepatan tidak pernah diturunkan di akhir bulan berapa pun pemakaian keluarga Anda.</li>
        <li><strong>Gratis Biaya Pasang Rp 0:</strong> Berlaku untuk paket Spark 250 Mbps ke atas (hemat biaya instalasi di awal).</li>
        <li><strong>Anti Pungli &amp; Transparan:</strong> Pendaftaran resmi langsung dibantu Sales Solo Raya (0877-7899-9141) tanpa biaya siluman.</li>
      </ul>
    </div>

    <h2>Daftar Paket &amp; Harga Pasang WiFi di ${p.nama} (2026)</h2>
    <p>Pilih paket internet rumah yang paling sesuai dengan jumlah perangkat dan aktivitas keluarga Anda di ${p.namaPendek}, ${p.kecamatan}:</p>

    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:16px; margin:24px 0 32px;">
      <div style="border:2px solid #e2e8f0; border-radius:12px; padding:20px; background:#fff; display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <span style="color:#64748b; font-size:12px; font-weight:700; text-transform:uppercase;">Hemat Harian</span>
          <h3 style="margin:4px 0 8px; font-size:19px; color:#0f172a;">Starter 20 Mbps</h3>
          <div style="font-size:23px; font-weight:800; color:#037e64; margin-bottom:2px;">Rp 185.000<span style="font-size:13px; font-weight:400; color:#64748b;">/bln</span></div>
          <div style="font-size:11.5px; color:#64748b; margin-bottom:10px;">*Belum termasuk PPN 11%</div>
          <ul style="padding-left:18px; margin:0 0 16px; font-size:13px; color:#475569; line-height:1.6;">
            <li>Ideal untuk 1–3 perangkat aktif</li>
            <li>Browsing, YouTube HD, medsos &amp; Zoom</li>
            <li>Biaya pasang: <strong>Rp 100.000</strong> (sekali bayar)</li>
            <li>100% Fiber Unlimited Tanpa FUP</li>
          </ul>
        </div>
        <a href="${wa20}" target="_blank" rel="noopener noreferrer" style="display:block; text-align:center; background:#037e64; color:#fff; padding:10px 14px; border-radius:8px; font-weight:700; text-decoration:none; font-size:14px;">Daftar 20 Mbps (185rb)</a>
      </div>

      <div style="border:2px solid #037e64; border-radius:12px; padding:20px; background:#f0fdf4; display:flex; flex-direction:column; justify-content:space-between; position:relative; box-shadow:0 4px 12px rgba(3,126,100,0.15);">
        <div style="position:absolute; top:-11px; right:16px; background:#037e64; color:#fff; font-size:11px; font-weight:800; padding:2px 10px; border-radius:999px;">BEST SELLER SOLO RAYA</div>
        <div>
          <span style="color:#037e64; font-size:12px; font-weight:700; text-transform:uppercase;">Keluarga Modern &amp; WFH</span>
          <h3 style="margin:4px 0 8px; font-size:19px; color:#0f172a;">Spark 250 Mbps</h3>
          <div style="font-size:23px; font-weight:800; color:#037e64; margin-bottom:2px;">Rp 229.000<span style="font-size:13px; font-weight:400; color:#64748b;">/bln</span></div>
          <div style="font-size:11.5px; color:#64748b; margin-bottom:10px;">*Belum termasuk PPN 11%</div>
          <ul style="padding-left:18px; margin:0 0 16px; font-size:13px; color:#475569; line-height:1.6;">
            <li>Lega untuk 4–8 perangkat bersamaan</li>
            <li>Streaming Smart TV 4K + CCTV + Gaming</li>
            <li><strong>Gratis Biaya Pasang Rp 0</strong></li>
            <li>100% Fiber Simetris Tanpa FUP</li>
          </ul>
        </div>
        <a href="${wa250}" target="_blank" rel="noopener noreferrer" style="display:block; text-align:center; background:#037e64; color:#fff; padding:10px 14px; border-radius:8px; font-weight:700; text-decoration:none; font-size:14px;">Daftar 250 Mbps (229rb)</a>
      </div>

      <div style="border:2px solid #e2e8f0; border-radius:12px; padding:20px; background:#fff; display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <span style="color:#64748b; font-size:12px; font-weight:700; text-transform:uppercase;">Power User &amp; Live Jualan</span>
          <h3 style="margin:4px 0 8px; font-size:19px; color:#0f172a;">Spark 400 Mbps</h3>
          <div style="font-size:23px; font-weight:800; color:#037e64; margin-bottom:2px;">Rp 299.000<span style="font-size:13px; font-weight:400; color:#64748b;">/bln</span></div>
          <div style="font-size:11.5px; color:#64748b; margin-bottom:10px;">*Belum termasuk PPN 11%</div>
          <ul style="padding-left:18px; margin:0 0 16px; font-size:13px; color:#475569; line-height:1.6;">
            <li>Cocok untuk 8–15 perangkat / rumah 2 lantai</li>
            <li>Upload kilat untuk live TikTok/Shopee &amp; WFH</li>
            <li><strong>Gratis Biaya Pasang Rp 0</strong></li>
            <li>100% Fiber Simetris Tanpa FUP</li>
          </ul>
        </div>
        <a href="${wa400}" target="_blank" rel="noopener noreferrer" style="display:block; text-align:center; background:#037e64; color:#fff; padding:10px 14px; border-radius:8px; font-weight:700; text-decoration:none; font-size:14px;">Daftar 400 Mbps (299rb)</a>
      </div>
    </div>

    <h2>Perbandingan XL Home Fiber vs WiFi Ber-FUP di ${p.kecamatan}</h2>
    <div style="overflow-x:auto; margin:16px 0 28px;">
      <table style="width:100%; border-collapse:collapse; font-size:14px; background:#fff; border:1px solid #e2e8f0;">
        <thead>
          <tr style="background:#037e64; color:#fff; text-align:left;">
            <th style="padding:10px 12px;">Fitur Layanan</th>
            <th style="padding:10px 12px;">XL Home Fiber (FTTH)</th>
            <th style="padding:10px 12px;">Provider Konvensional Ber-FUP</th>
          </tr>
        </thead>
        <tbody>
          <tr style="border-bottom:1px solid #e2e8f0;">
            <td style="padding:10px 12px; font-weight:600;">Batasan Kuota (FUP)</td>
            <td style="padding:10px 12px; color:#037e64; font-weight:700;">100% Tanpa FUP (Unlimited Murni)</td>
            <td style="padding:10px 12px; color:#64748b;">Kecepatan turun di akhir bulan</td>
          </tr>
          <tr style="border-bottom:1px solid #e2e8f0; background:#f8fafc;">
            <td style="padding:10px 12px; font-weight:600;">Rasio Download : Upload</td>
            <td style="padding:10px 12px; color:#037e64; font-weight:700;">Simetris 1:1</td>
            <td style="padding:10px 12px; color:#64748b;">Asimetris (upload jauh lebih kecil)</td>
          </tr>
          <tr style="border-bottom:1px solid #e2e8f0;">
            <td style="padding:10px 12px; font-weight:600;">Biaya Pasang (250 Mbps+)</td>
            <td style="padding:10px 12px; color:#037e64; font-weight:700;">Gratis Rp 0</td>
            <td style="padding:10px 12px; color:#64748b;">Sering dikenakan biaya instalasi</td>
          </tr>
          <tr style="background:#f8fafc;">
            <td style="padding:10px 12px; font-weight:600;">Pendaftaran Pasang Baru</td>
            <td style="padding:10px 12px; color:#037e64; font-weight:700;">Online via WA, tanpa ke kantor</td>
            <td style="padding:10px 12px; color:#64748b;">Antre atau proses verifikasi lama</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>Cara Cek Port Tiang ODP &amp; Daftar Pasang Baru di ${p.nama}</h2>
    <p>Proses pendaftaran pemasangan baru untuk warga ${p.nama} (${p.kelurahan}, ${p.kecamatan}) sangat mudah dan cepat:</p>
    <ol style="margin-left:20px; line-height:1.8; font-size:15px; color:#333;">
      <li>Cek lokasi rumah Anda langsung di halaman <a href="/cek-jaringan/" style="color:#037e64; font-weight:700;">Cek Jaringan XL Home Solo Raya</a> atau hubungi WhatsApp Sales Resmi di <strong>0877-7899-9141</strong>.</li>
      <li>Kirimkan <strong>Share Location Google Maps</strong> serta alamat lengkap (Blok &amp; Nomor Rumah di ${p.namaPendek}).</li>
      <li>Tim kami langsung mengecek ketersediaan port tiang ODP/FAT terdekat di depan gang atau blok rumah Anda.</li>
      <li>Pilih paket favorit (Starter 20 Mbps, Spark 250 Mbps, atau 400 Mbps), tentukan jadwal kedatangan teknisi, dan WiFi fiber siap aktif!</li>
    </ol>
    <p style="font-size:13px; color:#64748b;"><em>Catatan: Layanan melalui halaman ini khusus untuk pendaftaran pemasangan baru (FTTH) wilayah Solo Raya.</em></p>

    <div class="cta-box" style="background:linear-gradient(135deg, #037e64 0%, #025946 100%); color:#fff; padding:28px; border-radius:12px; text-align:center; margin:36px 0;">
      <h3 style="color:#fff; font-size:22px; margin-bottom:8px;">Warga ${p.nama} ${p.kelurahan}? Cek Slot Tiang Hari Ini!</h3>
      <p style="color:#e2e8f0; font-size:15px; margin-bottom:20px; max-width:600px; margin-left:auto; margin-right:auto;">Kirim share location Anda sekarang untuk cek port fiber FTTH dan klaim promo Gratis Biaya Pasang Rp 0 untuk paket Spark 250 Mbps+.</p>
      <a href="${waCek}" target="_blank" rel="noopener noreferrer" style="background:#fff; color:#037e64; padding:12px 24px; border-radius:8px; font-weight:700; text-decoration:none; display:inline-block; font-size:15px;">
        Chat Sales Resmi WhatsApp (0877-7899-9141)
      </a>
    </div>

    <h2>Area Layanan &amp; Perumahan Sekitar ${p.kecamatan}, ${p.kota}</h2>
    <p>Lihat juga panduan pemasangan WiFi fiber di perumahan terdekat serta informasi lengkap paket Solo Raya:</p>
    <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:12px;">
      <a href="/${p.kecamatanSlug}/" style="background:#f1f5f9; color:#0f172a; padding:6px 12px; border-radius:6px; font-size:13px; text-decoration:none;">${p.kecamatanLabel}</a>
      <a href="/${p.kotaSlug}/" style="background:#f1f5f9; color:#0f172a; padding:6px 12px; border-radius:6px; font-size:13px; text-decoration:none;">${p.kotaLabel}</a>
      ${tetanggaHtml}
      <a href="/cek-jaringan/" style="background:#f0fdf4; color:#037e64; border:1px solid #037e64; padding:6px 12px; border-radius:6px; font-size:13px; font-weight:600; text-decoration:none;">Cek Jaringan Fiber Online</a>
      <a href="/biaya-pasang-wifi-solo-raya/" style="background:#f1f5f9; color:#0f172a; padding:6px 12px; border-radius:6px; font-size:13px; text-decoration:none;">Rincian Biaya Pasang Solo Raya</a>
    </div>
  `;

  return {
    slug: p.slug,
    title,
    description,
    keywords,
    ogTitle: title,
    ogDescription: description,
    ogImage: "https://xlhomesolo.com/images/banner-xlsatu-jadi-xlhome.webp",
    schemas,
    faqs,
    hero: {
      crumb: `<a href='https://xlhomesolo.com/'>Beranda</a> / <a href='/area-layanan/'>Area Layanan</a> / ${p.nama} ${p.kelurahan}`,
      h1: `Pasang WiFi Fiber di ${p.nama} ${p.kelurahan} ${p.kota}`,
      sub: `Jaringan 100% FTTH Fiber Optik aktif di ${p.nama}, ${p.kelurahan}, Kec. ${p.kecamatan}. Unlimited murni tanpa FUP mulai Rp 185rb/bln.`,
      meta: `Kel. ${p.kelurahan} · Kec. ${p.kecamatan}, ${p.kota} · 100% FTTH Tanpa FUP · Gratis Pasang Rp 0 (250 Mbps+)`,
    },
    headerCta: waCek,
    bodyHtml,
  };
}

export function registerPerumahanOwsArticles(target: Record<string, Artikel>): void {
  for (const spec of PERUMAHAN_OWS_PRIORITAS_1) {
    if (!target[spec.slug]) {
      target[spec.slug] = buildPerumahanArticle(spec);
    }
  }
}
