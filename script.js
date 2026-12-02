
// FAHRENHEIT - Step 1 JavaScript

// Get the cart button
const cartButton = document.getElementById("cartButton");

// Get the menu button
const menuButton = document.getElementById("menuButton");

// Get the navigation links
const navLinks = document.querySelector(".nav-links");


// Cart button interaction
cartButton.addEventListener("click", function () {
    alert("Your shopping bag is empty. Explore our cakes!");
});


// Mobile menu interaction
menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

/* ======================================
   FAHRENHEIT - PRODUCT DATA
====================================== */

const products = [
    {
        id: 1,
        name: "Midnight Truffle",
        description: "Rich chocolate · 500 g",
        price: 650,
        badge: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 2,
        name: "Strawberry Reverie",
        description: "Strawberry cream · 500 g",
        price: 580,
        badge: "",
        image: "https://images.unsplash.com/photo-1565953525043-7c4f5b8f7b6?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 3,
        name: "Golden Biscoff",
        description: "Caramel biscuit · 500 g",
        price: 720,
        badge: "POPULAR",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e2a7f7d?auto=format&fit=crop&w=700&q=85"
    },

    {
        id: 4,
        name: "Velvet Affair",
        description: "Red velvet · 500 g",
        price: 620,
        badge: "",
        image: "https://images.unsplash.com/photo-1586788680434-30d324a2d5f0?auto=format&fit=crop&w=700&q=85"
    }
];


/* ======================================
   RENDER PRODUCTS
====================================== */

const productsGrid = document.getElementById("productsGrid");

function renderProducts() {

    productsGrid.innerHTML = products.map(product => {

        return `
            <article class="product-card">

                <div class="product-image-wrapper">

                    ${product.badge ? `
                        <span class="product-badge">
                            ${product.badge}
                        </span>
                    ` : ""}

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="product-image"
                        loading="lazy"
                    >

                </div>

                <div class="product-details">

                    <h3 class="product-name">
                        ${product.name}
                    </h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <div class="product-bottom">

                        <span class="product-price">
                            ₹${product.price.toLocaleString("en-IN")}
                        </span>

                        <button
                            class="add-to-cart-button"
                            data-product-id="${product.id}"
                        >
                            Add to Bag +
                        </button>

                    </div>

                </div>

            </article>
        `;

    }).join("");

}


// Display the products
renderProducts();

/* ======================================
   SIMPLE CART - STEP 4
====================================== */

let cart = [];

const cartCount = document.getElementById("cartCount");


// Listen for clicks on the product grid
productsGrid.addEventListener("click", function (event) {

    // Check if an Add to Bag button was clicked
    const button = event.target.closest(".add-to-cart-button");

    // If another area was clicked, stop
    if (!button) return;


    // Get the selected product ID
    const productId = Number(button.dataset.productId);


    // Find the product from our products array
    const selectedProduct = products.find(product => product.id === productId);

    if (!selectedProduct) return;


    // Add product to cart
    cart.push(selectedProduct);


    // Update the cart counter
    cartCount.textContent = cart.length;


    // Temporary button feedback
    button.textContent = "Added ✓";

    setTimeout(() => {
        button.textContent = "Add to Bag +";
    }, 1000);

});


// Cart button
cartButton.addEventListener("click", function () {

    if (cart.length === 0) {
        alert("Your shopping bag is empty.");
        return;
    }

    const cartSummary = cart.map(item => item.name).join("\n");

    alert(
        "Your Shopping Bag:\n\n" +
        cartSummary +
        "\n\nTotal: ₹" +
        cart.reduce((total, item) => total + item.price, 0)
    );

});

/* ======================================
   SCROLL REVEAL ANIMATION
====================================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach(function (element) {
    revealObserver.observe(element);
});

/* ==============================
   CUSTOM CAKE FORM
============================== */

const customCakeForm = document.getElementById("customCakeForm");
const deliveryDateInput = document.getElementById("deliveryDate");

// Prevent selecting past dates
if (deliveryDateInput) {
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    deliveryDateInput.min = localToday;
}

// Handle form submission
if (customCakeForm) {
    customCakeForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData(customCakeForm);

        const customerName = formData.get("customerName");
        const cakeFlavour = formData.get("cakeFlavour");
        const cakeSize = formData.get("cakeSize");
        const deliveryDate = formData.get("deliveryDate");
        const preference = formData.get("orderPreference");

        alert(
            `Thank you, ${customerName}!\n\n` +
            `Your custom cake inquiry has been prepared.\n\n` +
            `Flavour: ${cakeFlavour}\n` +
            `Size: ${cakeSize}\n` +
            `Date: ${deliveryDate}\n` +
            `Preference: ${preference}\n\n` +
            `DEMO ONLY: This inquiry has not been sent to the shop.`
        );

        customCakeForm.reset();
    });
}
