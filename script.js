
document.addEventListener("DOMContentLoaded", function() {

    // Menampilkan tahun otomatis
    document.getElementById("year").textContent =
        new Date().getFullYear();

    // Form kontak
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // GANTI dengan nomor WhatsApp kamu
        const nomorWA = "6283157182514";

        const teksPesan =
            "Halo, saya ingin menghubungi Anda.\n\n" +
            "Nama: " + name + "\n" +
            "Email: " + email + "\n" +
            "Pesan: " + message;

        const url = "https://wa.me/" + nomorWA +
            "?text=" + encodeURIComponent(teksPesan);

        document.getElementById("formInfo").textContent =
            "Membuka WhatsApp...";

        window.location.href = url;
    });

});
