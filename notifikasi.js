function tampilkanNotifikasi(status, pesan) {
  const tipe = status === "sukses" ? "[BERHASIL]" : "[GAGAL]";
  console.log(`${tipe} ${pesan}`);
  alert(`${tipe}\n${pesan}`);
}