let productosOriginales = [];
let carrito = [];

// Carga externa de datos (URL QUE SOLICITA BORJA EN EL ENUNCIADO)
async function cargarAPI() {
    try {
        const res = await fetch('https://dummyjson.com/products');
        const data = await res.json();
        productosOriginales = data.products;
        mostrarProductos(productosOriginales);
    } catch (e) { console.error("Error API", e); }
}

function mostrarProductos(lista) {
    const contenedor = document.getElementById('contenedor-productos');
    contenedor.innerHTML = ""; 
    lista.forEach(p => {
        const div = document.createElement('div');
        div.classList.add('card', 'animate__animated', 'animate__fadeIn');
        div.innerHTML = `
            <img src="${p.thumbnail}">
            <h4>${p.title}</h4>
            <p>${p.category} | ${p.price}€</p>
            <button onclick="agregar(${p.id})">añadir a carrito</button>
        `;
        contenedor.appendChild(div);
    });
}

// Filtros de la busqueda
document.getElementById('btnFiltrar').addEventListener('click', () => {
    const min = parseFloat(document.getElementById('precioMin').value) || 0;
    const cat = document.getElementById('categoria').value.toLowerCase();
    const mar = document.getElementById('marca').value.toLowerCase();

    const filtrados = productosOriginales.filter(p => 
        p.price >= min && 
        p.category.toLowerCase().includes(cat) && 
        p.brand.toLowerCase().includes(mar)
    );
    mostrarProductos(filtrados);
});

// la logica del Carrito
function agregar(id) {
    const prod = productosOriginales.find(p => p.id === id);
    carrito.push(prod);
    actualizarCarrito();
}

function actualizarCarrito() {
    const listaUI = document.getElementById('lista-carrito');
    const totalUI = document.getElementById('total-precio');
    listaUI.innerHTML = "";
    let total = 0;

    carrito.forEach(p => {
        total += p.price;
        const li = document.createElement('div');
        li.innerText = `${p.title} - ${p.price}€`;
        listaUI.appendChild(li);
    });
    totalUI.innerText = `Total: ${total}€`;
}

// El botón comprar con mensaje un específico que pide
document.getElementById('btnComprar').addEventListener('click', () => {
    const suma = carrito.reduce((acc, p) => acc + p.price, 0);
    if (carrito.length === 0) return Swal.fire("Carrito vacío");

    Swal.fire({
        title: '¿Estás seguro?',
        text: `vas a realizar una compra por valor de ${suma}.`, 
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Aceptar'
    }).then((result) => {
        if (result.isConfirmed) {
            carrito = [];
            actualizarCarrito();
            Swal.fire('¡Éxito!', 'Carrito vaciado', 'success');
        }
    });
});

cargarAPI();