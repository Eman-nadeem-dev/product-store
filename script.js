let products = [
    {
        name: "Laptop",
        price: 85000,
        category: "Electronics",
        image: "OIP.webp"
    },
    {
        name: "Head Phones",
        price: 24000,
        category: "Electronics",
        image: "OIP2.png"

    },

    {
        name: "T-shirts",
        price: 5000,
        category: "Clothing",
        image: "OIP3.png"

    },
    {
        name: "Jeans",
        price: 5000,
        category: "Clothing",
        image: "OIP4.png"

    },

    {
        name: "Running shoes",
        price: 9000,
        category: "Shoes",
        image: "OIP5.png"

    },

    {
        name: "Sneakers",
        price: 10000,
        category: "Shoes",
        image: "OIP6.png"

    },

]

let cart =[]


// Display products using js



let displayProduct = function () {
    let productContainer = document.getElementById("productContainer")

    products.forEach(function (product) {

        let productCard = `
        <div class="product-card">
        <img src="${product.image}">
        <h2> ${product.name}</h2>
        <p>${product.category} </p>
        <h3> ${product.price} </h3>
        <button>View Detail</button>
        <button class="add-cart" data-name="${product.name}">Add to Cart</button>
        
        </div>
        `
        productContainer.innerHTML += productCard

    });

}

displayProduct()

// Filters by using buttons

let productContainer = document.getElementById("productContainer")

let categoryButtons = document.querySelectorAll("[data-category]");
categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let category = button.dataset.category;

        if (category === "all") {
            productContainer.innerHTML = "";
            displayProduct();
            return;
        }

        let productFilter = products.filter(function (product) {
            return product.category === category

        });
        productContainer.innerHTML = "";

        productFilter.forEach((product) => {

         let productCard = `
        <div class="product-card">
        <img src="${product.image}">
        <h2> ${product.name}</h2>
        <p>${product.category} </p>
        <h3> ${product.price} </h3>
        <button>View Detail</button>
         <button class="add-cart" data-name="${product.name}">Add to Cart</button>
        </div>
        `
            productContainer.innerHTML += productCard


        })



    });

});

// Search button

let searchInput = document.querySelector(".search-button")


searchInput.addEventListener("input", function () {
    let searchValue = searchInput.value;

    let searchProduct = products.filter(function (product) {
        return product.name.toLowerCase().includes(searchValue.toLowerCase())
    });

    productContainer.innerHTML = ""
    searchProduct.forEach(function (product) {

        let productCard = `
        <div class="product-card">
        <img src="${product.image}">
        <h2> ${product.name}</h2>
        <p>${product.category} </p>
        <h3> ${product.price} </h3>
        <button>View Detail</button>
         <button class="add-cart" data-name="${product.name}">Add to Cart</button>
        </div>
        `
        productContainer.innerHTML += productCard

    });

});


// Sort button
let sortButton = document.querySelectorAll("[data-sort]")

sortButton.forEach(function (button) {
    button.addEventListener("click",  () => {
        let sort = button.dataset.sort

        if (sort === "low") {
            products.sort((a, b) => {
                return a.price - b.price
            });
            productContainer.innerHTML = ""

            displayProduct()
        }

        if (sort === "high") {
            products.sort((a, b) => {
                return b.price - a.price
            });
            productContainer.innerHTML = ""
            displayProduct()
        }
    })
})

// ADD TO CART BUTTON


let cartIcon=document.querySelector(".icon2")
let Cartsidebar = document.getElementById("Cartsidebar")
cartIcon.addEventListener("click", function(){

    Cartsidebar.style.right="0";

});

let closeCart = document.getElementById("closeCart");

closeCart.addEventListener("click", function(){
     Cartsidebar.style.right="-400px";
});

productContainer.addEventListener("click", function(event){
    if(event.target.classList .contains("add-cart")){
        let productName = event.target.dataset.name

        let selectedProduct = products.find(function(product){
             return product.name === productName
        })

        cart.push(selectedProduct);
        displayCart()
    }
});

function displayCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach(function (product, index) {

        let cartProduct = `
            <div class="cart-product">

                <img src="${product.image}">

                <div>
                    <h3>${product.name}</h3>
                    <p>Rs. ${product.price}</p>
                </div>

                <button class="delete-cart" data-index="${index}">
                    <i class="bi bi-trash"></i>
                </button>

            </div>
        `;

        cartItems.innerHTML += cartProduct;

    });

    calculateTotal();
}

document.getElementById("cartItems").addEventListener("click", function (event) {

    if (event.target.closest(".delete-cart")) {

        let button = event.target.closest(".delete-cart");

        let index = button.dataset.index;

        cart.splice(index, 1);

        displayCart();
    }

});

function calculateTotal(){
    let total= 0

    cart.forEach(function(product){
        total = total+product.price
    });

    document.getElementById("cartTotal").textContent= total;
}