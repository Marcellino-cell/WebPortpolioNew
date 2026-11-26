# Marcellino Portfolio — v18

## Pemasangan
1. Cadangkan website lama. Ekstrak ZIP ke folder website lama dan timpa tujuh file sumber dengan nama yang sama.
2. Pertahankan seluruh folder aset asli `foto/`, `project/`, dan `sertifikat/`. Aset tersebut tidak disertakan dalam upload awal maupun ZIP ini.
3. Foto partikel memakai foto hero yang sudah ada (`foto/foto home.jpeg`). Untuk memakai tanda tangan asli, simpan PNG transparan milikmu dengan nama `foto/tanda-tangan.png`. Jika tidak tersedia, loader menampilkan tulisan dekoratif Marcellino, bukan tanda tangan asli. Tidak perlu mengubah kode.
4. Jalankan index.html melalui VS Code Live Server atau `python -m http.server 8000` dari folder website, lalu buka http://localhost:8000/. Jika di GitHub Pages, commit/push file sumber dan aset asli. Lakukan hard refresh (Ctrl+F5).

## Perubahan
- Loading screen: tanda tangan di atas foto partikel, rekonstruksi foto dari titik cahaya, progress, retakan radial, pecahan kaca yang terbang/jatuh dan menampilkan halaman. Animasi normal sekitar 4–5 detik, tergantung perangkat. Tombol Lewati intro dan Esc tersedia; reduced-motion dan tautan anchor langsung melewati intro.
- Perbaikan lifecycle loader: tidak menunggu semua gambar atau PDF halaman; partikel mencapai posisi akhir; timer pengaman 6,5 detik; penguncian scroll dan interaksi dibersihkan ketika selesai. Aset yang hilang memiliki fallback.
- Proyek Web Profil Desa sebelumnya salah membuka Web Report Industri karena katalog tidak sesuai HTML. Katalog sekarang menggunakan nama, slug, gambar dan deskripsi dari kartu saat ini. URL live belum diketahui dan tidak ditebak. Slug alternatif Smart Parking/Quizizz tetap dikenali.
- Validasi URL proyek diperbaiki untuk path relatif dan skema tidak aman. QR BMI memakai probe gambar terpisah dan timeout sehingga respons terlambat tidak menimpa hasil terbaru. Preview sertifikat yang gagal memuat gambar juga memiliki timeout.
- Desain utama, 8 kartu proyek, 30 slot sertifikat dan informasi profil dipertahankan. Kartu sertifikat template bukan sertifikat yang telah diverifikasi.

## Uji dan keterbatasan
- Ketiga JS lulus `node --check`; kedua HTML tidak memiliki ID ganda atau anchor lokal yang tidak ditemukan.
- 36 pemeriksaan Chromium headless lulus melalui simulasi inline HTML/CSS/JS dengan gambar sintetis (1440×900 dan 375×667). Mencakup loader, posisi tanda tangan, partikel, retak/pecah, skip, fallback, filter, pencarian, tema, detail proyek, alias, QR lokal, pendidikan/pengalaman, zoom sertifikat, menu mobile dan error runtime.
- Lingkungan pengujian memblokir navigasi HTTP, sehingga pengujian dilakukan inline dengan substitusi aset, URL pengujian, dan storage simulasi. Foto, tanda tangan, dokumen asli, clipboard, QR API, CDN, penyimpanan tema lintas halaman pada hosting asli, dan tautan eksternal belum diverifikasi end-to-end. Uji akhir harus memakai aset dan hosting asli. Tautan LinkedIn masih menuju feed (bukan profil); alamat profil yang tepat belum diberikan. URL aplikasi BMI asli juga belum diberikan; QR cadangan dapat menuju detail BMI, bukan aplikasi terpisah.
