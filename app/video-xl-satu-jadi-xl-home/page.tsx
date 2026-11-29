import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Video: XL SATU Resmi Ganti Nama Jadi XL Home Fiber (Solo Raya 2026)",
  description:
    "Tonton video resmi transformasi XL SATU menjadi XL Home Fiber di Solo Raya. Jaringan XLSMART makin cepat 100% fiber optik tanpa FUP mulai Rp 185rb/bln.",
  path: "/video-xl-satu-jadi-xl-home/",
  image: "/images/banner-xlsatu-jadi-xlhome.jpg",
});

export default function VideoXlSatuJadiXlHomePage() {
  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "XL SATU Resmi Berganti Nama Menjadi XL Home Fiber di Solo Raya",
    description:
      "Penjelasan resmi perubahan nama layanan internet rumah XL SATU menjadi XL Home Fiber (jaringan optik XLSMART) di Solo, Sukoharjo, Karanganyar, Boyolali & Klaten.",
    thumbnailUrl: ["https://xlhomesolo.com/images/banner-xlsatu-jadi-xlhome.jpg"],
    uploadDate: "2026-10-12T09:00:00+07:00",
    contentUrl: "https://xlhomesolo.com/videos/xl-satu-ganti-nama-xl-home.mp4",
    embedUrl: "https://xlhomesolo.com/video-xl-satu-jadi-xl-home/",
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
      { "@type": "ListItem", position: 2, name: "Video XL SATU Jadi XL Home", item: "https://xlhomesolo.com/video-xl-satu-jadi-xl-home/" },
    ],
  };

  return (
    <>
      <Header />
      <main style={{ background: "#f8fafc", minHeight: "85vh", padding: "28px 16px 56px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "#64748b", marginBottom: 14 }}>
            <Link href="/" style={{ color: "#037e64", textDecoration: "none", fontWeight: 600 }}>Beranda</Link>
            {" / "}
            <span>Video Resmi XL Home Solo Raya</span>
          </nav>

          <h1 style={{ fontSize: "1.75rem", color: "#0f172a", margin: "0 0 10px", lineHeight: 1.25 }}>
            Video Resmi: XL SATU Kini Berganti Nama Menjadi XL Home Fiber
          </h1>
          <p style={{ fontSize: 15, color: "#475569", margin: "0 0 22px" }}>
            Jaringan fiber optik XLSMART · 100% FTTH Tanpa FUP · Pendaftaran Pasang Baru Solo Raya
          </p>

          {/* Primary Watch Player (Above the Fold) */}
          <div
            style={{
              background: "#0f172a",
              borderRadius: 18,
              padding: "16px",
              boxShadow: "0 16px 40px rgba(15,23,42,0.16)",
              marginBottom: 28,
            }}
          >
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/banner-xlsatu-jadi-xlhome.jpg"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: 12,
                display: "block",
              }}
            >
              <source src="/videos/xl-satu-ganti-nama-xl-home.webm" type="video/webm" />
              <source src="/videos/xl-satu-ganti-nama-xl-home.mp4" type="video/mp4" />
              <track kind="captions" src="/captions.vtt" srcLang="id" label="Bahasa Indonesia" default />
              Browser Anda tidak mendukung pemutar video HTML5.
            </video>
          </div>

          <section style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: "22px 24px" }}>
            <h2 style={{ fontSize: "1.2rem", color: "#0f172a", margin: "0 0 10px" }}>
              Tentang Perubahan Nama XL SATU ke XL Home
            </h2>
            <p style={{ color: "#334155", fontSize: 14.5, lineHeight: 1.7, margin: "0 0 14px" }}>
              Layanan internet rumah fiber optik <strong>XL SATU</strong> kini resmi kembali menggunakan nama <strong>XL Home</strong> dengan dukungan infrastruktur jaringan XLSMART yang lebih stabil, simetris 1:1, dan bebas FUP di seluruh Solo Raya.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/perubahan-resmi-xl-home/" style={{ color: "#037e64", fontWeight: 700, fontSize: 14 }}>Baca Artikel Lengkap XL Home Itu Apa →</Link>
              <Link href="/video-matematika-250mbps/" style={{ color: "#037e64", fontWeight: 700, fontSize: 14 }}>Tonton Video: Matematika 250 Mbps →</Link>
              <a
                href="https://wa.me/6287778999141?text=Halo%20Sales%20XL%20Home%20Solo,%20saya%20mau%20daftar%20pasang%20baru%20WiFi%20XL%20Home"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#037e64", fontWeight: 700, fontSize: 14 }}
              >
                WA Sales Resmi (0877-7899-9141) →
              </a>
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
