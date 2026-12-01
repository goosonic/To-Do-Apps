
const form = document.getElementById('form-tugas');
const list = document.getElementById('daftar-tugas');
const infoStatistik = document.getElementById('info-statistik');


let daftarTugas = JSON.parse(localStorage.getItem('tugas_simpel')) || [];


function tampilkanTugas() {
  localStorage.setItem('tugas_simpel', JSON.stringify(daftarTugas));
  list.innerHTML = '';


  const tugas = daftarTugas.length;
  const selesai = daftarTugas.filter(t => t.selesai).length;
  infoStatistik.textContent = `Tugas: ${tugas} | Selesai: ${selesai}`;


  daftarTugas.forEach((tugas, index) => {
    const li = document.createElement('li');
    if (tugas.selesai) li.classList.add('selesai');

    li.innerHTML = `
      <div class="info-tugas" onclick="ubahStatus(${index})">
        <span>${tugas.nama}</span>
        <small>${tugas.kategori} • ${tugas.tanggal || '-'}</small>
      </div>
      <button class="btn-hapus" onclick="hapusTugas(${index})">Hapus</button>
    `;

    list.appendChild(li);
  });
}


form.addEventListener('submit', function(e) {
  e.preventDefault();

  daftarTugas.push({
    nama: document.getElementById('input-tugas').value,
    kategori: document.getElementById('input-kategori').value,
    tanggal: document.getElementById('input-tanggal').value,
    selesai: false
  });

  form.reset();
  tampilkanTugas();
});


function ubahStatus(index) {
  daftarTugas[index].selesai = !daftarTugas[index].selesai;
  tampilkanTugas();
}


function hapusTugas(index) {
  daftarTugas.splice(index, 1);
  tampilkanTugas();
}

// Fungsi buat ngambil tanggal hari ini (0) atau besok (1)
function ambilTanggal(tambahHari) {
  const tgl = new Date();
  tgl.setDate(tgl.getDate() + tambahHari);
  const tahun = tgl.getFullYear();
  const bulan = String(tgl.getMonth() + 1).padStart(2, '0');
  const hari = String(tgl.getDate()).padStart(2, '0');
  return `${tahun}-${bulan}-${hari}`;
}

// Fungsi saat tombol Hari Ini / Besok diklik
function setTanggal(tambahHari) {
  document.getElementById('input-tanggal').value = ambilTanggal(tambahHari);
}

tampilkanTugas();
