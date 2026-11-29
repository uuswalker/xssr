import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { HeroSlider, QuickActions, FiturPills } from "@/components/home/Hero";
import PageTransition from "@/components/animations/PageTransition";
import dynamic from "next/dynamic";
import { MapPin, CheckCircle2, Award } from "lucide-react";
import { ARTIKEL } from "@/lib/artikel";

const PaketSection = dynamic(() => import("@/components/home/PaketSection"));
const InfoSections = dynamic(() => import("@/components/home/InfoSections"));
const Faq = dynamic(() => import("@/components/home/Faq"));
const WaFloat = dynamic(() => import("@/components/WaFloat"));
import { FAQ_HOME } from "@/lib/faq-home";
import {
  JsonLd,
  jsonLdFaq,
  jsonLdLocalBusiness,
  jsonLdWebsite,
  pageMetadata,
} from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Promo Pasang WiFi XL Home untuk Perumahan Baru di Solo Raya",
  description:
    "Baru pindah rumah di cluster Solo Baru, Colomadu, atau Karanganyar? Pasang WiFi XL Home sekarang, internet 100% tanpa FUP & gratis biaya pasang.",
  path: "/promo-perumahan-solo/",
});

const ScrollReveal = dynamic(() => import("@/components/animations/ScrollReveal"));
import Marquee from "@/components/animations/Marquee";

export default function PromoPerumahan() {
  const perumahanList = Object.values(ARTIKEL)
    .filter(
      (a) =>
        a.slug.startsWith("pasang-wifi-perumahan-") ||
        a.slug === "layanan-internet-permata-botanical-colomadu" ||
        a.slug === "pasang-wifi-tirtamaya-residence-solo-baru" ||
        a.slug === "promo-wifi-pondok-permai-colomadu"
    )
    .map((a) => ({
      slug: a.slug,
      label: a.hero?.h1
        ? a.hero.h1.replace(/^Pasang WiFi( Fiber)?( di)?\s+/i, "").trim()
        : a.title.split("Mulai")[0].replace(/^Pasang WiFi( Fiber)?( di)?\s+/i, "").trim(),
      meta: `${a.title} ${a.hero?.meta || ""}`.toLowerCase(),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));

  const groups = [
    {
      name: "Kabupaten Sukoharjo (Solo Baru, Grogol, Kartasura, Baki, Mojolaban, Sukoharjo Kota)",
      items: perumahanList.filter((p) => p.meta.includes("sukoharjo") || p.meta.includes("solo baru") || p.meta.includes("kartasura") || p.meta.includes("baki") || p.meta.includes("grogol") || p.meta.includes("mojolaban")),
    },
    {
      name: "Kabupaten Karanganyar (Colomadu, Jaten, Tasikmadu, Gondangrejo, Karanganyar Kota)",
      items: perumahanList.filter((p) => p.meta.includes("karanganyar") || p.meta.includes("colomadu") || p.meta.includes("jaten") || p.meta.includes("tasikmadu") || p.meta.includes("gondangrejo")),
    },
    {
      name: "Kota Surakarta (Solo) & Kabupaten Boyolali",
      items: perumahanList.filter(
        (p) =>
          !p.meta.includes("sukoharjo") &&
          !p.meta.includes("solo baru") &&
          !p.meta.includes("kartasura") &&
          !p.meta.includes("baki") &&
          !p.meta.includes("grogol") &&
          !p.meta.includes("mojolaban") &&
          !p.meta.includes("karanganyar") &&
          !p.meta.includes("colomadu") &&
          !p.meta.includes("jaten") &&
          !p.meta.includes("tasikmadu") &&
          !p.meta.includes("gondangrejo")
      ),
    },
  ];

  return (
    <>
      <Header />
      <PageTransition>
        <div className="slider" id="slider" style={{ display: 'none' }}></div>
        <HeroSlider />
        <QuickActions />
        <FiturPills />
        
        {/* Custom Hero untuk Perumahan */}
        <section className="hero-lokal">
          <div className="hero-lokal-inner">
            <h1>
              Baru Pindah ke Rumah Baru di <span>Solo Raya?</span>
              <br />
              Pasang WiFi Sekarang, Besok Langsung Online!
            </h1>
            <p>
              Promo khusus warga perumahan / cluster di{" "}
              <strong>
                Solo Baru, Colomadu, Baki, dan Karanganyar
              </strong>
              . Nikmati internet fiber unlimited sekeluarga mulai Rp
              185.000/bulan — <strong>100% tanpa FUP, tanpa kuota tersembunyi</strong>.
            </p>
            <button
              type="button"
              id="btn-buka-cek-lokasi"
              className="btn-pilih btn-cek-lokasi-trigger"
              style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, width: "auto", padding: "14px 32px",
                borderRadius: 999,
                fontSize: 15,
                border: "none",
                cursor: "pointer",
              }}
            >
              <MapPin size={18} style={{ flexShrink: 0 }} />
              Cek Ketersediaan Jaringan di Rumah Saya
            </button>
            
            <div style={{ marginTop: "16px", display: "inline-flex", alignItems: "center", gap: "8px", background: "#fef3c7", padding: "6px 14px", borderRadius: "999px", border: "1px solid #fde68a" }}>
              <Award size={16} color="#b45309" style={{ flexShrink: 0 }} aria-hidden="true" />
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#92400e" }}>Pemenang Opensignal 2026: Jaringan Paling Andal</span>
            </div>

            <div className="hero-lokal-stats">
              {[
                ["GRATIS", "Biaya Instalasi"],
                ["1 Hari", "Proses Pasang"],
                ["1000Mbps", "Kecepatan Maksimal"],
                ["24/7", "Bantuan Prioritas"],
              ].map(([num, label]) => (
                <div className="hero-lokal-stat" key={label}>
                  <span className="num">
                    {num === "1000Mbps" ? (
                      <>
                        1000<small style={{ fontSize: 16 }}>Mbps</small>
                      </>
                    ) : (
                      num
                    )}
                  </span>
                  <span className="label">{label}</span>
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 20,
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "8px 22px",
                fontSize: 13.5,
                color: "#3d524c",
                fontWeight: 600,
              }}
            >
              {[
                "Marketing Resmi XL Home",
                "Teknisi Langsung Datang",
                "Bayar Resmi via VA XL (Anti Pungli)",
              ].map((t) => (
                <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <CheckCircle2 size={16} color="var(--green)" style={{ flexShrink: 0 }} />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        <Marquee />

        {/* Video Edukasi 18 Detik: Matematika Bulan Pertama 250 Mbps + VideoObject SEO */}
        <section
          aria-labelledby="video-matematika-250mbps"
          style={{ maxWidth: 960, margin: "36px auto", padding: "0 20px" }}
        >
          <div
            style={{
              background: "#f0fdf4",
              border: "1.5px solid #037e64",
              borderRadius: 16,
              padding: "24px 20px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
            }}
          >
            <div style={{ flex: "1 1 320px", maxWidth: 480 }}>
              <span
                style={{
                  display: "inline-block",
                  background: "#037e64",
                  color: "#fff",
                  fontSize: 12,
                  fontWeight: 800,
                  padding: "4px 12px",
                  borderRadius: 999,
                  marginBottom: 10,
                }}
              >
                TONTON 18 DETIK · HEMAT Rp 56.000
              </span>
              <h2
                id="video-matematika-250mbps"
                style={{ fontSize: "1.45rem", color: "#0f172a", margin: "0 0 10px", lineHeight: 1.3 }}
              >
                Kenapa Paket Spark 250 Mbps Lebih Hemat di Bulan Pertama dari 20 Mbps?
              </h2>
              <p style={{ fontSize: 14.5, color: "#334155", lineHeight: 1.65, margin: "0 0 14px" }}>
                Banyak warga perumahan Solo Raya mengira paket termurah selalu paling hemat. Simak hitungan singkat 18 detik ini: <strong>Starter 20 Mbps</strong> (Rp 185rb + pasang Rp 100rb = <strong>Rp 285rb</strong>) vs <strong>Spark 250 Mbps</strong> (Rp 229rb + <strong>Gratis Pasang Rp 0</strong> = <strong>Rp 229rb</strong>, belum PPN 11%).
              </p>
              <a
                href="https://wa.me/6287778999141?text=Halo%20Sales%20XL%20Home%20Solo,%20saya%20sudah%20nonton%20video%20Spark%20250%20Mbps%20Gratis%20Pasang%20dan%20mau%20cek%20jaringan"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  background: "#037e64",
                  color: "#fff",
                  padding: "11px 20px",
                  borderRadius: 10,
                  fontWeight: 700,
                  fontSize: 14,
                  textDecoration: "none",
                }}
              >
                Klaim Spark 250 Mbps Gratis Pasang via WA
              </a>
            </div>
            <div style={{ width: 250, flexShrink: 0 }}>
              <video
                controls
                playsInline
                preload="none"
                poster="/images/poster-matematika-250mbps.png"
                width={250}
                height={444}
                style={{
                  width: "100%",
                  height: "auto",
                  aspectRatio: "9 / 16",
                  borderRadius: 16,
                  boxShadow: "0 12px 28px rgba(3,126,100,0.2)",
                  background: "#0f172a",
                  display: "block",
                }}
              >
                <source src="/videos/xlhome-solo-matematika-250mbps.mp4" type="video/mp4" />
                Browser Anda tidak mendukung pemutar video HTML5.
              </video>
            </div>
          </div>
        </section>

        <ScrollReveal delay={0.1}>
          <PaketSection />
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <InfoSections />
        </ScrollReveal>

        {/* Direktori Lengkap Perumahan FTTH Solo Raya (Internal Linking Hub) */}
        <section
          aria-labelledby="direktori-perumahan-ftth"
          style={{ maxWidth: 1120, margin: "48px auto", padding: "0 20px" }}
        >
          <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 16, padding: "28px 24px" }}>
            <h2 id="direktori-perumahan-ftth" style={{ fontSize: "1.6rem", color: "#0f172a", margin: "0 0 8px", textAlign: "center" }}>
              Direktori {perumahanList.length} Perumahan &amp; Klaster FTTH Solo Raya
            </h2>
            <p style={{ color: "#475569", fontSize: 14.5, textAlign: "center", maxWidth: 680, margin: "0 auto 24px" }}>
              Seluruh perumahan di bawah ini terverifikasi masuk cakupan jaringan <strong>100% Fiber Optik (FTTH)</strong> XL Home bebas FUP. Klik nama perumahan Anda untuk melihat panduan paket &amp; cek tiang ODP terdekat:
            </p>
            {groups.map((g) => (
              <div key={g.name} style={{ marginBottom: 24 }}>
                <h3 style={{ fontSize: "1.05rem", color: "#037e64", margin: "0 0 12px", borderBottom: "1px solid #e2e8f0", paddingBottom: 6 }}>
                  {g.name} ({g.items.length})
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {g.items.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/${item.slug}/`}
                      style={{
                        background: "#fff",
                        border: "1px solid #cbd5e1",
                        color: "#0f172a",
                        padding: "6px 12px",
                        borderRadius: 8,
                        fontSize: 13,
                        textDecoration: "none",
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <ScrollReveal delay={0.1}>
          <Faq faqs={FAQ_HOME} />
        </ScrollReveal>
        <WaFloat />
      </PageTransition>
      <Footer />
      <JsonLd data={jsonLdWebsite()} />
      <JsonLd data={jsonLdLocalBusiness()} />
      <JsonLd data={jsonLdFaq(FAQ_HOME)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: "Matematika Bulan Pertama Pasang WiFi XL Home Solo Raya: 250 Mbps Lebih Hemat Rp 56rb",
          description:
            "Perbandingan jujur total bayar bulan pertama pasang WiFi fiber XL Home di Solo Raya: Starter 20 Mbps (Rp 285rb) vs Spark 250 Mbps Gratis Pasang Rp 0 (Rp 229rb, belum PPN 11%), 100% FTTH tanpa FUP.",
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
        }}
      />
    </>
  );
}
