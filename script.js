
document.addEventListener("DOMContentLoaded", function() {

    // TAHUN OTOMATIS
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // DATA KONTAK PEMILIK PORTFOLIO
    const nomorWA = "6283157182514";
    const emailTujuan = "eboll3470@gmail.com";

    // MENGAMBIL FORM CONTACT
    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // MENGAMBIL DATA PENGUNJUNG
        const nama = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const pesan = document.getElementById("message").value.trim();
        const metode = document.getElementById("metode").value;

        // VALIDASI
        if (!nama || !email || !phone || !pesan || !metode) {
            alert("Semua kolom wajib diisi!");
            return;
        }

        // MEMBUAT ISI PESAN
        const isiPesan =
            "HALO, SAYA INGIN MENGHUBUNGI ANDA\n\n" +
            "Nama: " + nama + "\n" +
            "Email: " + email + "\n" +
            "Nomor Telepon: " + phone + "\n\n" +
            "Pesan:\n" + pesan;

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
                "Pesan dari Website Portfolio Saepuloh"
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
