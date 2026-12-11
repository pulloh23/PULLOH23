
document.addEventListener("DOMContentLoaded", function() {

    // Tahun otomatis
    document.getElementById("year").textContent =
        new Date().getFullYear();

    // Form kontak
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const nama = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const pesan = document.getElementById("message").value.trim();

        // Mengambil nomor WhatsApp yang tersimpan
        const nomorWA = localStorage.getItem("nomorWA");

        if (!nomorWA) {
            alert("Silakan atur nomor WhatsApp terlebih dahulu!");
            window.location.href = "atur-wa.html";
            return;
        }

        // Membuat pesan WhatsApp
        const teksPesan =
            "Halo, saya ingin menghubungi Anda.\n\n" +
            "Nama: " + nama + "\n" +
            "Email: " + email + "\n" +
            "Pesan: " + pesan;

        const url =
            "https://wa.me/" + nomorWA +
            "?text=" + encodeURIComponent(teksPesan);

        window.location.href = url;

    });

});
