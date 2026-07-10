# Server Informasi Kampus

## Cara Menjalankan

**Soal 1 - Biodata mahasiswa di terminal:**
```
node biodata.js
```

**Soal 2-5 & Mini Project - HTTP Server:**
```
node server.js
```
Server jalan di `http://localhost:3000`

## Daftar Routing (5 routing)

| Route          | Keterangan                          |
|----------------|--------------------------------------|
| `/`            | Halaman selamat datang               |
| `/profil`      | Data profil mahasiswa (JSON)         |
| `/mata-kuliah` | Daftar mata kuliah (JSON)            |
| `/kontak`      | Info kontak kampus (JSON)            |
| `/kampus`      | Info umum kampus (JSON)              |
| `/jadwal`      | Jadwal kuliah (JSON, routing ke-5)   |

URL selain di atas otomatis mengembalikan **status 404**.

## Cara Testing

**Browser:** buka langsung `http://localhost:3000/profil` dst.

**Postman:**
1. Buat request baru, method `GET`
2. URL: `http://localhost:3000/mata-kuliah`
3. Klik Send, cek response body (JSON) dan status code di kanan atas
4. Ulangi untuk tiap endpoint, termasuk endpoint yang salah (misal `/asdf`) untuk memastikan muncul 404