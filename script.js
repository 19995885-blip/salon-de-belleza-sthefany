// Mensaje de bienvenida
window.addEventListener("load", () => {
    console.log("Sala de Belleza Sthefany cargada correctamente ✨");
});

// Animación al pasar el mouse por las tarjetas
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px) scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });
});

// Botón WhatsApp
function abrirWhatsApp() {
    window.open(
        "https://wa.me/50378722311",
        "_blank"
    );
}

// Mostrar mensaje al seleccionar un servicio
cards.forEach(card => {
    card.addEventListener("click", () => {

        const servicio =
        card.querySelector("h3").textContent;

        alert(
            "💖 Gracias por interesarte en: " +
            servicio +
            "\n\nContáctanos al 78722311 para más información."
        );

    });
});