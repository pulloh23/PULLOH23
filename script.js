
// Menampilkan tahun secara otomatis
document.getElementById("year").textContent =
    new Date().getFullYear();

// Form kontak WhatsApp
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Nomor WhatsApp tujuan (GANTI dengan nomor kamu)
    const nomorWA = "083157182514";

    // Membuat isi pesan WhatsApp
    const body = encodeURIComponent(
        "Halo, saya ingin menghubungi Anda.\n\n" +
        "Nama: " + name + "\n" +
        "Email: " + email + "\n" +
        "Pesan: " + message
    );

    document.getElementById("formInfo").textContent =
        "Membuka WhatsApp...";

    // Membuka WhatsApp dengan pesan otomatis
    const url = "https://wa.me/" + nomorWA + "?text=" + body;

    window.open(url, "_blank");

    document.getElementById("formInfo").textContent =
        "WhatsApp terbuka! Silakan tekan tombol Kirim.";

    // Mengosongkan form
    contactForm.reset();
});
