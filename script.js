let carrito = [];

function agregar(producto) {
    carrito.push(producto);
    actualizarCarrito();
}

function eliminar(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

function actualizarCarrito() {
    let lista = document.getElementById("lista-carrito");
    let contador = document.getElementById("contador");

    lista.innerHTML = "";

    carrito.forEach(function(prod, index) {
        let item = document.createElement("li");

        item.innerText = prod + " ";

        let boton = document.createElement("button");
        boton.innerText = "❌";
        boton.onclick = function() {
            eliminar(index);
        };

        item.appendChild(boton);
        lista.appendChild(item);
    });

    contador.innerText = carrito.length;
}