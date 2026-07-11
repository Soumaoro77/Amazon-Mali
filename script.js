let cart = 0;

let cartCount = document.getElementById("cart-count");

let productsContainer = document.getElementById("products");

let searchInput = document.getElementById("searchInput");

let cartItemsContainer = document.getElementById("cart-items");

let totalPriceElement = document.getElementById("total-price");

let cartProducts = [];

let total = 0;

let products = [

    {
        name: "iPhone 15",
        price: "650 000 FCFA",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },

    {
        name: "Samsung Galaxy",
        price: "450 000 FCFA",
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500"
    },

    {
        name: "Ordinateur HP",
        price: "550 000 FCFA",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },

    {
        name: "Casque Gaming",
        price: "75 000 FCFA",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },

    {
        name: "Nike Air Max",
        price: "95 000 FCFA",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },

    {
        name: "Montre Connectée",
        price: "120 000 FCFA",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    }

    {
    name: "PlayStation 5",
    price: "450 000 FCFA",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94c?w=500"
}

];

function displayProducts(productsArray){

    productsContainer.innerHTML = "";

    productsArray.forEach(function(product){

        productsContainer.innerHTML += `

        <div class="product-card">

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <p>${product.price}</p>

            <button>Acheter</button>

        </div>

        `;

    });

    let buttons = document.querySelectorAll(".product-card button");

    buttons.forEach(function(button){

        button.addEventListener("click", function(){

            cart++;

            cartCount.innerHTML = `Panier (${cart})`;

            let productPrice = parseInt(product.price.replace(/\s/g, ""));

            cartProducts.push(product);

            total += productPrice;

          cartItemsContainer.innerHTML += `

<div class="cart-item">

    <span>${product.name}</span>

    <span>${product.price}</span>

    <button class="remove-btn" data-price="${productPrice}">

        Supprimer

    </button>

</div>

`;

            <div class="cart-item">

                <span>${product.name}</span>

                <span>${product.price}</span>

            </div>

            `;

            totalPriceElement.innerHTML = `Total : ${total.toLocaleString()} FCFA`;

            alert("Produit ajouté au panier");

        });

    });

}

displayProducts(products);

searchInput.addEventListener("keyup", function(){

    let searchValue = searchInput.value.toLowerCase();

    let filteredProducts = products.filter(function(product){

        return product.name.toLowerCase().includes(searchValue);

    });

    displayProducts(filteredProducts);

});