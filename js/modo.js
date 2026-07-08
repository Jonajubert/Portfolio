// Selecciona el botón del modo claro/oscuro
const botonModo = document.getElementById("btnModo");

// aca se toma el evento del click en el boton
botonModo.addEventListener("click", function () {

    // Agrega o quita la clase modo-oscuro al body
    document.body.classList.toggle("modo-oscuro");

    // Cambia el texto del botón según el modo activo
    if (document.body.classList.contains("modo-oscuro")) {
        botonModo.textContent = "Modo claro";
    } else {
        botonModo.textContent = "Modo oscuro";
    }
});