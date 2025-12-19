const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

async function getProduct() {
    try {
        const res = await fetch(`https://dummyjson.com/products`);
        const data = await res.json();

        const container = document.getElementById("productlist");

        if (!container) return;

        container.innerHTML = data.products.map(product =>
            `<div class="col-md-4">
            <div class="card h-100 shadow-sm">
                <img src="${product.thumbnail}" alt="${product.title}" class="card-img-top" style="height: 250px; object-fit: contain;">
                <div class="card-body">
                    <h5 class="card-title">${product.title}</h5>
                    <p class="card-text text-muted">${product.description.substring(0, 80)}...</p>
                </div>
                <div class="card-footer d-flex justify-content-between align-items-center">
                    <span class="fw-bold">$${product.price}</span>
                    <button onclick="openDetails(${product.id})" class="btn btn-dark btn-sm">Read More</button>
                </div>
            </div>
        </div>`
        ).join("");

    } catch (error) {
        console.log("error", error);
    }
}

function openDetails(id) {
    window.location.href = `product.html?id=${id}`;
}


async function loadSingleProduct() {
    if (!productId) return;

    try {
        const res = await fetch(`https://dummyjson.com/products/${productId}`);
        const product = await res.json();

        const detailsContainer = document.getElementById("productDetails");

        if (!detailsContainer) return;

        detailsContainer.innerHTML = `
        <div class="col-md-5">
            <img src="${product.thumbnail}" class="img-fluid rounded">
        </div>

        <div class="col-md-7">
            <h2>${product.title}</h2>
            <p class="text-muted">${product.description}</p>
            <h3 class="text-success">$${product.price}</h3>
            <button class="btn btn-danger mt-3">Buy Now</button>
        </div>
        `;
    } catch (err) {
        console.log("Error loading product", err);
    }
}

getProduct();
loadSingleProduct();
