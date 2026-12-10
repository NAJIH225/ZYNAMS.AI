/* ZYNAMS AI — Mesin inferensi forward chaining
 *
 * Basis pengetahuan berupa aturan IF-THEN. Setiap kondisi ("if") adalah fakta atau
 * beberapa fakta alternatif dipisah "|" (OR). Semua kondisi dalam satu aturan harus
 * terpenuhi (AND). Fakta bertipe:
 *   kata:<x>        kata kunci yang dikenali dari input pengguna (fakta awal)
 *   kebutuhan:<x>   kebutuhan akademik hasil penalaran tingkat 1
 *   tugas:<x>       jenis tugas hasil gabungan beberapa kebutuhan (tingkat 2)
 *   preferensi:<x>  preferensi pengguna
 *   kategori:<x>    kategori layanan AI yang direkomendasikan (kesimpulan akhir)
 */
(function (root) {
  const R = (id, ifs, then, why) => ({ id, if: ifs, then, why });
  const k = (...w) => w.map(x => 'kata:' + x).join('|');

  const RULES = [
    // Tingkat 1: kata kunci -> kebutuhan
    R('R01', [k('ppt', 'slide', 'presentasi', 'powerpoint', 'paparan')], 'kebutuhan:presentasi', 'Kata kunci presentasi terdeteksi'),
    R('R02', [k('jurnal', 'riset', 'penelitian', 'referensi', 'skripsi', 'literatur', 'artikel', 'sitasi', 'paper')], 'kebutuhan:riset', 'Kata kunci riset terdeteksi'),
    R('R03', [k('menulis', 'tulis', 'esai', 'essay', 'makalah', 'laporan', 'skripsi', 'parafrase', 'grammar', 'proposal')], 'kebutuhan:menulis', 'Kata kunci penulisan terdeteksi'),
    R('R04', [k('coding', 'kode', 'program', 'pemrograman', 'aplikasi', 'debug', 'script')], 'kebutuhan:coding', 'Kata kunci pemrograman terdeteksi'),
    R('R05', [k('desain', 'poster', 'logo', 'gambar', 'ilustrasi', 'infografis', 'banner')], 'kebutuhan:desain', 'Kata kunci desain terdeteksi'),
    R('R06', [k('video', 'animasi', 'film', 'reels')], 'kebutuhan:video', 'Kata kunci video terdeteksi'),
    R('R07', [k('data', 'statistik', 'analisis', 'excel', 'spreadsheet', 'grafik', 'spss')], 'kebutuhan:data', 'Kata kunci analisis data terdeteksi'),
    R('R08', [k('terjemah', 'translate', 'bahasa', 'inggris')], 'kebutuhan:bahasa', 'Kata kunci bahasa terdeteksi'),
    R('R09', [k('belajar', 'kuliah', 'materi', 'ujian', 'quiz', 'kuis', 'flashcard', 'pelajaran')], 'kebutuhan:belajar', 'Kata kunci belajar terdeteksi'),
    R('R10', [k('audio', 'suara', 'musik', 'rekaman', 'transkrip', 'subtitle', 'podcast')], 'kebutuhan:audio', 'Kata kunci audio terdeteksi'),
    R('R11', [k('pdf', 'ocr', 'scan', 'dokumen')], 'kebutuhan:dokumen', 'Kata kunci dokumen terdeteksi'),
    R('R12', [k('cv', 'karier', 'lamaran', 'resume', 'magang')], 'kebutuhan:karier', 'Kata kunci karier terdeteksi'),
    R('R13', [k('diagram', 'mindmap', 'flowchart', 'bagan')], 'kebutuhan:diagram', 'Kata kunci diagram terdeteksi'),
    R('R14', [k('website', 'web', 'ui', 'ux', 'landing')], 'kebutuhan:web', 'Kata kunci website terdeteksi'),
    R('R15', [k('gratis', 'free', 'murah')], 'preferensi:gratis', 'Pengguna menginginkan layanan tanpa biaya'),

    // Tingkat 2: gabungan kebutuhan -> jenis tugas
    R('R20', ['kebutuhan:riset', 'kebutuhan:menulis'], 'tugas:karya_ilmiah', 'Riset digabung penulisan menandakan karya ilmiah'),
    R('R21', ['kebutuhan:riset', 'kebutuhan:data'], 'tugas:penelitian_data', 'Riset digabung data menandakan penelitian berbasis data'),
    R('R22', ['kebutuhan:presentasi', 'kebutuhan:desain'], 'tugas:presentasi_visual', 'Presentasi digabung desain menandakan presentasi visual'),
    R('R23', ['kebutuhan:coding', 'kebutuhan:web'], 'tugas:proyek_web', 'Pemrograman digabung website menandakan proyek web'),
    R('R24', ['kebutuhan:video', 'kebutuhan:audio'], 'tugas:produksi_multimedia', 'Video digabung audio menandakan produksi multimedia'),
    R('R25', ['kebutuhan:belajar', 'kebutuhan:dokumen'], 'tugas:belajar_dari_dokumen', 'Belajar digabung dokumen menandakan belajar dari berkas'),

    // Tingkat 3: kebutuhan / tugas -> kategori (kesimpulan)
    R('R30', ['kebutuhan:presentasi'], 'kategori:Presentasi & PPT', 'Kebutuhan presentasi dilayani kategori Presentasi & PPT'),
    R('R31', ['kebutuhan:riset'], 'kategori:Riset & Akademik', 'Kebutuhan riset dilayani kategori Riset & Akademik'),
    R('R32', ['kebutuhan:menulis'], 'kategori:Menulis & Bahasa', 'Kebutuhan menulis dilayani kategori Menulis & Bahasa'),
    R('R33', ['kebutuhan:coding'], 'kategori:Coding & Developer', 'Kebutuhan pemrograman dilayani kategori Coding & Developer'),
    R('R34', ['kebutuhan:desain'], 'kategori:Gambar & Desain', 'Kebutuhan desain dilayani kategori Gambar & Desain'),
    R('R35', ['kebutuhan:video'], 'kategori:Video & Animasi', 'Kebutuhan video dilayani kategori Video & Animasi'),
    R('R36', ['kebutuhan:data'], 'kategori:Analitik & Spreadsheet', 'Kebutuhan data dilayani kategori Analitik & Spreadsheet'),
    R('R37', ['kebutuhan:bahasa'], 'kategori:Menulis & Bahasa', 'Kebutuhan bahasa dilayani kategori Menulis & Bahasa'),
    R('R38', ['kebutuhan:belajar'], 'kategori:Belajar & Pendidikan', 'Kebutuhan belajar dilayani kategori Belajar & Pendidikan'),
    R('R39', ['kebutuhan:audio'], 'kategori:Subtitle & Transkripsi', 'Kebutuhan audio dilayani kategori Subtitle & Transkripsi'),
    R('R40', ['kebutuhan:dokumen'], 'kategori:OCR & PDF', 'Kebutuhan dokumen dilayani kategori OCR & PDF'),
    R('R41', ['kebutuhan:karier'], 'kategori:Karier & CV', 'Kebutuhan karier dilayani kategori Karier & CV'),
    R('R42', ['kebutuhan:diagram'], 'kategori:Diagram & Mind Map', 'Kebutuhan diagram dilayani kategori Diagram & Mind Map'),
    R('R43', ['kebutuhan:web'], 'kategori:Website & UI/UX', 'Kebutuhan website dilayani kategori Website & UI/UX'),
    R('R44', ['tugas:karya_ilmiah'], 'kategori:Chatbot & Asisten', 'Karya ilmiah terbantu asisten untuk brainstorming dan kerangka'),
    R('R45', ['tugas:penelitian_data'], 'kategori:Data Science & ML', 'Penelitian berbasis data terbantu kategori Data Science & ML'),
    R('R46', ['tugas:presentasi_visual'], 'kategori:Diagram & Mind Map', 'Presentasi visual terbantu diagram dan bagan'),
    R('R47', ['tugas:proyek_web'], 'kategori:Chatbot & Asisten', 'Proyek web terbantu asisten untuk perencanaan dan debugging'),
    R('R48', ['tugas:produksi_multimedia'], 'kategori:Musik & Audio', 'Produksi multimedia terbantu kategori Musik & Audio'),
    R('R49', ['tugas:belajar_dari_dokumen'], 'kategori:RAG & Chatbot Builder', 'Belajar dari dokumen terbantu chatbot berbasis dokumen')
  ];

  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const tokenize = q => norm(q).split(/[^a-z0-9]+/).filter(Boolean);

  // Kosakata kata kunci diambil dari aturan, sehingga basis pengetahuan satu-satunya sumber.
  const VOCAB = [...new Set(RULES.flatMap(r => r.if).flatMap(c => c.split('|')).filter(c => c.startsWith('kata:')).map(c => c.slice(5)))];

  // Fakta awal: kata kunci pengguna dikenali bila token sama dengan atau diawali kata kunci
  // (kata pendek <=3 huruf harus sama persis agar "ui" tidak cocok dengan "uis...").
  function initialFacts(query) {
    const toks = tokenize(query);
    const facts = new Set();
    for (const w of VOCAB) {
      if (toks.some(t => t === w || (w.length > 3 && t.startsWith(w)))) facts.add('kata:' + w);
    }
    return facts;
  }

  const holds = (cond, wm) => cond.split('|').some(f => wm.has(f));

  // Inti forward chaining: ulangi pencocokan aturan sampai tidak ada aturan baru yang menyala.
  function forwardChain(query, rules = RULES) {
    const wm = initialFacts(query);
    const initial = [...wm];
    const fired = new Set(), trace = [], support = {};
    let changed = true, pass = 0;
    while (changed) {
      changed = false; pass++;
      for (const r of rules) {
        if (fired.has(r.id) || !r.if.every(c => holds(c, wm))) continue;
        fired.add(r.id);
        changed = true;
        const isNew = !wm.has(r.then);
        wm.add(r.then);
        support[r.then] = (support[r.then] || 0) + 1;
        trace.push({ rule: r.id, pass, if: r.if.map(c => c.split('|').filter(f => wm.has(f)).join(' | ')), then: r.then, why: r.why, isNew });
      }
    }
    const categories = [...wm].filter(f => f.startsWith('kategori:')).map(f => ({ name: f.slice(9), support: support[f] || 1 }));
    return { initial, facts: [...wm], trace, categories, preferGratis: wm.has('preferensi:gratis') };
  }

  // Pilih layanan AI dari katalog berdasarkan kategori hasil inferensi.
  // fallbackScore dipakai hanya sebagai pemisah urutan seri dan bila tidak ada aturan yang menyala.
  function recommend(query, tools, n = 5, fallbackScore = () => 0) {
    const inf = forwardChain(query);
    const catSupport = Object.fromEntries(inf.categories.map(c => [c.name, c.support]));
    let pool = tools;
    if (inf.preferGratis) pool = pool.filter(t => !/berbayar/i.test(t.access || ''));
    let ranked = [];
    if (inf.categories.length) {
      ranked = pool.map(t => {
        const matched = (t.categories && t.categories.length ? t.categories : [t.category]).filter(c => catSupport[c]);
        const s = matched.reduce((a, c) => a + catSupport[c] * 10, 0);
        return { t, s: s + (s ? fallbackScore(t, query) : 0), why: matched };
      }).filter(x => x.s > 0);
    }
    const fallback = !ranked.length;
    if (fallback) ranked = pool.map(t => ({ t, s: fallbackScore(t, query), why: [] })).filter(x => x.s > 0);
    ranked.sort((a, b) => b.s - a.s);
    // Beragamkan hasil: bila beberapa kategori disimpulkan, ambil bergiliran dari tiap kategori
    // (urutan kategori mengikuti dukungan aturan terbanyak) agar semua kebutuhan terwakili.
    if (!fallback && inf.categories.length > 1) {
      const order = [...inf.categories].sort((a, b) => b.support - a.support).map(c => c.name);
      const buckets = order.map(c => ranked.filter(x => x.why[0] === c || (x.why.includes(c) && !order.includes(x.why[0]))));
      const used = new Set(), out = [];
      for (let i = 0; out.length < n && buckets.some(b => i < b.length); i++)
        for (const b of buckets) if (i < b.length && out.length < n && !used.has(b[i].t.id)) { used.add(b[i].t.id); out.push(b[i]); }
      for (const x of ranked) if (out.length < n && !used.has(x.t.id)) { used.add(x.t.id); out.push(x); }
      return { results: out, inference: inf, fallback };
    }
    return { results: ranked.slice(0, n), inference: inf, fallback };
  }

  const api = { RULES, VOCAB, forwardChain, recommend, tokenize };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ZynFC = api;
})(typeof window !== 'undefined' ? window : globalThis);
