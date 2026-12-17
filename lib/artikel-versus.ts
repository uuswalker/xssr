import type { Artikel } from "./artikel";

/**
 * Halaman perbandingan & bisnis (Solo Raya).
 * Ditulis ulang 17 Des 2026: semua angka kompetitor diambil dari sumber resmi /
 * media yang bisa dicek (lihat kotak "Sumber data" di tiap halaman). Klaim yang
 * tidak bisa dibuktikan (mis. "simetris 1:1", harga ISP lokal perkiraan,
 * jumlah perumahan, durasi pasang pasti) sengaja TIDAK dipakai.
 */

const WA_SALES = "https://wa.me/6287778999141?text=";
const DIPERBARUI = "Diperbarui 17 Desember 2026";
const DATE_MOD = "2026-12-17";

// ---------- helper tampilan ----------
const S = {
  box: "background:#f0fdf4; border:1.5px solid #037e64; border-radius:12px; padding:18px 20px; margin:16px 0 24px;",
  boxTitle: "margin:0 0 10px; font-size:16px; font-weight:800; color:#0f172a;",
  ul: "margin:0; padding-left:20px; font-size:14.5px; color:#334155; line-height:1.7;",
  table: "width:100%; border-collapse:collapse; font-size:14px; background:#fff; border:1px solid #e2e8f0;",
  th: "padding:10px 12px; text-align:left;",
  td: "padding:10px 12px; vertical-align:top;",
  note: "font-size:12.5px; color:#64748b; margin:6px 0 24px; line-height:1.6;",
  src: "background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px 16px; font-size:12.5px; color:#475569; line-height:1.6; margin:24px 0;",
  chip: "background:#f1f5f9; color:#0f172a; padding:8px 12px; border-radius:6px; font-size:13px; text-decoration:none; display:inline-block; min-height:20px;",
};

function box(title: string, items: string[]): string {
  return `
        <div class="featured-snippet-box" style="${S.box}">
          <p style="${S.boxTitle}">${title}</p>
          <ul style="${S.ul}">
            ${items.map((i) => `<li>${i}</li>`).join("\n            ")}
          </ul>
        </div>`;
}

function table(headers: string[], rows: string[][]): string {
  return `
        <div style="overflow-x:auto; margin:16px 0 8px;">
          <table style="${S.table}">
            <thead>
              <tr style="background:#037e64; color:#fff;">
                ${headers.map((h) => `<th style="${S.th}">${h}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r, i) =>
                    `<tr style="border-bottom:1px solid #e2e8f0;${i % 2 ? " background:#f8fafc;" : ""}">${r
                      .map((c, j) => `<td style="${S.td}${j === 0 ? " font-weight:600;" : ""}">${c}</td>`)
                      .join("")}</tr>`
                )
                .join("\n              ")}
            </tbody>
          </table>
        </div>`;
}

function cta(judul: string, sub: string, waText: string): string {
  return `
        <div class="cta-box" style="background:linear-gradient(135deg, #037e64 0%, #025946 100%); color:#fff; padding:28px; border-radius:12px; text-align:center; margin:32px 0;">
          <h3 style="color:#fff; font-size:21px; margin-bottom:8px;">${judul}</h3>
          <p style="color:#e2e8f0; font-size:15px; margin-bottom:20px;">${sub}</p>
          <a href="${WA_SALES}${encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer" style="background:#fff; color:#037e64; padding:13px 24px; border-radius:8px; font-weight:700; text-decoration:none; display:inline-block;">Chat Sales Resmi WA (0877-7899-9141)</a>
        </div>`;
}

function related(links: [string, string][]): string {
  return `
        <h2>Perbandingan &amp; Panduan Lain di Solo Raya</h2>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${links.map(([href, t]) => `<a href="${href}" style="${S.chip}">${t}</a>`).join("\n          ")}
        </div>`;
}

function sumber(items: string[]): string {
  return `
        <div style="${S.src}">
          <strong>Sumber data (dicek 17 Desember 2026):</strong>
          <ul style="margin:6px 0 0; padding-left:18px;">
            ${items.map((i) => `<li>${i}</li>`).join("\n            ")}
          </ul>
          Harga provider bisa berubah sewaktu-waktu dan berbeda per wilayah. Pastikan lagi di situs resmi masing-masing sebelum memutuskan.
        </div>`;
}

// ---------- fakta XL Home (sumber: lib/paket.ts, harga resmi Solo Raya) ----------
const XL_PAKET_ROWS: string[][] = [
  ["Starter 20 Mbps", "Rp185.000/bln", "Biaya pasang Rp100.000"],
  ["Spark 250 Mbps*", "Rp229.000/bln", "Gratis pasang"],
  ["Spark 300 Mbps*", "Rp239.000/bln", "Gratis pasang"],
  ["Spark 400 Mbps*", "Rp299.000/bln", "Gratis pasang"],
  ["Spark 500 Mbps", "Rp399.000/bln", "Gratis pasang"],
  ["Spark 1000 Mbps", "Rp899.000/bln", "Gratis pasang"],
];
const XL_PAKET_TABLE =
  table(["Paket XL Home Fiber", "Harga (belum PPN 11%)", "Biaya pasang"], XL_PAKET_ROWS) +
  `
        <p style="${S.note}">*Spark 250 = kecepatan normal 100 Mbps + Speed Booster hingga 250 Mbps; Spark 300 = 200 Mbps + booster hingga 300 Mbps; Spark 400 = 300 Mbps + booster hingga 400 Mbps (booster berlaku periode promo tertentu). Semua paket fiber XL Home tanpa FUP.</p>`;

const ALUR_DAFTAR = `
        <h2>Alur Resmi Pasang Baru XL Home di Solo Raya</h2>
        <ol style="margin-left:20px; line-height:1.8; font-size:15px; color:#333;">
          <li><strong>Registrasi &amp; cek lokasi</strong> lewat WhatsApp sales resmi <strong>0877-7899-9141</strong> atau <a href="/cek-jaringan/" style="color:#037e64; font-weight:700;">cek jaringan online</a> (cukup share lokasi).</li>
          <li><strong>Verifikasi KTP</strong> pemohon lewat tautan resmi XL.</li>
          <li><strong>Bayar tagihan pertama</strong> lewat kanal resmi XL sebelum pemasangan. Jangan titip uang tunai ke siapa pun.</li>
          <li><strong>Penjadwalan teknisi</strong> sesuai waktu yang Anda pilih.</li>
          <li><strong>Pemasangan &amp; aktivasi</strong> di rumah Anda.</li>
        </ol>`;

const OPENSIGNAL = `Menurut laporan Opensignal <em>Fixed Broadband Experience</em> Indonesia (Oktober 2026, data Juli–September 2026), XL Home meraih penghargaan <strong>Download Speed</strong> dan <strong>Reliability</strong> nasional untuk layanan fixed-line. Untuk <strong>Upload Speed</strong>, MyRepublic di posisi pertama dan XL Home di posisi kedua.`;

const SRC_OPENSIGNAL = `Opensignal, Indonesia Fixed Broadband Experience Report, Oktober 2026 (insights.opensignal.com).`;
const SRC_XL = `Harga XL Home: daftar harga resmi sales XL Home Solo Raya (belum PPN 11%).`;

export function registerVersusArticles(target: Record<string, Artikel>): void {
  const articles: Artikel[] = [
    // ================= 1. XL HOME VS EZNET =================
    (() => {
      const faqs = [
        {
          q: "Berapa harga EZnet Telkomsel di Solo?",
          a: "Menurut FAQ resmi Telkomsel, EZnet kecepatan hingga 10 Mbps dihargai Rp150.000/bulan untuk wilayah Jawa dan Bali. Halaman utama EZnet menyebut harga mulai Rp170.000. Tanyakan harga final (termasuk PPN dan biaya awal) saat mendaftar.",
        },
        {
          q: "Lebih cepat mana, XL Home atau EZnet?",
          a: "Untuk kecepatan, XL Home menawarkan pilihan jauh lebih tinggi: mulai 20 Mbps (Rp185.000/bln) sampai 1000 Mbps, sedangkan paket EZnet yang tercantum di FAQ resmi adalah hingga 10 Mbps. Paket XL Home Spark 250 Mbps (Rp229.000/bln, belum PPN) gratis biaya pasang.",
        },
        {
          q: "Kapan EZnet lebih masuk akal dibanding XL Home?",
          a: "Kalau pemakaian sangat ringan (1–2 HP untuk chat dan sosial media) dan anggaran paling utama, atau alamat Anda belum terjangkau jaringan XL Home. Untuk keluarga dengan Smart TV, belajar online, atau WFH, kecepatan 10 Mbps cepat terasa sesak.",
        },
      ];
      return {
        slug: "xl-home-vs-eznet-solo",
        title: "XL Home vs EZnet Telkomsel Solo 2026: Harga, Speed & Mana Cocok",
        description: "EZnet 10 Mbps Rp150rb (Jawa-Bali) vs XL Home 20 Mbps Rp185rb atau 250 Mbps Rp229rb gratis pasang. Bandingkan jujur untuk rumah di Solo Raya, plus kapan EZnet lebih cocok.",
        keywords: [
          "xl home vs eznet solo",
          "perbandingan xl home dan eznet",
          "eznet solo",
          "harga eznet telkomsel",
          "wifi murah solo eznet atau xl home",
        ],
        ogTitle: "XL Home vs EZnet Telkomsel Solo 2026: Harga, Speed & Mana Cocok",
        ogDescription: "Perbandingan jujur XL Home vs EZnet di Solo Raya: harga resmi, kecepatan, biaya pasang, dan siapa yang cocok pilih masing-masing.",
        ogImage: "https://xlhomesolo.com/images/banner-xlsatu-jadi-xlhome.webp",
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "XL Home vs EZnet Telkomsel Solo 2026: Harga, Speed & Mana Cocok",
            description: "Perbandingan XL Home dan EZnet Telkomsel untuk rumah di Solo Raya berdasarkan harga resmi.",
            author: { "@type": "Organization", name: "XL Home Solo Raya" },
            publisher: { "@type": "Organization", name: "XL Home Solo Raya" },
            datePublished: "2026-11-29",
            dateModified: DATE_MOD,
            mainEntityOfPage: "https://xlhomesolo.com/xl-home-vs-eznet-solo/",
          },
        ],
        faqs,
        hero: {
          crumb: "<a href='https://xlhomesolo.com/'>Beranda</a> / <a href='/artikel/'>Artikel</a> / XL Home vs EZnet Solo",
          h1: "XL Home vs EZnet Telkomsel di Solo Raya: Mana yang Pas untuk Rumah Anda?",
          sub: "Dua-duanya internet rumah murah, tapi kelasnya beda. Ini perbandingan berdasarkan harga resmi, bukan kira-kira.",
          meta: `${DIPERBARUI} · Perbandingan ISP Solo Raya`,
        },
        headerCta: WA_SALES + encodeURIComponent("Halo Sales XL Home Solo, saya sedang bandingkan XL Home vs EZnet dan mau cek jaringan di rumah saya"),
        bodyHtml: `${box("📌 Ringkasan Singkat", [
          "<strong>EZnet (Telkomsel):</strong> paket hingga 10 Mbps, Rp150.000/bulan untuk Jawa–Bali menurut FAQ resmi Telkomsel.",
          "<strong>XL Home Fiber:</strong> mulai 20 Mbps Rp185.000/bln (pasang Rp100rb), atau Spark 250 Mbps Rp229.000/bln <strong>gratis pasang</strong> (belum PPN 11%).",
          "<strong>Intinya:</strong> selisih sekitar Rp35–80 ribu per bulan, tapi kecepatan yang didapat bisa 2× sampai 10× lebih besar di XL Home.",
        ])}

        <h2>Apa Itu EZnet?</h2>
        <p>EZnet adalah internet rumah dari Telkomsel untuk segmen yang paling mementingkan harga. Telkomsel menyebutnya didukung jaringan fiber optik, dan sejak 2026 EZnet juga tersedia dalam varian wireless (FWA). Paket yang tercantum di FAQ resmi Telkomsel adalah <strong>hingga 10 Mbps</strong> dengan harga Rp150.000/bulan untuk Jawa dan Bali. Di halaman utamanya, EZnet ditulis "mulai Rp170.000", jadi pastikan harga final saat mendaftar.</p>
        <p>10 Mbps cukup untuk 1–2 HP yang dipakai chat, sosial media, dan YouTube resolusi standar. Begitu ada Smart TV, anak sekolah online, atau orang yang meeting Zoom di jam yang sama, kecepatan sebesar itu mulai terasa berebut.</p>

        <h2>Harga &amp; Paket XL Home Fiber di Solo Raya</h2>
        ${XL_PAKET_TABLE}

        <h2>Perbandingan Langsung</h2>
        ${table(
          ["Aspek", "XL Home Fiber", "EZnet (Telkomsel)"],
          [
            ["Paket termurah", "20 Mbps — Rp185.000/bln", "10 Mbps — Rp150.000/bln (Jawa–Bali)"],
            ["Paket di bawah Rp250 ribu", "Spark 250 Mbps — Rp229.000/bln", "Belum ada pilihan kecepatan lebih tinggi di FAQ resmi"],
            ["Biaya pasang", "Gratis untuk 250 Mbps ke atas; Rp100rb untuk 20 Mbps", "Tanyakan saat daftar"],
            ["Kuota", "Tanpa FUP", "Tanyakan ketentuan pemakaian saat daftar"],
            ["Cocok untuk", "Keluarga 3+ orang, Smart TV, WFH, sekolah online, CCTV", "1–2 orang, pemakaian ringan, anggaran paling ketat"],
          ]
        )}
        <p style="${S.note}">Harga XL Home belum termasuk PPN 11%. Angka EZnet sesuai FAQ resmi Telkomsel.</p>

        <h2>Hitungan Sederhana: Rupiah per Mbps</h2>
        <p>Dengan EZnet 10 Mbps di Rp150.000, Anda membayar sekitar <strong>Rp15.000 per Mbps</strong>. Dengan XL Home Starter 20 Mbps di Rp185.000, sekitar <strong>Rp9.250 per Mbps</strong>. Kalau memilih Spark 250 Mbps (kecepatan normal 100 Mbps + booster hingga 250 Mbps) di Rp229.000, bahkan dengan patokan 100 Mbps saja hitungannya sekitar <strong>Rp2.290 per Mbps</strong>, dan biaya pasangnya gratis.</p>

        <h2>Jadi, Pilih Mana?</h2>
        <ul style="line-height:1.8; font-size:15px; color:#333;">
          <li><strong>Pilih EZnet</strong> kalau pemakaian sangat ringan, cuma 1–2 HP, dan setiap puluhan ribu rupiah benar-benar menentukan.</li>
          <li><strong>Pilih XL Home</strong> kalau di rumah ada 3 orang lebih, Smart TV, laptop kerja, atau CCTV. Selisih biaya bulanannya kecil dibanding tambahan kecepatan yang didapat.</li>
          <li><strong>Belum tahu jaringan mana yang masuk ke rumah?</strong> Cek dulu. Kalau tiang fiber XL Home belum sampai, ada <a href="/wifi-tanpa-kabel-solo/" style="color:#037e64; font-weight:700;">XL Home Wireless</a> mulai Rp650rb untuk 4 bulan (belum PPN), dengan perangkat indoor + outdoor yang dipasang teknisi.</li>
        </ul>

        <p>${OPENSIGNAL}</p>
        ${ALUR_DAFTAR}
        ${cta("Cek Dulu Jaringan di Rumah Anda", "Gratis, tanpa kewajiban pasang. Kirim share lokasi lewat WhatsApp.", "Halo Sales XL Home Solo, saya bandingkan dengan EZnet. Mau cek jaringan XL Home di rumah saya")}
        ${sumber([
          "EZnet: FAQ resmi Telkomsel “Berapa biaya berlangganan EZnet by Telkomsel” dan halaman telkomsel.com/eznet.",
          "Varian EZnet fiber &amp; FWA: Bisnis.com, 22 April 2026.",
          SRC_XL,
          SRC_OPENSIGNAL,
        ])}
        ${related([
          ["/xl-home-vs-biznet-solo/", "XL Home vs Biznet"],
          ["/xl-home-vs-iconnet-solo/", "XL Home vs IconNet"],
          ["/xl-home-vs-indihome-myrepublic-solo/", "XL Home vs IndiHome &amp; MyRepublic"],
          ["/internet-rakyat-vs-xl-home/", "Internet Rakyat vs XL Home"],
          ["/berapa-mbps-untuk-berapa-orang/", "Berapa Mbps untuk Berapa Orang"],
        ])}
      `,
      };
    })(),

    // ================= 2. XL HOME VS ICONNET =================
    (() => {
      const faqs = [
        {
          q: "Berapa harga IconNet di Solo?",
          a: "Harga dan kecepatan IconNet (PLN Icon Plus) berbeda per wilayah dan sering berubah karena promo. Cara paling akurat adalah cek langsung di aplikasi PLN Mobile atau situs resmi IconNet dengan alamat rumah Anda.",
        },
        {
          q: "Apa kelebihan IconNet?",
          a: "IconNet memakai jaringan fiber milik PLN Icon Plus dan memasarkan kecepatan upload sama dengan download. Pendaftarannya terhubung dengan ID pelanggan PLN lewat aplikasi PLN Mobile.",
        },
        {
          q: "Apa kelebihan XL Home dibanding IconNet di Solo Raya?",
          a: "XL Home punya paket Spark 250 Mbps Rp229.000/bln (belum PPN) dengan gratis biaya pasang, tanpa FUP, dan didampingi sales lokal Solo Raya dari cek lokasi sampai teknisi datang. Menurut Opensignal (Oktober 2026), XL Home juga meraih penghargaan Download Speed dan Reliability nasional untuk fixed-line.",
        },
      ];
      return {
        slug: "xl-home-vs-iconnet-solo",
        title: "XL Home vs IconNet PLN Solo 2026: Harga, Upload & Cara Daftar",
        description: "Bandingkan XL Home dan IconNet PLN untuk rumah di Solo Raya: harga XL Home 250 Mbps Rp229rb gratis pasang, kelebihan IconNet, cara daftar masing-masing, dan cara memilih.",
        keywords: [
          "xl home vs iconnet solo",
          "iconnet solo",
          "perbandingan iconnet dan xl home",
          "iconnet pln atau xl home",
          "wifi pln solo",
        ],
        ogTitle: "XL Home vs IconNet PLN Solo 2026: Harga, Upload & Cara Daftar",
        ogDescription: "Perbandingan jujur XL Home vs IconNet di Solo Raya, lengkap dengan cara mengecek harga IconNet di alamat Anda.",
        ogImage: "https://xlhomesolo.com/images/banner-xlsatu-jadi-xlhome.webp",
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "XL Home vs IconNet PLN Solo 2026: Harga, Upload & Cara Daftar",
            description: "Perbandingan XL Home dan IconNet PLN untuk rumah di Solo Raya.",
            author: { "@type": "Organization", name: "XL Home Solo Raya" },
            publisher: { "@type": "Organization", name: "XL Home Solo Raya" },
            datePublished: "2026-11-29",
            dateModified: DATE_MOD,
            mainEntityOfPage: "https://xlhomesolo.com/xl-home-vs-iconnet-solo/",
          },
        ],
        faqs,
        hero: {
          crumb: "<a href='https://xlhomesolo.com/'>Beranda</a> / <a href='/artikel/'>Artikel</a> / XL Home vs IconNet Solo",
          h1: "XL Home vs IconNet PLN di Solo Raya: Perbandingan Jujur Sebelum Pasang",
          sub: "IconNet punya kelebihan sendiri, XL Home juga. Ini cara membandingkannya dengan benar untuk alamat Anda.",
          meta: `${DIPERBARUI} · Perbandingan ISP Solo Raya`,
        },
        headerCta: WA_SALES + encodeURIComponent("Halo Sales XL Home Solo, saya sedang bandingkan XL Home vs IconNet dan mau cek jaringan di rumah saya"),
        bodyHtml: `${box("📌 Ringkasan Singkat", [
          "<strong>IconNet (PLN Icon Plus):</strong> internet fiber dengan jaringan milik PLN, daftar lewat PLN Mobile, memasarkan upload sama dengan download. Harga berbeda per wilayah.",
          "<strong>XL Home Fiber:</strong> Spark 250 Mbps Rp229.000/bln <strong>gratis pasang</strong>, tanpa FUP, didampingi sales lokal Solo Raya (harga belum PPN 11%).",
          "<strong>Cara memilih:</strong> cek dua-duanya di alamat Anda, lalu bandingkan total biaya bulan pertama dan kecepatan normal (bukan hanya angka promo).",
        ])}

        <h2>Mengenal IconNet</h2>
        <p>IconNet adalah layanan internet rumah dari PLN Icon Plus, anak usaha PLN. Jaringannya memanfaatkan infrastruktur fiber milik grup PLN. Pendaftarannya terhubung dengan <strong>ID pelanggan PLN</strong> melalui aplikasi PLN Mobile atau situs resmi IconNet: Anda memilih alamat, mengecek ketersediaan, memilih paket, lalu membayar biaya pasang sebelum dijadwalkan teknisi.</p>
        <p>Salah satu poin yang ditonjolkan IconNet adalah kecepatan <strong>upload yang sama dengan download</strong>. Ini berguna untuk yang sering kirim file besar, live streaming, atau memantau CCTV dari luar rumah.</p>
        <p>Yang perlu Anda cek sendiri: harga IconNet berbeda per wilayah dan sering ada promo yang berubah. Kami tidak mencantumkan angka IconNet di sini supaya tidak menyesatkan. Cek di PLN Mobile dengan alamat rumah Anda.</p>

        <h2>Harga &amp; Paket XL Home Fiber di Solo Raya</h2>
        ${XL_PAKET_TABLE}

        <h2>Perbandingan Langsung</h2>
        ${table(
          ["Aspek", "XL Home Fiber", "IconNet (PLN Icon Plus)"],
          [
            ["Jaringan", "Fiber optik XL Home (FTTH)", "Fiber optik grup PLN"],
            ["Paket populer", "Spark 250 Mbps — Rp229.000/bln, gratis pasang", "Cek per wilayah di PLN Mobile"],
            ["Upload", "Juara 2 nasional Upload Speed (Opensignal, Okt 2026)", "Dipasarkan sama dengan download"],
            ["Kuota", "Tanpa FUP", "Unlimited, tanyakan ketentuannya"],
            ["Cara daftar", "WhatsApp sales lokal Solo Raya, atau cek jaringan online", "Aplikasi PLN Mobile / situs IconNet, butuh ID pelanggan PLN"],
            ["Pilihan kalau fiber belum masuk", "XL Home Wireless (FWA) mulai Rp650rb/4 bulan", "Tanyakan ke IconNet"],
          ]
        )}
        <p style="${S.note}">Harga XL Home belum termasuk PPN 11%.</p>

        <h2>Lima Pertanyaan Sebelum Memutuskan</h2>
        <ol style="margin-left:20px; line-height:1.8; font-size:15px; color:#333;">
          <li><strong>Berapa total bayar bulan pertama?</strong> Jumlahkan biaya pasang, tagihan bulan pertama, dan PPN.</li>
          <li><strong>Berapa kecepatan normal, bukan promo?</strong> Banyak paket (termasuk XL Home Spark) memakai booster di periode tertentu.</li>
          <li><strong>Ada batas pemakaian (FUP)?</strong> Kecepatan bisa turun di akhir bulan kalau ada FUP.</li>
          <li><strong>Ada kontrak minimal?</strong> Tanyakan denda berhenti sebelum masa kontrak.</li>
          <li><strong>Siapa yang bisa dihubungi kalau ada gangguan?</strong> Pastikan ada kanal resmi yang responsif.</li>
        </ol>

        <h2>Kapan Pilih yang Mana?</h2>
        <p>Kalau alamat Anda di Surakarta, Sukoharjo, Karanganyar, Klaten, atau Boyolali sudah dilewati tiang fiber XL Home, paket <strong>Spark 250 Mbps Rp229.000 gratis pasang</strong> biasanya jadi titik masuk yang paling hemat untuk keluarga. Kalau prioritas Anda upload besar dan IconNet tersedia dengan harga cocok di alamat Anda, IconNet layak dipertimbangkan. Yang paling penting: cek dua-duanya di alamat yang sama, karena ketersediaan jaringan per rumah bisa berbeda walau satu gang.</p>
        <p>${OPENSIGNAL}</p>
        ${ALUR_DAFTAR}
        ${cta("Cek Jaringan XL Home di Alamat Anda", "Gratis. Kirim share lokasi, kami cek fiber atau wireless yang tersedia.", "Halo Sales XL Home Solo, saya bandingkan dengan IconNet. Mau cek jaringan XL Home di rumah saya")}
        ${sumber([
          "IconNet: situs resmi iconnet.id dan aplikasi PLN Mobile (alur pendaftaran dengan ID pelanggan PLN).",
          "Kecepatan upload-download simetris IconNet: GoodStats, perbandingan provider internet rumah 2025.",
          SRC_XL,
          SRC_OPENSIGNAL,
        ])}
        ${related([
          ["/xl-home-vs-eznet-solo/", "XL Home vs EZnet"],
          ["/xl-home-vs-biznet-solo/", "XL Home vs Biznet"],
          ["/xl-home-vs-indihome-myrepublic-solo/", "XL Home vs IndiHome &amp; MyRepublic"],
          ["/cara-cek-jaringan-xl-home-di-depan-rumah/", "Cara Cek Jaringan di Depan Rumah"],
          ["/cek-jaringan/", "Cek Jaringan Online"],
        ])}
      `,
      };
    })(),

    // ================= 3. XL HOME VS BIZNET =================
    (() => {
      const faqs = [
        {
          q: "Berapa harga Biznet Home di Solo (Pulau Jawa)?",
          a: "Menurut daftar harga resmi Biznet Home (15 Januari 2026) untuk Pulau Jawa: Home Internet 0D Rp250.000/bln hingga 100 Mbps, 1D Rp375.000 hingga 300 Mbps, 2D Rp575.000 hingga 400 Mbps, dan Gamers 3D Rp700.000 hingga 500 Mbps. Untuk paket 0D, syarat dan ketentuan Biznet mewajibkan bayar 3 bulan di awal (Rp750.000) dengan bonus 1 bulan.",
        },
        {
          q: "Lebih murah mana, XL Home atau Biznet?",
          a: "Untuk kecepatan setara, XL Home umumnya lebih murah per bulan: Spark 400 Mbps Rp299.000 vs Biznet 2D 400 Mbps Rp575.000. XL Home juga tidak meminta bayar 3 bulan di awal untuk paket Spark, dan paket 250 Mbps ke atas gratis pasang. Harga XL Home belum PPN 11%.",
        },
        {
          q: "Apa kelebihan Biznet?",
          a: "Biznet sudah lama hadir di Solo (sejak 2015 menurut Biznet) dan punya pilihan paket gamers. Kalau alamat Anda sudah terjangkau Biznet dan Anda nyaman dengan harganya, Biznet tetap pilihan yang wajar.",
        },
      ];
      return {
        slug: "xl-home-vs-biznet-solo",
        title: "XL Home vs Biznet Home Solo 2026: Harga Resmi & Biaya Awal",
        description: "Biznet 0D Rp250rb (bayar 3 bulan di awal) vs XL Home Spark 250 Mbps Rp229rb gratis pasang. Bandingkan harga resmi 2026, biaya awal, dan kecepatan untuk rumah di Solo Raya.",
        keywords: [
          "xl home vs biznet solo",
          "biznet solo",
          "harga biznet home 2026",
          "perbandingan biznet dan xl home",
          "biznet atau xl home",
        ],
        ogTitle: "XL Home vs Biznet Home Solo 2026: Harga Resmi & Biaya Awal",
        ogDescription: "Perbandingan berdasarkan daftar harga resmi Biznet Home 2026 dan harga XL Home Solo Raya: bulanan, biaya awal, dan kecepatan.",
        ogImage: "https://xlhomesolo.com/images/banner-xlsatu-jadi-xlhome.webp",
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "XL Home vs Biznet Home Solo 2026: Harga Resmi & Biaya Awal",
            description: "Perbandingan XL Home dan Biznet Home untuk rumah di Solo Raya berdasarkan harga resmi 2026.",
            author: { "@type": "Organization", name: "XL Home Solo Raya" },
            publisher: { "@type": "Organization", name: "XL Home Solo Raya" },
            datePublished: "2026-11-29",
            dateModified: DATE_MOD,
            mainEntityOfPage: "https://xlhomesolo.com/xl-home-vs-biznet-solo/",
          },
        ],
        faqs,
        hero: {
          crumb: "<a href='https://xlhomesolo.com/'>Beranda</a> / <a href='/artikel/'>Artikel</a> / XL Home vs Biznet Solo",
          h1: "XL Home vs Biznet Home di Solo Raya: Bandingkan Harga Resmi 2026",
          sub: "Dua-duanya fiber optik. Bedanya ada di harga per kecepatan dan biaya di awal. Ini angkanya.",
          meta: `${DIPERBARUI} · Perbandingan ISP Solo Raya`,
        },
        headerCta: WA_SALES + encodeURIComponent("Halo Sales XL Home Solo, saya sedang bandingkan XL Home vs Biznet dan mau cek jaringan di rumah saya"),
        bodyHtml: `${box("📌 Ringkasan Singkat", [
          "<strong>Biznet Home (Pulau Jawa):</strong> mulai Rp250.000/bln hingga 100 Mbps; paket ini wajib bayar 3 bulan di awal (Rp750.000, bonus 1 bulan).",
          "<strong>XL Home Fiber:</strong> Spark 250 Mbps Rp229.000/bln <strong>gratis pasang</strong>; Spark 400 Mbps Rp299.000/bln (belum PPN 11%).",
          "<strong>Untuk 400 Mbps:</strong> Biznet 2D Rp575.000/bln vs XL Home Spark 400 Rp299.000/bln.",
        ])}

        <h2>Harga Resmi Biznet Home 2026 (Pulau Jawa)</h2>
        ${table(
          ["Paket Biznet Home", "Kecepatan", "Harga/bulan"],
          [
            ["Home Internet 0D", "Hingga 100 Mbps", "Rp250.000"],
            ["Home Internet 1D", "Hingga 300 Mbps", "Rp375.000"],
            ["Home Internet 2D", "Hingga 400 Mbps", "Rp575.000"],
            ["Home Gamers 3D", "Hingga 500 Mbps", "Rp700.000"],
          ]
        )}
        <p style="${S.note}">Sumber: daftar harga resmi Biznet Home, 15 Januari 2026, wilayah Pulau Jawa. Syarat &amp; ketentuan Biznet: paket 0D wajib bayar 3 bulan di awal Rp750.000 dan mendapat gratis 1 bulan. Cek PPN dan biaya lain di biznethome.net.</p>

        <h2>Harga &amp; Paket XL Home Fiber di Solo Raya</h2>
        ${XL_PAKET_TABLE}

        <h2>Perbandingan di Kecepatan yang Mirip</h2>
        ${table(
          ["Kelas kecepatan", "XL Home Fiber", "Biznet Home"],
          [
            ["Sekitar 100 Mbps", "Spark 250 (normal 100 Mbps + booster hingga 250) — Rp229.000", "0D hingga 100 Mbps — Rp250.000"],
            ["300 Mbps", "Spark 300 (normal 200 + booster) — Rp239.000", "1D hingga 300 Mbps — Rp375.000"],
            ["400 Mbps", "Spark 400 (normal 300 + booster) — Rp299.000", "2D hingga 400 Mbps — Rp575.000"],
            ["500 Mbps", "Spark 500 — Rp399.000", "Gamers 3D hingga 500 Mbps — Rp700.000"],
          ]
        )}
        <p style="${S.note}">Harga XL Home belum PPN 11%. Perhatikan: kecepatan Spark 250/300/400 memakai Speed Booster di periode promo tertentu, jadi bandingkan juga kecepatan normalnya.</p>

        <h2>Biaya di Awal: Ini yang Sering Terlupa</h2>
        <p>Untuk paket termurahnya, Biznet meminta <strong>pembayaran 3 bulan di depan (Rp750.000)</strong> dengan bonus 1 bulan, jadi uang yang keluar di awal cukup besar. Di XL Home, paket Spark 250 Mbps ke atas <strong>gratis biaya pasang</strong> dan Anda membayar tagihan bulan pertama sebelum teknisi datang. Paket Starter 20 Mbps dikenai biaya pasang Rp100.000.</p>

        <h2>Kapan Biznet Lebih Cocok?</h2>
        <p>Biznet sudah lama hadir di Solo (sejak 2015 menurut Biznet sendiri) dan punya paket khusus gamers. Kalau alamat Anda sudah tercover Biznet, Anda nyaman dengan harganya, dan tidak keberatan biaya di awal, Biznet tetap pilihan yang wajar. Kalau Anda ingin tagihan bulanan lebih ringan untuk kecepatan yang sama, XL Home biasanya lebih hemat.</p>
        <p>${OPENSIGNAL}</p>

        <h2>Mau Pindah dari Biznet ke XL Home?</h2>
        <p>Caranya: cek dulu jaringan XL Home di alamat Anda, jadwalkan pemasangan, dan baru hentikan langganan lama setelah XL Home aktif supaya rumah tidak sempat tanpa internet. Panduan lengkapnya ada di <a href="/cara-berhenti-langganan-indihome-biznet-pindah-xl-home-solo/" style="color:#037e64; font-weight:700;">cara pindah dari IndiHome/Biznet ke XL Home</a>.</p>
        ${ALUR_DAFTAR}
        ${cta("Bandingkan Langsung di Alamat Anda", "Gratis cek jaringan XL Home. Kirim share lokasi lewat WhatsApp.", "Halo Sales XL Home Solo, saya bandingkan dengan Biznet. Mau cek jaringan XL Home di rumah saya")}
        ${sumber([
          "Biznet Home: daftar harga resmi “Biznet Home IND 15 Jan 2026” (biznetnetworks.com) dan Syarat &amp; Ketentuan biznethome.net.",
          "Kehadiran Biznet di Surakarta sejak 2015: halaman jaringan kota Surakarta, biznetnetworks.com.",
          SRC_XL,
          SRC_OPENSIGNAL,
        ])}
        ${related([
          ["/xl-home-vs-eznet-solo/", "XL Home vs EZnet"],
          ["/xl-home-vs-iconnet-solo/", "XL Home vs IconNet"],
          ["/xl-home-vs-indihome-myrepublic-solo/", "XL Home vs IndiHome &amp; MyRepublic"],
          ["/cara-berhenti-langganan-indihome-biznet-pindah-xl-home-solo/", "Cara Pindah ke XL Home"],
          ["/pasang-wifi-ruko-umkm-kantor-solo/", "WiFi Ruko &amp; UMKM Solo"],
        ])}
      `,
      };
    })(),

    // ================= 4. XL HOME VS SOLONET / OPTICORE (ISP LOKAL) =================
    (() => {
      const faqs = [
        {
          q: "Berapa harga Solonet atau Opticore di Solo?",
          a: "Harga ISP lokal seperti Solonet dan Opticore berbeda per area dan sering berubah. Kami tidak mencantumkan angkanya agar tidak menyesatkan. Tanyakan langsung ke kantor atau sales resminya, lalu bandingkan dengan daftar pertanyaan di halaman ini.",
        },
        {
          q: "Apa bedanya ISP lokal dengan XL Home?",
          a: "ISP lokal biasanya punya jangkauan di area tertentu dan pelayanan yang dekat. XL Home adalah layanan nasional dari XL dengan harga resmi yang sama di Solo Raya, misalnya Spark 250 Mbps Rp229.000/bln gratis pasang (belum PPN 11%), dan meraih penghargaan Download Speed serta Reliability nasional versi Opensignal (Oktober 2026).",
        },
        {
          q: "Bagaimana cara membandingkan ISP lokal dengan XL Home secara adil?",
          a: "Bandingkan total biaya bulan pertama (termasuk PPN dan biaya pasang), kecepatan normal (bukan promo), ada tidaknya FUP, kecepatan upload, kontrak minimal, dan cara melapor gangguan.",
        },
      ];
      return {
        slug: "xl-home-vs-solonet-opticore-solo",
        title: "XL Home vs ISP Lokal Solo (Solonet, Opticore) 2026: Cara Bandingkan",
        description: "Mau pilih ISP lokal Solo seperti Solonet atau Opticore, atau XL Home? Ini cara membandingkan dengan adil: total biaya awal, kecepatan normal, FUP, upload, kontrak, dan layanan gangguan.",
        keywords: [
          "xl home vs solonet",
          "opticore solo",
          "solonet solo",
          "isp lokal solo",
          "wifi lokal solo vs xl home",
        ],
        ogTitle: "XL Home vs ISP Lokal Solo (Solonet, Opticore) 2026: Cara Bandingkan",
        ogDescription: "Checklist jujur untuk membandingkan ISP lokal Solo dengan XL Home sebelum memasang internet rumah.",
        ogImage: "https://xlhomesolo.com/images/banner-xlsatu-jadi-xlhome.webp",
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "XL Home vs ISP Lokal Solo (Solonet, Opticore) 2026: Cara Bandingkan",
            description: "Cara membandingkan ISP lokal di Solo dengan XL Home secara adil.",
            author: { "@type": "Organization", name: "XL Home Solo Raya" },
            publisher: { "@type": "Organization", name: "XL Home Solo Raya" },
            datePublished: "2026-11-29",
            dateModified: DATE_MOD,
            mainEntityOfPage: "https://xlhomesolo.com/xl-home-vs-solonet-opticore-solo/",
          },
        ],
        faqs,
        hero: {
          crumb: "<a href='https://xlhomesolo.com/'>Beranda</a> / <a href='/artikel/'>Artikel</a> / XL Home vs ISP Lokal Solo",
          h1: "XL Home vs ISP Lokal Solo (Solonet, Opticore): Cara Membandingkan dengan Adil",
          sub: "Harga ISP lokal berbeda per area, jadi angka kira-kira tidak membantu. Ini daftar yang perlu Anda tanyakan.",
          meta: `${DIPERBARUI} · Perbandingan ISP Solo Raya`,
        },
        headerCta: WA_SALES + encodeURIComponent("Halo Sales XL Home Solo, saya sedang bandingkan dengan ISP lokal dan mau cek jaringan XL Home di rumah saya"),
        bodyHtml: `${box("📌 Ringkasan Singkat", [
          "<strong>ISP lokal Solo</strong> (misalnya Solonet, Opticore) punya jangkauan per area dan harga yang berbeda-beda. Tanyakan langsung angkanya.",
          "<strong>XL Home Fiber</strong> punya harga resmi yang sama di seluruh Solo Raya: Spark 250 Mbps Rp229.000/bln <strong>gratis pasang</strong> (belum PPN 11%), tanpa FUP.",
          "<strong>Cara paling adil:</strong> bandingkan total biaya bulan pertama, kecepatan normal, FUP, upload, kontrak, dan layanan gangguan.",
        ])}

        <h2>Kenapa Kami Tidak Mencantumkan Harga ISP Lokal</h2>
        <p>Banyak artikel perbandingan menulis harga ISP lokal dengan kata "kisaran" atau "sekitar". Masalahnya, harga ISP lokal di Solo sering berbeda antara satu kelurahan dan kelurahan lain, dan promonya cepat berganti. Angka kira-kira bisa membuat Anda salah hitung. Jadi di halaman ini kami hanya mencantumkan harga XL Home yang resmi, dan memberi daftar pertanyaan supaya Anda bisa membandingkan sendiri dengan angka asli dari ISP lokal yang Anda pertimbangkan.</p>

        <h2>Harga &amp; Paket XL Home Fiber di Solo Raya</h2>
        ${XL_PAKET_TABLE}

        <h2>Checklist: Tanyakan Ini ke ISP Lokal dan ke XL Home</h2>
        ${table(
          ["Pertanyaan", "Jawaban XL Home", "Tulis jawaban ISP lokal"],
          [
            ["Harga bulanan + PPN", "Mulai Rp185.000 (20 Mbps) / Rp229.000 (Spark 250), belum PPN 11%", "…"],
            ["Biaya pasang", "Gratis untuk 250 Mbps ke atas; Rp100rb untuk 20 Mbps", "…"],
            ["Kecepatan normal vs promo", "Spark 250 = normal 100 Mbps + booster hingga 250 Mbps (periode promo)", "…"],
            ["FUP / batas pemakaian", "Tanpa FUP", "…"],
            ["Kecepatan upload", "XL Home juara 2 nasional Upload Speed (Opensignal, Okt 2026)", "…"],
            ["Kontrak &amp; denda berhenti", "Tanyakan sales saat daftar", "…"],
            ["Lapor gangguan", "Kanal resmi XL + sales lokal Solo Raya", "…"],
          ]
        )}
        <p style="${S.note}">Tips: minta jawaban tertulis (chat WhatsApp) untuk harga dan biaya pasang, supaya tidak ada kejutan di tagihan pertama.</p>

        <h2>Kelebihan ISP Lokal yang Perlu Diakui</h2>
        <p>ISP lokal biasanya dekat dengan pelanggan: kantornya ada di kota yang sama, teknisinya hafal wilayah, dan kadang punya paket yang disesuaikan untuk area tertentu. Kalau ISP lokal sudah lama melayani gang Anda dengan baik dan tetangga puas, itu informasi yang berharga.</p>

        <h2>Kelebihan XL Home</h2>
        <ul style="line-height:1.8; font-size:15px; color:#333;">
          <li><strong>Harga resmi yang jelas</strong> dan sama di seluruh Solo Raya, lengkap dengan ketentuan biaya pasang.</li>
          <li><strong>Tanpa FUP</strong> di semua paket fiber.</li>
          <li><strong>Pilihan Wireless</strong> kalau tiang fiber belum masuk: mulai Rp650rb untuk 4 bulan (belum PPN), perangkat indoor + outdoor dipasang teknisi.</li>
          <li>${OPENSIGNAL}</li>
        </ul>
        <p>Area layanan kami: <strong>Surakarta, Sukoharjo, Karanganyar, Klaten, dan Boyolali</strong>.</p>
        ${ALUR_DAFTAR}
        ${cta("Cek Jaringan XL Home Dulu, Baru Bandingkan", "Gratis dan tanpa kewajiban pasang. Kirim share lokasi lewat WhatsApp.", "Halo Sales XL Home Solo, saya bandingkan dengan ISP lokal. Mau cek jaringan XL Home di rumah saya")}
        ${sumber([SRC_XL, SRC_OPENSIGNAL])}
        ${related([
          ["/xl-home-vs-biznet-solo/", "XL Home vs Biznet"],
          ["/xl-home-vs-iconnet-solo/", "XL Home vs IconNet"],
          ["/xl-home-vs-eznet-solo/", "XL Home vs EZnet"],
          ["/internet-rakyat-vs-xl-home/", "Internet Rakyat vs XL Home"],
          ["/pasang-wifi-ruko-umkm-kantor-solo/", "WiFi Ruko &amp; UMKM Solo"],
        ])}
      `,
      };
    })(),

    // ================= 5. RUKO / UMKM / KANTOR KECIL =================
    (() => {
      const faqs = [
        {
          q: "Paket XL Home apa yang cocok untuk ruko atau toko di Solo?",
          a: "Untuk toko, apotek, atau klinik kecil dengan sekitar 5–10 perangkat (kasir, HP, CCTV), Spark 250 Mbps Rp229.000/bln gratis pasang biasanya cukup. Untuk kafe dengan WiFi tamu atau kantor kecil 10–25 perangkat, pertimbangkan Spark 400 Mbps Rp299.000/bln atau 500 Mbps Rp399.000/bln. Harga belum PPN 11%.",
        },
        {
          q: "Apakah XL Home bisa dipasang di ruko?",
          a: "Bisa, selama alamat ruko terjangkau jaringan XL Home. Cek dulu dengan share lokasi ke sales resmi. Kalau tiang fiber belum sampai, ada pilihan XL Home Wireless.",
        },
        {
          q: "Apa saja syarat pasang XL Home untuk usaha?",
          a: "Alurnya sama dengan pasang baru biasa: registrasi dan cek lokasi, verifikasi KTP pemohon, bayar tagihan pertama lewat kanal resmi XL, lalu penjadwalan teknisi dan pemasangan.",
        },
      ];
      return {
        slug: "pasang-wifi-ruko-umkm-kantor-solo",
        title: "Pasang WiFi Ruko, Kafe, UMKM & Kantor Kecil Solo 2026 (Tanpa FUP)",
        description: "Pilih paket WiFi XL Home untuk ruko, toko, kafe, dan kantor kecil di Solo Raya: hitung perangkat, kebutuhan kasir/CCTV/WiFi tamu, harga mulai Rp229rb gratis pasang, dan cara daftar.",
        keywords: [
          "pasang wifi ruko solo",
          "wifi umkm solo",
          "wifi kafe solo",
          "wifi kantor kecil solo",
          "internet usaha solo",
        ],
        ogTitle: "Pasang WiFi Ruko, Kafe, UMKM & Kantor Kecil Solo 2026 (Tanpa FUP)",
        ogDescription: "Panduan memilih paket WiFi XL Home untuk usaha di Solo Raya berdasarkan jumlah perangkat dan kebutuhan kasir, CCTV, dan WiFi tamu.",
        ogImage: "https://xlhomesolo.com/images/banner-xlsatu-jadi-xlhome.webp",
        schemas: [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "Pasang WiFi Ruko, Kafe, UMKM & Kantor Kecil Solo 2026",
            description: "Panduan memilih paket WiFi XL Home untuk usaha di Solo Raya.",
            author: { "@type": "Organization", name: "XL Home Solo Raya" },
            publisher: { "@type": "Organization", name: "XL Home Solo Raya" },
            datePublished: "2026-11-29",
            dateModified: DATE_MOD,
            mainEntityOfPage: "https://xlhomesolo.com/pasang-wifi-ruko-umkm-kantor-solo/",
          },
        ],
        faqs,
        hero: {
          crumb: "<a href='https://xlhomesolo.com/'>Beranda</a> / <a href='/artikel/'>Artikel</a> / WiFi Ruko &amp; UMKM Solo",
          h1: "Pasang WiFi untuk Ruko, Kafe, UMKM &amp; Kantor Kecil di Solo Raya",
          sub: "Mulai dari hitung perangkat, pilih paket, sampai cara daftar. Tanpa FUP, gratis pasang mulai paket 250 Mbps.",
          meta: `${DIPERBARUI} · Solusi Usaha Solo Raya`,
        },
        headerCta: WA_SALES + encodeURIComponent("Halo Sales XL Home Solo, saya mau pasang WiFi untuk ruko/usaha di Solo Raya"),
        bodyHtml: `${box("📌 Rekomendasi Cepat", [
          "<strong>Toko, apotek, klinik kecil (±5–10 perangkat):</strong> Spark 250 Mbps — Rp229.000/bln, gratis pasang.",
          "<strong>Kafe dengan WiFi tamu, studio live, kantor kecil (±10–25 perangkat):</strong> Spark 400 Mbps Rp299.000/bln atau Spark 500 Mbps Rp399.000/bln, gratis pasang.",
          "Semua harga belum PPN 11%. Paket fiber XL Home tanpa FUP.",
        ])}

        <h2>Langkah 1: Hitung Perangkat yang Aktif Bersamaan</h2>
        <p>Yang menentukan paket bukan luas ruko, tapi berapa perangkat yang memakai internet di jam paling ramai. Contoh di sebuah toko: 1 mesin kasir/QRIS, 2 HP karyawan, 2–4 kamera CCTV yang bisa dipantau dari luar, dan 1 laptop admin. Itu sudah 6–8 perangkat. Di kafe, tambahkan WiFi tamu: pada jam ramai bisa 10–20 HP tersambung sekaligus.</p>

        <h2>Langkah 2: Kenali Kebutuhan Tiap Perangkat</h2>
        ${table(
          ["Kebutuhan usaha", "Yang perlu diperhatikan"],
          [
            ["Kasir / QRIS / aplikasi POS", "Butuh koneksi stabil, bukan kecepatan besar. Gangguan sebentar saja bisa menunda pembayaran."],
            ["CCTV online", "Memakai kecepatan <strong>upload</strong> terus-menerus, apalagi jika dipantau dari HP pemilik."],
            ["Live jualan (TikTok, Shopee, IG)", "Butuh upload stabil selama siaran. Pisahkan HP live dari WiFi tamu kalau bisa."],
            ["WiFi tamu kafe", "Banyak HP sekaligus. Pakai router/akses poin terpisah atau batasi kecepatan per tamu."],
            ["Kantor kecil (laptop, meeting online)", "Meeting video memakai upload dan download bersamaan; hitung jumlah orang yang meeting di jam yang sama."],
          ]
        )}

        <h2>Langkah 3: Pilih Paket</h2>
        ${XL_PAKET_TABLE}
        <p>Kalau ragu antara dua paket, pilih yang lebih besar untuk usaha yang mengandalkan WiFi tamu atau live jualan. Selisih Spark 250 ke Spark 300 hanya Rp10.000 per bulan. Untuk pembayaran tahunan, lihat juga <a href="/paket-wifi-tahunan-bayar-10-dapat-12/" style="color:#037e64; font-weight:700;">paket tahunan bayar 10 dapat 12</a>.</p>

        <h2>Tips Supaya WiFi Usaha Tidak Mengganggu Transaksi</h2>
        <ul style="line-height:1.8; font-size:15px; color:#333;">
          <li><strong>Pisahkan jaringan</strong> kasir/kantor dan WiFi tamu (SSID berbeda), supaya tamu tidak memperlambat kasir.</li>
          <li><strong>Letakkan router di tengah ruangan</strong>, jangan di dalam laci besi atau di balik kulkas.</li>
          <li><strong>Untuk ruko 2–3 lantai</strong>, pertimbangkan akses poin tambahan di lantai atas.</li>
          <li><strong>Simpan nomor sales dan kanal gangguan</strong> di dekat kasir, supaya cepat melapor kalau ada masalah.</li>
        </ul>

        <h2>Kalau Tiang Fiber Belum Sampai ke Ruko</h2>
        <p>Ada <a href="/wifi-tanpa-kabel-solo/" style="color:#037e64; font-weight:700;">XL Home Wireless</a> dengan jaringan 5G XL: mulai Rp650rb untuk 4 bulan (50 Mbps) atau Rp790rb untuk 4 bulan (100 Mbps), belum PPN. Perangkatnya unit indoor + outdoor dualband yang dipasang teknisi.</p>
        <p>${OPENSIGNAL}</p>
        ${ALUR_DAFTAR}
        ${cta("Konsultasi WiFi untuk Usaha Anda", "Ceritakan jumlah perangkat dan kebutuhan kasir, CCTV, atau WiFi tamu. Kami bantu pilih paket.", "Halo Sales XL Home Solo, saya mau konsultasi WiFi untuk usaha/ruko saya di Solo Raya")}
        ${sumber([SRC_XL, SRC_OPENSIGNAL])}
        ${related([
          ["/wifi-untuk-live-streaming-jualan-solo/", "WiFi untuk Live Jualan"],
          ["/xl-home-vs-biznet-solo/", "XL Home vs Biznet"],
          ["/xl-home-vs-solonet-opticore-solo/", "XL Home vs ISP Lokal Solo"],
          ["/paket-wifi-tahunan-bayar-10-dapat-12/", "Paket Tahunan"],
          ["/berapa-mbps-untuk-berapa-orang/", "Berapa Mbps untuk Berapa Orang"],
        ])}
      `,
      };
    })(),
  ];

  for (const a of articles) {
    target[a.slug] = a;
  }
}
