
document.addEventListener("DOMContentLoaded", function() {

    // Tahun otomatis
    document.getElementById("year").textContent =
        new Date().getFullYear();

    // KONTAK PEMILIK PORTFOLIO
    const nomorWA = "6283157182514";
    const emailTujuan = "eboll3470@gmail.com";

    // Form kontak
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const nama = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const pesan = document.getElementById("message").value.trim();
        const metode = document.getElementById("metode").value;

        const isiPesan =
            "Halo, saya ingin menghubungi Anda.\n\n" +
            "Nama: " + nama + "\n" +
            "Email: " + email + "\n" +
            "Nomor Telepon: " + phone + "\n" +
            "Pesan: " + pesan;

        // PILIHAN WHATSAPP
        if (metode === "whatsapp") {

            const urlWA =
                "https://wa.me/" + nomorWA +
                "?text=" + encodeURIComponent(isiPesan);

            window.open(urlWA, "_blank");

        }

        // PILIHAN EMAIL
        else if (metode === "email") {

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
