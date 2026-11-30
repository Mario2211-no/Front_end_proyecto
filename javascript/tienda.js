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
            <a id="productBtn${product.id}" class="Ver-descripcion">
                ver descripcion
            </a>
            <a id="btn_agregar-${product.id}" class="carito">
                <i class="card_cart"></i> Agregar
            </a>
        </div>
    `;
}

//funcion que usa map, ya que el for each requiere mas tipeo, y hace el mismo resultado.
function draw_product(products) {
    const container = document.querySelector('.products_container');
    container.innerHTML = products.map(p => crear_item(p)).join("")
}