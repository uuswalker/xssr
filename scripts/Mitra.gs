// =============================================================
//  Mitra.gs — Pengingat oper lead ke mitra sales (AE Elite CBN)
//  (xlhomesolo.com)
//
//  Bila lead datang dari kota mitra, notif lead (website & formulir
//  Meta) dan rekap harian menambahkan pengingat untuk menghubungi
//  mitra di kota tersebut. TIDAK ada pesan yang dikirim ke mitra
//  maupun ke pelanggan — hanya pengingat untuk owner.
//
//  Data mitra disimpan di Script Property MITRA_REFERRAL (JSON),
//  BUKAN di kode, karena kode ini ikut tersimpan di GitHub dan
//  nomor mitra adalah data pribadi orang lain.
//
//  Format MITRA_REFERRAL (array, urutan penting: yang paling
//  spesifik ditaruh lebih dulu):
//  [
//    {"kota":"Kab. Tegal","kunci":["kab tegal","kabupaten tegal","slawi"],
//     "nama":"Nama Mitra","kode":"XLS-DTD-0000","wa":"628xxxxxxxxxx"},
//    {"kota":"Boyolali","kunci":["boyolali"],"nama":"...","kode":"...",
//     "wa":"62...","areaSendiri":true}
//  ]
//  - "wa" boleh kosong bila nomor mitra belum diketahui.
//  - "areaSendiri": true untuk kota yang juga dilayani sendiri;
//    pengingat ditandai opsional dan rekap tetap memperlakukannya
//    sebagai lead sendiri.
//
//  UJI (hanya menulis log, tidak mengirim apa pun): ujiMitra
// =============================================================

function _mitraDaftar() {
  try {
    const raw = PropertiesService.getScriptProperties().getProperty("MITRA_REFERRAL");
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch (e) {
    console.log("MITRA-ERR: " + e.message);
    return [];
  }
}

function _mitraNormal(teks) {
  return " " + String(teks || "").toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim() + " ";
}

// Cari mitra berdasarkan kolom Kota lalu teks alamat.
function _mitraCari(kota, alamat) {
  const daftar = _mitraDaftar();
  if (!daftar.length) return null;
  const sumber = [_mitraNormal(kota), _mitraNormal(alamat)];
  for (let s = 0; s < sumber.length; s++) {
    const t = sumber[s];
    if (t.trim() === "") continue;
    for (let i = 0; i < daftar.length; i++) {
      const m = daftar[i];
      const kunci = Array.isArray(m.kunci) ? m.kunci : [];
      for (let j = 0; j < kunci.length; j++) {
        if (t.indexOf(_mitraNormal(kunci[j])) >= 0) return m;
      }
    }
  }
  return null;
}

// Baris tambahan untuk notif lead. Kosong bila bukan kota mitra.
function _mitraBaris(kota, alamat) {
  const m = _mitraCari(kota, alamat);
  if (!m) return "";
  const label = m.areaSendiri
    ? "🤝 Kota mitra (" + m.kota + ", area sendiri — oper hanya bila perlu)"
    : "🤝 *KOTA MITRA (" + m.kota + ")* — ingat hubungi mitra";
  const kontak = m.wa
    ? "https://wa.me/" + String(m.wa).replace(/\D/g, "")
    : "nomor belum ada, minta ke admin CBN";
  return "\n" + label + "\n👥 " + (m.nama || "-") +
    (m.kode ? " (" + m.kode + ")" : "") + ": " + kontak;
}

// Uji pencocokan kota → mitra. Hanya menulis log.
function ujiMitra() {
  const contoh = [
    ["Kota Semarang", ""],
    ["", "Ngaglik, Sleman"],
    ["Luar Area", "Jl. Diponegoro, Slawi, Kabupaten Tegal"],
    ["", "Tegal Timur, Kota Tegal"],
    ["Boyolali", ""],
    ["Sukoharjo", "Kartasura"],
    ["", "Ungaran, Kab. Semarang"]
  ];
  Logger.log("Jumlah mitra terdaftar: " + _mitraDaftar().length);
  contoh.forEach(c => {
    const m = _mitraCari(c[0], c[1]);
    Logger.log("[" + c[0] + " | " + c[1] + "] → " + (m ? m.kota + " / " + m.nama : "(bukan kota mitra)"));
  });
}
