// VARIABLES GLOBALES


let productos = [];
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// ELEMENTOS DEL DOM


const contenedorProductos = document.getElementById("contenedorProductos");
const contenedorCarrito = document.getElementById("contenedorCarrito");

const inputBusqueda = document.getElementById("inputBusqueda");

const botonesFiltro = document.querySelectorAll(".btn-filtro");

const totalCompra = document.getElementById("totalCompra");

const btnVaciar = document.getElementById("btnVaciar");

const btnFinalizar = document.getElementById("btnFinalizar");

// FETCH

async function cargarProductos() {

    try {
        const respuesta = await fetch("./data/data.json");
        productos = await respuesta.json();
        mostrarProductos(productos);
        mostrarCarrito();
    }

    catch (error) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "No fue posible cargar los productos."
        });
    }

}


// INICIALIZACIÓN
cargarProductos();


// BUSCADOR
inputBusqueda.addEventListener("input", () => {
    buscarProducto(inputBusqueda.value);
});

// FILTROS
botonesFiltro.forEach((boton) => {
    boton.addEventListener("click", () => {
        filtrarCategoria(boton.dataset.categoria);
    });

});


// BOTONES > Carrito
btnVaciar.addEventListener("click", vaciarCarrito);
btnFinalizar.addEventListener("click", finalizarCompra);