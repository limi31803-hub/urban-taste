
/* =========================
   URBAN TASTE - JAVASCRIPT
========================= */

// Mensaje de bienvenida
document.addEventListener("DOMContentLoaded", () => {
    console.log("Urban Taste cargado correctamente.");

    // Animación de aparición de productos
    const products = document.querySelectorAll(".product");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    products.forEach((product) => {
        observer.observe(product);
    });
});

const WHATSAPP_NUMBER = "519XXXXXXXX";

document.addEventListener("DOMContentLoaded", () => {

    const products = document.querySelectorAll(".product");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    products.forEach(product => observer.observe(product));

    document.querySelectorAll(".order-btn").forEach(button => {
        button.addEventListener("click", () => {

            const product = button.dataset.product;

            if (!/^\d{11,15}$/.test(WHATSAPP_NUMBER)) {
                alert("Configura primero el número de WhatsApp.");
                return;
            }

            const message = `Hola, quisiera información para pedir: ${product}.`;

            const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

            window.open(url, "_blank");
        });
    });

});
