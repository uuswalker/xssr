import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Video: Hitungan Bulan Pertama Pasang WiFi XL Home Solo 250 Mbps (Hemat 56rb)",
  description:
    "Tonton video 18 detik perbandingan biaya bulan pertama pasang WiFi XL Home Solo Raya: Starter 20 Mbps (Rp 285rb) vs Spark 250 Mbps Gratis Pasang Rp 0 (Rp 229rb).",
  path: "/video-matematika-250mbps/",
  image: "/images/poster-matematika-250mbps.png",
});

export default function VideoMatematika250MbpsPage() {
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Matematika Bulan Pertama Pasang WiFi XL Home Solo Raya: 250 Mbps Lebih Hemat Rp 56rb",
    description:
      "Perbandingan jujur total bayar bulan pertama pasang WiFi fiber XL Home di Solo Raya: Starter 20 Mbps (Rp 185rb + pasang Rp 100rb = Rp 285rb) vs Spark 250 Mbps (Rp 229rb + Gratis Pasang Rp 0 = Rp 229rb, belum PPN 11%), 100% FTTH tanpa FUP.",
    thumbnailUrl: ["https://xlhomesolo.com/images/poster-matematika-250mbps.png"],
    uploadDate: "2026-11-29T18:00:00+07:00",
    duration: "PT18S",
    contentUrl: "https://xlhomesolo.com/videos/xlhome-solo-matematika-250mbps.mp4",
    embedUrl: "https://xlhomesolo.com/video-matematika-250mbps/",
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
      { "@type": "ListItem", position: 2, name: "Video Matematika 250 Mbps", item: "https://xlhomesolo.com/video-matematika-250mbps/" },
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
            <span>Video Edukasi XL Home Solo Raya</span>
          </nav>

          <h1 style={{ fontSize: "1.75rem", color: "#0f172a", margin: "0 0 10px", lineHeight: 1.25 }}>
            Video: Kenapa Spark 250 Mbps Lebih Hemat Rp 56.000 di Bulan Pertama?
          </h1>
          <p style={{ fontSize: 15, color: "#475569", margin: "0 0 22px" }}>
            Durasi 18 detik · 100% Fiber Optik FTTH Tanpa FUP · Solo, Sukoharjo, Karanganyar &amp; Boyolali
          </p>

          {/* Primary Watch Player (Above the Fold) */}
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
              poster="/images/poster-matematika-250mbps.png"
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
              <source src="/videos/xlhome-solo-matematika-250mbps.mp4" type="video/mp4" />
              Browser Anda tidak mendukung pemutar video HTML5.
            </video>
          </div>

          {/* CTA Bar */}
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
                Cek Tiang Fiber Depan Rumah Anda Gratis!
              </strong>
              <span style={{ color: "#334155", fontSize: 13.5 }}>
                Alur resmi: Registrasi → Verifikasi Wajah → Bayar VA Resmi XL → Jadwal Teknisi → Terpasang
              </span>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link
                href="/cek-jaringan/"
                style={{
                  background: "#fff",
                  color: "#037e64",
                  border: "1.5px solid #037e64",
                  padding: "10px 18px",
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: 14,
                  textDecoration: "none",
                }}
              >
                Cek Jaringan Online
              </Link>
              <a
                href="https://wa.me/6287778999141?text=Halo%20Sales%20XL%20Home%20Solo,%20saya%20habis%20nonton%20video%20Spark%20250%20Mbps%20dan%20mau%20cek%20tiang%20fiber"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#037e64",
                  color: "#fff",
                  padding: "10px 18px",
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: 14,
                  textDecoration: "none",
                }}
              >
                WA Sales Resmi (0877-7899-9141)
              </a>
            </div>
          </div>

          {/* Transcript Ringkas */}
          <section style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: "22px 24px" }}>
            <h2 style={{ fontSize: "1.2rem", color: "#0f172a", margin: "0 0 12px" }}>
              Ringkasan &amp; Transkrip Video
            </h2>
            <ul style={{ margin: 0, paddingLeft: 20, color: "#334155", fontSize: 14.5, lineHeight: 1.75 }}>
              <li><strong>Paket Starter 20 Mbps:</strong> Bulanan Rp 185.000 + biaya pasang Rp 100.000 = <strong>Rp 285.000</strong> di bulan pertama (belum PPN 11%).</li>
              <li><strong>Paket Spark 250 Mbps (Best Seller Solo Raya):</strong> Bulanan Rp 229.000 + <strong>Gratis Biaya Pasang Rp 0</strong> = <strong>Rp 229.000</strong> di bulan pertama (belum PPN 11%) — <strong>lebih hemat Rp 56.000</strong> dengan kecepatan 12× lebih tinggi.</li>
              <li><strong>Keunggulan FTTH XL Home:</strong> 100% Fiber Optik simetris 1:1, 0% FUP (Unlimited murni), dan sudah tergelar di 231+ perumahan Solo, Sukoharjo, Karanganyar &amp; Boyolali.</li>
            </ul>
            <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 8 }}>
              <Link href="/promo-perumahan-solo/" style={{ color: "#037e64", fontWeight: 700, fontSize: 13.5 }}>Lihat 231 Perumahan FTTH Solo Raya →</Link>
              <Link href="/video-xl-satu-jadi-xl-home/" style={{ color: "#037e64", fontWeight: 700, fontSize: 13.5, marginLeft: 12 }}>Tonton Video: XL SATU Resmi Jadi XL Home →</Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <JsonLd data={videoSchema} />
      <JsonLd data={breadcrumbSchema} />
    </>
  );
}
