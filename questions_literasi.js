/**
 * ============================================================================
 * ROAD TO SNBT 2027 — PLACEMENT TEST ADAPTIF SNBT
 * MODUL BANK SOAL RUMPUN LITERASI (questions_literasi.js)
 * ============================================================================
 * Cakupan : LBI v2.0 (10 butir), LBE v2.1 (10 butir) = 20 butir
 * Skema   : PLACEMENT_BANK v1.1 (Persistent Split-Screen + Kalibrasi v2.3)
 * Keamanan: STERIL — tanpa kunci_jawaban, answerHash, map_pengecoh, root_cause_tag
 * ============================================================================
 */

window.PLACEMENT_BANK = window.PLACEMENT_BANK || {};

/* ============================================================================
 * 1. SUBTES LITERASI BAHASA INDONESIA (LBI — Revisi Final v2.0, 10 Butir)
 * ============================================================================ */
window.PLACEMENT_BANK.LBI = {
  code: "LBI",
  name: "Literasi Bahasa Indonesia",
  slots: [
    // SLOT LBI-01: Evaluasi Informasi Eksplisit & Verifikasi Fakta (PGK_MULTI_2)
    {
      slot_id: "LBI-01",
      topic_label: "Literasi Bahasa Indonesia • Evaluasi Informasi Eksplisit & Verifikasi Fakta",
      passageHtml:
        "<p>Baterai litium-ion pada kendaraan listrik rata-rata mencapai akhir masa pakai otomotif setelah 8 hingga 10 tahun, yakni ketika kapasitas penyimpanannya turun di bawah 70 sampai 80 persen dari kondisi awal. Alih-alih langsung dihancurkan sebagai limbah, baterai tersebut umumnya masih cukup layak dimanfaatkan ulang sebagai sistem penyimpanan energi stasioner (<em>second-life battery</em>) untuk menampung listrik panel surya di gedung atau kawasan perdesaan selama 5 hingga 7 tahun tambahan.</p>" +
        "<p>Setelah masa pakai kedua berakhir, pemrosesan daur ulang melalui metode hidrometalurgi mampu mengekstraksi kembali hingga 95 persen logam berharga seperti nikel, kobalt, dan litium dengan jejak emisi karbon sekitar 40 persen lebih rendah dibandingkan penambangan primer. Namun, di Indonesia, pembangunan ekosistem daur ulang baterai masih terkendala oleh belum tersedianya standar pengumpulan baterai bekas berskala nasional, tingginya biaya logistik pengangkutan limbah bahan berbahaya dan beracun (B3) antarpulau, serta terbatasnya kapasitas fasilitas pemurnian domestik.</p>",
      inti: {
        item_id: "LBI-01-INTI",
        lapis: "INTI",
        format: "PGK_MULTI_2",
        t_min: 15,
        t_soft: 100,
        t_hard: 135,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Pilihlah <strong>DUA</strong> pernyataan berikut yang <strong>SESUAI</strong> dengan isi wacana di samping!</p>",
        options: [
          {
            id: "P1",
            html: "Baterai kendaraan listrik yang kapasitas penyimpanannya turun di bawah 70 persen tidak dapat dimanfaatkan lagi untuk keperluan apa pun dan wajib langsung dilebur."
          },
          {
            id: "P2",
            html: "Daur ulang baterai menggunakan metode hidrometalurgi menghasilkan emisi karbon yang lebih rendah dibandingkan penambangan primer untuk memperoleh logam bernilai tinggi."
          },
          {
            id: "P3",
            html: "Seluruh material penyusun baterai kendaraan listrik dapat diekstraksi kembali sebesar 100 persen melalui proses hidrometalurgi tanpa menyisakan residu."
          },
          {
            id: "P4",
            html: "Penguatan ekosistem daur ulang baterai di Indonesia masih menghadapi kendala standar pengumpulan nasional, biaya logistik limbah B3 antarpulau, dan kapasitas fasilitas domestik."
          },
          {
            id: "P5",
            html: "Pemanfaatan baterai sebagai penyimpan energi panel surya dilakukan terlebih dahulu selama 5–7 tahun sebelum baterai tersebut dipasang pada kendaraan listrik."
          }
        ]
      },
      down: {
        item_id: "LBI-01-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 50,
        t_hard: 50,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Berdasarkan wacana di samping, setelah kapasitasnya tidak lagi optimal untuk kendaraan listrik, baterai litium-ion masih dapat dimanfaatkan ulang sebagai ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Bahan baku langsung untuk menggantikan seluruh proses penambangan nikel primer."
          },
          {
            id: "OPT_B",
            html: "Sumber bahan bakar cair pengganti bensin pada kendaraan niaga antarpulau."
          },
          {
            id: "OPT_C",
            html: "Sistem penyimpanan energi stasioner bagi panel surya selama 5 hingga 7 tahun tambahan."
          },
          {
            id: "OPT_D",
            html: "Alat pengukur emisi karbon otomatis pada pabrik pemurnian logam domestik."
          },
          {
            id: "OPT_E",
            html: "Limbah B3 yang wajib langsung dibuang ke tempat pembuangan akhir tanpa pemrosesan."
          }
        ]
      }
    },

    // SLOT LBI-02 (Revisi MT v2.0): Inferensi Mendalam
    {
      slot_id: "LBI-02",
      topic_label: "Literasi Bahasa Indonesia • Inferensi Mendalam",
      passageHtml:
        "<p>Lahan gambut tropis di Indonesia menyimpan cadangan karbon bawah tanah per hektare jauh lebih besar dibandingkan hutan hujan daratan mineral. Namun, ketika kanal-kanal drainase digali untuk mengeringkan lahan gambut demi pembukaan perkebunan skala besar, lapisan bahan organik yang semula terendam air menjadi terpapar oksigen, mengalami dekomposisi cepat, dan sangat mudah terbakar pada musim kemarau.</p>" +
        "<p>Untuk memulihkan kondisi tersebut, pemerintah dan berbagai lembaga menjalankan program pembasahan kembali (<em>rewetting</em>) melalui pembangunan sekat kanal yang terbukti efektif menaikkan muka air tanah serta menekan risiko kebakaran secara signifikan. Meski demikian, laporan evaluasi lapangan di sejumlah provinsi menunjukkan bahwa hampir separuh sekat kanal di wilayah konsesi dan desa mengalami kerusakan atau sengaja dibuka kembali oleh warga dalam dua tahun pertama. Fenomena ini berkaitan erat dengan terganggunya jalur perahu pengangkut hasil kebun serta belum berkembangnya komoditas bernilai ekonomi tinggi yang adaptif terhadap lahan gambut basah (paludikultur).</p>",
      inti: {
        item_id: "LBI-02-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 15,
        t_soft: 80,
        t_hard: 105,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Berdasarkan keseluruhan wacana di samping, simpulan tersirat yang <strong>PALING LOGIS</strong> mengenai syarat keberhasilan restorasi lahan gambut dalam jangka panjang adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Pembangunan sekat kanal secara fisik sebaiknya dihentikan sepenuhnya karena terbukti gagal menaikkan muka air tanah gambut."
          },
          {
            id: "OPT_B",
            html: "Pemulihan lahan gambut tidak cukup hanya mengandalkan pembangunan fisik sekat kanal, melainkan harus diiringi solusi akses logistik warga serta pengembangan komoditas ekonomi berbasis lahan basah."
          },
          {
            id: "OPT_C",
            html: "Masyarakat desa di sekitar lahan gambut tidak memiliki kesadaran sama sekali terhadap dampak buruk kabut asap kebakaran lahan."
          },
          {
            id: "OPT_D",
            html: "Pelestarian hutan hujan daratan mineral tidak lagi mendesak karena cadangan karbonnya lebih rendah dibandingkan lahan gambut tropis."
          },
          {
            id: "OPT_E",
            html: "Penggalian kanal drainase baru merupakan satu-satunya langkah yang dapat menjamin ketahanan ekonomi warga di wilayah gambut."
          }
        ]
      },
      down: {
        item_id: "LBI-02-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 50,
        t_hard: 50,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Berdasarkan paragraf pertama wacana di samping, mengapa pengeringan lahan gambut melalui penggalian kanal drainase memicu tingginya risiko kebakaran pada musim kemarau?</p>",
        options: [
          {
            id: "OPT_A",
            html: "Kanal drainase menyebabkan permukaan air tanah naik terlalu tinggi hingga merusak akar tanaman."
          },
          {
            id: "OPT_B",
            html: "Lahan gambut yang kering otomatis berubah menjadi hutan hujan daratan mineral."
          },
          {
            id: "OPT_C",
            html: "Pembangunan sekat kanal membuat suhu udara di sekitar perkebunan meningkat drastis."
          },
          {
            id: "OPT_D",
            html: "Lapisan bahan organik gambut yang semula terendam air menjadi terpapar oksigen dan cepat terdekomposisi sehingga mudah terbakar."
          },
          {
            id: "OPT_E",
            html: "Perahu pengangkut hasil kebun tidak lagi dapat melintasi kanal ketika air surut."
          }
        ]
      }
    },

    // SLOT LBI-03: Sikap Penulis & Tujuan Komunikatif
    {
      slot_id: "LBI-03",
      topic_label: "Literasi Bahasa Indonesia • Sikap Penulis & Tujuan Komunikatif",
      passageHtml:
        "<p>Dalam dua tahun terakhir, konsumen di berbagai pasar ritel kerap menjumpai fenomena penyusutan kemasan (<em>shrinkflation</em>): harga jual satu bungkus makanan ringan, sabun cair, atau minyak goreng tampak tetap sama, padahal berat bersih atau volumenya diam-diam dipangkas sebesar 10 hingga 20 persen. Dari sudut pandang produsen, strategi ini kerap dipilih untuk meredam lonjakan biaya bahan baku tanpa memicu penolakan psikologis pembeli akibat kenaikan harga nominal di rak belanja.</p>" +
        "<p>Meskipun praktik tersebut secara hukum tidak melanggar aturan selama berat bersih terbaru tetap dicantumkan pada label kemasan, cara penyajian yang mempertahankan bentuk serta ukuran wadah lama cenderung mengaburkan persepsi konsumen saat berbelanja cepat. Oleh karena itu, otoritas perlindungan konsumen perlu mewajibkan pencantuman label pemberitahuan perubahan isi atau perbandingan harga per satuan berat (<em>unit pricing</em>) secara jelas di rak ritel agar masyarakat dapat mengambil keputusan belanja secara transparan.</p>",
      inti: {
        item_id: "LBI-03-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 15,
        t_soft: 80,
        t_hard: 105,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Sikap penulis dan tujuan komunikatif utama dari keseluruhan wacana di samping adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Menuduh produsen melakukan tindak pidana berat dan menuntut penutupan pabrik yang mengurangi berat bersih produk."
          },
          {
            id: "OPT_B",
            html: "Mendukung penuh praktik <em>shrinkflation</em> karena dinilai membantu masyarakat terhindar dari kenaikan harga barang kebutuhan pokok."
          },
          {
            id: "OPT_C",
            html: "Bersikap kritis secara proporsional terhadap kurangnya transparansi praktik <em>shrinkflation</em> sekaligus mendorong kewajiban informasi harga per satuan berat bagi konsumen."
          },
          {
            id: "OPT_D",
            html: "Bersikap sepenuhnya netral dan semata-mata menjelaskan asal-usul istilah <em>shrinkflation</em> tanpa memberikan rekomendasi kebijakan apa pun."
          },
          {
            id: "OPT_E",
            html: "Mengimbau masyarakat agar berhenti membeli makanan ringan, sabun cair, dan minyak goreng di seluruh pasar ritel modern."
          }
        ]
      },
      down: {
        item_id: "LBI-03-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 50,
        t_hard: 50,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Berdasarkan paragraf pertama wacana di samping, alasan utama produsen kerap memilih strategi <em>shrinkflation</em> dibandingkan langsung menaikkan harga jual adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Meredam lonjakan biaya bahan baku tanpa memicu penolakan psikologis pembeli akibat kenaikan harga nominal di rak."
          },
          {
            id: "OPT_B",
            html: "Mematuhi aturan otoritas perlindungan konsumen yang mewajibkan pemangkasan berat produk hingga 20 persen."
          },
          {
            id: "OPT_C",
            html: "Memudahkan konsumen membandingkan harga per satuan berat secara langsung saat berbelanja cepat."
          },
          {
            id: "OPT_D",
            html: "Mengurangi ukuran dan bentuk wadah kemasan lama agar lebih hemat ruang di gudang."
          },
          {
            id: "OPT_E",
            html: "Menghindari kewajiban mencantumkan angka berat bersih terbaru pada label kemasan produk."
          }
        ]
      }
    },

    // SLOT LBI-04: Sintesis Hubungan Antar-Teks (Paired Texts — PGK_TABEL)
    {
      slot_id: "LBI-04",
      topic_label: "Literasi Bahasa Indonesia • Sintesis Hubungan Antar-Teks (Paired Texts)",
      passageHtml:
        "<div class=\"space-y-4\">" +
        "<div class=\"p-4 rounded-xl bg-blue-50/70 border border-blue-200\">" +
        "<div class=\"text-xs font-extrabold uppercase tracking-wider text-blue-800 mb-1.5\">Teks A</div>" +
        "<p>Uji coba penerapan empat hari kerja seminggu dengan gaji tetap (model 100-80-100: 100% gaji, 80% jam kerja, dan 100% target keluaran) pada 61 perusahaan jasa keuangan dan teknologi di Inggris selama enam bulan menunjukkan hasil menjanjikan. Sebanyak 71 persen karyawan melaporkan penurunan tingkat kelelahan kerja (<em>burnout</em>), angka pengunduran diri turun 57 persen, dan pendapatan rata-rata perusahaan tetap tumbuh tipis sebesar 1,4 persen. Temuan ini menunjukkan bahwa pemangkasan rapat tidak produktif serta pemanfaatan perangkat kerja digital memungkinkan tim menyelesaikan target lebih efisien tanpa mengorbankan kualitas layanan.</p>" +
        "</div>" +
        "<div class=\"p-4 rounded-xl bg-amber-50/70 border border-amber-200\">" +
        "<div class=\"text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-1.5\">Teks B</div>" +
        "<p>Antusiasme terhadap wacana empat hari kerja seminggu tidak boleh mengabaikan perbedaan struktur antarsektor industri. Pada sektor manufaktur berproses kontinu, rumah sakit, transportasi publik, dan ritel harian yang mengandalkan kehadiran fisik operasional penuh, pemangkasan jam kerja per karyawan sebesar 20 persen tanpa menurunkan upah justru memaksa perusahaan merekrut tenaga kerja tambahan untuk menutup celah jadwal gilir (<em>shift</em>). Tanpa subsidi atau lompatan otomatisasi yang mahal, kebijakan seragam empat hari kerja berisiko menggerus daya saing perusahaan padat karya dan memicu lonjakan biaya layanan publik.</p>" +
        "</div>" +
        "</div>",
      inti: {
        item_id: "LBI-04-INTI",
        lapis: "INTI",
        format: "PGK_TABEL",
        t_min: 15,
        t_soft: 100,
        t_hard: 135,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Tentukan apakah setiap pernyataan sintesis mengenai hubungan <strong>Teks A</strong> dan <strong>Teks B</strong> di samping berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        rows: [
          {
            id: "R1",
            html: "Baik Teks A maupun Teks B sama-sama menyimpulkan bahwa kebijakan empat hari kerja dapat langsung diterapkan secara seragam pada seluruh sektor industri tanpa menambah biaya operasional."
          },
          {
            id: "R2",
            html: "Teks B tidak menyangkal keberhasilan uji coba pada sektor jasa dan teknologi di Teks A, melainkan mengingatkan keterbatasan penerapan model tersebut pada sektor operasional fisik dan padat karya."
          },
          {
            id: "R3",
            html: "Berdasarkan Teks A, kemampuan perusahaan menjaga pertumbuhan pendapatan saat jam kerja dipangkas didukung oleh efisiensi proses kerja seperti pengurangan rapat tidak produktif dan pemanfaatan perangkat digital."
          },
          {
            id: "R4",
            html: "Teks A dan Teks B sama-sama menyoroti bahwa pengurangan hari kerja menyebabkan lonjakan angka pengunduran diri karyawan hingga 57 persen."
          }
        ]
      },
      down: {
        item_id: "LBI-04-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 50,
        t_hard: 50,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Berdasarkan <strong>Teks B</strong>, tantangan utama apabila kebijakan empat hari kerja seminggu dengan gaji tetap diterapkan pada sektor rumah sakit dan manufaktur berproses kontinu adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Karyawan mengalami peningkatan kelelahan kerja hingga 71 persen akibat beban rapat digital."
          },
          {
            id: "OPT_B",
            html: "Perusahaan terpaksa merekrut tenaga kerja tambahan untuk menutup celah jadwal gilir sehingga biaya operasional meningkat."
          },
          {
            id: "OPT_C",
            html: "Seluruh layanan publik diwajibkan tutup selama tiga hari penuh setiap akhir pekan."
          },
          {
            id: "OPT_D",
            html: "Perusahaan jasa keuangan dan teknologi dilarang menggunakan perangkat kerja digital."
          },
          {
            id: "OPT_E",
            html: "Pendapatan rata-rata perusahaan manufaktur otomatis meningkat 1,4 persen tanpa perlu otomatisasi."
          }
        ]
      }
    },

    // SLOT LBI-05: Evaluasi Data Tabel dalam Wacana
    {
      slot_id: "LBI-05",
      topic_label: "Literasi Bahasa Indonesia • Evaluasi Data Tabel dalam Wacana",
      passageHtml:
        "<p>Sekitar 85 persen distribusi barang antarkota di Pulau Jawa saat ini masih bertumpu pada angkutan jalan raya menggunakan truk bermuatan berat. Dominasi tersebut kerap memicu kemacetan koridor pantai utara, mempercepat kerusakan permukaan jalan, serta menyumbang emisi gas rumah kaca yang tinggi. Pemerintah mendorong pergeseran moda (<em>modal shift</em>) menuju kereta api barang dan kapal feri jarak jauh (<em>short-sea shipping</em>), tetapi pelaku usaha logistik tetap mempertimbangkan ketepatan jadwal, kecepatan kirim, kemudahan akses langsung ke gudang (<em>door-to-door</em>), serta biaya total pengiriman.</p>" +
        "<div class=\"mt-4\">" +
        "<div class=\"text-xs font-bold text-slate-700 mb-2\">Tabel Perbandingan Kinerja Tiga Moda Logistik Koridor Jakarta–Surabaya ($\\approx 780\\text{ km}$)</div>" +
        "<div class=\"overflow-x-auto rounded-xl border border-slate-300\">" +
        "<table class=\"w-full border-collapse text-xs sm:text-sm text-left\">" +
        "<thead><tr class=\"bg-slate-100 text-slate-800 font-bold\">" +
        "<th class=\"py-2 px-3 border border-slate-300\">Moda Logistik</th>" +
        "<th class=\"py-2 px-3 border border-slate-300 text-center\">Biaya (Rp/ton-km)</th>" +
        "<th class=\"py-2 px-3 border border-slate-300 text-center\">Emisi (g $\\text{CO}_2$/ton-km)</th>" +
        "<th class=\"py-2 px-3 border border-slate-300 text-center\">Waktu Tempuh</th>" +
        "<th class=\"py-2 px-3 border border-slate-300 text-center\">Ketepatan Jadwal</th>" +
        "<th class=\"py-2 px-3 border border-slate-300\">Akses <em>Door-to-Door</em></th>" +
        "</tr></thead>" +
        "<tbody class=\"bg-white divide-y divide-slate-200\">" +
        "<tr><td class=\"py-2 px-3 border border-slate-300 font-semibold\">Truk Kontainer (Tol)</td><td class=\"py-2 px-3 border border-slate-300 text-center\">850</td><td class=\"py-2 px-3 border border-slate-300 text-center\">92</td><td class=\"py-2 px-3 border border-slate-300 text-center\">16–22 jam</td><td class=\"py-2 px-3 border border-slate-300 text-center\">74%</td><td class=\"py-2 px-3 border border-slate-300\">Langsung ke gudang</td></tr>" +
        "<tr><td class=\"py-2 px-3 border border-slate-300 font-semibold\">Kereta Api Barang</td><td class=\"py-2 px-3 border border-slate-300 text-center\">620</td><td class=\"py-2 px-3 border border-slate-300 text-center\">28</td><td class=\"py-2 px-3 border border-slate-300 text-center\">12–14 jam</td><td class=\"py-2 px-3 border border-slate-300 text-center\">93%</td><td class=\"py-2 px-3 border border-slate-300\">Perlu angkutan lanjutan</td></tr>" +
        "<tr><td class=\"py-2 px-3 border border-slate-300 font-semibold\">Kapal Ro-Ro (<em>Short-Sea</em>)</td><td class=\"py-2 px-3 border border-slate-300 text-center\">480</td><td class=\"py-2 px-3 border border-slate-300 text-center\">35</td><td class=\"py-2 px-3 border border-slate-300 text-center\">26–32 jam</td><td class=\"py-2 px-3 border border-slate-300 text-center\">81%</td><td class=\"py-2 px-3 border border-slate-300\">Perlu angkutan lanjutan</td></tr>" +
        "</tbody></table></div></div>",
      inti: {
        item_id: "LBI-05-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 15,
        t_soft: 80,
        t_hard: 105,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Sebuah perusahaan manufaktur ingin mengirimkan komponen elektronik bernilai tinggi dari Jakarta ke Surabaya dengan prioritas utama <strong>waktu tempuh tercepat</strong>, <strong>ketepatan jadwal tertinggi</strong>, dan <strong>emisi karbon terendah</strong>, serta telah menyiapkan armada pengumpan (<em>feeder</em>) sendiri dari titik bongkar ke gudang tujuan.</p>" +
          "<p>Berdasarkan penggabungan informasi pada wacana dan tabel di samping, evaluasi pilihan moda yang <strong>PALING TEPAT</strong> adalah ...</p>",
        options: [
          {
            id: "OPT_A",
            html: "Kapal Ro-Ro merupakan pilihan terbaik karena biaya per ton-km dan emisi karbonnya paling rendah di antara seluruh moda."
          },
          {
            id: "OPT_B",
            html: "Kereta api barang merupakan pilihan paling optimal karena unggul sekaligus pada kecepatan tempuh (12–14 jam), ketepatan jadwal (93%), dan emisi terendah ($28\\text{ g CO}_2/\\text{ton-km}$), sementara kebutuhan angkutan lanjutan telah diantisipasi perusahaan."
          },
          {
            id: "OPT_C",
            html: "Truk kontainer tetap wajib dipilih karena memiliki waktu tempuh tercepat dan tingkat ketepatan jadwal lebih tinggi dibandingkan kereta api barang."
          },
          {
            id: "OPT_D",
            html: "Kereta api barang tidak layak dipilih karena biayanya lebih mahal dibandingkan truk kontainer dan waktu tempuhnya lebih lama daripada kapal Ro-Ro."
          },
          {
            id: "OPT_E",
            html: "Truk kontainer merupakan moda paling efisien untuk semua indikator karena menguasai 85 persen distribusi barang antarkota di Pulau Jawa."
          }
        ]
      },
      down: {
        item_id: "LBI-05-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 50,
        t_hard: 50,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Berdasarkan tabel di samping, moda logistik yang menawarkan biaya pengiriman paling murah per ton-km sekaligus memiliki waktu tempuh paling lama adalah ...</p>",
        options: [
          { id: "OPT_A", html: "Truk Kontainer (Tol)" },
          { id: "OPT_B", html: "Kereta Api Barang" },
          { id: "OPT_C", html: "Kapal Ro-Ro (<em>Short-Sea</em>)" },
          { id: "OPT_D", html: "Truk Kontainer dan Kereta Api Barang secara bersamaan" },
          { id: "OPT_E", html: "Kereta Api Barang dan Kapal Ro-Ro dengan durasi yang sama" }
        ]
      }
    }
  ]
};

/* ============================================================================
 * 2. SUBTES LITERASI BAHASA INGGRIS (LBE — Revisi Final v2.1, 10 Butir)
 * ============================================================================ */
window.PLACEMENT_BANK.LBE = {
  code: "LBE",
  name: "Literasi Bahasa Inggris",
  slots: [
    // SLOT LBE-01: Author's Primary Purpose & Main Idea
    {
      slot_id: "LBE-01",
      topic_label: "Literasi Bahasa Inggris • Author's Purpose & Main Idea",
      passageHtml:
        "<p>Streaming platforms and online bookstores often promote their recommendation algorithms as helpful tools that connect users with hidden creative works. In theory, computer programs that study millions of listening and reading histories should introduce audiences to fresh music, films, and books beyond popular bestsellers. Many users welcome this feature because it saves time and removes the effort of searching through huge digital catalogs.</p>" +
        "<p>However, long-term studies of user behavior show a very different result. Because commercial platforms design their algorithms to keep people clicking and prevent them from leaving the app, these systems strongly favor familiar genres, predictable styles, and well-known series. When a user finishes one popular romance novel or pop song, the platform quickly offers nearly identical titles rather than recommending something surprising or unfamiliar. As a result, smaller creators who produce unusual or experimental work rarely appear on the main screen of most users.</p>" +
        "<p>Over time, this cycle creates a narrow taste bubble for audiences and places quiet pressure on independent artists. Many new musicians and writers feel forced to follow algorithm-friendly habits—such as writing shorter song openings or using familiar story patterns—just to stay visible online. Listeners may still feel satisfied in the short run, yet their range of cultural experiences becomes smaller without them noticing. Although recommendation tools clearly make entertainment more convenient, treating easy personalization as true cultural variety ignores how business goals slowly limit what people choose to explore and create.</p>",
      inti: {
        item_id: "LBE-01-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 15,
        t_soft: 85,
        t_hard: 115,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>What is the author's primary purpose in writing the passage?</p>",
        options: [
          {
            id: "OPT_A",
            html: "To praise streaming platforms for giving independent artists equal visibility alongside major bestsellers."
          },
          {
            id: "OPT_B",
            html: "To explain how profit-focused recommendation algorithms can narrow audience taste and creative variety despite promises of discovery."
          },
          {
            id: "OPT_C",
            html: "To demand a strict government ban on all recommendation software used by music apps and online bookstores."
          },
          {
            id: "OPT_D",
            html: "To provide a technical guide showing software engineers how to build faster digital music catalogs."
          },
          {
            id: "OPT_E",
            html: "To prove that popular bestsellers and well-known series are always better in quality than independent works."
          }
        ]
      },
      down: {
        item_id: "LBE-01-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>What is the main idea of the passage?</p>",
        options: [
          {
            id: "OPT_A",
            html: "Independent musicians prefer writing longer song openings to attract audiences on streaming apps."
          },
          {
            id: "OPT_B",
            html: "Online bookstores have completely replaced traditional libraries because digital catalogs are easier to search."
          },
          {
            id: "OPT_C",
            html: "Although recommendation algorithms offer convenience, their focus on keeping users engaged tends to limit cultural variety and creative freedom."
          },
          {
            id: "OPT_D",
            html: "Commercial platforms refuse to study user listening histories because the technology is still too expensive."
          },
          {
            id: "OPT_E",
            html: "Most users stop using streaming apps immediately after finishing a popular romance novel or pop song."
          }
        ]
      }
    },

    // SLOT LBE-02: Detailed Info & Paraphrase Verification (PGK_TABEL Correct/Incorrect)
    {
      slot_id: "LBE-02",
      topic_label: "Literasi Bahasa Inggris • Detailed Info & Paraphrase Verification",
      passageHtml:
        "<p>Centuries before electric air conditioning was invented, builders in hot, dry regions of Persia created tall, chimney-like towers called <em>badgirs</em>, or windcatchers, to cool homes naturally. Rising above the roofs of houses, these brick towers catch passing winds and guide the moving air down into shaded living rooms. When builders combined windcatchers with underground water channels called <em>qanats</em>, the cool water helped the air lose even more heat. Together, these two traditional systems could lower indoor temperatures by as much as 10 to 12 degrees Celsius compared with the desert heat outside.</p>" +
        "<p>Remarkably, a traditional <em>badgir</em> still works even on hot, windless afternoons. When there is no breeze outside, the tower reverses its air flow. Sunlight warms the brick walls of the tower, heating the air inside the shaft. Because warm air rises naturally, hot indoor air is pulled upward and escapes through the top openings, while cooler air from shaded courtyards flows into the rooms below.</p>" +
        "<p>Today, sustainable architects are studying this passive cooling design to reduce energy use in modern public buildings, such as museums, schools, and community centers. Many updated versions add automatic vents connected to humidity and temperature sensors so the building can adjust airflow throughout the day. However, adding windcatchers to existing glass skyscrapers in crowded cities remains impractical because tall office towers lack the extra structural space needed for wide air shafts.</p>",
      inti: {
        item_id: "LBE-02-INTI",
        lapis: "INTI",
        format: "PGK_TABEL",
        t_min: 15,
        t_soft: 105,
        t_hard: 140,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Determine whether each statement below is <strong>CORRECT</strong> or <strong>INCORRECT</strong> based on the passage!</p>",
        colLabels: ["Correct", "Incorrect"],
        colCodes: ["C", "I"],
        rows: [
          {
            id: "R1",
            html: "Traditional <em>badgirs</em> completely stop cooling a house whenever outdoor winds stop blowing in the afternoon."
          },
          {
            id: "R2",
            html: "Pairing windcatchers with underground water channels could reduce indoor temperatures by up to $10\\text{--}12^{\\circ}\\text{C}$ relative to desert air outside."
          },
          {
            id: "R3",
            html: "Modern architects have combined passive windcatcher designs with sensor-controlled vents, yet installing them in existing glass skyscrapers faces space limits."
          },
          {
            id: "R4",
            html: "Historical Persian <em>badgirs</em> relied on electric motors and rooftop wind turbines to produce cold air."
          }
        ]
      },
      down: {
        item_id: "LBE-02-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>According to the passage, how does a traditional <em>badgir</em> cool a house on a hot, windless afternoon?</p>",
        options: [
          {
            id: "OPT_A",
            html: "It closes its top openings completely so that no air enters or leaves the building."
          },
          {
            id: "OPT_B",
            html: "It turns on hidden electric fans connected to underground water channels."
          },
          {
            id: "OPT_C",
            html: "Sunlight warms the brick walls of the tower, causing hot indoor air to rise and escape at the top while pulling cooler air from shaded courtyards."
          },
          {
            id: "OPT_D",
            html: "It pushes desert sand down the air shaft to absorb extra heat from the rooms."
          },
          {
            id: "OPT_E",
            html: "It stops operating until cool nighttime winds return above the roof."
          }
        ]
      }
    },

    // SLOT LBE-03 (Revisi v2.1): Focused Inference (Icy Moons)
    {
      slot_id: "LBE-03",
      topic_label: "Literasi Bahasa Inggris • Focused Inference & Specific Information",
      passageHtml:
        "<p>Until the late 1970s, marine scientists widely believed that sunlight was the basic energy source behind almost every complex ecosystem on Earth. Plants on land and algae near the ocean surface use sunlight to make food through photosynthesis, so most researchers assumed that the deep, dark ocean floor could only support tiny, scattered populations of scavengers feeding on scraps sinking from above.</p>" +
        "<p>That long-held belief changed dramatically in 1977 when the deep-sea research submarine <em>Alvin</em> explored volcanic cracks along the Gal&aacute;pagos Rift, more than 2,500 meters below the ocean surface. In complete darkness and under crushing water pressure, the crew discovered rich communities of giant tube worms, blind shrimp, and clams living around hot mineral springs known as hydrothermal vents. Instead of depending on sunlight, tiny microbes living near these vents use chemical energy from hydrogen sulfide gas released by volcanic openings to produce nutrients—a process called chemosynthesis. These microbes then serve as the food base for larger deep-sea animals.</p>" +
        "<p>This discovery did far more than update marine biology textbooks; it also reshaped how researchers search for life beyond Earth. Today, space scientists treat Earth's deep-sea hydrothermal vents as key models when planning robotic missions to icy moons orbiting distant planets, such as Europa around Jupiter and Enceladus around Saturn. Although these frozen moons receive very little warmth from the Sun, scientists believe they hold deep liquid oceans hidden beneath thick shells of ice, where internal heat could drive similar chemical reactions.</p>",
      inti: {
        item_id: "LBE-03-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 15,
        t_soft: 85,
        t_hard: 115,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>What can be most reasonably inferred from the passage about the search for life on icy moons such as Europa and Enceladus?</p>",
        options: [
          {
            id: "OPT_A",
            html: "Scientists expect to find green plants growing on the frozen surfaces of Europa and Enceladus using weak sunlight."
          },
          {
            id: "OPT_B",
            html: "Scientists no longer assume that direct sunlight is necessary for an alien ocean to potentially support living organisms."
          },
          {
            id: "OPT_C",
            html: "Robotic spacecraft have already landed on Europa and confirmed living colonies of giant tube worms beneath its ice."
          },
          {
            id: "OPT_D",
            html: "Space agencies have stopped studying Earth's oceans because Europa and Enceladus are much easier to explore."
          },
          {
            id: "OPT_E",
            html: "Hydrothermal vents can only form on Europa and Enceladus if hydrogen sulfide is transported there from the Gal&aacute;pagos Rift."
          }
        ]
      },
      down: {
        item_id: "LBE-03-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>According to the passage, how do tiny microbes near deep-sea hydrothermal vents produce nutrients without sunlight?</p>",
        options: [
          {
            id: "OPT_A",
            html: "By using chemical energy from hydrogen sulfide gas released by volcanic openings through chemosynthesis."
          },
          {
            id: "OPT_B",
            html: "By absorbing frozen oxygen trapped inside thick shells of ice on the seabed."
          },
          {
            id: "OPT_C",
            html: "By swimming upward 2,500 meters to the ocean surface each afternoon."
          },
          {
            id: "OPT_D",
            html: "By collecting solar heat radiated directly from the research submarine <em>Alvin</em>."
          },
          {
            id: "OPT_E",
            html: "By taking chlorophyll directly from giant tube worms and blind shrimp."
          }
        ]
      }
    },

    // SLOT LBE-04: Pronoun & Phrase Reference
    {
      slot_id: "LBE-04",
      topic_label: "Literasi Bahasa Inggris • Pronoun & Phrase Reference",
      passageHtml:
        "<p>Using turn-by-turn GPS navigation apps has clearly made daily travel less stressful, especially when drivers and walkers visit unfamiliar cities. Instead of stopping to read paper maps or asking strangers for directions, people can reach almost any destination by following simple voice instructions on a phone screen. Yet brain researchers warn that depending heavily on digital directions every day comes with a hidden cost for human memory.</p>" +
        "<p>In several spatial-memory experiments, researchers compared two groups of volunteers exploring a new neighborhood. One group followed automated voice directions on a GPS app, while the other group studied street maps and planned routes on their own. Brain scans later showed that the GPS users had noticeably weaker activity in the hippocampus—a key brain region that builds internal mental maps. Scientists call this habit \"cognitive offloading\": handing over demanding mental tasks to external devices frees up working memory in the short term, but <strong>it</strong> can gradually weaken the brain's navigation skills when those skills are rarely used.</p>" +
        "<p>Because mental maps help people stay alert and oriented in unfamiliar places, psychologists advise travelers not to give up independent navigation completely. If travelers occasionally explore familiar routes without audio prompts or check a neighborhood map before leaving home, <strong>they</strong> can keep their spatial memory active while still using GPS as a reliable backup tool during longer or more complex trips.</p>",
      inti: {
        item_id: "LBE-04-INTI",
        lapis: "INTI",
        format: "PG_5",
        t_min: 15,
        t_soft: 85,
        t_hard: 115,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>In the second paragraph, what does the bolded pronoun <strong>\"it\"</strong> refer to?</p>",
        options: [
          { id: "OPT_A", html: "working memory" },
          { id: "OPT_B", html: "handing over demanding mental tasks to external devices" },
          { id: "OPT_C", html: "the hippocampus" },
          { id: "OPT_D", html: "a new neighborhood" },
          { id: "OPT_E", html: "a GPS app" }
        ]
      },
      down: {
        item_id: "LBE-04-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>In the third paragraph, what does the bolded pronoun <strong>\"they\"</strong> refer to?</p>",
        options: [
          { id: "OPT_A", html: "psychologists" },
          { id: "OPT_B", html: "familiar routes" },
          { id: "OPT_C", html: "travelers" },
          { id: "OPT_D", html: "audio prompts" },
          { id: "OPT_E", html: "mental maps" }
        ]
      }
    },

    // SLOT LBE-05: Forum Thread Evaluation (1 OP + 5 Commenters — PGK_MULTI_2)
    {
      slot_id: "LBE-05",
      topic_label: "Literasi Bahasa Inggris • Forum Thread Evaluation & Stance Matching",
      passageHtml:
        "<div class=\"space-y-3\">" +
        "<div class=\"p-4 rounded-xl bg-blue-50/80 border-l-4 border-blue-600 border border-blue-200\">" +
        "<div class=\"flex items-center justify-between mb-1\">" +
        "<span class=\"font-extrabold text-sm text-blue-950\">Prof. Elena Vance</span>" +
        "<span class=\"text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-600 text-white\">Original Post</span>" +
        "</div>" +
        "<p class=\"text-sm text-slate-800\">\"Generative AI tools are everywhere now, and too many university students rely on them to write essays. Writing is how students learn to organize ideas and think clearly. I believe universities should ban AI tools in introductory writing classes and return to supervised, handwritten exams.\"</p>" +
        "</div>" +
        "<div class=\"p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs\">" +
        "<div class=\"font-bold text-xs text-slate-900 mb-1\">Marcus Chen</div>" +
        "<p class=\"text-sm text-slate-700\">\"Banning AI completely is unrealistic and unfair. AI-detection software makes frequent mistakes and often flags non-native English writers wrongly. Instead of handwritten exams, lecturers should redesign assignments to include oral presentations and clear drafts showing how students edited AI suggestions.\"</p>" +
        "</div>" +
        "<div class=\"p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs\">" +
        "<div class=\"font-bold text-xs text-slate-900 mb-1\">Dr. Priya Nair</div>" +
        "<p class=\"text-sm text-slate-700\">\"When first-year students let chatbots draft their essays, they skip the vital practice of building logical arguments. Keeping early writing assignments completely AI-free and handwritten in class is the best way to protect core reasoning skills.\"</p>" +
        "</div>" +
        "<div class=\"p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs\">" +
        "<div class=\"font-bold text-xs text-slate-900 mb-1\">Liam O'Connor</div>" +
        "<p class=\"text-sm text-slate-700\">\"Honestly, last semester my laptop battery died during a library study session, and the campus repair desk took four days to fix it. Universities really need to invest more money in faster student tech support.\"</p>" +
        "</div>" +
        "<div class=\"p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs\">" +
        "<div class=\"font-bold text-xs text-slate-900 mb-1\">Sofia Alvarez</div>" +
        "<p class=\"text-sm text-slate-700\">\"In my experience teaching freshmen, students who work without AI during their first year develop much stronger independent thinking. Supervised paper essays remain the most reliable way to check what a student truly understands.\"</p>" +
        "</div>" +
        "<div class=\"p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs\">" +
        "<div class=\"font-bold text-xs text-slate-900 mb-1\">Daniel Park</div>" +
        "<p class=\"text-sm text-slate-700\">\"Graduates will use digital assistants in almost every modern workplace, so returning to pen-and-paper tests fails to prepare them for real jobs. Teaching students to verify AI outputs critically is far more useful than prohibiting them.\"</p>" +
        "</div>" +
        "</div>",
      inti: {
        item_id: "LBE-05-INTI",
        lapis: "INTI",
        format: "PGK_MULTI_2",
        t_min: 15,
        t_soft: 105,
        t_hard: 140,
        soft_lock: 5,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>Choose <strong>TWO</strong> commenters in the discussion beside whose statements <strong>SUPPORT</strong> Prof. Elena Vance's proposal!</p>",
        options: [
          { id: "P1", html: "Marcus Chen" },
          { id: "P2", html: "Dr. Priya Nair" },
          { id: "P3", html: "Liam O'Connor" },
          { id: "P4", html: "Sofia Alvarez" },
          { id: "P5", html: "Daniel Park" }
        ]
      },
      down: {
        item_id: "LBE-05-DOWN",
        lapis: "DOWN",
        format: "PG_5",
        t_min: 3,
        t_soft: 45,
        t_hard: 45,
        soft_lock: 3,
        exemptRapidIfCorrect: false,
        shuffle: true,
        promptHtml:
          "<p>According to the discussion beside, why does Marcus Chen criticize relying on AI-detection software?</p>",
        options: [
          {
            id: "OPT_A",
            html: "Because the software is too expensive for most universities to purchase."
          },
          {
            id: "OPT_B",
            html: "Because it makes frequent mistakes and often flags non-native English writers wrongly."
          },
          {
            id: "OPT_C",
            html: "Because it stops first-year students from taking supervised handwritten exams."
          },
          {
            id: "OPT_D",
            html: "Because it slows down the campus laptop repair desk for four days."
          },
          {
            id: "OPT_E",
            html: "Because it prevents graduates from using digital assistants in modern workplaces."
          }
        ]
      }
    }
  ]
};
// END_OF_QUESTIONS_LITERASI_VERIFIED