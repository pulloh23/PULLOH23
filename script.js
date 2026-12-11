
document.addEventListener("DOMContentLoaded", function() {

    // Tahun otomatis
    document.getElementById("year").textContent =
        new Date().getFullYear();

    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Mengambil data form
        const nama = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const pesan = document.getElementById("message").value.trim();
        const metode = document.getElementById("metode").value;

        // Isi pesan
        const isiPesan =
            "Halo, saya ingin menghubungi Anda.\n\n" +
            "Nama: " + nama + "\n" +
            "Email: " + email + "\n" +
            "Nomor Telepon: " + phone + "\n" +
            "Pesan: " + pesan;

        // Jika memilih WhatsApp
        if (metode === "whatsapp") {

            const nomorWA = localStorage.getItem("nomorWA");

            if (!nomorWA) {
                alert("Nomor WhatsApp belum diatur!");
                window.location.href = "atur-wa.html";
                return;
            }

            const urlWA =
                "https://wa.me/" + nomorWA +
                "?text=" + encodeURIComponent(isiPesan);

            window.location.href = urlWA;
        }

        // Jika memilih Email
        else if (metode === "email") {

            const emailTujuan = "saepuloh@gmail.com";

            const subject = encodeURIComponent(
                "Pesan dari Personal Portfolio"
            );

            const body = encodeURIComponent(isiPesan);

            const urlEmail =
                "mailto:" + emailTujuan +
                "?subject=" + subject +
                "&body=" + body;

            window.location.href = urlEmail;
        }

        else {
            alert("Silakan pilih metode pengiriman!");
        }

    });

});
