// MOSTRAR PRODUCTOS

function mostrarProductos(arrayProductos) {

    contenedorProductos.innerHTML = "";

    arrayProductos.forEach(producto => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <div class="card-body">

                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <p><strong>Medida:</strong> ${producto.medida}</p>
                <p class="precio">$${producto.precio.toLocaleString("es-AR")}</p>
                <button class="btn-agregar" id="${producto.id}">
                    Agregar al carrito
                </button>

            </div>

        `;

        contenedorProductos.appendChild(card);
    });

    agregarEventosBotones();

}

// EVENTOS BOTONES
function agregarEventosBotones() {

    const botones = document.querySelectorAll(".btn-agregar");
    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            agregarAlCarrito(Number(boton.id));
        });
    });

}

// AGREGAR AL CARRITO

function agregarAlCarrito(id) {
    const productoEncontrado = productos.find(producto => producto.id === id);
    const existe = carrito.find(item => item.id === id);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({
            ...productoEncontrado,
            cantidad: 1
        });

    }

    guardarCarrito();

    mostrarCarrito();

    Swal.fire({
        icon: "success",
        title: "Producto agregado",
        text: `${productoEncontrado.nombre} fue agregado al carrito.`,
        timer: 1200,
        showConfirmButton: false

    });

}

// MOSTRAR CARRITO

function mostrarCarrito() {
    contenedorCarrito.innerHTML = "";
    carrito.forEach(producto => {
        const item = document.createElement("div");
        item.className = "item-carrito";
        item.innerHTML = `

            <div>
                <h4>${producto.nombre}</h4>
                <p>Cantidad: ${producto.cantidad}</p>
            </div>

            <div>
                <p>$${(producto.precio * producto.cantidad).toLocaleString("es-AR")}</p>
            </div>

        `;

        contenedorCarrito.appendChild(item);
    });

    calcularTotal();

}

// CALCULAR TOTAL

function calcularTotal() {
    const total = carrito.reduce((acumulador, producto) => {
        return acumulador + (producto.precio * producto.cantidad);
    }, 0);

    totalCompra.textContent = `Total: $${total.toLocaleString("es-AR")}`;
}


// GUARDAR CARRITO
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}


// BUSCAR PRODUCTO
function buscarProducto(texto) {
    texto = texto.toLowerCase();
    const resultado = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );
    mostrarProductos(resultado);
}


// FILTRAR CATEGORÍA
function filtrarCategoria(categoria) {
    if (categoria === "Todos") {
        mostrarProductos(productos);
        return;
    }

    const filtrados = productos.filter(producto =>
        producto.categoria === categoria
    );

    mostrarProductos(filtrados);

}

// VACIAR CARRITO

function vaciarCarrito() {
    Swal.fire({
        title: "¿Vaciar carrito?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Sí",
        cancelButtonText: "Cancelar"
    }).then(resultado => {

        if (resultado.isConfirmed) {
            carrito = [];
            guardarCarrito();
            mostrarCarrito();
            Swal.fire({
                icon: "success",
                title: "Carrito vacío"
            });
        }
    });
}

// FINALIZAR COMPRA

function finalizarCompra() {
    if (carrito.length === 0) {
        Swal.fire({
            icon: "warning",
            title: "Tu carrito está vacío"
        });
        return;

    }
    Swal.fire({
        icon: "success",
        title: "¡Gracias por tu compra!",
        text: "En breve nos pondremos en contacto."
    });

    carrito = [];
    guardarCarrito();
    mostrarCarrito();

}