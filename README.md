# Menu Digital Sarasa Nusa

Alamat menu (untuk QR code): **https://sarasanusa.github.io/menu/**

## Cara ganti gambar (bisa dari HP atau laptop)

1. Buka repo ini di github.com, masuk folder `menu` → `img`.
2. Klik **Add file → Upload files**.
3. Upload foto baru dengan **nama file yang sama persis** dengan yang mau diganti (lihat tabel). File lama otomatis tertimpa.
4. Klik **Commit changes**.
5. Tunggu 1–3 menit, lalu buka menu dan tarik layar ke bawah untuk refresh.

Penting: nama file harus huruf kecil semua dan berakhiran `.jpg` (logo `.png`). Jangan pakai spasi.

## Daftar gambar

| Nama file | Dipakai untuk | Ukuran disarankan |
|---|---|---|
| logo.png | Logo di atas | PNG transparan, lebar 400 px |
| signature.jpg | Signature | 1200 × 600 px |
| roti.jpg | Roti & Telur | 1200 × 600 px |
| pembuka.jpg | Pembuka | 1200 × 600 px |
| ayam.jpg | Aneka Ayam | 1200 × 600 px |
| bakaran.jpg | Bakaran | 1200 × 600 px |
| iga.jpg | Aneka Iga | 1200 × 600 px |
| soto.jpg | Soto, Sop & Kuah | 1200 × 600 px |
| timur.jpg | Dari Timur | 1200 × 600 px |
| nasi.jpg | Nasi | 1200 × 600 px |
| nasigoreng.jpg | Nasi Goreng | 1200 × 600 px |
| ricebowl.jpg | Rice Bowl | 1200 × 600 px |
| mie.jpg | Mie, Bihun & Kwetiau | 1200 × 600 px |
| lain.jpg | Lain-Lain | 1200 × 600 px |
| es.jpg | Es Penyegar | 1200 × 600 px |
| kopi.jpg | Kopi | 1200 × 600 px |
| teh.jpg | Teh & Non-Kopi | 1200 × 600 px |
| fizzy.jpg | Fresh Fizzy | 1200 × 600 px |
| jus.jpg | Jus Buah | 1200 × 600 px |
| rempah.jpg | Sarasa Rempah | 1200 × 600 px |
| h01.jpg / h02.jpg / h15.jpg | 3 foto unggulan Sarasa Rempah | 600 × 600 px (kotak) |

Tips foto: JPG di bawah 300 KB, makanan di tengah, bagian kiri bawah tertutup judul kategori.

## Ganti harga / menu

Semua harga dan menu ada di satu file: **`menu/data.js`**.

1. Buka `menu/data.js` di github.com, klik ikon **pensil (Edit)**.
2. Cari menunya (Ctrl+F, misalnya `G01`), lalu ubah angka harganya. Contoh: `'50'` jadi `'55'`.
3. Klik **Commit changes**. Tunggu 1–3 menit.

Petunjuk format ada di bagian atas file itu. Kalau ragu, atau mau tambah kategori atau ubah tampilan, minta Claude.
Kalau menu jadi kosong setelah edit, buka **History** file itu dan kembalikan ke versi sebelumnya.
