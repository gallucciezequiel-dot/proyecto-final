const contenedor = document.getElementById("productos");

for (const producto of productos) {

    const card = document.createElement("article");

    card.classList.add("card");

    card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h4>${producto.nombre}</h4>
        <p>${producto.descripcion}</p>
        <h5>$${producto.precio}</h5>
        <button class="btn-comprar">Comprar</button>
    `;

    const boton = card.querySelector(".btn-comprar");

    boton.addEventListener("click", () => {
        agregarAlCarrito(producto);
    });

    contenedor.appendChild(card);

}