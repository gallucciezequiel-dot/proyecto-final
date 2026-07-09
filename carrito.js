let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const lista = document.getElementById("lista-carrito");
const total = document.getElementById("total");

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(producto) {

    carrito.push(producto);

    guardarCarrito();

    actualizarContador();

}

function actualizarContador() {

    const contador = document.getElementById("contador-carrito");

    if (contador) {
        contador.textContent = carrito.length;
    }

}

function mostrarCarrito() {

    if (!lista) return;

    lista.innerHTML = "";

    let suma = 0;

    carrito.forEach((producto, index) => {

        suma += producto.precio;

        lista.innerHTML += `

        <article class="card">

            <img src="${producto.imagen}" width="120">

            <h3>${producto.nombre}</h3>

            <p>$${producto.precio}</p>

            <button onclick="eliminarProducto(${index})">
                Eliminar
            </button>

        </article>

        `;

    });

    total.textContent = `Total: $${suma}`;

}

function eliminarProducto(index){

    carrito.splice(index,1);

    guardarCarrito();

    mostrarCarrito();

    actualizarContador();

}

const vaciar=document.getElementById("vaciar-carrito");

if(vaciar){

vaciar.addEventListener("click",()=>{

carrito=[];

guardarCarrito();

mostrarCarrito();

actualizarContador();

});

}

mostrarCarrito();

actualizarContador();