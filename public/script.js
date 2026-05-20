let cart = JSON.parse(localStorage.getItem("cart")) || [];

fetch("/products")
.then(res => res.json())
.then(products => {

    const productsDiv = document.getElementById("products");

    products.forEach(product => {

        productsDiv.innerHTML += `
            <div class="card">
                <img src="${product.image}" width="200">
                <h2>${product.name}</h2>
                <p>₹${product.price}</p>

                <button onclick='addToCart(${JSON.stringify(product)})'>
                    Add To Cart
                </button>
            </div>
        `;
    });
});

function addToCart(product){

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added To Cart");
}