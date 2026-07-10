// BAB 19 (Soal 2-5) & BAB 20 - Mini Project: Server Informasi Kampus
// Menggunakan Node.js native http module (tanpa framework)

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

// Data statis untuk kebutuhan routing
const dataMataKuliah = [
  { kode: "IF101", nama: "Pemrograman Dasar", sks: 3 },
  { kode: "IF102", nama: "Hukum Etika TI", sks: 3 },
  { kode: "IF103", nama: "Basis Data", sks: 3 },
  { kode: "IF104", nama: "Struktur Data", sks: 3 },
];

const dataProfil = {
  nama: "Dwi Ameilia Nur Rahayu",
  jurusan: "Teknik Informatika",
  kampus: "Universitas Insan Pembangunan Indonesia(UNIPEM)",
};

const dataKontak = {
  email: "info@unipem.ac.id",
  telepon: "(0252) 123456",
  alamat: "Jl. Raya Serang No.Km.10, Kadu Jaya, Kec. Curug, Kabupaten Tangerang, Banten 15810",
};

const dataKampus = {
  nama: "Universitas Insan Pembangunan Indonesia(UNIPI)",
  akreditasi: "B",
  jumlahFakultas: 4,
  jumlahProdi: 12,
};

// Helper untuk kirim response JSON rapi
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data, null, 2));
}

// Helper untuk kirim response HTML
function sendHTML(res, statusCode, html) {
  res.writeHead(statusCode, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
}

// Helper untuk kirim file statis (dipakai untuk style.css)
function sendStaticFile(res, filePath, contentType) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("File tidak ditemukan");
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const { method, url } = req;

  console.log(`[${new Date().toLocaleTimeString()}] ${method} ${url}`);

  // Routing sederhana berdasarkan url
  if (url === "/" && method === "GET") {
    // Soal 2: halaman utama
    sendHTML(
      res,
      200,
      `<!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>Server Informasi Kampus</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <div class="container">
          <h1>Selamat Datang di Praktikum Pemrograman Dasar</h1>
          <p class="subtitle">Server Informasi Kampus - UNIPI</p>
          <ul>
            <li><a href="/profil">/profil</a></li>
            <li><a href="/mata-kuliah">/mata-kuliah</a></li>
            <li><a href="/kontak">/kontak</a></li>
            <li><a href="/kampus">/kampus</a></li>
            <li><a href="/jadwal">/jadwal</a></li>
          </ul>
        </div>
      </body>
      </html>`
    );
  } else if (url === "/profil" && method === "GET") {
    // Soal 3: routing /profil
    sendJSON(res, 200, dataProfil);
  } else if (url === "/mata-kuliah" && method === "GET") {
    // Soal 3: routing /mata-kuliah
    sendJSON(res, 200, dataMataKuliah);
  } else if (url === "/kontak" && method === "GET") {
    // Soal 3: routing /kontak
    sendJSON(res, 200, dataKontak);
  } else if (url === "/kampus" && method === "GET") {
    // Routing tambahan untuk mini project (total minimal 5 routing)
    sendJSON(res, 200, dataKampus);
  } else if (url === "/jadwal" && method === "GET") {
    // Routing tambahan ke-5
    sendJSON(res, 200, {
      senin: "Pemrograman Dasar - 08:00",
      rabu: "Basis Data - 10:00",
      jumat: "Struktur Data - 08:30",
    });
  } else if (url === "/style.css" && method === "GET") {
    // Serve file CSS statis dari folder public
    sendStaticFile(res, path.join(__dirname, "public", "style.css"), "text/css");
  } else {
    // Soal 4: status code 404 untuk halaman tidak ditemukan
    sendHTML(
      res,
      404,
      `<!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="UTF-8">
        <title>404 - Tidak Ditemukan</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <div class="container not-found">
          <h1>404</h1>
          <p>URL <code>${url}</code> tidak tersedia di server ini.</p>
        </div>
      </body>
      </html>`
    );
  }
});

server.listen(PORT, () => {
  console.log(`Server Informasi Kampus berjalan di http://localhost:${PORT}`);
});