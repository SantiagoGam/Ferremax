function obtenerCarrito() {
    return JSON.parse(localStorage.getItem("carrito")) || [];
}

function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(producto) {
    let carrito = obtenerCarrito();
    carrito.push(producto);
    guardarCarrito(carrito);
    actualizarContador();
    alert("Producto agregado al carrito");
}

function actualizarContador() {
    let carrito = obtenerCarrito();
    let contador = document.getElementById("contador-carrito");
    if (contador) {
        contador.textContent = carrito.length;
    }
}

// 🔥 IMPORTANTE: Esperar a que el navbar cargue
document.addEventListener("DOMContentLoaded", function () {
    setTimeout(actualizarContador, 500);
});