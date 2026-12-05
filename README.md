# Kuesioner Penelitian SOIna (web)

Isi repo: `index.html` (aplikasi), `Code.gs` (penerima data ke Google Sheet).

## Publikasi lewat GitHub Pages
1. Buat repository baru di GitHub, unggah `index.html` (dan file lain).
2. Settings > Pages > Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Tunggu 1-2 menit; alamatnya `https://<username>.github.io/<nama-repo>/`.

## Menyimpan jawaban ke Google Sheet
1. Buat Google Sheet kosong > Extensions > Apps Script, tempel isi `Code.gs`.
2. Deploy > New deployment > Web app; Execute as: **Me**; Who has access: **Anyone**. Salin URL `/exec`.
3. Di `index.html`, isi `const ENDPOINT = "URL-tadi";`, commit. Jawaban masuk ke tab `Respons`.
4. Setelah mengubah `Code.gs`, buat deployment versi baru.

Tanpa ENDPOINT, aplikasi berjalan dalam mode uji (jawaban hanya bisa diunduh CSV).
Skor butir tersimpan sebagai angka (1-4 / 1-6 / 1-5 sesuai urutan pilihan); butir negatif belum dibalik.
Jawaban parsial tersimpan di peramban responden (localStorage) dan dihapus setelah terkirim.
