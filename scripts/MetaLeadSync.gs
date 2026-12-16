// ============================================================
//  MetaLeadSync.gs — Sinkron otomatis prospek Formulir Instan Meta
//  ke sheet "Database Lead" (xlhomesolo.com)
//
//  - Mengambil prospek baru dari formulir Meta lewat Graph API.
//  - Melewati nomor WhatsApp yang sudah ada di kolom C.
//  - Status Follow Up = "Baru", Sumber Lead = "Formulir Instan Meta".
//  - Kirim notif WA ke owner via Fonnte untuk prospek BARU (umur <= 6 jam),
//    memakai FONNTE_TOKEN, NOMOR_NOTIF & _bolehNotif (cost guard) dari Code.gs.
//    Prospek lama hasil tarik ulang (backfill) TIDAK dinotif.
//
//  Pasang sebagai file BARU di proyek Apps Script yang sama dengan
//  Code.gs (memakai SHEET_NAME, DATA_START, _formatSingleRow dari sana).
//
//  Script Properties yang dibaca (Project Settings > Script properties):
//    META_TOKEN        (wajib)  token System User dari Business Settings
//    META_PAGE_ID      (opsional) ID halaman Facebook XL Home
//    META_FORM_IDS     (opsional) ID formulir, pisahkan dengan koma
//    META_API_VERSION  (opsional) contoh "v24.0"
//  Diisi otomatis oleh script:
//    META_LAST_SYNC    waktu (detik Unix) prospek terakhir yang diambil
// ============================================================

// Cadangan bila Script Property META_FORM_IDS kosong. Tambahkan ID formulir
// baru di sini DAN di META_FORM_IDS setiap kali membuat formulir instan baru,
// kalau tidak, prospeknya tidak masuk ke Sheet.
//   1178693687825912 = Formulir Pasang WiFi XL Home Solo - Cek Sharelokasi (25 Okt 2026)
//   1387479509825754 = Formulir Pasang WiFi XL Home Solo 2026 (23 Okt 2026)
//   2378091876289153 = Formulir XL Home Solo - Intensi Tinggi + Kelurahan (15 Des 2026)
const META_DEFAULT_FORM_IDS   = ["1178693687825912", "1387479509825754", "2378091876289153"];
const META_DEFAULT_API        = "v24.0";
const META_SUMBER_LEAD        = "Formulir Instan Meta";
const META_STATUS_AWAL        = "Baru";
const META_SYNC_MENIT         = 15;
const META_MUNDUR_PERTAMA_JAM = 72; // jalan pertama: ambil 3 hari terakhir (dedup nomor tetap jalan)
const META_KOLOM_SUMBER       = 12;
const META_NOTIF_MAKS_UMUR_JAM = 6;  // hanya prospek <= 6 jam yang dinotif (anti-spam saat backfill)

// ── JALANKAN SEKALI: pasang jadwal tiap 15 menit ───────────────
function setupMetaSyncTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === "syncMetaLeads")
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("syncMetaLeads").timeBased().everyMinutes(META_SYNC_MENIT).create();
  Logger.log("Jadwal syncMetaLeads aktif tiap " + META_SYNC_MENIT + " menit.");
  syncMetaLeads();
}

// ── HENTIKAN jadwal (kalau perlu) ──────────────────────────────
function stopMetaSyncTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === "syncMetaLeads")
    .forEach(t => ScriptApp.deleteTrigger(t));
  Logger.log("Jadwal syncMetaLeads dihentikan.");
}

// ── CEK KONEKSI: jalankan manual untuk tes token & formulir ────
function testMetaConnection() {
  const cfg = _metaConfig();
  const pageToken = _metaPageToken(cfg);
  cfg.formIds.forEach(formId => {
    const info = _metaGet(cfg, formId, { fields: "name,status,leads_count" }, pageToken);
    Logger.log("Formulir " + formId + ": " + JSON.stringify(info));
  });
}

// ── INTI SINKRON ───────────────────────────────────────────────
function syncMetaLeads() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) { Logger.log("Sinkron lain sedang jalan, dilewati."); return; }
  try {
    const cfg   = _metaConfig();
    const props = PropertiesService.getScriptProperties();
    const nowS  = Math.floor(Date.now() / 1000);
    const since = Number(props.getProperty("META_LAST_SYNC")) || (nowS - META_MUNDUR_PERTAMA_JAM * 3600);

    const pageToken = _metaPageToken(cfg);

    let leads = [];
    cfg.formIds.forEach(formId => { leads = leads.concat(_metaFetchLeads(cfg, formId, since, pageToken)); });
    leads.sort((a, b) => new Date(a.created_time) - new Date(b.created_time));

    const ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(_metaSheetId());
    const ws = ss.getSheetByName(SHEET_NAME);
    if (!ws) throw new Error('Sheet "' + SHEET_NAME + '" tidak ditemukan.');

    const nomorAda = _metaNomorTersimpan(ws);
    let maxCreated = since, ditambah = 0, dilewati = 0;

    leads.forEach(lead => {
      const created = Math.floor(new Date(lead.created_time).getTime() / 1000);
      if (created > maxCreated) maxCreated = created;

      const d  = _metaParseFields(lead.field_data || []);
      const wa = _metaNormalWA(d.phone);
      if (!wa || nomorAda[wa]) { dilewati++; return; }

      const row = [
        new Date(lead.created_time), // A Timestamp
        d.nama,                      // B Nama
        wa,                          // C WhatsApp
        "", "",                      // D Latitude, E Longitude
        d.alamat,                    // F Alamat
        _metaTebakKota(d.alamat),    // G Kota
        "",                          // H HOMEPASS_ID
        "",                          // I Link Maps (diisi di bawah bila ada)
        "",                          // J Halaman
        META_STATUS_AWAL,            // K Status Follow Up
        META_SUMBER_LEAD             // L Sumber Lead
      ];

      const r = Math.max(ws.getLastRow() + 1, DATA_START);
      ws.getRange(r, 1, 1, row.length).setValues([row]);
      if (typeof _formatSingleRow === "function") _formatSingleRow(ws, r);
      ws.getRange(r, 3).setNumberFormat("@").setValue(wa);
      ws.getRange(r, 9).setValue(d.linkMaps || "");

      nomorAda[wa] = true;
      ditambah++;

      if (created >= nowS - META_NOTIF_MAKS_UMUR_JAM * 3600) {
        _metaKirimNotif(d, wa, row[6], new Date(lead.created_time));
      }
    });

    props.setProperty("META_LAST_SYNC", String(maxCreated));
    Logger.log("Sinkron Meta selesai: " + ditambah + " ditambah, " + dilewati + " dilewati (nomor sudah ada/kosong).");
  } catch (err) {
    Logger.log("Sinkron Meta gagal: " + err.message);
    throw err;
  } finally {
    lock.releaseLock();
  }
}

// ── KONFIGURASI DARI SCRIPT PROPERTIES ─────────────────────────
function _metaConfig() {
  const p = PropertiesService.getScriptProperties();
  const token = (p.getProperty("META_TOKEN") || "").trim();
  if (!token) throw new Error("META_TOKEN belum diisi di Script properties.");
  const forms = (p.getProperty("META_FORM_IDS") || "").split(",").map(s => s.trim()).filter(String);
  return {
    token: token,
    pageId: (p.getProperty("META_PAGE_ID") || "").trim(),
    formIds: forms.length ? forms : META_DEFAULT_FORM_IDS,
    api: (p.getProperty("META_API_VERSION") || META_DEFAULT_API).trim()
  };
}

function _metaSheetId() {
  return PropertiesService.getScriptProperties().getProperty("SHEET_ID") || "ISI_SHEET_ID_DI_SCRIPT_PROPERTIES";
}

// ── TOKEN HALAMAN DARI TOKEN SYSTEM USER ───────────────────────
function _metaPageToken(cfg) {
  if (cfg.pageId) {
    const pg = _metaGet(cfg, cfg.pageId, { fields: "access_token" }, cfg.token);
    if (pg.access_token) return pg.access_token;
  }
  const acc = _metaGet(cfg, "me/accounts", { fields: "id,name,access_token", limit: 50 }, cfg.token);
  const pages = acc.data || [];
  if (pages.length === 1 || (pages.length && !cfg.pageId)) return pages[0].access_token;
  const cocok = pages.filter(x => x.id === cfg.pageId)[0];
  if (cocok) return cocok.access_token;
  return cfg.token; // fallback: pakai token apa adanya
}

// ── AMBIL PROSPEK (dengan paging) ──────────────────────────────
function _metaFetchLeads(cfg, formId, sinceS, token) {
  const out = [];
  let url = "https://graph.facebook.com/" + cfg.api + "/" + formId + "/leads?" + _metaQuery({
    fields: "id,created_time,field_data",
    limit: 100,
    filtering: JSON.stringify([{ field: "time_created", operator: "GREATER_THAN", value: sinceS }]),
    access_token: token
  });
  let guard = 0;
  while (url && guard++ < 50) {
    const res = _metaFetch(url);
    (res.data || []).forEach(x => out.push(x));
    url = res.paging && res.paging.next ? res.paging.next : null;
  }
  return out;
}

function _metaGet(cfg, path, params, token) {
  const q = Object.assign({}, params, { access_token: token });
  return _metaFetch("https://graph.facebook.com/" + cfg.api + "/" + path + "?" + _metaQuery(q));
}

function _metaFetch(url) {
  const resp = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  const body = JSON.parse(resp.getContentText() || "{}");
  if (resp.getResponseCode() >= 400 || body.error) {
    const e = body.error || {};
    throw new Error("Graph API " + resp.getResponseCode() + " (kode " + (e.code || "-") + "): " + (e.message || "tanpa pesan"));
  }
  return body;
}

function _metaQuery(obj) {
  return Object.keys(obj).map(k => encodeURIComponent(k) + "=" + encodeURIComponent(obj[k])).join("&");
}

// ── PARSE JAWABAN FORMULIR ─────────────────────────────────────
function _metaParseFields(fieldData) {
  const d = { nama: "", phone: "", alamat: "", linkMaps: "" };
  const lain = [];
  fieldData.forEach(f => {
    const key = String(f.name || "").toLowerCase();
    const val = String((f.values || [])[0] || "").trim();
    if (!val) return;
    if (key === "full_name" || key === "nama" || key === "first_name") d.nama = d.nama ? d.nama + " " + val : val;
    else if (key === "last_name") d.nama = d.nama ? d.nama + " " + val : val;
    else if (key === "phone_number" || key.indexOf("phone") >= 0 || key.indexOf("whatsapp") >= 0) d.phone = val;
    else if (key === "email") { /* email tidak punya kolom di sheet */ }
    else lain.push(val);
  });
  const teks = lain.join(" | ");
  const m = teks.match(/https?:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]+\/maps|maps\.google\.[a-z.]+)\S*/i);
  if (m) {
    d.linkMaps = m[0];
    d.alamat = teks.replace(m[0], "").replace(/\s*\|\s*$/, "").trim();
  } else {
    d.alamat = teks;
  }
  return d;
}

// ── NORMALISASI NOMOR WA KE FORMAT 62xxxx ──────────────────────
function _metaNormalWA(raw) {
  let s = String(raw || "").replace(/\D/g, "");
  if (!s) return "";
  if (s.indexOf("0") === 0) s = "62" + s.slice(1);
  else if (s.indexOf("8") === 0) s = "62" + s;
  return s.length >= 10 ? s : "";
}

function _metaNomorTersimpan(ws) {
  const map = {};
  const last = ws.getLastRow();
  if (last < DATA_START) return map;
  ws.getRange(DATA_START, 3, last - DATA_START + 1, 1).getValues().forEach(r => {
    const n = _metaNormalWA(r[0]);
    if (n) map[n] = true;
  });
  return map;
}

// ── TEBAK KOTA DARI ALAMAT (Solo Raya) ─────────────────────────
function _metaTebakKota(alamat) {
  // Pencocokan kata utuh (bukan potongan kata), urutan daftar penting:
  // Sukoharjo dicek sebelum Solo supaya "Solo Baru" tidak masuk Solo.
  // Nama yang ada di dua kabupaten (mis. Mojosongo, Prambanan, Sidoharjo)
  // sengaja tidak dipakai agar tidak salah tebak; kolom Kota dibiarkan kosong.
  const t = " " + String(alamat || "").toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
  const daftar = [
    ["Sukoharjo", ["sukoharjo", "kartasura", "grogol", "solo baru", "solobaru", "mojolaban", "baki", "gatak",
      "polokarto", "bendosari", "nguter", "tawangsari", "weru", "gonilan", "pabelan", "makamhaji",
      "pucangan", "singopuran", "gumpang", "cemani", "madegondo", "langenharjo", "telukan",
      "kwarasan", "parangjoro"]],
    ["Karanganyar", ["karanganyar", "palur", "colomadu", "jaten", "gondangrejo", "tasikmadu", "kebakkramat",
      "mojogedang", "tawangmangu", "matesih", "karangpandan", "jumapolo", "jumantono", "jatipuro",
      "jatiyoso", "jenawi", "ngargoyoso", "ngringo", "gawanan", "blulukan", "malangjiwan",
      "papahan", "tegalgede", "karangmojo tasikmadu"]],
    ["Klaten", ["klaten", "delanggu", "polanharjo", "ceper", "pedan", "karanganom", "jogonalan",
      "bayat", "cawas", "trucuk", "kalikotes", "kebonarum", "gantiwarno", "manisrenggo", "kemalang",
      "karangnongko", "juwiring", "karangdowo", "jatinom"]],
    ["Boyolali", ["boyolali", "banyudono", "ngemplak", "ampel", "cepogo",
      "nogosari", "klego", "karanggede", "wonosegoro", "kemusu", "juwangi",
      "donohudan", "gagaksipat"]],
    ["Sragen", ["sragen", "gemolong", "kalijambe", "masaran", "sumberlawang", "plupuh", "karangmalang",
      "sambungmacan", "ngrampal", "sambirejo", "kedawung", "mondokan"]],
    ["Wonogiri", ["wonogiri", "selogiri", "wuryantoro", "ngadirojo", "baturetno", "pracimantoro", "jatisrono",
      "purwantoro", "slogohimo", "eromoko", "tirtomoyo", "nguntoronadi", "girimarto"]],
    ["Solo", ["surakarta", "solo", "laweyan", "banjarsari", "jebres", "pasar kliwon", "serengan", "manahan",
      "sumber", "kadipiro", "nusukan", "gilingan", "mangkubumen", "keprabon", "timuran", "ketelan",
      "punggawan", "kestalan", "setabelan", "banyuanyar", "kerten", "jajar", "karangasem", "pajang",
      "sondakan", "purwosari", "penumping", "sriwedari", "panularan", "kemlayan", "tipes",
      "danukusuman", "joyotakan", "baluwarti", "gajahan", "kedunglumbu", "sangkrah",
      "joyosuran", "purwodiningratan", "gandekan", "pucangsawit",
      "tegalharjo", "sudiroprajan", "kepatihan", "joho manahan"]]
  ];
  for (let i = 0; i < daftar.length; i++) {
    if (daftar[i][1].some(k => t.indexOf(" " + k + " ") >= 0)) return daftar[i][0];
  }
  return "";
}

// ── SEKALI JALAN: isi kolom Kota (G) yang masih kosong untuk lead Formulir Meta ──
// Hanya mengisi sel Kota yang kosong; tidak mengubah baris lain atau isi yang sudah ada.
function isiKotaMetaKosong() {
  const ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(_metaSheetId());
  const ws = ss.getSheetByName(SHEET_NAME);
  const lastRow = ws.getLastRow();
  if (lastRow < DATA_START) return;
  const n = lastRow - DATA_START + 1;
  const vals = ws.getRange(DATA_START, 1, n, META_KOLOM_SUMBER).getValues();
  let diisi = 0;
  vals.forEach((r, i) => {
    const kota = String(r[6] || "").trim();
    const sumber = String(r[META_KOLOM_SUMBER - 1] || "");
    if (kota || !/meta/i.test(sumber)) return;
    const tebak = _metaTebakKota(r[5]);
    if (tebak) { ws.getRange(DATA_START + i, 7).setValue(tebak); diisi++; }
  });
  Logger.log("Kolom Kota diisi untuk " + diisi + " lead Formulir Meta.");
}

// ── NOTIF WA (Fonnte) untuk prospek formulir Meta ──────────────
// Prospek formulir sering TIDAK chat duluan, jadi owner perlu tahu
// secepatnya supaya bisa menghubungi lebih dulu.
function _metaKirimNotif(d, wa, kota, waktu) {
  try {
    if (typeof FONNTE_TOKEN === "undefined" || !FONNTE_TOKEN) return;
    if (typeof NOMOR_NOTIF === "undefined" || !NOMOR_NOTIF) return;
    if (typeof _bolehNotif === "function" && !_bolehNotif(wa)) return;

    const waLokal = "0" + String(wa).replace(/^62/, "");
    const tz = Session.getScriptTimeZone() || "Asia/Jakarta";
    const pesan =
      "⚡ LEAD BARU — FORMULIR META\n" +
      "━━━━━━━━━━━━━━━━━━━\n" +
      "📅 Waktu: " + Utilities.formatDate(waktu, tz, "dd-MM-yyyy HH:mm") + "\n" +
      "👤 Nama: " + (d.nama || "-") + "\n" +
      "📱 WA: https://wa.me/" + wa + " (" + waLokal + ")\n" +
      "📍 Lokasi: " + (d.alamat || "-") + "\n" +
      "🏙️ Kota: " + (kota || "-") + "\n" +
      (d.linkMaps ? "🗺️ Maps: " + d.linkMaps + "\n" : "") +
      "━━━━━━━━━━━━━━━━━━━\n" +
      "Prospek formulir belum tentu chat duluan — hubungi segera." +
      (typeof _mitraBaris === "function" ? _mitraBaris(kota, d.alamat) : ""); // Mitra.gs

    const res = UrlFetchApp.fetch("https://api.fonnte.com/send", {
      method: "post",
      headers: { Authorization: FONNTE_TOKEN },
      payload: { target: NOMOR_NOTIF, message: pesan },
      muteHttpExceptions: true
    });
    console.log("FONNTE-META:" + res.getContentText());
  } catch (e) {
    console.log("FONNTE-META-ERR:" + e.message);
  }
}
