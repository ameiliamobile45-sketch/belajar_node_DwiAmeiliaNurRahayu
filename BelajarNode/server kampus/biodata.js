// Soal 1: Program Node.js yang menampilkan biodata mahasiswa di terminal
const biodata = {
  nama: "Dwi Ameilia Nur Rahaayu",
  nim: "2025806073",
  jurusan: "Teknologi infomasi",
  kampus: "Universitas Insan Pembangunan Indonesia(UNIPI)",
  semester: 2,
};

console.log("=========================================");
console.log("           BIODATA MAHASISWA");
console.log("=========================================");
console.log(`Nama     : ${biodata.nama}`);
console.log(`NIM      : ${biodata.nim}`);
console.log(`Jurusan  : ${biodata.jurusan}`);
console.log(`Kampus   : ${biodata.kampus}`);
console.log(`Semester : ${biodata.semester}`);
console.log("=========================================");

// Jalankan dengan: node biodata.js