# Ular Tangga Seru (online, PWA)
## 1. Firebase (gratis, paket Spark)
1. console.firebase.google.com > Add project.
2. Build > Authentication > Sign-in method > aktifkan **Anonymous**.
3. Build > Realtime Database > Create database, lalu tab **Rules**: tempel isi `database.rules.json`, Publish.
4. Project settings > Your apps > Web (</>) > salin config ke `firebase-config.js`.
5. Authentication > Settings > Authorized domains: tambahkan `USERNAME.github.io`.
## 2. GitHub Pages
Unggah semua file ke repo, lalu Settings > Pages > Deploy from branch > main / root. Buka `https://USERNAME.github.io/NAMA-REPO/`.
## 3. Pasang di Android
Buka di Chrome > menu ⋮ > Install app / Tambahkan ke layar utama.
## Catatan jujur
- Giliran dan urutan dicek oleh aturan database (hanya pemain giliran yang boleh melempar, n harus naik 1, dadu 1-6). Angka dadu masih dibuat di HP pelempar; server gratis tidak bisa mengacak. Untuk anti-curang penuh, pindahkan lemparan ke Cloud Function (butuh paket Blaze).
- Belum ada: reconnect otomatis, penonton, ganti host, room publik. Batas jumlah pemain hanya dicek di aplikasi.
