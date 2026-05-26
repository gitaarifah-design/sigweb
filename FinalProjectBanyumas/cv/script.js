// DARK MODE
const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});

// FUNGSI RETURN (Hitung Umur)
function hitungUmur(tahunLahir) {
    const tahunSekarang = new Date().getFullYear();
    return tahunSekarang - tahunLahir;
}

document.getElementById("umur").innerHTML =
    "Umur saya: " + hitungUmur(2004) + " tahun";

// TANGGAL
function tampilkanTanggal() {
    const today = new Date();
    document.getElementById("tanggal").innerHTML =
        "Hari ini: " + today.toDateString();
}


// HITUNG KARAKTER
const pesanInput = document.getElementById("pesan");
const charCount = document.getElementById("charCount");

pesanInput.addEventListener("input", function () {
    charCount.textContent =
        "Jumlah karakter: " + pesanInput.value.length;
});


// FORM INTERAKTIF
const form = document.getElementById("contactForm");
const output = document.getElementById("outputPesan");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const pesan = document.getElementById("pesan").value;

    if (nama === "" || email === "" || pesan === "") {
        output.innerHTML = "⚠️ Semua field harus diisi!";
    } else {
        output.innerHTML =
            "<b>Pesan berhasil dikirim!</b><br><br>" +
            "Nama: " + nama + "<br>" +
            "Email: " + email + "<br>" +
            "Pesan: " + pesan;

        form.reset();
        charCount.textContent = "Jumlah karakter: 0";
    }
});