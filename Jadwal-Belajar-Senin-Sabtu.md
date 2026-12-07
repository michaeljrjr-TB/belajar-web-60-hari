# Jadwal Belajar HTML, CSS & JavaScript — Senin sampai Sabtu

Untuk: Michael Tambunan
Sumber: Roadmap 60 Hari (file yang dikirim Michael)
Periode: **Senin 7 Desember 2026 — Selasa 16 Februari 2027** (libur Jumat 25 Desember 2026 & Jumat 1 Januari 2027)
Ritme: **Senin–Sabtu belajar, Minggu libur** · 1–2 jam/hari · 70% praktik, 30% teori
Proyek akhir: **Aplikasi Pencatat Keuangan + konversi kurs lewat API**, online di GitHub Pages

> 60 hari belajar di roadmap dipetakan berurutan ke hari Senin–Sabtu. Urutan topik tidak diubah supaya prasyaratnya tetap nyambung. Hari cadangan di roadmap (Hari 29, 35, 42, 57–60) tetap dipakai untuk mengejar ketertinggalan atau pendalaman.

## Sistem harian (mirip latihan Bahasa Inggris)

| Latihan Bahasa Inggris | Belajar Web (baru) |
|---|---|
| Cerita pendek 80–120 kata | **Penjelasan konsep singkat + contoh kode** yang dekat dengan kehidupan sehari-hari |
| Tabel kata/frasa target | **Tabel sintaks target** (tag, properti CSS, atau method JS hari itu) |
| 5 soal recall (pemahaman, isian, terjemahan) | **5 tantangan kode** (lengkapi kode, perbaiki bug, tulis fungsi, ubah tampilan, jelaskan output) |
| 1 prompt bicara/tulis personal | **1 prompt mini-proyek** untuk memakai materi hari itu tentang kebutuhanmu sendiri |
| Kunci jawaban tersembunyi | **Solusi tersembunyi** — baru dibuka setelah kamu kirim hasil/kode untuk diperiksa |
| Review campuran tiap hari ke-7 | **Review Sabtu 15–20 menit** + mini-proyek roadmap di akhir fase |
| File Google Docs di Drive > Latihan, tautan ke WhatsApp | **File HTML/CSS/JS** per hari untuk dibuka di VS Code di komputer, tautan folder dikirim ke WhatsApp |

Format file tiap hari (disesuaikan topik):
- `index.html` — struktur halaman + petunjuk latihan di komentar
- `style.css` — styling (mulai Hari 3; sebelumnya inline/sederhana bila perlu)
- `script.js` — logika JavaScript (mulai Hari 8; sebelumnya fokus HTML/CSS)
- Kamu mengerjakan langsung di file itu, lalu balas lewat WhatsApp bila selesai atau ingin dibantu. Juno memeriksa kode dan memberi koreksi lembut dalam Bahasa Indonesia.

Aturan main:
1. Satu topik utama per hari, jangan memadatkan dua topik dalam sehari.
2. Tertinggal 1–2 hari: pakai hari cadangan terdekat. Tertinggal lebih dari 3 hari: geser jadwal ke belakang, jangan melompati topik.
3. Biasakan `git commit` di akhir sesi (mulai Hari 6) dan catat error + solusinya.
4. Minggu libur penuh — tidak ada file baru hari Minggu.

## Peta 10 blok Senin–Sabtu

| Blok | Tanggal | Hari Roadmap | Fokus |
|---|---|---|---|
| 1 | 7–12 Des 2026 | Hari 1–6 | HTML, CSS, Flexbox, Grid, Git |
| 2 | 14–19 Des 2026 | Hari 7–12 | Mini-proyek profil + awal JavaScript (variabel s.d. functions) |
| 3 | 21–28 Des 2026 | Hari 13–18 | Functions lanjutan, Array |
| 4 | 29 Des 2026–5 Jan 2027 | Hari 19–24 | Object, ES6+, DOM awal |
| 5 | 6–12 Jan 2027 | Hari 25–30 | Form, render daftar, cadangan, localStorage |
| 6 | 13–19 Jan 2027 | Hari 31–36 | To-Do + localStorage, debugging, konsep async |
| 7 | 20–26 Jan 2027 | Hari 37–42 | Promise, async/await, Fetch API |
| 8 | 27–2 Feb 2027 | Hari 43–48 | Proyek akhir: rancang, UI, CRUD, filter |
| 9 | 3–9 Feb 2027 | Hari 49–54 | Proyek akhir: localStorage, API kurs, refactor, uji |
| 10 | 10–16 Feb 2027 | Hari 55–60 | README, deploy, review akhir, cadangan fleksibel |

Catatan kalender (diputuskan Michael 6 Desember 2026): libur Jumat 25 Desember 2026 dan Jumat 1 Januari 2027 — tidak ada materi baru di dua tanggal itu. Hari 17 (Transformasi Array) digeser ke Sabtu 26 Desember 2026 dan Hari 23 (Manipulasi Konten & Gaya) ke Senin 4 Januari 2027; semua Hari berikutnya bergeser, urutan topik tetap sama, selesai Selasa 16 Februari 2027.

## Jadwal harian lengkap

### Blok 1 — Fondasi HTML, CSS & Git
| Tanggal | Hari | Topik | Target praktik |
|---|---|---|---|
| Senin 7 Des 2026 | 1 | Setup & HTML Dasar | Install VS Code + Live Server; struktur HTML, heading, paragraf, list, link, gambar |
| Selasa 8 Des 2026 | 2 | HTML Semantik & Form | `header/main/section/footer`; form dengan `input/select/button/label` |
| Rabu 9 Des 2026 | 3 | CSS Dasar | Selector, warna, font, box model, hubungkan file CSS |
| Kamis 10 Des 2026 | 4 | Layout Flexbox | `flex`, `justify-content`, `align-items`, `gap`; navbar + deretan kartu |
| Jumat 11 Des 2026 | 5 | Grid & Responsive | `grid`, satuan `rem/%`, `@media` untuk mobile |
| Sabtu 12 Des 2026 | 6 | Git & GitHub Dasar | `init/add/commit/push`; repository pertama + review Sabtu |

### Blok 2 — Profil + Logika JavaScript
| Tanggal | Hari | Topik | Target praktik |
|---|---|---|---|
| Senin 14 Des 2026 | 7 | Mini-Proyek Minggu 1 | Halaman Profil Pribadi Responsif, push ke GitHub + GitHub Pages |
| Selasa 15 Des 2026 | 8 | Setup JS & Variabel | Console, hubungkan `.js`; `let/const`, String/Number/Boolean |
| Rabu 16 Des 2026 | 9 | Operator & String | Aritmatika, `===`, `&&/||`, Template Literals |
| Kamis 17 Des 2026 | 10 | Percabangan | `if/else`, `switch`, ternary |
| Jumat 18 Des 2026 | 11 | Perulangan | `for/while`, `break/continue`, pola angka/teks |
| Sabtu 19 Des 2026 | 12 | Functions 1 | Parameter, `return`, scope + review Sabtu |

### Blok 3 — Functions & Array
| Tanggal | Hari | Topik | Target praktik |
|---|---|---|---|
| Senin 21 Des 2026 | 13 | Functions 2 | Arrow function, parameter default |
| Selasa 22 Des 2026 | 14 | Mini-Proyek Minggu 2 | Kalkulator Diskon & Pajak (Console/Prompt), commit |
| Rabu 23 Des 2026 | 15 | Dasar Array | Indeks, `push/pop/splice/includes` |
| Kamis 24 Des 2026 | 16 | Iterasi Array | `forEach`, `for...of` |
| Sabtu 26 Des 2026 | 17 | Transformasi Array | `map`, `filter` |
| Senin 28 Des 2026 | 18 | Pencarian & Agregasi | `find`, `reduce` + review Sabtu |

### Blok 4 — Object & DOM Awal
| Tanggal | Hari | Topik | Target praktik |
|---|---|---|---|
| Selasa 29 Des 2026 | 19 | Dasar Objects | Key-value, Array of Objects |
| Rabu 30 Des 2026 | 20 | Sintaks Modern ES6+ | Destructuring, spread `...` |
| Kamis 31 Des 2026 | 21 | Mini-Proyek Minggu 3 | Sistem Inventaris Barang (Console) |
| Sabtu 2 Jan 2027 | 22 | DOM Selection | `querySelector`, `querySelectorAll` |
| Senin 4 Jan 2027 | 23 | Manipulasi Konten & Gaya | `textContent`, `innerHTML`, `classList` |
| Selasa 5 Jan 2027 | 24 | Event Listeners | `click`, `input/keyup` + review Sabtu |

### Blok 5 — Interaksi & Penyimpanan
| Tanggal | Hari | Topik | Target praktik |
|---|---|---|---|
| Rabu 6 Jan 2027 | 25 | Formulir & Validasi | `.value`, `preventDefault`, validasi kosong |
| Kamis 7 Jan 2027 | 26 | Pembuatan Elemen | `createElement`, render daftar dari Array |
| Jumat 8 Jan 2027 | 27 | Event Delegation | Tombol Hapus/Edit pada item dinamis |
| Sabtu 9 Jan 2027 | 28 | Mini-Proyek Minggu 4 | Aplikasi To-Do List Interaktif |
| Senin 11 Jan 2027 | 29 | Cadangan 1 | Ulangi DOM/delegation, refactor To-Do |
| Selasa 12 Jan 2027 | 30 | JSON & localStorage | `stringify/parse`, simpan-muat data + review Sabtu |

### Blok 6 — Penguatan & Async Awal
| Tanggal | Hari | Topik | Target praktik |
|---|---|---|---|
| Rabu 13 Jan 2027 | 31 | To-Do + localStorage | Data tidak hilang saat refresh |
| Kamis 14 Jan 2027 | 32 | Format Angka & Tanggal | Rupiah `Intl.NumberFormat`, `new Date()` |
| Jumat 15 Jan 2027 | 33 | Debugging | DevTools, breakpoint, `try...catch` |
| Sabtu 16 Jan 2027 | 34 | Mini-Proyek Minggu 5 | To-Do List v2: edit, filter, tenggat, localStorage |
| Senin 18 Jan 2027 | 35 | Cadangan 2 + Review | Ulangi topik lemah Minggu 1–5, rapikan GitHub |
| Selasa 19 Jan 2027 | 36 | Konsep Asynchronous | Non-blocking, `setTimeout`, callback + review Sabtu |

### Blok 7 — Async & Fetch API
| Tanggal | Hari | Topik | Target praktik |
|---|---|---|---|
| Rabu 20 Jan 2027 | 37 | Promises | `then/catch/finally` |
| Kamis 21 Jan 2027 | 38 | async/await | Ubah Promise jadi async/await |
| Jumat 22 Jan 2027 | 39 | Fetch API Dasar | `fetch` GET, baca JSON |
| Sabtu 23 Jan 2027 | 40 | Fetch API Lanjutan | Status loading & error di layar |
| Senin 25 Jan 2027 | 41 | Mini-Proyek Minggu 6 | Konverter Kurs / Info Cuaca dari API publik |
| Selasa 26 Jan 2027 | 42 | Cadangan 3 + Review | Ulangi async/Fetch, push ke GitHub + review Sabtu |

### Blok 8 — Proyek Akhir (Inti)
| Tanggal | Hari | Topik | Target praktik |
|---|---|---|---|
| Rabu 27 Jan 2027 | 43 | Perancangan | Fitur, wireframe, struktur data transaksi, struktur folder |
| Kamis 28 Jan 2027 | 44 | UI HTML & CSS | Form input, kartu saldo, tabel riwayat responsif |
| Jumat 29 Jan 2027 | 45 | CRUD: Tambah | Tambah pemasukan/pengeluaran + validasi |
| Sabtu 30 Jan 2027 | 46 | CRUD: Tampil & Hapus | Render tabel, hapus/edit transaksi |
| Senin 1 Feb 2027 | 47 | Kalkulasi & Format | Total & saldo otomatis, format Rupiah |
| Selasa 2 Feb 2027 | 48 | Filter | Filter kategori/tipe/bulan + review Sabtu |

### Blok 9 — Proyek Akhir (Penyempurnaan)
| Tanggal | Hari | Topik | Target praktik |
|---|---|---|---|
| Rabu 3 Feb 2027 | 49 | Integrasi localStorage | Riwayat tersimpan otomatis |
| Kamis 4 Feb 2027 | 50 | Integrasi API | Konversi saldo via API kurs + loading/error |
| Jumat 5 Feb 2027 | 51 | Validasi & Edge Case | Input minus/kosong/besar, data rusak |
| Sabtu 6 Feb 2027 | 52 | Refactor | Fungsi kecil, nama jelas, hapus duplikasi |
| Senin 8 Feb 2027 | 53 | Uji Tampilan | Mobile, browser, kontras, label form |
| Selasa 9 Feb 2027 | 54 | Fitur Opsional | Pilih satu: CSV / mode gelap / grafik / anggaran + review Sabtu |

### Blok 10 — Deploy & Cadangan
| Tanggal | Hari | Topik | Target praktik |
|---|---|---|---|
| Rabu 10 Feb 2027 | 55 | README & Deploy | `README.md` + GitHub Pages |
| Kamis 11 Feb 2027 | 56 | Review Akhir | Checklist kelulusan + refleksi |
| Jumat 12 Feb 2027 | 57 | Cadangan Fleksibel | Kejar ketertinggalan / pendalaman |
| Sabtu 13 Feb 2027 | 58 | Cadangan Fleksibel | Perbaiki bug / sempurnakan proyek |
| Senin 15 Feb 2027 | 59 | Cadangan Fleksibel | Ulangi topik lemah |
| Selasa 16 Feb 2027 | 60 | Cadangan Fleksibel | Proyek pribadi baru / penutup + review akhir |

## Milestone pertama

Selesaikan Blok 1 (Hari 1–6) dan Mini-Proyek Halaman Profil Pribadi Responsif (Hari 7, Senin 14 Desember 2026) yang online di GitHub Pages. Dari situ kita cek apakah ritme 1–2 jam/hari terasa pas sebelum lanjut ke JavaScript.

## Otomatisasi (aktif)

File latihan dikirim otomatis Senin–Sabtu pukul **08.00 WIB** ke WhatsApp (folder Drive Belajar Web > Latihan), mulai Senin 7 Desember 2026. Minggu libur, dan tidak ada pengiriman pada Jumat 25 Desember 2026 serta Jumat 1 Januari 2027 sesuai keputusan libur di atas.
