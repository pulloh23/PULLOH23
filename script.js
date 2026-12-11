
document.addEventListener("DOMContentLoaded", function() {

    // Tahun otomatis
    document.getElementById("year").textContent =
        new Date().getFullYear();

    // Menghubungkan form kontak
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Mengambil data form
        const nama = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const pesan = document.getElementById("message").value.trim();

        // Mengambil nomor WhatsApp tujuan
        const nomorWA = localStorage.getItem("nomorWA");

        // Memeriksa nomor WhatsApp
        if (!nomorWA) {
            alert("Nomor WhatsApp belum diatur!");

            window.location.href = "atur-wa.html";
            return;
        }

        // Membuat isi pesan
        const teksPesan =
            "Halo, saya ingin menghubungi Anda.\n\n" +
            "Nama: " + nama + "\n" +
            "Email: " + email + "\n" +
            "Nomor Telepon: " + phone + "\n" +
            "Pesan: " + pesan;

        // Membuka WhatsApp
        const url = "https://wa.me/" + nomorWA +
            "?text=" + encodeURIComponent(teksPesan);

        window.location.href = url;

    });

});
