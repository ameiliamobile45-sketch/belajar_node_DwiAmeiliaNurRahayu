const data = require("../data/data");
const { sendJSON, sendHTML } = require("../utils");

// Setiap fungsi = satu routing
function halamanUtama(req, res) {
  sendHTML(
    res,
    200,
    `<h1>Selamat Datang di Praktikum Pemrograman Dasar</h1>
     <p>Server Informasi Kampus - UNIPEM</p>
     <ul>
       <li><a href="/profil">/profil</a></li>
       <li><a href="/mata-kuliah">/mata-kuliah</a></li>
       <li><a href="/kontak">/kontak</a></li>
       <li><a href="/kampus">/kampus</a></li>
       <li><a href="/jadwal">/jadwal</a></li>
     </ul>`
  );
}

function profil(req, res) {
  sendJSON(res, 200, data.profil);
}

function mataKuliah(req, res) {
  sendJSON(res, 200, data.mataKuliah);
}

function kontak(req, res) {
  sendJSON(res, 200, data.kontak);
}

function kampus(req, res) {
  sendJSON(res, 200, data.kampus);
}

function jadwal(req, res) {
  sendJSON(res, 200, data.jadwal);
}

function notFound(req, res) {
  sendHTML(
    res,
    404,
    `<h1>404 - Halaman Tidak Ditemukan</h1>
     <p>URL <b>${req.url}</b> tidak tersedia di server ini.</p>`
  );
}

module.exports = {
  halamanUtama,
  profil,
  mataKuliah,
  kontak,
  kampus,
  jadwal,
  notFound,
};