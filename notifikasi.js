function tampilkanNotifikasi(status, pesan) {
  const label = status ? "[BERHASIL]" : "[GAGAL]";
  console.log(`${label} ${pesan}`);
  alert(`${label}\n${pesan}`);
}