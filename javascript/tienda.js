const API_URL = 'https://fakestoreapi.com/products'
let all_products = [] //Se crea el array vacio para despues insertarle los items

fetch(API_URL)
    .then(response => response.json())
    .then(data => {
        all_products = data
        draw_product(all_products);
        //console.log(data); //solo para llamar en consola
    })


//crear una carta llamando datos de items en el array
function crear_item(product) {
    const titulo = product.title.substring(0, 20) + '...'; //limita el titulo a 20 caracteres [cada vez que se llama a un item] y concatena ...
    return `
            <div class="product">
            <img src="${product.image}" alt="${product.title}" />
            <div class="productDesc">
                <span>${product.category}</span>
                <h4>${titulo}</h4>
                <h5>$${product.price.toFixed(2)}</h5> 
            </div>
            <a id="productBtn${product.id}" class="ver_descripcion">
                ver descripción
            </a>
            <a id="btn_agregar-${product.id}" class="carrito">
                <button class="card_cart">Agregar</button> 
            </a>
        </div>
    `;
}

//funcion que usa map, ya que el for each requiere mas tipeo, y hace el mismo resultado.
function draw_product(products) {
    const container = document.querySelector('.products_container');
    container.innerHTML = products.map(p => crear_item(p)).join("");
    eventoBtn();
}

//evento de click al boton de "agregar producto", para despues poder ser usado en local storage. y abrir el modal

function eventoBtn() {
    all_products.forEach(product => { //usar backticks
        const boton = document.getElementById(`btn_agregar-${product.id}`)
        if (boton) {
            boton.addEventListener('click', () => {
                agregarCarrito(product);
            })
        }

        const btn_info = document.getElementById(`productBtn${product.id}`)
        if (btn_info) {
            btn_info.addEventListener('click', () => { abrir_modal(product) });
        }
    })
}

//agregar al carrito

function agregarCarrito(product) {
    let carrito = JSON.parse(localStorage.getItem('shop_cart')) || [];

    const id_rep = carrito.findIndex(item => item.id === product.id);

    //verificacion de elementos repetidos antes de añadir al carrito
    if (id_rep !== -1) {
        carrito[id_rep].cantidad++;
    } else {

        carrito.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            cantidad: 1
        })
    }

    localStorage.setItem('shop_cart', JSON.stringify(carrito));
}

//funcionalidad de modal

function abrir_modal(product){
    document.getElementById('modalImg').src = product.image;
    document.getElementById('modalImg').alt = product.title;
    document.getElementById('modalTitulo').textContent = product.title;
    document.getElementById('modalDesc').textContent = product.description;
    document.getElementById('modalPrecio').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('overlayModal').classList.add('visible');

}

function cerrar_modal(){
    document.getElementById('overlayModal').classList.remove('visible')
}
document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('btnCerrar').addEventListener('click',(cerrar_modal));
})