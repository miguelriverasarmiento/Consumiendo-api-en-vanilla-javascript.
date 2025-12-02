const apiUrl = 'https://fakestoreapi.com/products';
const apiUrlDetail = 'https://fakestoreapi.com/products';
const listMain = document.querySelector('.list');
const userList = document.querySelector('.userList');

let products = [];
let currentPage = 1;
const perPage = 6;

// comsumiendo api con todos los productos-------------------

async function getData() {
    try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    const data = await response.json();
    console.log(data);
    return data;
} catch (error) {
    console.error('There has been a problem with your fetch operation:', error);
    }
}

// mostrando productos con map() ------------------------

async function displayData() {
    
    const start = (currentPage - 1) * perPage;
    const end = start + perPage;

    const pageItems = products.slice(start, end);

    userList.innerHTML = pageItems.map(product => `
        <a class="card" href="product.html?id=${product.id}">
            <div class="userItem">
                <img src="${product.image}" class="img-product" alt="product Picture">
                <p>${product.title}</p>
            </div>
        </a>
    `).join("");
}

// Actualizar botones prev y next

function updateBottons() {
    const totalPages = Math.ceil(products.length / perPage); // Math.ceil redondea a numero entero, hacia el infinito positivo.
    
    document.querySelector('#prev').disabled = currentPage === 1;
    document.querySelector('#next').disabled = currentPage === totalPages;

    document.querySelector('#page-info').textContent = `Pagina ${currentPage} de ${totalPages}`
}

// Accion prev

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        displayData();
        updateBottons();
    }
}

// Accion next

function nextPage() {
    const totalPages = Math.ceil(products.length / perPage);
    if (currentPage < totalPages) {
        currentPage++;
        displayData();
        updateBottons();
    } 
}

//Inicializar

async function init() {
    products = await getData();
    displayData();
    updateBottons();
}

init();

//mostrar producto individual con params --------------

const params = new URLSearchParams(window.location.search);
const id = params.get('id');

async function getProduct(id) {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const data = await response.json();
    return data;
}

async function displayProductDetail() {
    const productDetail = await getProduct(id);
    const div = document.querySelector('#detalle');
    div.innerHTML = `
        <div class="img-one">
            <img src="${productDetail?.image}" class="img-productDetail" alt="Product Picture">
        </div>
        <div class="p-div">
            <p>${productDetail?.title}</p>
            <p>Price: ${productDetail?.price}</p>
            <p>Description: ${productDetail?.description}</p>
        </div>
    `
}
displayProductDetail()
getProduct();
