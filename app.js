const apiUrl = 'https://fakestoreapi.com/products';
const apiUrlDetail = 'https://fakestoreapi.com/products';
const listMain = document.querySelector('.list');
const userList = document.querySelector('.userList');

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

async function displayData() {
    const products = await getData();
    userList.innerHTML = "";

    userList.innerHTML = products.map(product => `
        <a class="card" href="product.html?id=${product.id}">
            <div class="userItem">
                <img src="${product.image}" class="img-country" alt="Country Picture">
                <p>${product.title}</p>
            </div>
        </a>
    `).join("");
}

displayData();

const params = new URLSearchParams(window.location.search);
const id = params.get('id');

async function getProduct(id) {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    const data = await response.json();
    console.log(data);
    return data;
}

async function displayProductDetail() {
    const productDetail = await getProduct(id);
    const div = document.querySelector('#detalle');
    console.log(productDetail);
    div.innerHTML = `
        <img src="${productDetail}" alt="Country Picture">
        <p>${productDetail[0].name.common}</p>
    `
}
displayProductDetail()
getProduct();
