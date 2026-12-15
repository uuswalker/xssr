// =============================================================
//  RekapHarian.gs — Rekap lead harian ke WhatsApp owner via Fonnte
//  (xlhomesolo.com)
//
//  - Tiap pagi (default 07.00 WIB) kirim ringkasan ke NOMOR_NOTIF:
//      • jumlah lead kemarin per sumber (Website / Formulir Meta)
//      • daftar lead 3 hari terakhir yang statusnya masih "Baru"
//        (belum ditandai Follow Up / Pasang) + link wa.me
//      • total Follow Up aktif
//      • lead dari kota mitra yang perlu dioper (lihat Mitra.gs)
//  - HANYA mengirim ke owner. Tidak pernah mengirim ke pelanggan.
//
//  Pasang sebagai file BARU di proyek Apps Script yang sama dengan
//  Code.gs (memakai SHEET_NAME, DATA_START, FONNTE_TOKEN, NOMOR_NOTIF).
//
//  JALANKAN SEKALI: setupRekapHarianTrigger
//  UJI MANUAL      : kirimRekapHarian
// =============================================================

const REKAP_JAM           = 7;   // jam kirim (zona waktu proyek: Asia/Jakarta)
const REKAP_HARI_BARU     = 3;   // lead "Baru" dalam N hari terakhir yang ditampilkan
const REKAP_MAKS_DAFTAR   = 12;  // batas baris daftar agar pesan tetap ringkas
const REKAP_STATUS_BELUM  = ["", "baru", "lead baru", "belum dihubungi", "pending"];
const REKAP_STATUS_DEAL   = ["pasang", "deal", "closing", "selesai"];
// Area layanan. Lead dengan kota terisi di luar daftar ini tidak ditampilkan
// di daftar "masih Baru" (mis. Sragen, Wonogiri, luar Jawa Tengah).
const REKAP_KOTA_LAYANAN  = ["solo", "surakarta", "sukoharjo", "karanganyar", "klaten", "boyolali"];

// ── JALANKAN SEKALI: pasang jadwal harian ──────────────────────
function setupRekapHarianTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === "kirimRekapHarian")
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("kirimRekapHarian")
    .timeBased().everyDays(1).atHour(REKAP_JAM).create();
  Logger.log("Rekap harian aktif tiap hari sekitar jam " + REKAP_JAM + ".00.");
}

// ── HENTIKAN jadwal (kalau perlu) ─────────────────────────────
function stopRekapHarianTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === "kirimRekapHarian")
    .forEach(t => ScriptApp.deleteTrigger(t));
  Logger.log("Rekap harian dihentikan.");
}

// ── INTI ───────────────────────────────────────────────────────
function kirimRekapHarian() {
  const pesan = buatPesanRekap_();
  Logger.log(pesan);
  return _rekapKirimFonnte(pesan);
}

function buatPesanRekap_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ws = ss.getSheetByName(SHEET_NAME);
  if (!ws) throw new Error('Sheet "' + SHEET_NAME + '" tidak ditemukan.');

  const tz   = Session.getScriptTimeZone() || "Asia/Jakarta";
  const now  = new Date();
  const hariIni   = _rekapAwalHari(now, tz);
  const kemarin   = new Date(hariIni.getTime() - 86400000);
  const batasBaru = new Date(hariIni.getTime() - REKAP_HARI_BARU * 86400000);

  const lastRow = ws.getLastRow();
  const data = lastRow >= DATA_START
    ? ws.getRange(DATA_START, 1, lastRow - DATA_START + 1, 12).getValues()
    : [];

  let kemWeb = 0, kemMeta = 0, followUp = 0, luarArea = 0;
  const belum = [];
  const oper = [];

  data.forEach(r => {
    const waktu  = _rekapTanggal(r[0], tz);
    const nama   = String(r[1] || "").trim();
    const wa     = String(r[2] || "").replace(/\D/g, "");
    const alamat = String(r[5] || "").trim();
    const kota   = String(r[6] || "").trim();
    const status = String(r[10] || "").trim().toLowerCase();
    const sumber = String(r[11] || "").trim();
    const isMeta = /meta/i.test(sumber);
    if (!wa && !nama) return;

    if (waktu && waktu >= kemarin && waktu < hariIni) {
      if (isMeta) kemMeta++; else kemWeb++;
    }
    if (status.indexOf("follow") === 0) followUp++;
    if (REKAP_STATUS_BELUM.indexOf(status) !== -1 && waktu && waktu >= batasBaru) {
      const k = kota.toLowerCase();
      const diLayanan = !!k && REKAP_KOTA_LAYANAN.some(x => k.indexOf(x) !== -1);
      const mitra = (!diLayanan && typeof _mitraCari === "function") ? _mitraCari(kota, alamat) : null;
      if (mitra && !mitra.areaSendiri) { oper.push({ waktu, nama, wa, mitra }); return; }
      if (k && !diLayanan && !mitra) { luarArea++; return; }
      belum.push({ waktu, nama, wa, kota, isMeta });
    }
  });

  belum.sort((a, b) => b.waktu - a.waktu);
  oper.sort((a, b) => b.waktu - a.waktu);

  const tgl = Utilities.formatDate(now, tz, "dd-MM-yyyy");
  let pesan =
    "☀️ *REKAP LEAD XL HOME* — " + tgl + "\n" +
    "━━━━━━━━━━━━━━━━━━━\n" +
    "📥 Lead kemarin: *" + (kemWeb + kemMeta) + "* (Web " + kemWeb + " • Formulir Meta " + kemMeta + ")\n" +
    "🔥 Follow Up aktif: " + followUp + "\n" +
    "━━━━━━━━━━━━━━━━━━━\n";

  if (!belum.length) {
    pesan += "👍 Tidak ada lead " + REKAP_HARI_BARU + " hari terakhir yang masih berstatus Baru.";
  } else {
    pesan += "⏳ *Masih status Baru (" + REKAP_HARI_BARU + " hari terakhir): " + belum.length + "*\n";
    belum.slice(0, REKAP_MAKS_DAFTAR).forEach((x, i) => {
      const jam = Utilities.formatDate(x.waktu, tz, "dd/MM HH:mm");
      pesan += (i + 1) + ". " + (x.nama || "-") +
        (x.kota ? " • " + x.kota : "") +
        " • " + (x.isMeta ? "Meta" : "Web") + " • " + jam + "\n" +
        "   https://wa.me/" + x.wa + "\n";
    });
    if (belum.length > REKAP_MAKS_DAFTAR) {
      pesan += "…dan " + (belum.length - REKAP_MAKS_DAFTAR) + " lagi di Sheet.\n";
    }
    if (luarArea) pesan += "(" + luarArea + " lead luar area layanan tidak ditampilkan)\n";
    pesan += "━━━━━━━━━━━━━━━━━━━\n" +
      "Yang sudah dihubungi: beri label di WA Business (Hot Leads/SAP) " +
      "atau ubah status di Sheet agar tidak muncul lagi.";
  }

  if (oper.length) {
    pesan += "\n━━━━━━━━━━━━━━━━━━━\n" +
      "🤝 *Oper ke mitra (" + REKAP_HARI_BARU + " hari terakhir): " + oper.length + "*\n";
    oper.slice(0, REKAP_MAKS_DAFTAR).forEach((x, i) => {
      const jam = Utilities.formatDate(x.waktu, tz, "dd/MM HH:mm");
      const m = x.mitra;
      pesan += (i + 1) + ". " + (x.nama || "-") + " • " + m.kota + " • " + jam + "\n" +
        "   Lead : https://wa.me/" + x.wa + "\n" +
        "   Mitra: " + (m.nama || "-") + " — " +
        (m.wa ? "https://wa.me/" + String(m.wa).replace(/\D/g, "") : "nomor belum ada") + "\n";
    });
  }
  return pesan;
}

// ── Helper ─────────────────────────────────────────────────────
function _rekapKirimFonnte(pesan) {
  try {
    if (typeof FONNTE_TOKEN === "undefined" || !FONNTE_TOKEN) return { ok: false, reason: "no_token" };
    if (typeof NOMOR_NOTIF === "undefined" || !NOMOR_NOTIF) return { ok: false, reason: "no_target" };
    const res = UrlFetchApp.fetch("https://api.fonnte.com/send", {
      method: "post",
      headers: { Authorization: FONNTE_TOKEN },
      payload: { target: NOMOR_NOTIF, message: pesan },
      muteHttpExceptions: true
    });
    const body = res.getContentText();
    console.log("FONNTE-REKAP:" + body);
    return { ok: res.getResponseCode() === 200, body: body };
  } catch (e) {
    console.log("FONNTE-REKAP-ERR:" + e.message);
    return { ok: false, reason: e.message };
  }
}

function _rekapAwalHari(d, tz) {
  const s = Utilities.formatDate(d, tz, "yyyy-MM-dd");
  return Utilities.parseDate(s + " 00:00:00", tz, "yyyy-MM-dd HH:mm:ss");
}

// Kolom A bisa berupa Date atau teks "dd-MM-yyyy HH:mm"
function _rekapTanggal(v, tz) {
  if (v instanceof Date && !isNaN(v)) return v;
  const s = String(v || "").trim();
  const m = s.match(/^(\d{1,2})[-\/](\d{1,2})[-\/](\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
  if (!m) return null;
  const str = m[3] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[1]).slice(-2) + " " +
    ("0" + (m[4] || "0")).slice(-2) + ":" + (m[5] || "00") + ":00";
  try { return Utilities.parseDate(str, tz, "yyyy-MM-dd HH:mm:ss"); } catch (e) { return null; }
}
