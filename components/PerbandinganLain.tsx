/**
 * Tautan internal ke halaman perbandingan provider & usaha.
 * Dipasang di halaman kuat (tayangan GSC tinggi) supaya Google menemukan dan
 * menilai halaman perbandingan yang lebih baru.
 */
const HUB_SLUGS = new Set<string>([
  "xl-home-vs-indihome-myrepublic-solo",
  "internet-rakyat-vs-xl-home",
  "perbedaan-paket-layanan-xl-home",
  "cara-berhenti-langganan-indihome-biznet-pindah-xl-home-solo",
  "cara-cek-jaringan-xl-home-di-depan-rumah",
]);

const LINKS: [string, string][] = [
  ["/xl-home-vs-biznet-solo/", "XL Home vs Biznet Home"],
  ["/xl-home-vs-iconnet-solo/", "XL Home vs IconNet PLN"],
  ["/xl-home-vs-eznet-solo/", "XL Home vs EZnet Telkomsel"],
  ["/xl-home-vs-solonet-opticore-solo/", "XL Home vs ISP Lokal Solo"],
  ["/pasang-wifi-ruko-umkm-kantor-solo/", "WiFi untuk Ruko & UMKM"],
];

const CSS = `
.pl-wrap{max-width:800px;margin:24px auto 0;padding:0 20px}
.pl-title{font-size:17px;font-weight:800;margin:0 0 10px;color:#0f172a}
.pl-row{display:flex;flex-wrap:wrap;gap:8px}
.pl-chip{display:inline-flex;align-items:center;min-height:44px;padding:8px 14px;border-radius:10px;background:#f1f5f9;border:1px solid #e2e8f0;color:#0f172a;font-size:14px;font-weight:600;text-decoration:none}
.pl-chip:hover{background:#e6f6f1;border-color:#037e64;color:#037e64}
`;

export default function PerbandinganLain({ slug }: { slug: string }) {
  if (!HUB_SLUGS.has(slug)) return null;
  return (
    <nav className="pl-wrap" aria-label="Perbandingan provider lain di Solo Raya">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <p className="pl-title">Bandingkan dengan provider lain di Solo Raya</p>
      <div className="pl-row">
        {LINKS.map(([href, t]) => (
          <a key={href} href={href} className="pl-chip">
            {t}
          </a>
        ))}
      </div>
    </nav>
  );
}
