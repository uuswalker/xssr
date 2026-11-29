import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Video: WiFi Kos UNS & UMS 250 Mbps Cuma Rp 28 Ribu/Kamar — Bebas FUP!",
  description:
    "Tonton video 18 detik hitungan jujur pemilik kos di area UNS (Kentingan, Jebres) & UMS (Pabelan, Gonilan, Kartasura): XL Home Spark 250 Mbps Rp 229rb/bln Gratis Pasang Rp 0 dibagi 9 kamar cuma Rp 28rb/kamar.",
  path: "/video-wifi-kos-uns-ums/",
  image: "/images/poster-kos-28rb.png",
});

export default function VideoWifiKosUnsUmsPage() {
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "WiFi Kos UNS & UMS 250 Mbps Cuma Rp 28 Ribu per Kamar — Bebas FUP!",
    description:
      "Simulasi biaya WiFi kos mahasiswa di sekitar UNS Kentingan Jebres dan UMS Pabelan Kartasura memakai XL Home Spark 250 Mbps (Rp 229.000/bln + PPN 11% ≈ Rp 254.190/bln, Gratis Pasang Rp 0, 100% Fiber tanpa FUP). Dibagi 9 kamar hanya Rp 28.243/kamar.",
    thumbnailUrl: ["https://xlhomesolo.com/images/poster-kos-28rb.png"],
    uploadDate: "2026-11-29T19:00:00+07:00",
    duration: "PT18S",
    contentUrl: "https://xlhomesolo.com/videos/xlhome-solo-kos-28rb.mp4",
    embedUrl: "https://xlhomesolo.com/video-wifi-kos-uns-ums/",
    publisher: {
      "@type": "Organization",
      name: "XL Home Solo Raya",
      logo: {
        "@type": "ImageObject",
        url: "https://xlhomesolo.com/images/xl-home-logo.png",
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: "https://xlhomesolo.com/" },
      { "@type": "ListItem", position: 2, name: "Panduan WiFi Kos Solo", item: "https://xlhomesolo.com/panduan-wifi-kos-solo/" },
      { "@type": "ListItem", position: 3, name: "Video WiFi Kos UNS & UMS", item: "https://xlhomesolo.com/video-wifi-kos-uns-ums/" },
    ],
  };

  return (
    <>
      <Header />
      <main style={{ background: "#f8fafc", minHeight: "85vh", padding: "28px 16px 56px" }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "#64748b", marginBottom: 14 }}>
            <Link href="/" style={{ color: "#037e64", textDecoration: "none", fontWeight: 600 }}>Beranda</Link>
            {" / "}
            <Link href="/panduan-wifi-kos-solo/" style={{ color: "#037e64", textDecoration: "none", fontWeight: 600 }}>Panduan WiFi Kos Solo</Link>
            {" / "}
            <span>Video WiFi Kos UNS &amp; UMS</span>
          </nav>

          <h1 style={{ fontSize: "1.75rem", color: "#0f172a", margin: "0 0 10px", lineHeight: 1.25 }}>
            Video: WiFi Kos UNS &amp; UMS 250 Mbps Cuma Rp 28 Ribu/Kamar — Bebas FUP!
          </h1>
          <p style={{ fontSize: 15, color: "#475569", margin: "0 0 22px" }}>
            Durasi 18 detik · Khusus Pemilik &amp; Pengelola Kos Kentingan, Jebres, Pabelan, Gonilan &amp; Kartasura
          </p>

          <div
            style={{
              background: "#0f172a",
              borderRadius: 18,
              padding: "20px 16px",
              display: "flex",
              justifyContent: "center",
              boxShadow: "0 16px 40px rgba(15,23,42,0.16)",
              marginBottom: 28,
            }}
          >
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/poster-kos-28rb.png"
              width={340}
              height={604}
              style={{
                width: "100%",
                maxWidth: 340,
                height: "auto",
                aspectRatio: "9 / 16",
                borderRadius: 14,
                display: "block",
              }}
            >
              <source src="/videos/xlhome-solo-kos-28rb.mp4" type="video/mp4" />
              Browser Anda tidak mendukung pemutar video HTML5.
            </video>
          </div>

          <div
            style={{
              background: "#f0fdf4",
              border: "1.5px solid #037e64",
              borderRadius: 14,
              padding: "20px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
              marginBottom: 28,
            }}
          >
            <div>
              <strong style={{ color: "#0f172a", fontSize: 16, display: "block" }}>
                Cek Tiang Fiber di Lokasi Kos Anda (Gratis 5 Menit)
              </strong>
              <span style={{ color: "#334155", fontSize: 13.5 }}>
                Alur resmi: Registrasi → Verifikasi Wajah → Bayar VA Resmi XL → Penjadwalan Teknisi → Terpasang
              </span>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link
                href="/panduan-wifi-kos-solo/"
                style={{
                  background: "#037e64",
                  color: "#fff",
                  padding: "11px 18px",
                  borderRadius: 10,
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                Baca Panduan WiFi Kos →
              </Link>
              <a
                href="https://wa.me/6287778999141?text=Halo%20Sales%20XL%20Home%20Solo%2C%20saya%20pemilik%20kos%20ingin%20cek%20jaringan%20250%20Mbps."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#fff",
                  color: "#037e64",
                  border: "1.5px solid #037e64",
                  padding: "11px 18px",
                  borderRadius: 10,
                  textDecoration: "none",
                  fontWeight: 700,
                  fontSize: 14,
                }}
              >
                Chat WA 0877-7899-9141
              </a>
            </div>
          </div>

          <section style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid #e2e8f0" }}>
            <h2 style={{ fontSize: 19, color: "#0f172a", marginTop: 0 }}>Simulasi Biaya WiFi Kos 250 Mbps Tanpa FUP</h2>
            <ul style={{ color: "#334155", lineHeight: 1.75, paddingLeft: 20 }}>
              <li><strong>Paket Spark 250 Mbps:</strong> Rp 229.000/bulan (+ PPN 11% ≈ Rp 254.190/bulan).</li>
              <li><strong>Biaya Pasang Instalasi:</strong> Gratis Rp 0 (khusus Spark 250 Mbps ke atas).</li>
              <li><strong>Dibagi 9 kamar kos:</strong> hanya sekitar <strong>Rp 28.243 per kamar/bulan</strong> — tanpa kuota FUP sehingga tidak melambat di akhir bulan.</li>
            </ul>
            <p style={{ color: "#475569", fontSize: 14, marginBottom: 0 }}>
              Tonton juga{" "}
              <Link href="/video-perumahan-ftth-solo/" style={{ color: "#037e64", fontWeight: 600 }}>Video 231+ Perumahan FTTH Solo Raya</Link> dan{" "}
              <Link href="/video-matematika-250mbps/" style={{ color: "#037e64", fontWeight: 600 }}>Video Hitungan Bulan Pertama 250 Mbps</Link>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
      <JsonLd data={videoSchema} />
      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
