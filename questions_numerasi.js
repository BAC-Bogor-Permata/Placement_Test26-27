/**
 * ============================================================================
 * ROAD TO SNBT 2027 — PLACEMENT TEST ADAPTIF SNBT
 * MODUL BANK SOAL RUMPUN NUMERASI & LOGIKA (questions_numerasi.js)
 * ============================================================================
 * Cakupan : PU v2.1 (10 butir), PK v2.0 (10 butir), PM v2.1 (10 butir) = 30 butir
 * Skema   : PLACEMENT_BANK v1.1 (Kalibrasi Timer Opsi 1 PM + T_min v2.3)
 * Keamanan: STERIL — tanpa kunci_jawaban, answerHash, map_pengecoh, root_cause_tag
 * ============================================================================
 */

window.PLACEMENT_BANK = window.PLACEMENT_BANK || {};

/* ============================================================================
 * 1. SUBTES PENALARAN UMUM (PU — Revisi Final v2.1, 5 Slot = 10 Butir)
 * ============================================================================ */
window.PLACEMENT_BANK.PU = {
  code: "PU",
  name: "Penalaran Umum",
  slots: [
    // SLOT PU-01: Penalaran Deduktif & Ekuivalensi Logika
    {
      slot_id: "PU-01",
      topic_label: "Penalaran Umum • Penalaran Deduktif & Ekuivalensi",
      passageHtml: "",
      inti: {
        item_id: "PU-01-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 7,
        t_soft: 55,
        t_hard: 80,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Perhatikan informasi berikut dengan saksama!</p>" +
          "<p>Jika suatu wilayah pesisir mengalami abrasi berat, maka tanggul laut harus segera diperkuat dan penanaman mangrove wajib diperluas. Jika penanaman mangrove wajib diperluas, maka anggaran konservasi daerah harus ditambah atau kerja sama dengan lembaga riset kelautan harus dibuka. Pada tahun anggaran berjalan di Kabupaten X, anggaran konservasi daerah tidak ditambah dan kerja sama dengan lembaga riset kelautan tidak dibuka.</p>" +
          "<p>Simpulan yang <strong>PASTI BENAR</strong> berdasarkan informasi di atas adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Wilayah pesisir Kabupaten X tidak mengalami abrasi berat, tetapi tanggul laut di sana pasti tidak perlu segera diperkuat."
          },
          {
            id: "OPT_B",
            html: "Wilayah pesisir Kabupaten X tidak mengalami abrasi berat dan penanaman mangrove di sana tidak wajib diperluas."
          },
          {
            id: "OPT_C",
            html: "Tanggul laut di Kabupaten X tidak segera diperkuat, padahal wilayah pesisirnya mengalami abrasi berat."
          },
          {
            id: "OPT_D",
            html: "Jika tanggul laut di Kabupaten X segera diperkuat, maka anggaran konservasi daerah pasti akan ditambah tahun depan."
          },
          {
            id: "OPT_E",
            html: "Kabupaten X belum membutuhkan penanaman mangrove karena belum memiliki lembaga riset kelautan."
          }
        ]
      },
      down: {
        item_id: "PU-01-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Perhatikan pernyataan berikut!</p>" +
          "<p class=\"p-3.5 rounded-xl bg-slate-50 border border-slate-200 italic\">\"Jika suhu ruang penyimpanan vaksin melebihi $8^{\\circ}\\text{C}$, maka alarm peringatan otomatis berbunyi.\"</p>" +
          "<p>Manakah pernyataan berikut yang <strong>ekuivalen secara logika</strong> dengan pernyataan di atas?</p>",
        options: [
          {
            id: "OPT_A",
            html: "Jika suhu ruang penyimpanan vaksin tidak melebihi $8^{\\circ}\\text{C}$, maka alarm peringatan otomatis tidak berbunyi."
          },
          {
            id: "OPT_B",
            html: "Jika alarm peringatan otomatis berbunyi, maka suhu ruang penyimpanan vaksin pasti melebihi $8^{\\circ}\\text{C}$."
          },
          {
            id: "OPT_C",
            html: "Jika alarm peringatan otomatis tidak berbunyi, maka suhu ruang penyimpanan vaksin tidak melebihi $8^{\\circ}\\text{C}$."
          },
          {
            id: "OPT_D",
            html: "Suhu ruang penyimpanan vaksin melebihi $8^{\\circ}\\text{C}$ dan alarm peringatan otomatis tidak berbunyi."
          },
          {
            id: "OPT_E",
            html: "Alarm peringatan otomatis hanya berbunyi ketika pintu ruang penyimpanan vaksin sedang dibuka."
          }
        ]
      }
    },

    // SLOT PU-02: Silogisme Kategorial & Kuantor
    {
      slot_id: "PU-02",
      topic_label: "Penalaran Umum • Silogisme Kategorial & Kuantor",
      passageHtml: "",
      inti: {
        item_id: "PU-02-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 7,
        t_soft: 55,
        t_hard: 80,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Perhatikan tiga premis berikut!</p>" +
          "<ul class=\"list-disc pl-5 space-y-1.5 my-3\">" +
          "<li>Semua karya riset yang didanai hibah internasional wajib dimuat pada jurnal terindeks global.</li>" +
          "<li>Tidak ada karya riset yang dimuat pada jurnal terindeks global yang bebas dari proses tinjauan sejawat (<em>peer review</em>).</li>" +
          "<li>Sebagian karya riset dari laboratorium bioteknologi didanai hibah internasional.</li>" +
          "</ul>" +
          "<p>Simpulan yang <strong>PASTI BENAR</strong> berdasarkan ketiga premis di atas adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Semua karya riset dari laboratorium bioteknologi wajib melalui proses tinjauan sejawat (<em>peer review</em>)."
          },
          {
            id: "OPT_B",
            html: "Sebagian karya riset dari laboratorium bioteknologi tidak perlu melalui proses tinjauan sejawat (<em>peer review</em>)."
          },
          {
            id: "OPT_C",
            html: "Sebagian karya riset dari laboratorium bioteknologi wajib melalui proses tinjauan sejawat (<em>peer review</em>)."
          },
          {
            id: "OPT_D",
            html: "Semua karya riset yang melalui proses tinjauan sejawat (<em>peer review</em>) pasti didanai hibah internasional."
          },
          {
            id: "OPT_E",
            html: "Tidak ada karya riset dari laboratorium bioteknologi yang dapat dimuat pada jurnal terindeks global."
          }
        ]
      },
      down: {
        item_id: "PU-02-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Semua anggota tim ekspedisi kutub wajib lulus uji ketahanan suhu ekstrem. Sebagian fotografer dokumenter adalah anggota tim ekspedisi kutub.</p>" +
          "<p>Simpulan yang <strong>PASTI BENAR</strong> berdasarkan kedua premis di atas adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Semua fotografer dokumenter wajib lulus uji ketahanan suhu ekstrem."
          },
          {
            id: "OPT_B",
            html: "Sebagian fotografer dokumenter wajib lulus uji ketahanan suhu ekstrem."
          },
          {
            id: "OPT_C",
            html: "Sebagian fotografer dokumenter tidak lulus uji ketahanan suhu ekstrem."
          },
          {
            id: "OPT_D",
            html: "Semua orang yang lulus uji ketahanan suhu ekstrem adalah fotografer dokumenter."
          },
          {
            id: "OPT_E",
            html: "Tidak ada fotografer dokumenter yang menjadi anggota tim ekspedisi kutub."
          }
        ]
      }
    },

    // SLOT PU-03: Penalaran Induktif — Penguatan & Pelemahan Argumen
    {
      slot_id: "PU-03",
      topic_label: "Penalaran Umum • Penguatan & Pelemahan Argumen",
      passageHtml: "",
      inti: {
        item_id: "PU-03-INTI",
        lapis: "INTI",
        format: "PGK_TABEL",
        t_min: 12,
        t_soft: 75,
        t_hard: 105,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Seorang ahli gizi klinis mengklaim bahwa program sarapan tinggi protein di kantin perusahaan merupakan penyebab utama turunnya angka kesalahan kerja karyawan pabrik sebesar $28\\%$ dalam enam bulan terakhir, karena asupan protein menjaga kestabilan kadar gula darah dan fokus karyawan hingga menjelang siang.</p>" +
          "<p>Tentukan apakah setiap temuan berikut <strong>MEMPERKUAT</strong> atau <strong>MEMPERLEMAH</strong> argumen ahli gizi tersebut!</p>",
        colLabels: ["Memperkuat", "Memperlemah"],
        colCodes: ["K", "L"],
        rows: [
          {
            id: "R1",
            html: "Pengukuran medis berkala menunjukkan karyawan yang mengikuti program sarapan kantin memiliki fluktuasi kadar gula darah yang jauh lebih stabil pada pukul 09.00–12.00 dibandingkan sebelum program dimulai."
          },
          {
            id: "R2",
            html: "Tepat sebulan sebelum program sarapan diluncurkan, manajemen pabrik mengganti seluruh mesin produksi lama dengan sistem otomasi sensor yang langsung mencegah kesalahan perakitan secara otomatis."
          },
          {
            id: "R3",
            html: "Audit internal menemukan bahwa penurunan angka kesalahan kerja sebesar $28\\%$ ternyata hanya terjadi pada <em>shift</em> malam, padahal program sarapan tinggi protein tersebut hanya disediakan bagi karyawan <em>shift</em> pagi."
          },
          {
            id: "R4",
            html: "Di pabrik cabang lain milik perusahaan yang sama dengan mesin dan beban kerja identik tetapi belum menerapkan program sarapan tinggi protein, angka kesalahan kerja tetap stagnan sepanjang enam bulan tersebut."
          }
        ]
      },
      down: {
        item_id: "PU-03-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Kepala pengelola taman kota menyatakan bahwa pemasangan lampu taman bertenaga surya di sepanjang jalur lari telah meningkatkan jumlah warga yang berolahraga malam hari di taman tersebut sebesar $40\\%$.</p>" +
          "<p>Manakah temuan berikut yang paling <strong>MEMPERLEMAH</strong> pernyataan kepala pengelola taman tersebut?</p>",
        options: [
          {
            id: "OPT_A",
            html: "Lampu taman bertenaga surya tersebut berhasil menghemat tagihan listrik daerah hingga $35\\%$ per bulan."
          },
          {
            id: "OPT_B",
            html: "Jumlah warga yang berolahraga malam hari di tiga taman lain yang belum memasang lampu surya ternyata juga naik $40\\%$ sejak suhu siang hari di kota tersebut melonjak ekstrem."
          },
          {
            id: "OPT_C",
            html: "Sebagian besar warga menyukai desain tiang lampu bertenaga surya karena dinilai modern dan ramah lingkungan."
          },
          {
            id: "OPT_D",
            html: "Sebelum lampu bertenaga surya dipasang, jalur lari di taman tersebut kerap gelap setelah pukul 18.30."
          },
          {
            id: "OPT_E",
            html: "Lampu taman bertenaga surya tersebut diatur menyala otomatis ketika cahaya matahari mulai meredup."
          }
        ]
      }
    },

    // SLOT PU-04 (Revisi QC v2.1): Penalaran Kuantitatif — Pecahan & Persentase Sisa
    {
      slot_id: "PU-04",
      topic_label: "Penalaran Umum • Aritmetika & Proporsi (Pecahan & Persentase)",
      passageHtml: "",
      inti: {
        item_id: "PU-04-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 7,
        t_soft: 55,
        t_hard: 80,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Dalam sebuah gudang logistik terdapat sejumlah paket bantuan sembako. Pada hari pertama, sebanyak $\\frac{1}{3}$ dari seluruh paket disalurkan ke Kecamatan A. Pada hari kedua, sebanyak $25\\%$ dari sisa paket disalurkan ke Kecamatan B.</p>" +
          "<p>Jika setelah hari kedua masih tersisa $150$ paket di dalam gudang, berapakah banyak paket yang disalurkan pada hari pertama?</p>",
        options: [
          { id: "OPT_A", html: "50 paket" },
          { id: "OPT_B", html: "100 paket" },
          { id: "OPT_C", html: "120 paket" },
          { id: "OPT_D", html: "200 paket" },
          { id: "OPT_E", html: "300 paket" }
        ]
      },
      down: {
        item_id: "PU-04-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Dari seluruh peserta suatu pelatihan, sebanyak $40\\%$ telah menyelesaikan modul pertama. Jika banyak peserta yang belum menyelesaikan modul pertama adalah $90$ orang, berapakah banyak peserta yang sudah menyelesaikan modul pertama?</p>",
        options: [
          { id: "OPT_A", html: "36 orang" },
          { id: "OPT_B", html: "54 orang" },
          { id: "OPT_C", html: "60 orang" },
          { id: "OPT_D", html: "130 orang" },
          { id: "OPT_E", html: "150 orang" }
        ]
      }
    },

    // SLOT PU-05: Penalaran Kuantitatif Sederhana — Pola Bilangan & Proporsi
    {
      slot_id: "PU-05",
      topic_label: "Penalaran Umum • Pola Bilangan & Proporsi",
      passageHtml: "",
      inti: {
        item_id: "PU-05-INTI",
        lapis: "INTI",
        format: "ISIAN_ANGKA",
        t_min: 7,
        t_soft: 55,
        t_hard: 80,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: false,
        promptHtml:
          "<p>Sebuah komunitas literasi mencatat banyak buku donasi yang terkumpul setiap minggu mengikuti pola pertambahan teratur pada selisih mingguannya. Banyak buku yang terkumpul pada minggu ke-1 hingga minggu ke-4 berturut-turut adalah $12$, $16$, $24$, dan $36$ buku.</p>" +
          "<p>Jika sebanyak $25\\%$ dari buku yang terkumpul khusus pada minggu ke-6 langsung disalurkan ke taman baca desa, berapakah banyak buku yang disalurkan ke taman baca desa pada minggu ke-6 tersebut?</p>",
        inputPlaceholder: "Ketik bilangan bulat tanpa spasi atau satuan..."
      },
      down: {
        item_id: "PU-05-DOWN",
        lapis: "DOWN",
        format: "ISIAN_ANGKA",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: true,
        shuffle: false,
        promptHtml:
          "<p>Perhatikan barisan bilangan berikut:</p>" +
          "<p class=\"text-center font-semibold text-base my-2\">$$7,\\ 10,\\ 15,\\ 22,\\ 31,\\ x$$</p>" +
          "<p>Nilai $x$ yang paling tepat untuk melengkapi pola barisan tersebut adalah ...</p>",
        inputPlaceholder: "Ketik bilangan bulat tanpa spasi atau satuan..."
      }
    }
  ]
};

/* ============================================================================
 * 2. SUBTES PENGETAHUAN KUANTITATIF (PK — Revisi Final v2.0, 5 Slot = 10 Butir)
 * ============================================================================ */
window.PLACEMENT_BANK.PK = {
  code: "PK",
  name: "Pengetahuan Kuantitatif",
  slots: [
    // SLOT PK-01: Aljabar & Fungsi
    {
      slot_id: "PK-01",
      topic_label: "Pengetahuan Kuantitatif • Aljabar & Fungsi",
      passageHtml: "",
      inti: {
        item_id: "PK-01-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 8,
        t_soft: 65,
        t_hard: 90,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Diketahui fungsi $f(x-2) = 3x + 1$ dan $g(x) = x^2 - 2x + 4$. Hasil kali semua bilangan real $a$ yang memenuhi $(f \\circ g)(a) = 25$ adalah ...</p>",
        options: [
          { id: "OPT_A", html: "$-6$" },
          { id: "OPT_B", html: "$-4$" },
          { id: "OPT_C", html: "$-2$" },
          { id: "OPT_D", html: "$2$" },
          { id: "OPT_E", html: "$4$" }
        ]
      },
      down: {
        item_id: "PK-01-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Diketahui fungsi $f$ memenuhi $f(x-2) = 3x + 1$. Nilai dari $f(4)$ adalah ...</p>",
        options: [
          { id: "OPT_A", html: "$7$" },
          { id: "OPT_B", html: "$11$" },
          { id: "OPT_C", html: "$13$" },
          { id: "OPT_D", html: "$19$" },
          { id: "OPT_E", html: "$21$" }
        ]
      }
    },

    // SLOT PK-02: Geometri Bidang & Koordinat Kartesius
    {
      slot_id: "PK-02",
      topic_label: "Pengetahuan Kuantitatif • Geometri Bidang & Koordinat",
      passageHtml: "",
      inti: {
        item_id: "PK-02-INTI",
        lapis: "INTI",
        format: "PGK_TABEL",
        t_min: 12,
        t_soft: 80,
        t_hard: 120,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Pada bidang koordinat Kartesius, diketahui segitiga $ABC$ dengan titik sudut $A(1, 2)$, $B(7, 2)$, dan $C(1, 10)$. Titik $D$ merupakan titik tengah sisi $BC$, dan titik $E$ terletak pada sisi $AC$ sedemikian sehingga $DE$ sejajar dengan $AB$.</p>" +
          "<p>Tentukan apakah setiap pernyataan berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        rows: [
          {
            id: "R1",
            html: "Panjang sisi $BC$ adalah $10$ satuan."
          },
          {
            id: "R2",
            html: "Luas segitiga $CDE$ sama dengan setengah dari luas segitiga $ABC$."
          },
          {
            id: "R3",
            html: "Gradien garis yang melalui titik $B$ dan $C$ adalah $\\frac{4}{3}$."
          },
          {
            id: "R4",
            html: "Titik $D$ merupakan pusat lingkaran yang melalui titik $A$, $B$, dan $C$."
          }
        ]
      },
      down: {
        item_id: "PK-02-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Segitiga $PQR$ siku-siku di $P$ dengan panjang $PQ = 6\\text{ cm}$ dan $PR = 8\\text{ cm}$. Titik $S$ adalah titik tengah sisi $PR$, sedangkan titik $T$ adalah titik tengah sisi $QR$. Luas segitiga $RST$ adalah ... $\\text{cm}^2$</p>",
        options: [
          { id: "OPT_A", html: "$6$" },
          { id: "OPT_B", html: "$8$" },
          { id: "OPT_C", html: "$10$" },
          { id: "OPT_D", html: "$12$" },
          { id: "OPT_E", html: "$24$" }
        ]
      }
    },

    // SLOT PK-03: Teori Bilangan & Keterbagian
    {
      slot_id: "PK-03",
      topic_label: "Pengetahuan Kuantitatif • Teori Bilangan & Keterbagian",
      passageHtml: "",
      inti: {
        item_id: "PK-03-INTI",
        lapis: "INTI",
        format: "ISIAN_ANGKA",
        t_min: 8,
        t_soft: 65,
        t_hard: 90,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: false,
        promptHtml:
          "<p>Diketahui bilangan empat angka $\\overline{6a5b}$ habis dibagi $36$, dengan $a$ dan $b$ masing-masing menyatakan satu digit angka ($0$ sampai $9$). Nilai dari $a + b$ adalah ...</p>",
        inputPlaceholder: "Ketik bilangan bulat tanpa spasi atau satuan..."
      },
      down: {
        item_id: "PK-03-DOWN",
        lapis: "DOWN",
        format: "ISIAN_ANGKA",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: true,
        shuffle: false,
        promptHtml:
          "<p>Bilangan tiga angka $\\overline{4a7}$ habis dibagi $9$. Nilai digit $a$ yang memenuhi adalah ...</p>",
        inputPlaceholder: "Ketik bilangan bulat tanpa spasi atau satuan..."
      }
    },

    // SLOT PK-04 (Revisi QC v2.0): Statistika & Optimasi Data (PG_PQ_4 LOCKED)
    {
      slot_id: "PK-04",
      topic_label: "Pengetahuan Kuantitatif • Statistika & Optimasi Data",
      passageHtml: "",
      inti: {
        item_id: "PK-04-INTI",
        lapis: "INTI",
        format: "PG_PQ_4",
        t_min: 8,
        t_soft: 65,
        t_hard: 90,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: false,
        promptHtml:
          "<p>Diketahui empat bilangan bulat positif memiliki rata-rata $7$ dan jangkauan (<em>range</em>) $6$.</p>" +
          "<p>Manakah hubungan yang benar antara kuantitas $P$ dan $Q$ berikut berdasarkan informasi yang diberikan?</p>" +
          "<div class=\"my-4 overflow-x-auto\">" +
          "<table class=\"w-full max-w-md mx-auto border-collapse rounded-xl overflow-hidden border border-slate-300 text-center\">" +
          "<thead><tr class=\"bg-slate-100 text-slate-800 font-bold\">" +
          "<th class=\"py-2.5 px-4 border border-slate-300 w-1/2\">$P$</th>" +
          "<th class=\"py-2.5 px-4 border border-slate-300 w-1/2\">$Q$</th>" +
          "</tr></thead>" +
          "<tbody><tr class=\"bg-white text-slate-900\">" +
          "<td class=\"py-3 px-4 border border-slate-300 align-middle\">Nilai maksimum yang mungkin dari bilangan terbesar</td>" +
          "<td class=\"py-3 px-4 border border-slate-300 align-middle font-bold text-base\">$12$</td>" +
          "</tr></tbody></table></div>",
        options: [
          { id: "OPT_A", html: "$P &gt; Q$" },
          { id: "OPT_B", html: "$Q &gt; P$" },
          { id: "OPT_C", html: "$P = Q$" },
          { id: "OPT_D", html: "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas." }
        ]
      },
      down: {
        item_id: "PK-04-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Empat bilangan bulat terurut dari yang terkecil ke terbesar adalah $a,\\ 5,\\ b,\\ 11$. Jika median dan rata-rata keempat bilangan tersebut sama-sama bernilai $7$, maka jangkauan (<em>range</em>) data tersebut adalah ...</p>",
        options: [
          { id: "OPT_A", html: "$3$" },
          { id: "OPT_B", html: "$6$" },
          { id: "OPT_C", html: "$8$" },
          { id: "OPT_D", html: "$9$" },
          { id: "OPT_E", html: "$11$" }
        ]
      }
    },

    // SLOT PK-05: Pertidaksamaan & Bilangan Real (PG_KD_5 LOCKED)
    {
      slot_id: "PK-05",
      topic_label: "Pengetahuan Kuantitatif • Pertidaksamaan & Bilangan Real",
      passageHtml: "",
      inti: {
        item_id: "PK-05-INTI",
        lapis: "INTI",
        format: "PG_KD_5",
        t_min: 12,
        t_soft: 80,
        t_hard: 120,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: false,
        promptHtml:
          "<p>Diketahui $x$ dan $y$ adalah bilangan real tak nol. Apakah $x &gt; y$?</p>" +
          "<p>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.</p>" +
          "<div class=\"my-3 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2\">" +
          "<div><strong>(1)</strong> &nbsp; $x^2 &gt; y^2$</div>" +
          "<div><strong>(2)</strong> &nbsp; $\\frac{1}{x} &lt; \\frac{1}{y}$</div>" +
          "</div>",
        options: [
          {
            id: "OPT_A",
            html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup."
          },
          {
            id: "OPT_B",
            html: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup."
          },
          {
            id: "OPT_C",
            html: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup."
          },
          {
            id: "OPT_D",
            html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup."
          },
          {
            id: "OPT_E",
            html: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan."
          }
        ]
      },
      down: {
        item_id: "PK-05-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Diketahui $x$ adalah bilangan real yang memenuhi $-2x + 5 &gt; 11$. Manakah pernyataan berikut yang <strong>PASTI benar</strong>?</p>",
        options: [
          { id: "OPT_A", html: "$x &gt; -3$" },
          { id: "OPT_B", html: "$x &gt; 3$" },
          { id: "OPT_C", html: "$x^2 &lt; 9$" },
          { id: "OPT_D", html: "$x^2 &gt; 9$" },
          { id: "OPT_E", html: "$\\frac{1}{x} &gt; 0$" }
        ]
      }
    }
  ]
};

/* ============================================================================
 * 3. SUBTES PENALARAN MATEMATIKA (PM — Revisi Final v2.1, 5 Slot = 10 Butir)
 * ============================================================================ */
window.PLACEMENT_BANK.PM = {
  code: "PM",
  name: "Penalaran Matematika",
  slots: [
    // SLOT PM-01: Pemodelan Aljabar, Fungsi, & Optimasi Laba
    {
      slot_id: "PM-01",
      topic_label: "Penalaran Matematika • Pemodelan Fungsi & Optimasi Laba",
      passageHtml: "",
      inti: {
        item_id: "PM-01-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 15,
        t_soft: 135,
        t_hard: 180,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Panitia penyelenggara pertunjukan teater di sebuah gedung berkapasitas $150$ kursi menetapkan harga dasar tiket sebesar Rp100.000,00 per orang. Berdasarkan survei penonton, pada harga dasar tersebut diperkirakan terjual tepat $120$ tiket. Setiap kenaikan harga tiket sebesar Rp10.000,00 akan mengurangi jumlah pembeli tiket sebanyak $6$ orang.</p>" +
          "<p>Untuk menyelenggarakan acara tersebut, panitia menanggung biaya tetap (sewa gedung dan tata panggung) sebesar Rp4.000.000,00 ditambah biaya variabel (konsumsi dan cenderamata) sebesar Rp20.000,00 untuk setiap penonton yang hadir.</p>" +
          "<p>Berapakah keuntungan bersih maksimum yang dapat diperoleh panitia dari pertunjukan teater tersebut?</p>",
        options: [
          { id: "OPT_A", html: "Rp5.600.000,00" },
          { id: "OPT_B", html: "Rp7.700.000,00" },
          { id: "OPT_C", html: "Rp7.760.000,00" },
          { id: "OPT_D", html: "Rp8.000.000,00" },
          { id: "OPT_E", html: "Rp9.500.000,00" }
        ]
      },
      down: {
        item_id: "PM-01-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 75,
        t_hard: 75,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Sebuah sanggar seni memproduksi suvenir kerajinan tangan. Keuntungan bersih harian (dalam ribuan rupiah) dari penjualan $x$ unit suvenir dimodelkan oleh fungsi kuadrat:</p>" +
          "<p class=\"text-center my-2\">$$L(x) = -2x^2 + 80x - 300$$</p>" +
          "<p>Keuntungan bersih maksimum yang dapat diperoleh sanggar seni tersebut dalam sehari adalah ...</p>",
        options: [
          { id: "OPT_A", html: "Rp20.000,00" },
          { id: "OPT_B", html: "Rp300.000,00" },
          { id: "OPT_C", html: "Rp500.000,00" },
          { id: "OPT_D", html: "Rp800.000,00" },
          { id: "OPT_E", html: "Rp1.100.000,00" }
        ]
      }
    },

    // SLOT PM-02: Depresiasi Eksponensial & Cicilan Bunga Tunggal
    {
      slot_id: "PM-02",
      topic_label: "Penalaran Matematika • Depresiasi Eksponensial & Bunga Tunggal",
      passageHtml: "",
      inti: {
        item_id: "PM-02-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 15,
        t_soft: 135,
        t_hard: 180,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Sebuah koperasi tani membeli mesin pengering gabah seharga Rp50.000.000,00. Setiap tahun, nilai jual mesin tersebut menyusut sebesar $20\\%$ dari nilai pada tahun sebelumnya.</p>" +
          "<p>Tepat pada akhir tahun ke-2, koperasi menjual mesin lama tersebut dan menggunakan seluruh hasil penjualannya sebagai uang muka untuk membeli mesin generasi baru seharga Rp56.000.000,00. Kekurangan pembayarannya dilunasi melalui skema pinjaman dengan bunga tunggal $12\\%$ per tahun yang dicicil sama besar setiap bulan selama $10$ bulan.</p>" +
          "<p>Berapakah besar cicilan yang harus dibayar koperasi setiap bulan?</p>",
        options: [
          { id: "OPT_A", html: "Rp1.760.000,00" },
          { id: "OPT_B", html: "Rp2.400.000,00" },
          { id: "OPT_C", html: "Rp2.640.000,00" },
          { id: "OPT_D", html: "Rp2.688.000,00" },
          { id: "OPT_E", html: "Rp2.860.000,00" }
        ]
      },
      down: {
        item_id: "PM-02-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 75,
        t_hard: 75,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Sebuah sepeda motor dibeli dengan harga Rp25.000.000,00. Setiap tahun, nilai jual sepeda motor tersebut menyusut sebesar $20\\%$ dari nilai tahun sebelumnya. Nilai jual sepeda motor tersebut tepat setelah $2$ tahun adalah ...</p>",
        options: [
          { id: "OPT_A", html: "Rp15.000.000,00" },
          { id: "OPT_B", html: "Rp16.000.000,00" },
          { id: "OPT_C", html: "Rp18.000.000,00" },
          { id: "OPT_D", html: "Rp20.000.000,00" },
          { id: "OPT_E", html: "Rp21.000.000,00" }
        ]
      }
    },

    // SLOT PM-03: Geometri Ruang Gabungan & Pythagoras (PM-03-INTI exempt = false)
    {
      slot_id: "PM-03",
      topic_label: "Penalaran Matematika • Geometri Ruang Gabungan & Pythagoras",
      passageHtml: "",
      inti: {
        item_id: "PM-03-INTI",
        lapis: "INTI",
        format: "ISIAN_ANGKA",
        t_min: 15,
        t_soft: 135,
        t_hard: 180,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: false,
        promptHtml:
          "<p>Sebuah tenda posko bencana memiliki bentuk gabungan balok di bagian bawah dan atap berbentuk prisma segitiga sama kaki di bagian atas (tanpa sekat di antara keduanya). Dimensi tenda tersebut adalah:</p>" +
          "<ul class=\"list-disc pl-5 space-y-1 my-2.5\">" +
          "<li>Alas tenda berbentuk persegi panjang berukuran panjang $10\\text{ m}$ dan lebar $8\\text{ m}$.</li>" +
          "<li>Tinggi dinding vertikal (bagian balok) adalah $2\\text{ m}$.</li>" +
          "<li>Tinggi puncak atap diukur dari permukaan tanah adalah $5\\text{ m}$.</li>" +
          "</ul>" +
          "<p>Seluruh bagian luar tenda akan ditutup menggunakan kain terpal, meliputi keempat sisi dinding tegak, kedua bidang segitiga di depan dan belakang atap, serta kedua bidang miring atap. Bagian lantai tidak menggunakan terpal, dan pada dinding depan terdapat satu celah pintu masuk berbentuk persegi panjang berukuran $2\\text{ m} \\times 2\\text{ m}$ yang dibiarkan terbuka.</p>" +
          "<p>Berapakah luas total kain terpal minimal yang dibutuhkan (dalam $\\text{m}^2$)?</p>",
        inputPlaceholder: "Ketik bilangan bulat tanpa spasi atau satuan..."
      },
      down: {
        item_id: "PM-03-DOWN",
        lapis: "DOWN",
        format: "ISIAN_ANGKA",
        t_min: 3,
        t_soft: 75,
        t_hard: 75,
        soft_lock: 3,
        exemptRapidIfCorrect: true,
        shuffle: false,
        promptHtml:
          "<p>Sebuah tangga sepanjang $10\\text{ m}$ disandarkan pada dinding rumah yang tegak lurus terhadap tanah datar sehingga jarak ujung bawah tangga ke kaki dinding adalah $6\\text{ m}$. Ruang segitiga siku-siku tepat di bawah tangga (yang dibatasi dinding, tanah, dan tangga) akan ditutup satu lembar panel kayu.</p>" +
          "<p>Berapakah luas panel kayu yang dibutuhkan (dalam $\\text{m}^2$)?</p>",
        inputPlaceholder: "Ketik bilangan bulat tanpa spasi atau satuan..."
      }
    },

    // SLOT PM-04 (Revisi QC v2.1): Statistika Kontekstual & Interpretasi Tabel
    {
      slot_id: "PM-04",
      topic_label: "Penalaran Matematika • Statistika Kontekstual & Interpretasi Tabel",
      passageHtml: "",
      inti: {
        item_id: "PM-04-INTI",
        lapis: "INTI",
        format: "PGK_TABEL",
        t_min: 15,
        t_soft: 155,
        t_hard: 210,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Sebuah rumah sakit mencatat waktu tunggu layanan poli rawat jalan (dibulatkan ke kelipatan $5$ menit terdekat) dari $40$ pasien pada sesi pagi sebagaimana disajikan pada tabel berikut.</p>" +
          "<div class=\"my-4 overflow-x-auto\">" +
          "<table class=\"w-full max-w-md mx-auto border-collapse rounded-xl overflow-hidden border border-slate-300 text-center text-sm\">" +
          "<thead><tr class=\"bg-slate-100 text-slate-800 font-bold\">" +
          "<th class=\"py-2.5 px-4 border border-slate-300\">Waktu Tunggu (menit)</th>" +
          "<th class=\"py-2.5 px-4 border border-slate-300\">Banyak Pasien (orang)</th>" +
          "</tr></thead>" +
          "<tbody class=\"bg-white text-slate-800 divide-y divide-slate-200\">" +
          "<tr><td class=\"py-2 px-4 border border-slate-300 font-semibold\">10</td><td class=\"py-2 px-4 border border-slate-300\">6</td></tr>" +
          "<tr><td class=\"py-2 px-4 border border-slate-300 font-semibold\">15</td><td class=\"py-2 px-4 border border-slate-300\">8</td></tr>" +
          "<tr><td class=\"py-2 px-4 border border-slate-300 font-semibold\">20</td><td class=\"py-2 px-4 border border-slate-300\">10</td></tr>" +
          "<tr><td class=\"py-2 px-4 border border-slate-300 font-semibold\">25</td><td class=\"py-2 px-4 border border-slate-300\">12</td></tr>" +
          "<tr><td class=\"py-2 px-4 border border-slate-300 font-semibold\">30</td><td class=\"py-2 px-4 border border-slate-300\">4</td></tr>" +
          "</tbody></table></div>" +
          "<p>Tentukan apakah setiap pernyataan berikut <strong>BENAR</strong> atau <strong>SALAH</strong> berdasarkan data tabel di atas!</p>",
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        rows: [
          {
            id: "R1",
            html: "Rata-rata waktu tunggu seluruh $40$ pasien pada sesi pagi tersebut sama dengan nilai mediannya, yakni $20$ menit."
          },
          {
            id: "R2",
            html: "Lebih dari separuh pasien sesi pagi tersebut harus menunggu lebih dari $20$ menit."
          },
          {
            id: "R3",
            html: "Apabila datang $10$ pasien tambahan di akhir sesi pagi dengan rata-rata waktu tunggu $15$ menit, maka rata-rata waktu tunggu seluruh $50$ pasien turun menjadi $19$ menit."
          },
          {
            id: "R4",
            html: "Modus waktu tunggu pasien sesi pagi adalah $20$ menit karena terletak tepat di tengah rentang waktu tunggu."
          }
        ]
      },
      down: {
        item_id: "PM-04-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 75,
        t_hard: 75,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Tabel berikut menyajikan hasil nilai kuis matematika dari $20$ siswa di sebuah kelas:</p>" +
          "<div class=\"my-4 overflow-x-auto\">" +
          "<table class=\"w-full max-w-lg mx-auto border-collapse rounded-xl overflow-hidden border border-slate-300 text-center text-sm\">" +
          "<tbody>" +
          "<tr class=\"bg-slate-100 text-slate-800 font-bold\">" +
          "<th class=\"py-2.5 px-3 border border-slate-300 text-left\">Nilai Kuis</th>" +
          "<td class=\"py-2.5 px-3 border border-slate-300\">60</td>" +
          "<td class=\"py-2.5 px-3 border border-slate-300\">70</td>" +
          "<td class=\"py-2.5 px-3 border border-slate-300\">80</td>" +
          "<td class=\"py-2.5 px-3 border border-slate-300\">90</td>" +
          "</tr>" +
          "<tr class=\"bg-white text-slate-800\">" +
          "<th class=\"py-2.5 px-3 border border-slate-300 text-left font-bold bg-slate-50\">Banyak Siswa</th>" +
          "<td class=\"py-2.5 px-3 border border-slate-300\">2</td>" +
          "<td class=\"py-2.5 px-3 border border-slate-300\">3</td>" +
          "<td class=\"py-2.5 px-3 border border-slate-300\">6</td>" +
          "<td class=\"py-2.5 px-3 border border-slate-300\">9</td>" +
          "</tr>" +
          "</tbody></table></div>" +
          "<p>Seorang siswa dinyatakan <strong>bebas remedial</strong> apabila nilainya di atas rata-rata kelas. Berapa persen siswa di kelas tersebut yang bebas remedial?</p>",
        options: [
          { id: "OPT_A", html: "$30\\%$" },
          { id: "OPT_B", html: "$45\\%$" },
          { id: "OPT_C", html: "$55\\%$" },
          { id: "OPT_D", html: "$75\\%$" },
          { id: "OPT_E", html: "$81\\%$" }
        ]
      }
    },

    // SLOT PM-05: Peluang & Kombinatorika Inspeksi Mutu
    {
      slot_id: "PM-05",
      topic_label: "Penalaran Matematika • Peluang & Kombinatorika Terapan",
      passageHtml: "",
      inti: {
        item_id: "PM-05-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 15,
        t_soft: 135,
        t_hard: 180,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Sebuah kotak pengiriman dari pabrik berisi $10$ unit sensor elektronik yang terdiri atas $7$ unit berfungsi normal dan $3$ unit cacat. Petugas kendali mutu mengambil $3$ unit sensor sekaligus secara acak untuk diuji.</p>" +
          "<p>Sebuah kotak dinyatakan <strong>LOLOS INSPEKSI</strong> apabila di antara $3$ unit sensor yang terambil tersebut paling banyak terdapat $1$ unit yang cacat. Berapakah peluang kotak pengiriman tersebut lolos inspeksi?</p>",
        options: [
          { id: "OPT_A", html: "$\\frac{11}{60}$" },
          { id: "OPT_B", html: "$\\frac{7}{24}$" },
          { id: "OPT_C", html: "$\\frac{21}{40}$" },
          { id: "OPT_D", html: "$\\frac{49}{60}$" },
          { id: "OPT_E", html: "$\\frac{7}{10}$" }
        ]
      },
      down: {
        item_id: "PM-05-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 75,
        t_hard: 75,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Sebuah kantong berisi $6$ bola lampu menyala normal dan $4$ bola lampu putus. Jika diambil $2$ bola lampu sekaligus secara acak, berapakah peluang kedua bola lampu yang terambil menyala normal?</p>",
        options: [
          { id: "OPT_A", html: "$\\frac{2}{15}$" },
          { id: "OPT_B", html: "$\\frac{1}{3}$" },
          { id: "OPT_C", html: "$\\frac{9}{25}$" },
          { id: "OPT_D", html: "$\\frac{8}{15}$" },
          { id: "OPT_E", html: "$\\frac{3}{5}$" }
        ]
      }
    }
  ]
};
// END_OF_QUESTIONS_NUMERASI_VERIFIED