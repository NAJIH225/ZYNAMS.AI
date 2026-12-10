# ZYNAMS AI — Web App Demo

**Tagline:** Bersama Zynams, Tugasmu Beres, Hidupmu Nggak Stres!

**Modes:** Zyno Talk, Zyno Studio, AI Galaxy.

## Menjalankan

1. Ekstrak ZIP.
2. Buka terminal di folder `zynams-ai` (folder yang berisi `index.html` dan `fc.js`).
3. Jalankan `python -m http.server 8080` (atau `py -m http.server 8080` di Windows).
4. Buka `http://localhost:8080`.

Jangan buka index.html langsung melalui file:// karena browser membatasi pembacaan katalog JSON.

## Fitur yang aktif

- 491 entri katalog awal, filter, pencarian, kategori, dan detail.
- Rekomendasi AI memakai sistem pakar dengan metode **forward chaining** (`fc.js`): kebutuhan pengguna → fakta awal → 41 aturan IF-THEN berlapis (kata kunci → kebutuhan → jenis tugas → kategori) → rekomendasi, lengkap dengan jejak aturan (rule trace). Bukan LLM. Bila tidak ada aturan yang menyala, sistem memakai pencocokan kata kunci sebagai cadangan.
- Zyno Studio membuat workflow sederhana dan menyimpan checklist.
- Prompt generator berbasis template, favorit, perbandingan, riwayat, profil Zybest.
- Dashboard dan admin CRUD *lokal*, serta feedback lokal.
- Responsive layout dan dasar manifest PWA.

## Batasan

- Tidak ada backend, login cloud, AI API, eksekusi lintas situs, atau otorisasi admin yang aman.
- Data disimpan di localStorage browser, tidak tersinkron antar perangkat.
- Metadata katalog dari prototipe awal belum divalidasi satu per satu.
- Beberapa halaman admin dan tampilan onboarding adalah versi demo.
- Aset konsep #3/#4/#6 dipotong dari papan konsep awal (sebagian masih bertuliskan nama lama di sumber asli); identitas teks aplikasi memakai ZYNAMS.
- Untuk produksi: hubungkan Supabase, autentikasi/RLS, validasi data, dan mesin rekomendasi yang lebih baik.
