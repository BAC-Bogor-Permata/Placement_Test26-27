/**
 * ============================================================================
 * ROAD TO SNBT 2027 — PLACEMENT TEST ADAPTIF SNBT
 * MODUL BANK SOAL RUMPUN KEBAHASAAN (questions_kebahasaan.js)
 * ============================================================================
 * Cakupan : PPU v2.0 (10 butir), PBM v2.0 (10 butir) = 20 butir
 * Skema   : PLACEMENT_BANK v1.1 (Kurasi MT Kebahasaan + Kalibrasi v2.3)
 * Keamanan: STERIL — tanpa kunci_jawaban, answerHash, map_pengecoh, root_cause_tag
 * ============================================================================
 */

window.PLACEMENT_BANK = window.PLACEMENT_BANK || {};

/* ============================================================================
 * 1. SUBTES PENGETAHUAN & PEMAHAMAN UMUM (PPU — Revisi Final v2.0, 10 Butir)
 * ============================================================================ */
window.PLACEMENT_BANK.PPU = {
  code: "PPU",
  name: "Pengetahuan & Pemahaman Umum",
  slots: [
    // SLOT PPU-01: Makna Kontekstual, Asosiatif, & Idiomatis
    {
      slot_id: "PPU-01",
      topic_label: "Pengetahuan & Pemahaman Umum • Makna Kontekstual & Idiomatis",
      passageHtml: "",
      inti: {
        item_id: "PPU-01-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 7,
        t_soft: 45,
        t_hard: 65,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Bacalah paragraf berikut dengan saksama!</p>" +
          "<div class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">" +
          "<p>(1) Laju alih fungsi lahan sawah produktif menjadi kawasan permukiman dan gudang logistik di koridor utara Jawa meningkat hampir dua kali lipat dalam lima tahun terakhir. (2) Di atas kertas, ekspansi properti tersebut memang mendongkrak penerimaan pajak daerah dalam jangka pendek. (3) Namun, para ekonom pertanian menilai tren tersebut sebagai <strong>lampu kuning</strong> bagi stabilitas pasokan pangan nasional pada dekade mendatang. (4) Jika konversi lahan subur tidak segera dikendalikan melalui insentif ketat bagi petani, daerah lumbung pangan berisiko berubah menjadi wilayah pengimpor beras.</p>" +
          "</div>" +
          "<p>Makna ungkapan <em>lampu kuning</em> pada kalimat (3) yang paling tepat sesuai konteks paragraf di atas adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Peluang ekonomi yang menjanjikan keuntungan cepat bagi pengembang kawasan pergudangan."
          },
          {
            id: "OPT_B",
            html: "Tanda peringatan dini atas potensi ancaman serius yang menuntut langkah pencegahan segera."
          },
          {
            id: "OPT_C",
            html: "Bukti bahwa krisis kelaparan nasional sudah telanjur terjadi dan tidak mungkin diperbaiki lagi."
          },
          {
            id: "OPT_D",
            html: "Kebijakan pemerintah daerah yang mewajibkan penerangan jalan di sekitar lahan pertanian."
          },
          {
            id: "OPT_E",
            html: "Persetujuan bersyarat dari para ekonom agar alih fungsi lahan sawah terus diperluas."
          }
        ]
      },
      down: {
        item_id: "PPU-01-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 35,
        t_hard: 35,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Perhatikan kalimat berikut!</p>" +
          "<p class=\"my-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 italic\">\"Sektor usaha mikro dan kecil masih menjadi <strong>tulang punggung</strong> penyerapan tenaga kerja di sebagian besar kabupaten di Indonesia.\"</p>" +
          "<p>Makna ungkapan <em>tulang punggung</em> pada kalimat di atas adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Bagian tubuh pekerja yang paling rentan mengalami cedera saat bekerja."
          },
          {
            id: "OPT_B",
            html: "Kelompok usaha yang memperoleh subsidi tertinggi dari anggaran pusat."
          },
          {
            id: "OPT_C",
            html: "Penopang utama atau sumber kekuatan pokok bagi berjalannya suatu sistem."
          },
          {
            id: "OPT_D",
            html: "Lembaga pengawas yang mengatur upah minimum pekerja di tingkat kabupaten."
          },
          {
            id: "OPT_E",
            html: "Kendala terbesar yang menghambat modernisasi industri manufaktur nasional."
          }
        ]
      }
    },

    // SLOT PPU-02 (Revisi MT): Morfologi & Perubahan Makna Imbuhan (PGK_TABEL)
    {
      slot_id: "PPU-02",
      topic_label: "Pengetahuan & Pemahaman Umum • Morfologi & Perubahan Makna Imbuhan",
      passageHtml: "",
      inti: {
        item_id: "PPU-02-INTI",
        lapis: "INTI",
        format: "PGK_TABEL",
        t_min: 12,
        t_soft: 75,
        t_hard: 105,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Bacalah paragraf berikut dengan saksama!</p>" +
          "<div class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">" +
          "<p>(1) Modernisasi sektor <strong>perkeretaapian</strong> barang di Pulau Sumatra terus dipercepat untuk menekan biaya logistik antarpulau. (2) Selain itu, kapal feri berkapasitas besar kini rutin <strong>menyeberangkan</strong> ratusan truk kontainer dari pelabuhan ujung selatan menuju Pulau Jawa. (3) Pelaku industri menilai <strong>keandalan</strong> jadwal pengiriman lintas moda jauh lebih penting daripada sekadar tarif murah. (4) Dengan integrasi jalur darat dan laut yang rapi, infrastruktur transportasi akan berperan sebagai <strong>penggerak</strong> utama pertumbuhan ekonomi kawasan.</p>" +
          "</div>" +
          "<p>Tentukan apakah setiap pernyataan mengenai makna imbuhan berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        rows: [
          {
            id: "R1",
            html: "Imbuhan <em>per-an</em> pada <em>perkeretaapian</em> (kalimat 1) bermakna hal/urusan terkait, sepola dengan kata <em>perbankan</em>."
          },
          {
            id: "R2",
            html: "Imbuhan <em>meN-kan</em> pada <em>menyeberangkan</em> (kalimat 2) bermakna untuk orang lain (benefaktif), sepola dengan <em>membuatkan</em> (<em>membuatkan adik perahu</em>)."
          },
          {
            id: "R3",
            html: "Imbuhan <em>ke-an</em> pada <em>keandalan</em> (kalimat 3) bermakna hal/keadaan bersifat, sepola dengan kata <em>kemalaman</em>."
          },
          {
            id: "R4",
            html: "Imbuhan <em>peN-</em> pada <em>penggerak</em> (kalimat 4) bermakna faktor/sarana pelaku, sepola dengan <em>pendorong</em> (<em>pendorong kemajuan</em>)."
          }
        ]
      },
      down: {
        item_id: "PPU-02-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 35,
        t_hard: 35,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Kata berimbuhan <em>ke-an</em> pada kalimat \"<strong>Kemandirian</strong> pangan daerah perlu dibangun sejak dini.\" memiliki kesamaan makna imbuhan dengan kata bercetak tebal pada kalimat ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Wisatawan itu <strong>kedinginan</strong> saat bermalam di dataran tinggi."
          },
          {
            id: "OPT_B",
            html: "Sepatu olahraga milik adik ternyata <strong>kebesaran</strong> dua nomor."
          },
          {
            id: "OPT_C",
            html: "Rumah kosong di ujung gang itu <strong>kemalingan</strong> tadi malam."
          },
          {
            id: "OPT_D",
            html: "<strong>Keterbukaan</strong> informasi publik membantu mencegah penyalahgunaan anggaran."
          },
          {
            id: "OPT_E",
            html: "Banyak penumpang kereta <strong>kesiangan</strong> sehingga tertinggal jadwal keberangkatan."
          }
        ]
      }
    },

    // SLOT PPU-03 (Revisi MT): Hubungan Semantik & Kepaduan Paragraf (3 Opsi Pertentangan)
    {
      slot_id: "PPU-03",
      topic_label: "Pengetahuan & Pemahaman Umum • Hubungan Semantik & Kepaduan Paragraf",
      passageHtml: "",
      inti: {
        item_id: "PPU-03-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 7,
        t_soft: 45,
        t_hard: 65,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Bacalah paragraf berikut dengan saksama!</p>" +
          "<div class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">" +
          "<p>(1) Industri mode cepat menghasilkan jutaan ton limbah tekstil setiap tahun yang sebagian besar berakhir di tempat pembuangan akhir. (2) Sejumlah produsen pakaian global memang telah meluncurkan kampanye daur ulang serat kain sebagai respons atas tekanan publik. (3) Akan tetapi, kurang dari satu persen serat pakaian bekas yang benar-benar berhasil diolah kembali menjadi benang baru berkualitas setara. (4) Keterbatasan teknologi pemisahan serat campuran katun-poliester membuat biaya daur ulang jauh lebih mahal dibandingkan memproduksi serat sintetis baru. (5) Akibatnya, tanpa regulasi batas produksi dan standar desain pakaian berbahan tunggal, kampanye daur ulang semata tidak akan mampu mengerem laju timbulan limbah tekstil.</p>" +
          "</div>" +
          "<p>Hubungan semantik yang <strong>PALING TEPAT</strong> antara kalimat (2), kalimat (3), dan kalimat (4) adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Kalimat (3) mempertentangkan efektivitas upaya pada kalimat (2), sedangkan kalimat (4) menyajikan solusi regulasi untuk mengatasi kendala daur ulang."
          },
          {
            id: "OPT_B",
            html: "Kalimat (3) mempertentangkan efektivitas upaya pada kalimat (2), sedangkan kalimat (4) menjelaskan penyebab teknis dan ekonomis dari fakta pada kalimat (3)."
          },
          {
            id: "OPT_C",
            html: "Kalimat (3) mempertentangkan efektivitas upaya pada kalimat (2), sedangkan kalimat (4) menyanggah rendahnya persentase pada kalimat (3) dengan keunggulan serat sintetis."
          },
          {
            id: "OPT_D",
            html: "Kalimat (3) memerinci keberhasilan kampanye pada kalimat (2), sedangkan kalimat (4) menjelaskan penyebab teknis keterbatasan teknologi pemisahan serat."
          },
          {
            id: "OPT_E",
            html: "Kalimat (3) mengulang gagasan kalimat (2) dengan data persentase, sedangkan kalimat (4) membandingkan mutu pakaian berbahan katun dan poliester."
          }
        ]
      },
      down: {
        item_id: "PPU-03-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 35,
        t_hard: 35,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Perhatikan dua kalimat berikut!</p>" +
          "<div class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5\">" +
          "<p>(1) Curah hujan ekstrem mengguyur wilayah hulu sungai selama enam jam tanpa henti.</p>" +
          "<p>(2) Debit air di bendungan utama meningkat drastis sehingga petugas membuka dua pintu pelimpah.</p>" +
          "</div>" +
          "<p>Hubungan makna antara kalimat (1) dan kalimat (2) adalah hubungan ...</p>",
        options: [
          { id: "OPT_A", html: "Pertentangan" },
          { id: "OPT_B", html: "Perbandingan" },
          { id: "OPT_C", html: "Sebab-akibat" },
          { id: "OPT_D", html: "Perincian contoh" },
          { id: "OPT_E", html: "Persyaratan" }
        ]
      }
    },

    // SLOT PPU-04: Pola & Inti Kalimat Kompleks (Isian 1 Kata)
    {
      slot_id: "PPU-04",
      topic_label: "Pengetahuan & Pemahaman Umum • Pola & Inti Kalimat Kompleks",
      passageHtml: "",
      inti: {
        item_id: "PPU-04-INTI",
        lapis: "INTI",
        format: "ISIAN_KATA",
        t_min: 7,
        t_soft: 45,
        t_hard: 65,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: false,
        promptHtml:
          "<p>Bacalah kalimat berikut dengan cermat!</p>" +
          "<p class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">\"Meskipun menghadapi keterbatasan anggaran riset dan cuaca ekstrem sepanjang tahun lalu, para peneliti kelautan dari tiga universitas negeri yang tergabung dalam ekspedisi Nusantara menemukan spesies terumbu karang tahan panas di perairan dalam Laut Banda.\"</p>" +
          "<p>Tuliskan satu kata yang berfungsi sebagai <strong>Predikat</strong> pada klausa utama (induk kalimat) di atas!</p>",
        inputPlaceholder: "Ketik 1 kata huruf kecil tanpa spasi atau tanda baca..."
      },
      down: {
        item_id: "PPU-04-DOWN",
        lapis: "DOWN",
        format: "ISIAN_KATA",
        t_min: 3,
        t_soft: 35,
        t_hard: 35,
        soft_lock: 3,
        exemptRapidIfCorrect: true,
        shuffle: false,
        promptHtml:
          "<p>Perhatikan kalimat berikut!</p>" +
          "<p class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">\"Para mahasiswa arsitektur dari berbagai daerah merancang rumah apung ramah lingkungan di tepi sungai.\"</p>" +
          "<p>Tuliskan satu kata yang berfungsi sebagai <strong>Predikat</strong> pada kalimat di atas!</p>",
        inputPlaceholder: "Ketik 1 kata huruf kecil tanpa spasi atau tanda baca..."
      }
    },

    // SLOT PPU-05 (Revisi MT): Bahasa Hipotetis / Bahasa Panda (3 Premis Padat)
    {
      slot_id: "PPU-05",
      topic_label: "Pengetahuan & Pemahaman Umum • Bahasa Hipotetis (Bahasa Panda)",
      passageHtml: "",
      inti: {
        item_id: "PPU-05-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 8,
        t_soft: 60,
        t_hard: 85,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Dalam suatu bahasa buatan, diketahui padanan tiga kalimat berikut:</p>" +
          "<ul class=\"list-disc pl-5 space-y-1.5 my-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200\">" +
          "<li><em>sena mita-ni taro</em> berarti <em>ombak-ombak menerjang pohon</em></li>" +
          "<li><em>ka-sena palo mita veko taro</em> berarti <em>ombak tinggi tidak menerjang pohon tua</em></li>" +
          "<li><em>dori kela taro-ni</em> berarti <em>pelaut menebang pohon-pohon</em></li>" +
          "</ul>" +
          "<p>Berdasarkan pola bahasa buatan tersebut, terjemahan yang paling tepat untuk kalimat <strong>\"pelaut-pelaut tua tidak menebang pohon-pohon tinggi\"</strong> adalah ...</p>",
        options: [
          { id: "OPT_A", html: "<em>veko kela-ni ka-dori palo taro-ni</em>" },
          { id: "OPT_B", html: "<em>ka-dori kela-ni veko taro-ni palo</em>" },
          { id: "OPT_C", html: "<em>ka-dori veko kela-ni palo taro-ni</em>" },
          { id: "OPT_D", html: "<em>ka-dori veko-ni kela palo-ni taro</em>" },
          { id: "OPT_E", html: "<em>dori-ka veko kela-ni palo taro-ni</em>" }
        ]
      },
      down: {
        item_id: "PPU-05-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 35,
        t_hard: 35,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Dalam suatu bahasa buatan, diketahui padanan berikut:</p>" +
          "<ul class=\"list-disc pl-5 space-y-1.5 my-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200\">" +
          "<li><em>bira loka</em> berarti <em>burung kecil</em></li>" +
          "<li><em>bira-mo loka</em> berarti <em>burung-burung kecil</em></li>" +
          "<li><em>raka zeni bira</em> berarti <em>anak melihat burung</em></li>" +
          "</ul>" +
          "<p>Berdasarkan pola tersebut, terjemahan yang paling tepat untuk <strong>\"anak-anak melihat burung kecil\"</strong> adalah ...</p>",
        options: [
          { id: "OPT_A", html: "<em>raka-mo zeni bira loka</em>" },
          { id: "OPT_B", html: "<em>raka zeni-mo bira loka</em>" },
          { id: "OPT_C", html: "<em>raka-mo zeni loka bira</em>" },
          { id: "OPT_D", html: "<em>zeni raka-mo bira loka</em>" },
          { id: "OPT_E", html: "<em>raka zeni bira-mo loka</em>" }
        ]
      }
    }
  ]
};

/* ============================================================================
 * 2. SUBTES PEMAHAMAN BACAAN & MENULIS (PBM — Final v2.0, 10 Butir)
 * ============================================================================ */
window.PLACEMENT_BANK.PBM = {
  code: "PBM",
  name: "Pemahaman Bacaan & Menulis",
  slots: [
    // SLOT PBM-01: EYD V — Tanda Baca Kritis & Penulisan Kata (PGK_TABEL)
    {
      slot_id: "PBM-01",
      topic_label: "Pemahaman Bacaan & Menulis • EYD V: Tanda Baca Kritis & Penulisan Kata",
      passageHtml: "",
      inti: {
        item_id: "PBM-01-INTI",
        lapis: "INTI",
        format: "PGK_TABEL",
        t_min: 15,
        t_soft: 85,
        t_hard: 115,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Bacalah paragraf berikut dengan saksama!</p>" +
          "<div class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">" +
          "<p>(1) Tim peneliti dari Universitas Gadjah Mada meneliti ekosistem karst di pegunungan Sewu sejak awal tahun 2025. (2) Mereka mewawancarai masyarakat lokal yang tinggal di kawasan tersebut, karena pengetahuan adat berperan besar dalam menjaga kelestarian mata air. (3) Hasil kajian itu kemudian dibukukan ke dalam monograf berjudul <em>Jejak Air di Tanah Karst</em>. (4) Selain itu, para peneliti bekerja sama dengan pengelola setempat untuk memasang papan informasi dwibahasa, yakni bahasa Indonesia dan bahasa Jawa.</p>" +
          "</div>" +
          "<p>Tentukan apakah setiap pernyataan evaluasi kaidah EYD V berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        rows: [
          {
            id: "R1",
            html: "Penulisan frasa <em>pegunungan Sewu</em> pada kalimat (1) sudah tepat sesuai kaidah penggunaan huruf kapital EYD V."
          },
          {
            id: "R2",
            html: "Penggunaan tanda koma sebelum kata <em>karena</em> pada kalimat (2) sudah tepat untuk memisahkan induk kalimat dan anak kalimat."
          },
          {
            id: "R3",
            html: "Penulisan judul buku <em>Jejak Air di Tanah Karst</em> dengan huruf miring dan kata depan <em>di</em> berhuruf kecil pada kalimat (3) sudah tepat sesuai EYD V."
          },
          {
            id: "R4",
            html: "Penulisan gabungan kata <em>bekerja sama</em> secara terpisah serta huruf kecil pada kata <em>bahasa</em> dalam frasa <em>bahasa Jawa</em> pada kalimat (4) sudah tepat sesuai EYD V."
          }
        ]
      },
      down: {
        item_id: "PBM-01-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Manakah di antara kalimat berikut yang penulisan huruf kapital dan kata depannya <strong>PALING TEPAT</strong> sesuai kaidah EYD V?</p>",
        options: [
          {
            id: "OPT_A",
            html: "Kapal riset itu berlayar melintasi selat Sunda pada malam hari."
          },
          {
            id: "OPT_B",
            html: "Buku catatan lapangan tersebut tertinggal diatas meja laboratorium."
          },
          {
            id: "OPT_C",
            html: "Tim relawan mendirikan posko kesehatan di tepi Danau Toba."
          },
          {
            id: "OPT_D",
            html: "Para peserta berkunjung kesebuah museum sejarah di kota Surabaya."
          },
          {
            id: "OPT_E",
            html: "Hasil panen jeruk bali dari kebun itu dijual kepasar induk setiap pagi."
          }
        ]
      }
    },

    // SLOT PBM-02: Kalimat Efektif Multi-Aspek
    {
      slot_id: "PBM-02",
      topic_label: "Pemahaman Bacaan & Menulis • Kalimat Efektif Multi-Aspek",
      passageHtml: "",
      inti: {
        item_id: "PBM-02-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 12,
        t_soft: 65,
        t_hard: 90,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Perhatikan kalimat tidak efektif berikut!</p>" +
          "<p class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">\"Bagi seluruh para peserta seminar yang telah mendaftar ulang diwajibkan mengunduh panduan acara, melengkapi formulir kehadiran, serta penyertaan kartu identitas sebelum memasuki ruang auditorium.\"</p>" +
          "<p>Perbaikan yang <strong>PALING EFEKTIF</strong> (memenuhi kelengkapan subjek, kehematan, dan kesejajaran bentuk) untuk kalimat di atas adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Seluruh peserta seminar yang telah mendaftar ulang diwajibkan mengunduh panduan acara, melengkapi formulir kehadiran, serta penyertaan kartu identitas sebelum memasuki ruang auditorium."
          },
          {
            id: "OPT_B",
            html: "Bagi peserta seminar yang telah mendaftar ulang diwajibkan mengunduh panduan acara, melengkapi formulir kehadiran, serta menyertakan kartu identitas sebelum memasuki ruang auditorium."
          },
          {
            id: "OPT_C",
            html: "Seluruh peserta seminar yang telah mendaftar ulang diwajibkan mengunduh panduan acara, melengkapi formulir kehadiran, serta menyertakan kartu identitas sebelum memasuki ruang auditorium."
          },
          {
            id: "OPT_D",
            html: "Seluruh para peserta seminar yang telah mendaftar ulang diwajibkan mengunduh panduan acara, melengkapi formulir kehadiran, serta menyertakan kartu identitas sebelum memasuki ruang auditorium."
          },
          {
            id: "OPT_E",
            html: "Bagi seluruh peserta seminar yang telah mendaftar ulang mewajibkan mengunduh panduan acara, melengkapi formulir kehadiran, serta penyertaan kartu identitas sebelum memasuki ruang auditorium."
          }
        ]
      },
      down: {
        item_id: "PBM-02-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Perhatikan kalimat berikut!</p>" +
          "<p class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">\"Agar supaya kualitas udara perkotaan membaik, warga diimbau mengurangi pemakaian kendaraan bermotor pribadi.\"</p>" +
          "<p>Perbaikan yang paling tepat agar kalimat tersebut memenuhi syarat kehematan adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Menghilangkan kata <em>supaya</em> sehingga awal kalimat cukup menggunakan kata <em>Agar</em>."
          },
          {
            id: "OPT_B",
            html: "Mengganti kata <em>diimbau</em> menjadi <em>dihimbau</em>."
          },
          {
            id: "OPT_C",
            html: "Menambahkan kata <em>untuk</em> sebelum kata <em>mengurangi</em>."
          },
          {
            id: "OPT_D",
            html: "Menghilangkan tanda koma setelah kata <em>membaik</em>."
          },
          {
            id: "OPT_E",
            html: "Mengganti kata <em>perkotaan</em> menjadi <em>kota-kota besar sekali</em>."
          }
        ]
      }
    },

    // SLOT PBM-03: Kata Baku, Serapan, & Peluluhan Bunyi (PBM-03-INTI: t_min 3, soft_lock 3, exempt true)
    {
      slot_id: "PBM-03",
      topic_label: "Pemahaman Bacaan & Menulis • Kata Baku, Serapan, & Peluluhan Bunyi",
      passageHtml: "",
      inti: {
        item_id: "PBM-03-INTI",
        lapis: "INTI",
        format: "ISIAN_KATA",
        t_min: 3,
        t_soft: 65,
        t_hard: 90,
        soft_lock: 3,
        exemptRapidIfCorrect: true,
        shuffle: false,
        promptHtml:
          "<p>Perhatikan kalimat berikut!</p>" +
          "<p class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">\"Seluruh panitia daerah telah mengoordinasikan jadwal acara, mempraktikkan simulasi evakuasi, dan berupaya <strong>mensukseskan</strong> penyelenggaraan festival budaya bahari tahun ini.\"</p>" +
          "<p>Tuliskan bentuk kata baku sesuai KBBI dan kaidah peluluhan bunyi untuk menggantikan kata bercetak tebal pada kalimat di atas!</p>",
        inputPlaceholder: "Ketik 1 kata huruf kecil tanpa spasi atau tanda baca..."
      },
      down: {
        item_id: "PBM-03-DOWN",
        lapis: "DOWN",
        format: "ISIAN_KATA",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: true,
        shuffle: false,
        promptHtml:
          "<p>Perhatikan kalimat berikut!</p>" +
          "<p class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">\"Jadwal <strong>aktifitas</strong> praktikum kimia di laboratorium terpaksa ditunda karena perbaikan sistem ventilasi.\"</p>" +
          "<p>Tuliskan bentuk kata baku sesuai KBBI untuk menggantikan kata bercetak tebal tersebut!</p>",
        inputPlaceholder: "Ketik 1 kata huruf kecil tanpa spasi atau tanda baca..."
      }
    },

    // SLOT PBM-04: Kohesi, Koherensi, & Penggabungan Kalimat
    {
      slot_id: "PBM-04",
      topic_label: "Pemahaman Bacaan & Menulis • Kohesi, Koherensi, & Penggabungan Kalimat",
      passageHtml: "",
      inti: {
        item_id: "PBM-04-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 12,
        t_soft: 65,
        t_hard: 90,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Perhatikan dua kalimat berikut!</p>" +
          "<div class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5\">" +
          "<p>(1) Kapasitas pembangkit listrik tenaga surya di wilayah timur Indonesia meningkat pesat dalam tiga tahun terakhir.</p>" +
          "<p>(2) Jaringan transmisi antarpulau yang mampu menyalurkan daya listrik tersebut secara merata masih sangat terbatas.</p>" +
          "</div>" +
          "<p>Penggabungan kedua kalimat tersebut yang <strong>PALING PADU DAN BAKU</strong> sesuai kaidah konjungsi dan tanda baca EYD V adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Kapasitas pembangkit listrik tenaga surya di wilayah timur Indonesia meningkat pesat dalam tiga tahun terakhir, namun jaringan transmisi antarpulau yang mampu menyalurkan daya listrik tersebut secara merata masih sangat terbatas."
          },
          {
            id: "OPT_B",
            html: "Walaupun kapasitas pembangkit listrik tenaga surya di wilayah timur Indonesia meningkat pesat dalam tiga tahun terakhir, tetapi jaringan transmisi antarpulau yang mampu menyalurkan daya listrik tersebut secara merata masih sangat terbatas."
          },
          {
            id: "OPT_C",
            html: "Kapasitas pembangkit listrik tenaga surya di wilayah timur Indonesia meningkat pesat dalam tiga tahun terakhir, sedangkan jaringan transmisi antarpulau yang mampu menyalurkan daya listrik tersebut secara merata masih sangat terbatas."
          },
          {
            id: "OPT_D",
            html: "Kapasitas pembangkit listrik tenaga surya di wilayah timur Indonesia meningkat pesat dalam tiga tahun terakhir, melainkan jaringan transmisi antarpulau yang mampu menyalurkan daya listrik tersebut secara merata masih sangat terbatas."
          },
          {
            id: "OPT_E",
            html: "Kapasitas pembangkit listrik tenaga surya di wilayah timur Indonesia meningkat pesat dalam tiga tahun terakhir, sehingga jaringan transmisi antarpulau yang mampu menyalurkan daya listrik tersebut secara merata masih sangat terbatas."
          }
        ]
      },
      down: {
        item_id: "PBM-04-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Perhatikan paragraf rumpang berikut!</p>" +
          "<p class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">\"Harga bahan baku kedelai impor melonjak tajam selama tiga bulan terakhir. ..., sebagian perajin tahu dan tempe terpaksa menyesuaikan ukuran produknya agar biaya produksi tetap tertutupi.\"</p>" +
          "<p>Konjungsi antarkalimat yang paling tepat untuk melengkapi bagian rumpang tersebut adalah ...</p>",
        options: [
          { id: "OPT_A", html: "Meskipun demikian" },
          { id: "OPT_B", html: "Oleh karena itu" },
          { id: "OPT_C", html: "Sebaliknya" },
          { id: "OPT_D", html: "Selain itu" },
          { id: "OPT_E", html: "Akan tetapi" }
        ]
      }
    },

    // SLOT PBM-05: Gagasan Utama, Judul Tepat, & Kalimat Sumbang
    {
      slot_id: "PBM-05",
      topic_label: "Pemahaman Bacaan & Menulis • Gagasan Utama, Judul Tepat, & Kalimat Sumbang",
      passageHtml: "",
      inti: {
        item_id: "PBM-05-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 12,
        t_soft: 65,
        t_hard: 90,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Bacalah paragraf berikut dengan saksama!</p>" +
          "<div class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">" +
          "<p>(1) Perluasan kawasan terbangun yang tertutup beton konvensional menghambat peresapan air hujan ke dalam tanah dan memicu genangan di pusat kota. (2) Sebagai solusi rekayasa sipil, sejumlah kota mulai menerapkan beton berpori yang memiliki rongga mikro untuk meloloskan air hujan langsung ke lapisan tanah di bawahnya. (3) Selain mengurangi volume limpasan permukaan hingga enam puluh persen, material ini turut membantu mengisi ulang cadangan air tanah perkotaan. (4) Di berbagai negara Eropa, arsitektur bangunan beton brutalist dari abad kedua puluh kini dilestarikan sebagai objek wisata sejarah oleh pemerintah setempat. (5) Meskipun demikian, penerapan beton berpori menuntut pembersihan berkala agar rongga-rongganya tidak tersumbat oleh endapan debu dan pasir. (6) Oleh karena itu, teknologi material ini paling ideal diaplikasikan pada area parkir, trotoar, dan jalan lingkungan berbeban lalu lintas ringan hingga sedang.</p>" +
          "</div>" +
          "<p>Agar paragraf di atas menjadi padu, tindakan penyuntingan yang <strong>PALING TEPAT</strong> beserta judul yang paling mewakili gagasan utamanya adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Menghilangkan kalimat (3); judul: <em>Bahaya Limpasan Air Hujan di Pusat Kota</em>."
          },
          {
            id: "OPT_B",
            html: "Menghilangkan kalimat (4); judul: <em>Pemanfaatan Beton Berpori untuk Pengendalian Genangan Perkotaan</em>."
          },
          {
            id: "OPT_C",
            html: "Menghilangkan kalimat (5); judul: <em>Keunggulan Mutlak Beton Berpori bagi Jalan Tol</em>."
          },
          {
            id: "OPT_D",
            html: "Menghilangkan kalimat (4); judul: <em>Sejarah Perkembangan Arsitektur Beton Modern di Eropa</em>."
          },
          {
            id: "OPT_E",
            html: "Menghilangkan kalimat (6); judul: <em>Cara Membersihkan Rongga Beton Berpori dari Debu</em>."
          }
        ]
      },
      down: {
        item_id: "PBM-05-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Bacalah paragraf berikut!</p>" +
          "<p class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed\">\"Perpustakaan keliling berbasis kendaraan listrik mulai menjangkau desa-desa terpencil yang belum memiliki akses internet stabil. Di dalam mobil tersebut tersedia ratusan buku bacaan anak serta tablet luring berisi modul pelajaran sekolah. Kehadiran layanan ini membantu menumbuhkan minat baca siswa sekolah dasar tanpa bergantung pada sinyal seluler. Dengan biaya operasional yang rendah, program ini direncanakan diperluas ke sepuluh kecamatan lain tahun depan.\"</p>" +
          "<p>Gagasan utama paragraf di atas adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Semua desa terpencil di Indonesia telah terhubung jaringan internet berkecepatan tinggi."
          },
          {
            id: "OPT_B",
            html: "Perpustakaan keliling berbasis kendaraan listrik memperluas akses bacaan dan minat baca di desa terpencil."
          },
          {
            id: "OPT_C",
            html: "Harga tablet luring jauh lebih murah dibandingkan buku cetak di perpustakaan daerah."
          },
          {
            id: "OPT_D",
            html: "Siswa sekolah dasar dilarang menggunakan sinyal seluler untuk belajar di sekolah."
          },
          {
            id: "OPT_E",
            html: "Biaya perawatan kendaraan listrik lebih mahal dibandingkan kendaraan berbahan bakar minyak."
          }
        ]
      }
    }
  ]
};
// END_OF_QUESTIONS_KEBAHASAAN_VERIFIED