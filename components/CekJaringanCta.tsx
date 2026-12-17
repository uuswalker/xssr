import { MapPin, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

/**
 * CTA "Cek jaringan di rumahmu" untuk artikel dengan klik GSC tertinggi.
 * Tombol utama memakai kelas .btn-cek-lokasi-trigger → dibuka oleh delegasi
 * klik global di CekLokasi.tsx (modal cek coverage), tanpa JS tambahan di sini.
 * Komponen server murni: tidak menambah bundle klien / tidak memengaruhi LCP.
 */

// Halaman organik dengan klik/niat tertinggi (GSC 28 hari s/d 16 Des 2026). Tambah slug di sini untuk memperluas.
export const CTA_CEK_SLUGS = new Set<string>([
  "wifi-tanpa-fup-unlimited",
  "perbedaan-paket-layanan-xl-home",
  "proses-pendaftaran-pemasangan-xl-home-fiber",
  "xl-home-vs-indihome-myrepublic-solo",
  "panduan-warna-tiang-wifi-xl-home-jarak-kabel",
  // Tambahan 17 Des: niat lokal/komersial tinggi
  "internet-rakyat-vs-xl-home",
  "cara-cek-jaringan-xl-home-di-depan-rumah",
  // Halaman perbandingan & usaha yang ditulis ulang
  "xl-home-vs-biznet-solo",
  "xl-home-vs-iconnet-solo",
  "xl-home-vs-eznet-solo",
  "xl-home-vs-solonet-opticore-solo",
  "pasang-wifi-ruko-umkm-kantor-solo",
]);

const CSS = `
.cek-cta{max-width:800px;margin:20px auto 0;padding:0 20px}
.cek-cta-box{border:1.5px solid #037e64;background:#f0fdf8;border-radius:14px;padding:16px 18px;color:#0f172a}
.cek-cta-title{margin:0 0 4px;font-size:17px;font-weight:800;line-height:1.35}
.cek-cta-sub{margin:0 0 12px;font-size:14.5px;line-height:1.55;color:#334155}
.cek-cta-row{display:flex;flex-wrap:wrap;gap:10px}
.cek-cta-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:12px 20px;border-radius:12px;font-size:15.5px;font-weight:800;line-height:1.2;text-decoration:none;cursor:pointer;border:0;font-family:inherit;flex:1 1 200px;white-space:normal;text-align:center}
.cek-cta-main{background:#037e64;color:#fff}
.cek-cta-main:hover{background:#026a54}
.cek-cta-wa{background:#fff;color:#037e64;border:1.5px solid #037e64}
.cek-cta-wa:hover{background:#e6f6f1}
.cek-cta-btn:focus-visible{outline:3px solid #0f766e;outline-offset:2px}
.cek-cta-note{margin:10px 0 0;font-size:12.5px;color:#475569}
.cek-cta--bawah{margin:28px auto 8px}
`;

export default function CekJaringanCta({
  slug,
  posisi = "atas",
}: {
  slug: string;
  posisi?: "atas" | "bawah";
}) {
  if (!CTA_CEK_SLUGS.has(slug)) return null;
  const atas = posisi === "atas";
  return (
    <aside
      className={`cek-cta${atas ? "" : " cek-cta--bawah"}`}
      aria-label="Cek jaringan XL Home di alamatmu"
      data-cta={`cek-jaringan-${posisi}`}
    >
      {atas && <style dangerouslySetInnerHTML={{ __html: CSS }} />}
      <div className="cek-cta-box">
        <p className="cek-cta-title">
          {atas ? "Rumahmu sudah tercover XL Home?" : "Siap pasang? Cek dulu jaringan di rumahmu"}
        </p>
        <p className="cek-cta-sub">
          {atas
            ? "Cek fiber atau wireless di alamatmu dalam 1 menit — gratis, tanpa daftar."
            : "Masukkan alamat atau pakai lokasi HP. Kalau tercover, langsung kami bantu jadwalkan pasang."}
        </p>
        <div className="cek-cta-row">
          <button
            type="button"
            className="btn-cek-lokasi-trigger cek-cta-btn cek-cta-main"
            aria-label="Cek jaringan XL Home di rumahmu"
          >
            <MapPin size={20} aria-hidden="true" style={{ flexShrink: 0 }} /> Cek jaringan di rumahmu
          </button>
          <a
            href={waLink(
              `Halo Sales XL Home Solo, saya baca artikel ${slug.replace(/-/g, " ")}. Tolong cek jaringan di alamat saya:`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="cek-cta-btn cek-cta-wa"
          >
            <MessageCircle size={20} aria-hidden="true" style={{ flexShrink: 0 }} /> Tanya via WhatsApp
          </a>
        </div>
        <p className="cek-cta-note">Area layanan: Solo, Sukoharjo, Karanganyar, Klaten &amp; Boyolali.</p>
      </div>
    </aside>
  );
}
