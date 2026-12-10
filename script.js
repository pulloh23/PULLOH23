
// Menampilkan tahun secara otomatis
document.getElementById("year").textContent =
    new Date().getFullYear();

// Form kontak
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("Pesan dari Portfolio");
    const body = encodeURIComponent(
        "Nama: " + name +
        "\nEmail: " + email +
        "\nPesan: " + message
    );

    document.getElementById("formInfo").textContent =
        "Membuka aplikasi email...";

    window.location.href =
        "pulloh:saepuloh@gmail.com?subject=" +
        subject + "&body=" + body;
});
