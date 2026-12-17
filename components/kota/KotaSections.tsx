import { Building2, MapPin, CheckCircle2, HelpCircle, Map as MapIcon } from "lucide-react";
import { HeroSlider, QuickActions, FiturPills } from "@/components/home/Hero";
import {
  areaTipe,
  kecamatanText,
  waEncode,
  type City,
} from "@/lib/kota";

const AREA_LABELS: Record<string, string> = {
  "wifi-surakarta": "Surakarta (Solo)",
  "wifi-sukoharjo": "Sukoharjo",
  "wifi-karanganyar": "Karanganyar",
  "wifi-klaten": "Klaten",
  "wifi-boyolali": "Boyolali",
};

export const KOTA_SLUGS = Object.keys(AREA_LABELS);

/** Hero kota — h1 + intro HTML per kota, CTA & stats sama pola home. */
export function KotaHero({ city }: { city: City }) {
  return (
    <>
      <HeroSlider waText={city.wa_widget_text as string} />
      <QuickActions />
      <FiturPills />
      <section className="hero-lokal">
        <div className="hero-lokal-inner">
          <h1>
            Pasang <span>WiFi Rumah di {city.h1_kota as string}</span>
            <br />
            Cepat, Stabil, dan Terjangkau
          </h1>
          <p
            dangerouslySetInnerHTML={{ __html: city.hero_intro as string }}
          />
          <button
            type="button"
            id="btn-buka-cek-lokasi"
            className="btn-pilih btn-cek-lokasi-trigger"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8, width: "auto", padding: "14px 32px",
              borderRadius: 999,
              fontSize: 15,
              border: "none",
              cursor: "pointer",
            }}
          >
            <MapPin size={18} style={{ flexShrink: 0 }} />
            Cek Ketersediaan di Area Saya
          </button>
          <div className="hero-lokal-stats">
            <div className="hero-lokal-stat">
              <span className="num">5</span>
              <span className="label">Kota Solo Raya</span>
            </div>
            <div className="hero-lokal-stat">
              <span className="num">{String(city.paket_count)}</span>
              <span className="label">Pilihan Paket</span>
            </div>
            <div className="hero-lokal-stat">
              <span className="num">
                1000<small style={{ fontSize: 16 }}>Mbps</small>
              </span>
              <span className="label">Kecepatan Maksimal</span>
            </div>
            <div className="hero-lokal-stat">
              <span className="num">24/7</span>
              <span className="label">Layanan Sales</span>
            </div>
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
              "Layanan Sales Resmi XL Home",
              "Harga Transparan, Tanpa Biaya Tersembunyi",
              "Ditemani Sampai Internet Nyala",
            ].map((t) => (
              <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <CheckCircle2 size={18} color="var(--green)" style={{ flexShrink: 0 }} />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** Grid area dengan highlight kota aktif (logika AREA_CARD generate.js). */
export function KotaArea({
  active,
  cities,
}: {
  active: City;
  cities: City[];
}) {
  return (
    <section className="area-section" id="area">
      <div className="area-inner">
        <h2 className="section-title">Area Layanan XL Home di Solo Raya</h2>
        <p className="section-sub">
          Kami melayani pemasangan internet rumah fiber optic dan wireless di
          5 kabupaten/kota Solo Raya
        </p>
        <div className="area-grid">
          {KOTA_SLUGS.map((slug) => {
            const c = cities.find((x) => x.slug === slug);
            const isActive = slug === active.slug;
            return (
              <a
                key={slug}
                href={`/${slug}/`}
                className="area-card"
                style={
                  isActive
                    ? {
                        textDecoration: "none",
                        borderColor: "var(--green)",
                        background: "var(--green-light)",
                      }
                    : { textDecoration: "none" }
                }
              >
                <Building2 size={24} color="var(--green)" />
                <div className="area-name">{AREA_LABELS[slug]}</div>
                <div className="area-desc">
                  {c ? `${areaTipe(c)} tersedia` : "Fiber & Wireless tersedia"}
                </div>
              </a>
            );
          })}
            <a
              className="area-card"
              style={{
                background: "var(--green)",
                borderColor: "var(--green)",
                textDecoration: "none"
              }}
              href="https://wa.me/6287778999141?text=Halo,%20saya%20mau%20cek%20apakah%20area%20saya%20tersedia%20XL%20SATU"
              target="_blank"
              rel="noopener noreferrer"
            >
              <HelpCircle size={24} color="#fff" />
              <div className="area-name" style={{ color: "#fff" }}>
                Area Lain?
              </div>
              <div
                className="area-desc"
                style={{ color: "#fff", fontWeight: 700 }}
              >
                Tanya Dulu
              </div>
            </a>
        </div>
        <p style={{ marginTop: 22, textAlign: "center" }}>
          <a
            href="/area-layanan/"
            style={{
              display: "inline-flex", alignItems: "center", gap: 8, background: "#fff",
              color: "var(--green-dark)",
              fontWeight: 700,
              fontSize: 13.5,
              padding: "9px 22px",
              borderRadius: 999,
              border: "1.5px solid var(--green)",
              textDecoration: "none",
            }}
          >
            <MapIcon size={24} color="var(--green)" style={{ flexShrink: 0 }} />
            Lihat Cakupan Lengkap: 5 Kota, 79 Kecamatan, 102 Kelurahan
          </a>
        </p>
      </div>
    </section>
  );
}

const KEC_SLUG_MAP: Record<string, string> = {
  "solo baru": "solo-baru",
  "kartasura": "kartasura",
  "grogol": "grogol",
  "baki": "baki",
  "mojolaban": "mojolaban",
  "sukoharjo": "sukoharjo-kota",
  "sukoharjo kota": "sukoharjo-kota",
  "colomadu": "colomadu",
  "jaten": "jaten",
  "gondangrejo": "gondangrejo",
  "palur": "palur",
  "karanganyar": "karanganyar-kota",
  "karanganyar kota": "karanganyar-kota",
  "banjarsari": "banjarsari",
  "jebres": "jebres",
  "laweyan": "laweyan",
  "pasar kliwon": "pasar-kliwon",
  "serengan": "serengan",
  "boyolali": "boyolali-kota",
  "boyolali kota": "boyolali-kota",
  "ngemplak": "ngemplak",
  "banyudono": "banyudono",
  "delanggu": "delanggu",
  "prambanan": "prambanan",
  "klaten": "klaten-kota",
  "klaten kota": "klaten-kota",
  "klaten tengah": "klaten-kota",
  "klaten selatan": "klaten-kota",
  "klaten utara": "klaten-kota",
};

/** Blok kecamatan per kota. */
export function KecamatanBlock({ city }: { city: City }) {
  const cekUrl = `https://wa.me/6287778999141?text=${waEncode(
    city.wa_widget_text as string
  )}`;
  return (
    <section className="area-section" style={{ paddingTop: 0 }}>
      <div className="area-inner">
        <div
          style={{
            background: "#f7faf9",
            border: "1px solid #e3ece9",
            borderRadius: 16,
            padding: "24px 28px",
            textAlign: "left",
            marginBottom: 20
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.7,
              color: "#3a4a45",
            }}
          >
            <MapPin size={18} />
            Kami melayani pemasangan XL Home di {city.h1_kota as string},
            termasuk seluruh kecamatan di bawah ini. Belum yakin area
            kamu sudah terjangkau?{" "}
            <a
              href={cekUrl}
              style={{
                color: "var(--green)",
                fontWeight: 600,
                textDecoration: "underline",
              }}
            >
              Cek langsung ke sales kami
            </a>{" "}
            untuk kepastian jaringan di alamat spesifik Anda.
          </p>

          <div style={{ marginTop: 18 }}>
            <h4 style={{ margin: "0 0 10px 0", fontSize: 15, color: "var(--text, #1e293b)", fontWeight: 700 }}>
              Cakupan Kecamatan &amp; Area di {city.h1_kota as string}:
            </h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {(city.kecamatan_list as string[]).map((kec, i) => {
                const lower = kec.toLowerCase().trim();
                const slug = KEC_SLUG_MAP[lower];
                if (slug) {
                  return (
                    <a
                      key={i}
                      href={`/pasang-wifi-xl-home-${slug}/`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        background: "#e6f7f3",
                        color: "var(--green-dark, #037e64)",
                        border: "1px solid #c0e8de",
                        padding: "6px 12px",
                        borderRadius: "8px",
                        fontSize: "13px",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      <MapPin size={12} />
                      Pasang WiFi {kec}
                    </a>
                  );
                }
                return (
                  <span
                    key={i}
                    style={{
                      background: "#f0f4f3",
                      color: "#556b64",
                      padding: "6px 12px",
                      borderRadius: "8px",
                      fontSize: "13px",
                    }}
                  >
                    {kec}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <div
          style={{
            background: "#fff4f4",
            border: "1px solid #ffe1e1",
            borderRadius: 16,
            padding: "24px 28px",
            textAlign: "left",
          }}
        >
          <h3 style={{ margin: "0 0 10px 0", fontSize: 18, color: "#d32f2f", display: "flex", alignItems: "center", gap: "8px" }}>
            <CheckCircle2 size={20} />
            Kualitas Fiber Nasional vs Provider Lokal (RT/RW Net)
          </h3>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: "#5c3a3a" }}>
            Sedang mempertimbangkan provider lokal atau RT/RW Net di {city.h1_kota as string}? 
            Pastikan Anda memilih koneksi yang tepat. XL Home menggunakan <strong>Koneksi Fiber Optik Murni</strong> berstandar Nasional dari XL Axiata. 
            Berbeda dengan WiFi tembakan (sinyal radio) yang sering putus dan lemot saat cuaca buruk atau hujan deras, koneksi fiber optik kami kebal cuaca dan dijamin SLA-nya. Jangan korbankan pekerjaan dan hiburan keluarga demi selisih harga yang sedikit!
          </p>
        </div>
      </div>
    </section>
  );
}

/** Rekomendasi & Komparasi Provider WiFi per Kota untuk SEO Intent makro. */
export function KotaProviderCompare({ city }: { city: City }) {
  const kota = city.h1_kota as string;
  const waUrl = `https://wa.me/6287778999141?text=${waEncode(
    `Halo Sales Resmi XL Home ${kota}, saya mau tanya promo pasang wifi murah di ${kota}`
  )}`;

  return (
    <section className="area-section" style={{ paddingTop: 10, paddingBottom: 20 }}>
      <div className="area-inner">
        <div
          style={{
            background: "#ffffff",
            border: "1.5px solid #e2e8f0",
            borderRadius: 16,
            padding: "28px 24px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
            textAlign: "left",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "#dcfce7",
              color: "#166534",
              padding: "4px 12px",
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 700,
              marginBottom: 12,
            }}
          >
            <CheckCircle2 size={15} /> PANDUAN PROVIDER WIFI {kota.toUpperCase()} 2026
          </div>
          <h2 style={{ fontSize: 22, color: "#0f172a", margin: "0 0 12px 0", lineHeight: 1.35 }}>
            Rekomendasi Provider WiFi Terbaik &amp; Termurah di {kota}
          </h2>
          <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.7, margin: "0 0 20px 0" }}>
            Sedang mencari layanan pasang WiFi murah di wilayah <strong>{kota}</strong>? Sebelum memutuskan berlangganan, bandingkan kelebihan dan rincian biaya dari provider internet populer yang beroperasi di {kota}:
          </p>

          <div style={{ display: "grid", gap: 14, marginBottom: 24 }}>
            <div
              style={{
                border: "1.5px solid #22c55e",
                background: "#f0fdf4",
                borderRadius: 12,
                padding: "16px 18px",
              }}
            >
              <h4 style={{ margin: "0 0 6px 0", color: "#166534", fontSize: 16 }}>
                1. XL Home Fiber {kota} (Rekomendasi Utama &amp; Best Value)
              </h4>
              <p style={{ margin: 0, fontSize: 14, color: "#1e3a2b", lineHeight: 1.6 }}>
                <strong>Harga:</strong> Mulai Rp185.000/bln (Starter 20 Mbps) hingga Rp229.000/bln (Spark 250 Mbps Best Seller).<br />
                <strong>Keunggulan:</strong> 100% Fiber Optic, <strong>Murni Tanpa Batas FUP</strong> seumur hidup, dan <strong>Gratis Biaya Pasang Rp0</strong> (pinjam modem Gigabit Dual Band gratis).
              </p>
            </div>

            <div
              style={{
                border: "1px solid #e2e8f0",
                background: "#f8fafc",
                borderRadius: 12,
                padding: "16px 18px",
              }}
            >
              <h4 style={{ margin: "0 0 6px 0", color: "#334155", fontSize: 15 }}>
                2. EZnet by Telkomsel / IndiHome {kota}
              </h4>
              <p style={{ margin: 0, fontSize: 14, color: "#64748b", lineHeight: 1.6 }}>
                <strong>Harga:</strong> EZnet 10 Mbps Rp150.000/bln; IndiHome mulai sekitar Rp250.000/bln (berbeda per lokasi).<br />
                <strong>Catatan:</strong> Jangkauan luas. Ada ketentuan FUP yang berbeda per paket, dan biaya pasang baru IndiHome Rp45.000–Rp81.000 (belum PPN).
              </p>
            </div>

            <div
              style={{
                border: "1px solid #e2e8f0",
                background: "#f8fafc",
                borderRadius: 12,
                padding: "16px 18px",
              }}
            >
              <h4 style={{ margin: "0 0 6px 0", color: "#334155", fontSize: 15 }}>
                3. Biznet Home {kota}
              </h4>
              <p style={{ margin: 0, fontSize: 14, color: "#64748b", lineHeight: 1.6 }}>
                <strong>Harga:</strong> Mulai Rp250.000/bln (100 Mbps, Pulau Jawa).<br />
                <strong>Catatan:</strong> Koneksi kencang. Paket termurahnya wajib bayar 3 bulan di awal (Rp750.000, bonus 1 bulan), dan ada FUP dengan batas kuota besar.
              </p>
            </div>

            <div
              style={{
                border: "1px solid #e2e8f0",
                background: "#f8fafc",
                borderRadius: 12,
                padding: "16px 18px",
              }}
            >
              <h4 style={{ margin: "0 0 6px 0", color: "#334155", fontSize: 15 }}>
                4. MyRepublic {kota}
              </h4>
              <p style={{ margin: 0, fontSize: 14, color: "#64748b", lineHeight: 1.6 }}>
                <strong>Harga:</strong> Mulai Rp200 ribuan/bln.<br />
                <strong>Catatan:</strong> Menyatakan semua paket rumahnya tanpa FUP. Cek ketersediaan jaringannya di alamat Anda.
              </p>
            </div>
          </div>

          <div
            style={{
              background: "#eff6ff",
              border: "1px solid #bfdbfe",
              borderRadius: 12,
              padding: "16px 18px",
              marginBottom: 20,
            }}
          >
            <h4 style={{ margin: "0 0 6px 0", color: "#1e40af", fontSize: 15 }}>
              💡 Tips Cerdas Sebelum Pasang WiFi di {kota}:
            </h4>
            <ul style={{ margin: 0, paddingLeft: 18, color: "#1e293b", fontSize: 14, lineHeight: 1.65 }}>
              <li><strong>Cek Titik Tiang ODP:</strong> Pastikan tiang kabel fiber berada dalam jarak aman (&le; 150 meter) dari rumah Anda di {kota}.</li>
              <li><strong>Pilih Bebas FUP:</strong> Hindari paket murah yang kecepatannya anjlok di pertengahan bulan setelah kuota wajar habis.</li>
              <li><strong>Manfaatkan Promo Pasang Baru Rp0:</strong> Daftar lewat WhatsApp Sales Resmi untuk klaim gratis biaya instalasi teknisi.</li>
            </ul>
          </div>

          <div style={{ textAlign: "center" }}>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "var(--green, #037e64)",
                color: "#ffffff",
                padding: "12px 24px",
                borderRadius: 999,
                fontWeight: 700,
                fontSize: 14.5,
                textDecoration: "none",
                boxShadow: "0 4px 12px rgba(3, 126, 100, 0.25)",
              }}
            >
              <MapPin size={16} /> Konsultasi &amp; Cek Jaringan {kota} via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
