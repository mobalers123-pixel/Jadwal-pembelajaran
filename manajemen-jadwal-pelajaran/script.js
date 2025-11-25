function tambahJadwal() {
    let mapel = document.getElementById("mapel").value;
    let guru = document.getElementById("guru").value;
    let hari = document.getElementById("hari").value;
    let jam = document.getElementById("jam").value;

    if (mapel === "" || guru === "" || hari === "" || jam === "") {
        alert("Harap isi semua data!");
        return;
    }

    // Ambil data lama
    let jadwal = JSON.parse(localStorage.getItem("jadwal")) || [];

    // Tambahkan data baru
    jadwal.push({ mapel, guru, hari, jam });

    // Simpan kembali ke localStorage
    localStorage.setItem("jadwal", JSON.stringify(jadwal));

    // Refresh tampilan
    loadJadwal();

    // Kosongkan form
    document.getElementById("mapel").value = "";
    document.getElementById("guru").value = "";
    document.getElementById("hari").value = "";
    document.getElementById("jam").value = "";
}
function loadJadwal() {
    let tabel = document.getElementById("tabel");

    tabel.innerHTML = `
        <tr>
            <th>Mata Pelajaran</th>
            <th>Guru</th>
            <th>Hari</th>
            <th>Jam</th>
            <th>Aksi</th>
        </tr>
    `;

    let jadwal = JSON.parse(localStorage.getItem("jadwal")) || [];

    jadwal.forEach((item, index) => {
        let baris = tabel.insertRow(-1);

        baris.insertCell(0).innerHTML = item.mapel;
        baris.insertCell(1).innerHTML = item.guru;
        baris.insertCell(2).innerHTML = item.hari;
        baris.insertCell(3).innerHTML = item.jam;
        baris.insertCell(4).innerHTML = `
            <button onclick="hapusJadwal(${index})" style="background:red;color:white;border:none;padding:5px;cursor:pointer;">
                Hapus
            </button>
        `;
    });
}
function hapusJadwal(index) {
    let jadwal = JSON.parse(localStorage.getItem("jadwal")) || [];

    // hapus 1 data sesuai index
    jadwal.splice(index, 1);

    // simpan kembali
    localStorage.setItem("jadwal", JSON.stringify(jadwal));

    // tampilkan ulang
    loadJadwal();
}

window.onload = loadJadwal;
