// =====================================
// CAMPUSSPACE - JAVASCRIPT
// =====================================

// 1. PENCARIAN DAN FILTER FASILITAS

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const facilityCards = document.querySelectorAll(".facility-card");

function filterFacilities() {
    const keyword = searchInput.value.toLowerCase();
    const status = statusFilter.value;

    facilityCards.forEach(function(card) {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const cardStatus = card.querySelector(".available").textContent;

        const matchName = name.includes(keyword);
        const matchStatus = status === "semua" || cardStatus === status;

        if (matchName && matchStatus) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

searchInput.addEventListener("input", filterFacilities);
statusFilter.addEventListener("change", filterFacilities);


// 2. MEMILIH FASILITAS

function pilihFasilitas(namaFasilitas) {
    document.getElementById("fasilitas").value = namaFasilitas;

    document.getElementById("peminjaman").scrollIntoView({
        behavior: "smooth"
    });
}


// 3. VALIDASI DAN PENGIRIMAN FORMULIR

const bookingForm = document.getElementById("bookingForm");
const errorMessage = document.getElementById("errorMessage");
const result = document.getElementById("result");

const tanggalInput = document.getElementById("tanggal");

// Membatasi tanggal agar tidak bisa memilih masa lalu
const today = new Date();
const todayString =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

tanggalInput.min = todayString;


// 4. PROSES SAAT FORMULIR DIKIRIM

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    errorMessage.textContent = "";
    result.innerHTML = "";

    const nama = document.getElementById("nama").value.trim();
    const nim = document.getElementById("nim").value.trim();
    const fasilitas = document.getElementById("fasilitas").value;
    const tanggal = document.getElementById("tanggal").value;
    const waktu = document.getElementById("waktu").value;
    const keperluan = document.getElementById("keperluan").value.trim();


    // VALIDASI NAMA
    if (nama === "") {
        errorMessage.textContent = "Nama lengkap wajib diisi.";
        return;
    }

    // VALIDASI NIM
    if (!/^\d{8,15}$/.test(nim)) {
        errorMessage.textContent =
            "NIM harus terdiri dari 8 sampai 15 angka.";
        return;
    }

    // VALIDASI FASILITAS
    if (fasilitas === "") {
        errorMessage.textContent = "Silakan pilih fasilitas.";
        return;
    }

    // VALIDASI TANGGAL
    if (tanggal === "") {
        errorMessage.textContent =
            "Tanggal peminjaman wajib diisi.";
        return;
    }

    if (tanggal < todayString) {
        errorMessage.textContent =
            "Tanggal peminjaman tidak boleh berada di masa lalu.";
        return;
    }

    // VALIDASI WAKTU
    if (waktu === "") {
        errorMessage.textContent =
            "Waktu peminjaman wajib diisi.";
        return;
    }

    // VALIDASI KEPERLUAN
    if (keperluan === "") {
        errorMessage.textContent =
            "Keperluan peminjaman wajib diisi.";
        return;
    }


    // 5. MENAMPILKAN RINGKASAN PENGAJUAN

    const tanggalFormat = new Date(
        tanggal + "T00:00:00"
    ).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    result.innerHTML = `
        <div class="result-card">
            <h3>✓ Pengajuan Berhasil Dikirim!</h3>

            <p><strong>Nama:</strong> ${escapeHTML(nama)}</p>

            <p><strong>NIM:</strong> ${escapeHTML(nim)}</p>

            <p><strong>Fasilitas:</strong> ${escapeHTML(fasilitas)}</p>

            <p><strong>Tanggal:</strong> ${tanggalFormat}</p>

            <p><strong>Waktu:</strong> ${escapeHTML(waktu)}</p>

            <p><strong>Keperluan:</strong> ${escapeHTML(keperluan)}</p>

            <p><strong>Status:</strong> Menunggu Persetujuan</p>
        </div>
    `;

    bookingForm.reset();

    tanggalInput.min = todayString;

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// 6. MENCEGAH INPUT TEKS MENJADI HTML

function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function(char) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];
    });
}