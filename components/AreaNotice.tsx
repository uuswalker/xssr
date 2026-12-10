import { MapPin } from "lucide-react";

/**
 * Pemberitahuan wilayah layanan di halaman artikel.
 * Tujuan: menyaring lead dari luar Solo Raya yang datang lewat artikel
 * bertopik umum/nasional sebelum mereka menekan tombol WhatsApp.
 */
export default function AreaNotice() {
  return (
    <aside
      role="note"
      aria-label="Wilayah layanan"
      style={{
        maxWidth: 800,
        margin: "20px auto 0",
        padding: "0 20px",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
          padding: "14px 16px",
          borderRadius: 12,
          background: "var(--color-accent-soft)",
          color: "var(--color-accent-soft-ink)",
          border: "1px solid var(--color-rule)",
          fontSize: 15,
          lineHeight: 1.55,
        }}
      >
        <MapPin size={20} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
        <p style={{ margin: 0 }}>
          <strong>Layanan kami khusus wilayah Solo Raya:</strong> Kota Solo (Surakarta),
          Sukoharjo, Karanganyar, Klaten, Boyolali, Sragen &amp; Wonogiri. Untuk alamat di
          luar wilayah ini, silakan hubungi gerai atau layanan resmi XL Home di kota Anda.
        </p>
      </div>
    </aside>
  );
}
