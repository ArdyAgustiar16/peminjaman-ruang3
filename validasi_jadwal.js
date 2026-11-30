<<<<<<< HEAD
=======
// Data simulasi jadwal ruangan yang sudah terpakai
>>>>>>> b9a7fd2ffda451367984c5f376fd4fa7d3c7a23d
const jadwalTerpakai = [
  { ruangan: "Lab Komputer 1", tanggal: "2026-12-01", jamMulai: "08:00", jamSelesai: "10:00" }
];

function cekKetersediaanJadwal(ruangan, tanggal, jamMulai, jamSelesai) {
  if (jamMulai >= jamSelesai) {
    return { valid: false, pesan: "Jam selesai harus lebih besar dari jam mulai." };
  }

  const bentrok = jadwalTerpakai.some(item =>
    item.ruangan === ruangan &&
    item.tanggal === tanggal &&
    (jamMulai < item.jamSelesai && jamSelesai > item.jamMulai)
  );

  if (bentrok) {
    return { valid: false, pesan: "Jadwal bentrok! Ruangan sudah dipesan pada jam tersebut." };
  }

  return { valid: true, pesan: "Jadwal tersedia dan siap diproses." };
}