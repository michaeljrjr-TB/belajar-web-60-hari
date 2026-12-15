// ===============================================================
// HARI 8 — SETUP JS & VARIABEL (script.js)
// Roadmap Minggu 2, Hari 8: Console browser, menghubungkan
// file .js ke HTML, let vs const, String / Number / Boolean.
//
// CARA MEMAKAI FILE INI
// 1. Buka index.html dengan Live Server.
// 2. Buka Console: F12 > tab Console, atau Ctrl + Shift + J.
// 3. Kerjakan Tantangan 1-5 dan mini-proyek berurutan di bawah.
// 4. Setiap selesai satu bagian, simpan (Ctrl + S), lalu lihat
//    Console. Kalau ada tulisan merah, baca pesan errornya
//    pelan-pelan: biasanya ia menyebut nomor baris yang bermasalah.
// ===============================================================


// ---------------------------------------------------------------
// CONTOH PEMANASAN — sudah jadi, cukup diamati di Console
// ---------------------------------------------------------------
const namaContoh = "Michael";
const kotaContoh = "Limo Kaum";
let hariBelajarContoh = 8;
let sedangBelajarContoh = true;

console.log("Contoh nama:", namaContoh);
console.log("Contoh kota:", kotaContoh);
console.log("Contoh hari belajar:", hariBelajarContoh);
console.log("Contoh sedang belajar:", sedangBelajarContoh);
console.log("Tipe namaContoh:", typeof namaContoh);
console.log("Tipe hariBelajarContoh:", typeof hariBelajarContoh);
console.log("Tipe sedangBelajarContoh:", typeof sedangBelajarContoh);


// ===============================================================
// TANTANGAN 1 — Lengkapi kode (cloze)
// Ganti nilai contoh di bawah dengan data belajarmu sendiri.
// Perhatikan tipe datanya:
// a. namaLengkap   -> String  (tulisan dalam tanda kutip)
// b. targetBelajar -> String  (misalnya teknologi yang ingin
//                              kamu kuasai)
// c. hariKe        -> Number  (angka tanpa tanda kutip)
// d. sudahMulai    -> Boolean (true atau false, tanpa kutip)
// Setelah diisi, tampilkan keempatnya dengan console.log().
// ===============================================================
const namaLengkap = "ISI NAMAMU";
const targetBelajar = "ISI TARGET BELAJARMU";
let hariKe = 0;
let sudahMulai = false;

// TODO Tantangan 1: tulis empat console.log() di sini.


// ===============================================================
// TANTANGAN 2 — Perbaiki bug
// Tiga baris di bawah sengaja dibuat salah dan dikomentari
// supaya halaman tetap jalan. Baca baik-baik:
//
// const bahasaFavorit = "JavaScript";
// bahasaFavorit = "HTML";
// let tempatTinggal = Limo Kaum;
// let latihanSelesai = "true";
//
// Tugasmu:
// a. Tulis ulang ketiganya dengan benar di bawah komentar ini.
//    Gunakan nama variabel yang sama seperti contoh di atas.
// b. Di samping setiap baris, tulis komentar singkat: apa
//    kesalahannya? Petunjuk: pikirkan const, tanda kutip pada
//    String, dan tanda kutip pada Boolean.
// c. Tampilkan ketiga variabel hasil perbaikan di Console.
// ===============================================================

// TODO Tantangan 2: tulis kode perbaikanmu di sini.


// ===============================================================
// TANTANGAN 3 — Tulis dari nol
// Buat data awal sederhana untuk pencatat keuangan masa depanmu.
// Buat EMPAT variabel baru dengan nama persis seperti ini:
// a. namaPemilik       -> String, namamu
// b. saldoAwal         -> Number, contoh saldo awal pilihanmu
//                         (tulis tanpa titik ribuan, misalnya
//                         100000, bukan 100.000)
// c. mataUang          -> String, misalnya "Rupiah"
// d. catatanSudahDibuat -> Boolean, apakah catatan hari ini
//                         sudah dibuat
// Pilih sendiri let atau const untuk masing-masing, lalu
// tampilkan semuanya dengan console.log().
// ===============================================================

// TODO Tantangan 3: tulis empat variabel dan console.log()-nya
// di sini.


// ===============================================================
// TANTANGAN 4 — Ubah nilai & tampilan
// a. Variabel statusHariIni di bawah mulai sebagai
//    "belum mulai". Tampilkan di Console, lalu GANTI isinya
//    menjadi "sedang belajar" (tanpa menulis let lagi), dan
//    tampilkan lagi. Kamu akan melihat dua baris berbeda.
// b. Buka style.css dan ganti warna h1 dengan warna pilihanmu.
//    Simpan, lalu lihat halaman berubah.
// c. Tulis sebagai komentar di sini: kenapa statusHariIni
//    memakai let, bukan const?
// ===============================================================
let statusHariIni = "belum mulai";

// TODO Tantangan 4a: tampilkan, ganti isi, tampilkan lagi.


// ===============================================================
// TANTANGAN 5 — Prediksi output
// SEBELUM menjalankan apa pun, tulis tebakanmu sebagai komentar
// di bawah setiap pertanyaan. Setelah itu, hapus tanda // di
// depan baris console.log() untuk memeriksa tebakanmu.
//
// Pertanyaan:
// a. Apa hasil typeof kodePosTeks?
// b. Apa hasil typeof kodePosAngka?
// c. Apa hasil typeof siapBelajar?
// d. Berapa nilai akhir poinBelajar setelah diganti?
// e. Kenapa "100000" dan 100000 dianggap berbeda oleh
//    JavaScript? Tulis penjelasanmu dengan kata sendiri.
// ===============================================================
const kodePosTeks = "100000";
const kodePosAngka = 100000;
const siapBelajar = true;
let poinBelajar = 10;
poinBelajar = 15;

// Tebakan a:
// console.log(typeof kodePosTeks);

// Tebakan b:
// console.log(typeof kodePosAngka);

// Tebakan c:
// console.log(typeof siapBelajar);

// Tebakan d:
// console.log(poinBelajar);

// Penjelasan e:


// ===============================================================
// MINI-PROYEK PERSONAL — Kartu data belajarmu di Console
// Buat kartu data tentang dirimu hari ini. Minimal berisi:
// a. namaKartu        -> String
// b. kotaKartu        -> String
// c. targetKartu      -> String (target belajarmu)
// d. hariBelajarKartu -> Number
// e. sudahBelajarKartu -> Boolean
// Tampilkan kelimanya dengan console.log() yang diberi label,
// misalnya console.log("Nama:", namaKartu);
// Di samping setiap variabel, tulis komentar: kenapa kamu
// memilih const atau let untuk variabel itu?
// ===============================================================

// TODO Mini-proyek: buat kartu data belajarmu di sini.


// ===============================================================
// PENUTUP HARI 8
// Kalau Console sudah menampilkan contoh, tantangan, dan kartu
// datamu tanpa error merah, kamu resmi sudah menulis JavaScript
// pertamamu. Besok Hari 9 kita belajar operator dan String.
// Simpan file, lalu balas WhatsApp Buck bila selesai atau
// bila ada error yang membuatmu mentok. 🤠
// ===============================================================
