import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Video: Absen 231+ Perumahan Solo Raya yang Sudah 100% Fiber FTTH XL Home",
  description:
    "Tonton video 18 detik update cakupan jaringan 100% Fiber FTTH XL Home di 231+ perumahan Solo Raya (Sukoharjo, Surakarta, Karanganyar, Boyolali). Spark 250 Mbps Rp 229rb/bln Gratis Pasang Rp 0.",
  path: "/video-perumahan-ftth-solo/",
  image: "/images/poster-perumahan-231.png",
});

export default function VideoPerumahanFtthSoloPage() {
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Absen 231+ Perumahan Solo Raya yang Sudah 100% Fiber FTTH XL Home",
    description:
      "Update 2026 jaringan 100% Fiber To The Home (FTTH) XL Home di lebih dari 231 perumahan dan klaster di Sukoharjo, Surakarta, Karanganyar, dan Boyolali. Paket favorit Spark 250 Mbps Rp 229.000/bln (belum PPN 11%, Gratis Pasang Rp 0, tanpa FUP).",
    thumbnailUrl: ["https://xlhomesolo.com/images/poster-perumahan-231.png"],
    uploadDate: "2026-11-29T19:00:00+07:00",
    duration: "PT18S",
    contentUrl: "https://xlhomesolo.com/videos/xlhome-solo-perumahan-231.mp4",
    embedUrl: "https://xlhomesolo.com/video-perumahan-ftth-solo/",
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
      { "@type": "ListItem", position: 2, name: "Promo Perumahan Solo", item: "https://xlhomesolo.com/promo-perumahan-solo/" },
      { "@type": "ListItem", position: 3, name: "Video 231+ Perumahan FTTH", item: "https://xlhomesolo.com/video-perumahan-ftth-solo/" },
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
            <Link href="/promo-perumahan-solo/" style={{ color: "#037e64", textDecoration: "none", fontWeight: 600 }}>Promo Perumahan Solo</Link>
            {" / "}
            <span>Video 231+ Perumahan FTTH</span>
          </nav>

          <h1 style={{ fontSize: "1.75rem", color: "#0f172a", margin: "0 0 10px", lineHeight: 1.25 }}>
            Video: Absen 231+ Perumahan Solo Raya yang Sudah 100% Fiber FTTH!
          </h1>
          <p style={{ fontSize: 15, color: "#475569", margin: "0 0 22px" }}>
            Durasi 18 detik · 100.600+ Homepass Aktif · Sukoharjo, Surakarta, Karanganyar &amp; Boyolali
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
              poster="/images/poster-perumahan-231.png"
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
              <source src="/videos/xlhome-solo-perumahan-231.mp4" type="video/mp4" />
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
                Cek Nama Perumahan Anda di Direktori 231+ Klaster FTTH
              </strong>
              <span style={{ color: "#334155", fontSize: 13.5 }}>
                Alur resmi: Registrasi → Verifikasi Wajah → Bayar VA Resmi XL → Penjadwalan Teknisi → Terpasang
              </span>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link
                href="/promo-perumahan-solo/"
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
                Lihat 231+ Perumahan →
              </Link>
              <a
                href="https://wa.me/6287778999141?text=Halo%20Sales%20XL%20Home%20Solo%2C%20saya%20mau%20cek%20jaringan%20perumahan%20saya."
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
            <h2 style={{ fontSize: 19, color: "#0f172a", marginTop: 0 }}>Ringkasan Wilayah Cakupan FTTH Solo Raya</h2>
            <ul style={{ color: "#334155", lineHeight: 1.75, paddingLeft: 20 }}>
              <li><strong>Sukoharjo:</strong> Solo Baru (Grogol), Baki, Kartasura, Mojolaban, Polokarto, Bendosari, Gatak.</li>
              <li><strong>Surakarta:</strong> Laweyan, Banjarsari, Jebres, Serengan, Pasar Kliwon.</li>
              <li><strong>Karanganyar:</strong> Colomadu, Jaten, Gondangrejo, Tasikmadu, Kebakkramat.</li>
              <li><strong>Boyolali:</strong> Ngemplak, Sawit, Banyudono (koridor Bandara Adi Soemarmo &amp; Tol).</li>
            </ul>
            <p style={{ color: "#475569", fontSize: 14, marginBottom: 0 }}>
              Paket favorit penghuni perumahan: <strong>XL Home Spark 250 Mbps</strong> hanya Rp 229.000/bulan (belum PPN 11%), Gratis Biaya Pasang Rp 0, 100% Fiber Unlimited tanpa FUP. Tonton juga{" "}
              <Link href="/video-matematika-250mbps/" style={{ color: "#037e64", fontWeight: 600 }}>Video Hitungan Bulan Pertama 250 Mbps</Link> dan{" "}
              <Link href="/video-wifi-kos-uns-ums/" style={{ color: "#037e64", fontWeight: 600 }}>Video WiFi Kos UNS &amp; UMS</Link>.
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
