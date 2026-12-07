# Undangan Pernikahan Digital — Elegant Vintage Islamic

## Menjalankan (VS Code + Live Server)
1. Buka folder `wedding-invitation` di VS Code (File > Open Folder).
2. Install ekstensi **Live Server** (Ritwick Dey).
3. Klik kanan `index.html` > **Open with Live Server**.
4. Nama tamu: `http://127.0.0.1:5500/index.html?to=Budi%20Santoso`

## Yang perlu Anda ganti
- **Semua data**: `js/config.js` (nama, tanggal, lokasi, Maps, ayat, story, rekening, musik).
- **Foto**: timpa `assets/images/cover.jpg`, `couple.jpg`, `gallery-1..6.jpg` (nama file sama, atau ubah path di config).
- **Musik**: taruh MP3 di `assets/music/wedding-song.mp3`. Musik baru jalan setelah tombol "Buka Undangan" ditekan.
- **Ornamen**: `assets/ornaments/ornament.svg` (sudut) dan `flower.svg` (bunga putih).

## RSVP / Ucapan
Saat ini tersimpan di `localStorage` (hanya di browser tamu, bukan database). Untuk Firebase/Supabase, ganti isi objek `WishStore` di `js/main.js` (`list()` dan `add()`).

## Catatan
- Font dari Google Fonts (perlu internet), ada fallback serif.
- Foto bunga/pilar nyata seperti di referensi bisa Anda pasang sebagai gambar `cover.jpg`.
