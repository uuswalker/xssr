import type { Artikel } from "./artikel";
import { buildPerumahanArticle, type PerumahanOwsSpec } from "./artikel-perumahan-ows";

interface P3Seed {
  slug: string;
  nama: string;
  namaPendek: string;
  kelurahan: string;
  kecamatan: string;
  kota: "Karanganyar" | "Sukoharjo" | "Boyolali";
  karakter: string;
  extraKeywords: string[];
}

interface KecMeta {
  landmarks: string;
  profilWarga: string;
  kecamatanSlug: string;
  kecamatanLabel: string;
  kotaSlug: string;
  kotaLabel: string;
  tetangga: { href: string; label: string }[];
}

const KEC_META: Record<string, KecMeta> = {
  Baki: {
    landmarks: "koridor Jl. Mangesti Raya Gentan, Luwes Gentan, kawasan Solo Baru, dan perbatasan Laweyan Solo",
    profilWarga: "keluarga urban barat daya Solo, profesional WFH, dan pengguna internet rumah intensif",
    kecamatanSlug: "pasang-wifi-xl-home-baki",
    kecamatanLabel: "Pasang WiFi Baki Sukoharjo",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-songgolangit-gentan-baki/", label: "WiFi Songgolangit Gentan" },
      { href: "/pasang-wifi-perumahan-jetis-permai-gentan/", label: "WiFi Jetis Permai Gentan" },
      { href: "/pasang-wifi-perumahan-griya-yasa-gentan/", label: "WiFi Griya Yasa Gentan" },
    ],
  },
  Mojolaban: {
    landmarks: "Jl. Raya Bekonang–Palur, Flyover Palur, Jembatan Jurug/UNS, dan perbatasan Solo Timur",
    profilWarga: "keluarga pekerja Solo–Sukoharjo, pelaku UMKM rumahan, dan pelajar aktif",
    kecamatanSlug: "pasang-wifi-xl-home-mojolaban",
    kecamatanLabel: "Pasang WiFi Mojolaban",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-taman-plumbon-indah-mojolaban/", label: "WiFi Taman Plumbon Indah" },
      { href: "/pasang-wifi-perumahan-griya-adi-2-sapen-mojolaban/", label: "WiFi Griya Adi 2 Sapen" },
      { href: "/pasang-wifi-perumahan-joho-mojolaban/", label: "WiFi Perum Joho Mojolaban" },
    ],
  },
  Kartasura: {
    landmarks: "Kampus UMS, UIN Raden Mas Said, Transmart Pabelan, Simpang Kartasura, dan akses Tol Solo–Jogja",
    profilWarga: "keluarga muda, dosen/karyawan kampus, pekerja remote, dan pemilik usaha digital",
    kecamatanSlug: "pasang-wifi-xl-home-kartasura",
    kecamatanLabel: "Pasang WiFi Kartasura",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-gumpang-agung-kartasura/", label: "WiFi Gumpang Agung Kartasura" },
      { href: "/pasang-wifi-perumahan-ostium-regency-pucangan-kartasura/", label: "WiFi Ostium Regency Pucangan" },
      { href: "/pasang-wifi-perumahan-gonilan-asri-kartasura/", label: "WiFi Gonilan Asri Kartasura" },
    ],
  },
  Gatak: {
    landmarks: "koridor Mayang–Gatak, perbatasan Baki & Kartasura, Stasiun Gawok, dan akses cepat menuju Jl. Raya Solo–Jogja",
    profilWarga: "keluarga produktif, pekerja komuter Solo–Klaten, dan pelajar aktif",
    kecamatanSlug: "pasang-wifi-xl-home-baki",
    kecamatanLabel: "Pasang WiFi Baki & Sekitarnya",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-griya-bumi-raya-waru-baki/", label: "WiFi Griya Bumi Raya Waru" },
      { href: "/pasang-wifi-perumahan-ostium-regency-pucangan-kartasura/", label: "WiFi Ostium Regency Kartasura" },
      { href: "/pasang-wifi-xl-home-kartasura/", label: "Pasang WiFi Kartasura" },
    ],
  },
  Nguter: {
    landmarks: "Jl. Raya Solo–Wonogiri, Pasar Nguter, kawasan industri & niaga Nguter, dan akses menuju Sukoharjo Kota",
    profilWarga: "keluarga pekerja, pelaku usaha UMKM lokal, dan penghuni rumah modern yang butuh WiFi stabil",
    kecamatanSlug: "pasang-wifi-xl-home-sukoharjo-kota",
    kecamatanLabel: "Pasang WiFi Sukoharjo Kota",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-parama-residence-nguter/", label: "WiFi Parama Residence Nguter" },
      { href: "/pasang-wifi-perumahan-griya-alta-mutiara-bulakan-sukoharjo/", label: "WiFi Griya Alta Mutiara" },
      { href: "/pasang-wifi-perumahan-bumi-manunggal-permai-combongan/", label: "WiFi Bumi Manunggal Permai" },
    ],
  },
  Sukoharjo: {
    landmarks: "Alun-Alun Satya Negara Sukoharjo, RSUD Ir. Soekarno, Kampus Univet Bantara, dan Jl. Jenderal Sudirman",
    profilWarga: "keluarga ASN, tenaga kesehatan, akademisi Univet, dan pelaku usaha di Sukoharjo Kota",
    kecamatanSlug: "pasang-wifi-xl-home-sukoharjo-kota",
    kecamatanLabel: "Pasang WiFi Sukoharjo Kota",
    kotaSlug: "wifi-sukoharjo",
    kotaLabel: "Pasang WiFi Sukoharjo Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-permata-tegal-sari-bulakrejo/", label: "WiFi Permata Tegalsari Bulakrejo" },
      { href: "/pasang-wifi-perumahan-bumi-manunggal-permai-combongan/", label: "WiFi Bumi Manunggal Permai" },
      { href: "/pasang-wifi-perumahan-griya-bhina-karya-sukoharjo/", label: "WiFi Griya Bhina Karya" },
    ],
  },
  Colomadu: {
    landmarks: "Jl. Adi Sucipto, De Tjolomadoe, Bandara Adi Soemarmo, dan Exit Tol Colomadu/Ngemplak",
    profilWarga: "eksekutif muda, pekerja korporasi & bandara, keluarga WFH, dan pebisnis online",
    kecamatanSlug: "pasang-wifi-xl-home-colomadu",
    kecamatanLabel: "Pasang WiFi Colomadu",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-permata-hijau-blulukan-colomadu/", label: "WiFi Permata Hijau Blulukan" },
      { href: "/pasang-wifi-perumahan-madu-asri-gawanan-colomadu/", label: "WiFi Madu Asri Gawanan" },
      { href: "/pasang-wifi-perumahan-permata-puri-tohudan-colomadu/", label: "WiFi Permata Puri Tohudan" },
    ],
  },
  Gondangrejo: {
    landmarks: "kawasan Plesungan–Mojosongo, jalur Solo–Purwodadi, akses RSUD Dr. Moewardi, dan Exit Tol Gondangrejo",
    profilWarga: "keluarga muda, pekerja komuter utara Kota Solo, dan pengguna internet harian tanpa FUP",
    kecamatanSlug: "pasang-wifi-xl-home-gondangrejo",
    kecamatanLabel: "Pasang WiFi Gondangrejo",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-griya-adiwangsa-3-plesungan/", label: "WiFi Griya Adiwangsa 3" },
      { href: "/pasang-wifi-perumahan-permata-plesungan/", label: "WiFi Permata Plesungan" },
      { href: "/pasang-wifi-perumahan-tower-hill-mojosongo-plesungan/", label: "WiFi Tower Hill Mojosongo" },
    ],
  },
  Tasikmadu: {
    landmarks: "Agrowisata Sondokoro PG Tasikmadu, jalur Buran–Palur, dan pusat kota Karanganyar",
    profilWarga: "keluarga produktif, pekerja komuter Solo–Karanganyar, dan pelajar aktif",
    kecamatanSlug: "pasang-wifi-xl-home-karanganyar-kota",
    kecamatanLabel: "Pasang WiFi Karanganyar Kota",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-safira-asri-buran-tasikmadu/", label: "WiFi Safira Asri Buran" },
      { href: "/pasang-wifi-perumahan-karangasri-regency-buran/", label: "WiFi Karangasri Regency" },
      { href: "/pasang-wifi-perumahan-griya-karya-sejahtera-ngijo/", label: "WiFi Griya Karya Sejahtera Ngijo" },
    ],
  },
  Karanganyar: {
    landmarks: "Alun-Alun Karanganyar, Taman Pancasila, RSUD Karanganyar, dan Jl. Lawu",
    profilWarga: "keluarga ASN, profesional WFH, pelaku bisnis lokal, dan pengguna smart TV/CCTV",
    kecamatanSlug: "pasang-wifi-xl-home-karanganyar-kota",
    kecamatanLabel: "Pasang WiFi Karanganyar Kota",
    kotaSlug: "wifi-karanganyar",
    kotaLabel: "Pasang WiFi Karanganyar Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-tegal-asri-bejen/", label: "WiFi Perum Tegal Asri Bejen" },
      { href: "/pasang-wifi-perumahan-ringin-asri-bejen/", label: "WiFi Perum Ringin Asri Bejen" },
      { href: "/pasang-wifi-perumahan-wahyu-utomo-bejen-karanganyar/", label: "WiFi Perum Wahyu Utomo" },
    ],
  },
  Sawit: {
    landmarks: "kawasan Sawit Boyolali, koridor Jl. Raya Solo–Jogja (Delanggu–Kartasura), dan wisata air Pengging Banyudono",
    profilWarga: "keluarga pekerja komuter Boyolali–Solo, pelaku UMKM, dan pengguna internet rumah modern",
    kecamatanSlug: "pasang-wifi-xl-home-banyudono",
    kecamatanLabel: "Pasang WiFi Banyudono & Sekitarnya",
    kotaSlug: "wifi-boyolali",
    kotaLabel: "Pasang WiFi Boyolali Lengkap",
    tetangga: [
      { href: "/pasang-wifi-perumahan-klewer-indah-sawit/", label: "WiFi Klewer Indah Sawit" },
      { href: "/pasang-wifi-perumahan-griya-salaam-banyudono/", label: "WiFi Griya Salaam Banyudono" },
      { href: "/pasang-wifi-xl-home-boyolali-kota/", label: "Pasang WiFi Boyolali Kota" },
    ],
  },
};

const P3_SEEDS: P3Seed[] = [
  // === BAKI, SUKOHARJO ===
  {
    slug: "pasang-wifi-perumahan-candi-residence-gentan-baki",
    nama: "Perumahan Candi Residence",
    namaPendek: "Candi Residence",
    kelurahan: "Gentan",
    kecamatan: "Baki",
    kota: "Sukoharjo",
    karakter: "klaster hunian modern dan eksklusif di Gentan, Baki yang dekat koridor Jl. Mangesti Raya dan perbatasan barat daya Solo",
    extraKeywords: ["wifi candi residence gentan baki", "pasang wifi candi residence gentan"],
  },
  {
    slug: "pasang-wifi-perumahan-gentan-asri-deluxe-baki",
    nama: "Perumahan Gentan Asri Deluxe",
    namaPendek: "Gentan Asri Deluxe",
    kelurahan: "Gentan",
    kecamatan: "Baki",
    kota: "Sukoharjo",
    karakter: "hunian eksklusif di kawasan Gentan, Baki dengan tata blok rapi dan akses cepat menuju Luwes Gentan serta Solo Baru",
    extraKeywords: ["wifi gentan asri deluxe baki", "pasang wifi gentan asri deluxe"],
  },
  {
    slug: "pasang-wifi-perumahan-citra-santika-purbayan-baki",
    nama: "Perumahan Citra Santika Purbayan",
    namaPendek: "Citra Santika Purbayan",
    kelurahan: "Purbayan",
    kecamatan: "Baki",
    kota: "Sukoharjo",
    karakter: "klaster hunian nyaman di Purbayan, Baki yang berbatasan langsung dengan Pajang dan Makamhaji Solo",
    extraKeywords: ["wifi citra santika purbayan baki", "pasang wifi citra santika purbayan"],
  },
  {
    slug: "pasang-wifi-perumahan-panama-regency-siwal-baki",
    nama: "Perumahan Panama Regency",
    namaPendek: "Panama Regency",
    kelurahan: "Siwal",
    kecamatan: "Baki",
    kota: "Sukoharjo",
    karakter: "klaster hunian minimalis modern di Siwal, Baki yang nyaman untuk keluarga muda pekerja area Solo Raya",
    extraKeywords: ["wifi panama regency siwal baki", "pasang wifi siwal baki sukoharjo"],
  },
  {
    slug: "pasang-wifi-perumahan-purbayan-permai-baki",
    nama: "Perumahan Purbayan Permai",
    namaPendek: "Purbayan Permai",
    kelurahan: "Purbayan",
    kecamatan: "Baki",
    kota: "Sukoharjo",
    karakter: "perumahan mapan di Purbayan, Baki yang sangat dekat dengan kawasan Pajang, Gentan, dan Solo Square",
    extraKeywords: ["wifi purbayan permai baki", "pasang wifi purbayan permai sukoharjo"],
  },
  {
    slug: "pasang-wifi-perumahan-central-park-solo-baru-baki",
    nama: "Perumahan Central Park Solo Baru",
    namaPendek: "Central Park Solo Baru",
    kelurahan: "Gedongan",
    kecamatan: "Baki",
    kota: "Sukoharjo",
    karakter: "klaster hunian modern prestisius di koridor Gedongan–Solo Baru (Baki) yang dekat dengan The Park Mall, Pakuwon Mall, dan RS Indriati",
    extraKeywords: ["wifi central park solo baru", "pasang wifi central park solo baru baki"],
  },
  {
    slug: "pasang-wifi-perumahan-citra-purbayan-santosa-1-baki",
    nama: "Perumahan Citra Purbayan Santosa 1",
    namaPendek: "Citra Purbayan Santosa 1",
    kelurahan: "Purbayan",
    kecamatan: "Baki",
    kota: "Sukoharjo",
    karakter: "klaster keluarga di Purbayan, Baki yang dekat jalur utama menuju Solo Selatan dan kawasan Kartasura",
    extraKeywords: ["wifi citra purbayan santosa 1", "pasang wifi citra purbayan santosa"],
  },
  {
    slug: "pasang-wifi-perumahan-naira-1-residence-bakipandeyan",
    nama: "Perumahan Naira 1 Residence",
    namaPendek: "Naira 1 Residence",
    kelurahan: "Bakipandeyan",
    kecamatan: "Baki",
    kota: "Sukoharjo",
    karakter: "klaster modern di Bakipandeyan, Baki yang strategis antara Gentan, Solo Baru, dan pusat Kecamatan Baki",
    extraKeywords: ["wifi naira 1 residence bakipandeyan", "pasang wifi bakipandeyan baki"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-pesona-gentan-baki",
    nama: "Perumahan Griya Pesona Gentan",
    namaPendek: "Griya Pesona Gentan",
    kelurahan: "Gentan",
    kecamatan: "Baki",
    kota: "Sukoharjo",
    karakter: "lingkungan hunian asri di Gentan, Baki yang digemari keluarga urban karena akses cepat ke Kota Solo",
    extraKeywords: ["wifi griya pesona gentan baki", "pasang wifi griya pesona gentan"],
  },

  // === MOJOLABAN, SUKOHARJO ===
  {
    slug: "pasang-wifi-perumahan-pondok-indah-wirun-mojolaban",
    nama: "Perumahan Pondok Indah Wirun",
    namaPendek: "Pondok Indah Wirun",
    kelurahan: "Wirun",
    kecamatan: "Mojolaban",
    kota: "Sukoharjo",
    karakter: "perumahan tertata di Desa Wirun, Mojolaban yang dekat jalur Bekonang–Solo dan kawasan industri kreatif Wirun",
    extraKeywords: ["wifi pondok indah wirun mojolaban", "pasang wifi wirun mojolaban"],
  },
  {
    slug: "pasang-wifi-perumahan-permata-lawu-residence-palur",
    nama: "Perumahan Permata Lawu Residence",
    namaPendek: "Permata Lawu Residence",
    kelurahan: "Palur",
    kecamatan: "Mojolaban",
    kota: "Sukoharjo",
    karakter: "klaster hunian modern di Palur, Mojolaban yang sangat dekat Flyover Palur, Palur Plasa, dan Kampus UNS",
    extraKeywords: ["wifi permata lawu residence palur", "pasang wifi permata lawu mojolaban"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-adi-sektor-3-palur",
    nama: "Perumahan Griya Adi Sektor 3 Palur",
    namaPendek: "Griya Adi Sektor 3",
    kelurahan: "Palur",
    kecamatan: "Mojolaban",
    kota: "Sukoharjo",
    karakter: "perumahan keluarga strategis di Palur, Mojolaban dengan akses cepat ke jalur Solo–Karanganyar",
    extraKeywords: ["wifi griya adi sektor 3 palur", "pasang wifi griya adi palur"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-paloma-joho-mojolaban",
    nama: "Perumahan Griya Paloma Joho",
    namaPendek: "Griya Paloma Joho",
    kelurahan: "Joho",
    kecamatan: "Mojolaban",
    kota: "Sukoharjo",
    karakter: "klaster hunian nyaman di Desa Joho, Mojolaban yang dekat kawasan Palur dan perbatasan timur Solo",
    extraKeywords: ["wifi griya paloma joho mojolaban", "pasang wifi griya paloma joho"],
  },
  {
    slug: "pasang-wifi-perumahan-teratai-townhouse-plumbon",
    nama: "Perumahan Teratai Townhouse Plumbon",
    namaPendek: "Teratai Townhouse",
    kelurahan: "Plumbon",
    kecamatan: "Mojolaban",
    kota: "Sukoharjo",
    karakter: "hunian townhouse modern di Plumbon, Mojolaban dengan lingkungan rapi dan jaringan fiber optik FTTH aktif",
    extraKeywords: ["wifi teratai townhouse plumbon", "pasang wifi teratai townhouse mojolaban"],
  },

  // === KARTASURA, SUKOHARJO ===
  {
    slug: "pasang-wifi-perumahan-puri-ngemplak-kartasura",
    nama: "Perumahan Puri Ngemplak",
    namaPendek: "Puri Ngemplak",
    kelurahan: "Ngemplak",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    karakter: "perumahan modern di Ngemplak, Kartasura yang strategis dekat akses Tol Solo–Jogja dan Kampus UMS",
    extraKeywords: ["wifi puri ngemplak kartasura", "pasang wifi puri ngemplak"],
  },
  {
    slug: "pasang-wifi-perumahan-citra-alam-mandiri-2-kartasura",
    nama: "Perumahan Citra Alam Mandiri 2 (Pabelan & Gonilan)",
    namaPendek: "Citra Alam Mandiri 2",
    kelurahan: "Pabelan",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    karakter: "klaster hunian strategis yang membentang di Pabelan dan Gonilan, Kartasura — hanya beberapa menit dari Kampus UMS dan Transmart Pabelan",
    extraKeywords: ["wifi citra alam mandiri 2 pabelan gonilan", "pasang wifi citra alam mandiri kartasura"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-kratonan-2-pucangan",
    nama: "Perumahan Griya Kratonan 2",
    namaPendek: "Griya Kratonan 2",
    kelurahan: "Pucangan",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    karakter: "perumahan nyaman di Pucangan, Kartasura yang dekat Kampus UIN Raden Mas Said dan Simpang Kartasura",
    extraKeywords: ["wifi griya kratonan 2 pucangan", "pasang wifi griya kratonan kartasura"],
  },
  {
    slug: "pasang-wifi-perumahan-pertiwi-asri-1-ngabeyan",
    nama: "Perumahan Pertiwi Asri 1 Ngabeyan",
    namaPendek: "Pertiwi Asri 1",
    kelurahan: "Ngabeyan",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    karakter: "perumahan strategis di Ngabeyan, Kartasura yang berada di pusat aktivitas bisnis dan perniagaan Kartasura",
    extraKeywords: ["wifi pertiwi asri 1 ngabeyan kartasura", "pasang wifi ngabeyan kartasura"],
  },
  {
    slug: "pasang-wifi-perumahan-bengawan-solo-pabelan-kartasura",
    nama: "Perumahan Bengawan Solo Pabelan",
    namaPendek: "Perum Bengawan Solo",
    kelurahan: "Pabelan",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    karakter: "perumahan strategis di Pabelan, Kartasura tepat di kawasan emas dekat Kampus UMS, Transmart Pabelan, dan RS Ortopedi Soeharso",
    extraKeywords: ["wifi perum bengawan solo pabelan", "pasang wifi pabelan kartasura"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-serba-asri-gumpang",
    nama: "Perumahan Griya Serba Asri",
    namaPendek: "Griya Serba Asri",
    kelurahan: "Gumpang",
    kecamatan: "Kartasura",
    kota: "Sukoharjo",
    karakter: "perumahan nyaman di Gumpang, Kartasura dengan akses mudah menuju barat Kota Solo dan kawasan Pabelan",
    extraKeywords: ["wifi griya serba asri gumpang", "pasang wifi griya serba asri kartasura"],
  },

  // === GATAK, NGUTER & SUKOHARJO KOTA ===
  {
    slug: "pasang-wifi-perumahan-mayang-agung-1-gatak",
    nama: "Perumahan Mayang Agung 1",
    namaPendek: "Mayang Agung 1",
    kelurahan: "Mayang",
    kecamatan: "Gatak",
    kota: "Sukoharjo",
    karakter: "perumahan strategis di Mayang, Gatak yang dekat perbatasan Baki dan Kartasura dengan jaringan fiber optik FTTH aktif",
    extraKeywords: ["wifi perum mayang agung 1 gatak", "pasang wifi mayang gatak sukoharjo"],
  },
  {
    slug: "pasang-wifi-perumahan-puri-artha-sentosa-mayang-gatak",
    nama: "Perumahan Puri Artha Sentosa",
    namaPendek: "Puri Artha Sentosa",
    kelurahan: "Mayang",
    kecamatan: "Gatak",
    kota: "Sukoharjo",
    karakter: "klaster hunian modern di Desa Mayang, Gatak yang diminati keluarga pekerja koridor Solo–Kartasura–Gatak",
    extraKeywords: ["wifi puri artha sentosa mayang gatak", "pasang wifi gatak sukoharjo"],
  },
  {
    slug: "pasang-wifi-perumahan-widoro-makmur-kepuh-nguter",
    nama: "Perumahan Widoro Makmur",
    namaPendek: "Widoro Makmur",
    kelurahan: "Kepuh",
    kecamatan: "Nguter",
    kota: "Sukoharjo",
    karakter: "perumahan aktif di Kepuh, Nguter yang sudah dilalui jaringan 100% FTTH XL Home untuk koneksi internet stabil tanpa FUP",
    extraKeywords: ["wifi perum widoro makmur kepuh nguter", "pasang wifi nguter sukoharjo"],
  },
  {
    slug: "pasang-wifi-perumahan-graha-harmony-bulakrejo-2",
    nama: "Perumahan Graha Harmony Bulakrejo 2",
    namaPendek: "Graha Harmony Bulakrejo 2",
    kelurahan: "Bulakrejo",
    kecamatan: "Sukoharjo",
    kota: "Sukoharjo",
    karakter: "klaster minimalis modern di Bulakrejo, Sukoharjo Kota yang dekat jalur protokol Jl. Jenderal Sudirman",
    extraKeywords: ["wifi graha harmony bulakrejo 2", "pasang wifi graha harmony bulakrejo"],
  },
  {
    slug: "pasang-wifi-perumahan-cluster-combongan-3-sukoharjo",
    nama: "Perumahan Cluster Combongan 3",
    namaPendek: "Cluster Combongan 3",
    kelurahan: "Combongan",
    kecamatan: "Sukoharjo",
    kota: "Sukoharjo",
    karakter: "klaster hunian nyaman di Combongan, Sukoharjo Kota yang dekat Alun-Alun Satya Negara dan pusat pemerintahan",
    extraKeywords: ["wifi cluster combongan 3 sukoharjo", "pasang wifi combongan 3 sukoharjo"],
  },

  // === COLOMADU, KARANGANYAR ===
  {
    slug: "pasang-wifi-perumahan-chrisma-regency-blulukan-colomadu",
    nama: "Perumahan Chrisma Regency",
    namaPendek: "Chrisma Regency",
    kelurahan: "Blulukan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    karakter: "hunian eksklusif di Blulukan, Colomadu yang hanya hitungan menit dari Jl. Adi Sucipto dan pusat barat Kota Solo",
    extraKeywords: ["wifi chrisma regency blulukan colomadu", "pasang wifi chrisma regency"],
  },
  {
    slug: "pasang-wifi-perumahan-pertiwi-asri-2-malangjiwan",
    nama: "Perumahan Pertiwi Asri 2 Malangjiwan",
    namaPendek: "Pertiwi Asri 2",
    kelurahan: "Malangjiwan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    karakter: "perumahan tertata di Malangjiwan, Colomadu dekat De Tjolomadoe dan Bandara Adi Soemarmo",
    extraKeywords: ["wifi pertiwi asri 2 malangjiwan", "pasang wifi pertiwi asri colomadu"],
  },
  {
    slug: "pasang-wifi-perumahan-palm-regency-tohudan-colomadu",
    nama: "Perumahan Palm Regency Tohudan",
    namaPendek: "Palm Regency Tohudan",
    kelurahan: "Tohudan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    karakter: "klaster hunian modern di Tohudan, Colomadu dengan akses super dekat ke Exit Tol Ngemplak dan utara Kota Solo",
    extraKeywords: ["wifi palm regency tohudan colomadu", "pasang wifi palm regency colomadu"],
  },
  {
    slug: "pasang-wifi-perumahan-permata-biru-gawanan-colomadu",
    nama: "Perumahan Permata Biru Gawanan",
    namaPendek: "Permata Biru Gawanan",
    kelurahan: "Gawanan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    karakter: "klaster keluarga nyaman di Gawanan, Colomadu yang dekat pusat niaga Jl. Adi Sucipto dan De Tjolomadoe",
    extraKeywords: ["wifi permata biru gawanan colomadu", "pasang wifi permata biru colomadu"],
  },
  {
    slug: "pasang-wifi-perumahan-kepoh-permai-tohudan-colomadu",
    nama: "Perumahan Kepoh Permai Tohudan",
    namaPendek: "Kepoh Permai",
    kelurahan: "Tohudan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    karakter: "perumahan strategis di Tohudan, Colomadu dengan akses mudah menuju Bandara Adi Soemarmo dan kawasan Banjarsari Solo",
    extraKeywords: ["wifi kepoh permai tohudan colomadu", "pasang wifi kepoh permai"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-gawanan-asri-colomadu",
    nama: "Perumahan Griya Gawanan Asri",
    namaPendek: "Griya Gawanan Asri",
    kelurahan: "Gawanan",
    kecamatan: "Colomadu",
    kota: "Karanganyar",
    karakter: "hunian asri dan strategis di Gawanan, Colomadu yang sangat dekat kawasan komersial Colomadu dan Bandara",
    extraKeywords: ["wifi griya gawanan asri colomadu", "pasang wifi griya gawanan asri"],
  },

  // === GONDANGREJO, TASIKMADU & KARANGANYAR KOTA ===
  {
    slug: "pasang-wifi-perumahan-cluster-edlyn-plesungan",
    nama: "Perumahan Cluster Edlyn Plesungan",
    namaPendek: "Cluster Edlyn",
    kelurahan: "Plesungan",
    kecamatan: "Gondangrejo",
    kota: "Karanganyar",
    karakter: "klaster modern minimalis di Plesungan, Gondangrejo yang berbatasan langsung dengan Mojosongo Kota Solo",
    extraKeywords: ["wifi cluster edlyn plesungan", "pasang wifi cluster edlyn gondangrejo"],
  },
  {
    slug: "pasang-wifi-perumahan-atmasum-garden-plesungan",
    nama: "Perumahan Atmasum Garden",
    namaPendek: "Atmasum Garden",
    kelurahan: "Plesungan",
    kecamatan: "Gondangrejo",
    kota: "Karanganyar",
    karakter: "klaster hunian berkonsep hijau di Plesungan, Gondangrejo dekat akses utara Solo dan Mojosongo",
    extraKeywords: ["wifi atmasum garden plesungan", "pasang wifi atmasum garden gondangrejo"],
  },
  {
    slug: "pasang-wifi-perumahan-griya-mutiara-buran-tasikmadu",
    nama: "Perumahan Griya Mutiara Buran",
    namaPendek: "Griya Mutiara Buran",
    kelurahan: "Buran",
    kecamatan: "Tasikmadu",
    kota: "Karanganyar",
    karakter: "perumahan nyaman di Buran, Tasikmadu yang dekat kawasan Sondokoro dan jalur Karanganyar–Palur",
    extraKeywords: ["wifi griya mutiara buran tasikmadu", "pasang wifi griya mutiara tasikmadu"],
  },
  {
    slug: "pasang-wifi-perumahan-puri-permata-kahuripan-1-ngijo",
    nama: "Perumahan Puri Permata Kahuripan 1",
    namaPendek: "Puri Permata Kahuripan 1",
    kelurahan: "Ngijo",
    kecamatan: "Tasikmadu",
    kota: "Karanganyar",
    karakter: "klaster hunian berkembang di Ngijo, Tasikmadu dengan lingkungan tenang dan jaringan fiber FTTH aktif",
    extraKeywords: ["wifi puri permata kahuripan 1 ngijo", "pasang wifi puri permata kahuripan"],
  },
  {
    slug: "pasang-wifi-perumahan-jongkang-buran-tasikmadu",
    nama: "Perumahan Jongkang Buran",
    namaPendek: "Perum Jongkang Buran",
    kelurahan: "Buran",
    kecamatan: "Tasikmadu",
    kota: "Karanganyar",
    karakter: "perumahan strategis di Buran, Tasikmadu yang berjarak dekat dari pusat kota Karanganyar dan akses ke Palur",
    extraKeywords: ["wifi perum jongkang buran tasikmadu", "pasang wifi jongkang tasikmadu"],
  },
  {
    slug: "pasang-wifi-perumahan-sari-arum-jantiharjo-karanganyar",
    nama: "Perumahan Sari Arum Jantiharjo",
    namaPendek: "Sari Arum Jantiharjo",
    kelurahan: "Jantiharjo",
    kecamatan: "Karanganyar",
    kota: "Karanganyar",
    karakter: "perumahan asri di Jantiharjo, Karanganyar Kota yang dekat RSUD Karanganyar, Jl. Lawu, dan Alun-Alun Karanganyar",
    extraKeywords: ["wifi perum sari arum jantiharjo", "pasang wifi jantiharjo karanganyar"],
  },

  // === SAWIT, BOYOLALI ===
  {
    slug: "pasang-wifi-perumahan-griyan-salam-guwokajen-sawit",
    nama: "Perumahan Griyan Salam Guwokajen",
    namaPendek: "Griyan Salam Sawit",
    kelurahan: "Guwokajen",
    kecamatan: "Sawit",
    kota: "Boyolali",
    karakter: "perumahan berkembang di Guwokajen, Sawit, Boyolali yang sudah dilalui jaringan 100% FTTH XL Home untuk internet cepat bebas FUP",
    extraKeywords: ["wifi griyan salam guwokajen sawit", "pasang wifi sawit boyolali"],
  },
];

export function registerPerumahanOwsP3Articles(target: Record<string, Artikel>): void {
  for (const s of P3_SEEDS) {
    if (target[s.slug]) continue;
    const km = KEC_META[s.kecamatan];
    if (!km) continue;
    const kotaFull =
      s.kota === "Karanganyar"
        ? "Kabupaten Karanganyar"
        : s.kota === "Boyolali"
          ? "Kabupaten Boyolali"
          : "Kabupaten Sukoharjo";
    const spec: PerumahanOwsSpec = {
      slug: s.slug,
      nama: s.nama,
      namaPendek: s.namaPendek,
      kelurahan: s.kelurahan,
      kecamatan: s.kecamatan,
      kota: s.kota,
      kotaFull,
      landmarks: km.landmarks,
      karakter: s.karakter,
      profilWarga: km.profilWarga,
      kecamatanSlug: km.kecamatanSlug,
      kecamatanLabel: km.kecamatanLabel,
      kotaSlug: km.kotaSlug,
      kotaLabel: km.kotaLabel,
      tetangga: km.tetangga,
      extraKeywords: s.extraKeywords,
    };
    target[spec.slug] = buildPerumahanArticle(spec);
  }
}
