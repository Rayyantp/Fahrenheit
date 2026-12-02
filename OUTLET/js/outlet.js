
// ==========================================
// FAHRENHEIT OUTLET PORTAL
// LOGIN FUNCTION
// ==========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Login backend is not connected yet.");
    });
}


// ==========================================
// REGISTRATION FUNCTION
// ==========================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        alert("Registration completed! Backend and admin approval will be connected later.");
    });
}


// ==========================================
// COMMON CAKE CATALOGUE
// DEMO PRICES ONLY
// ==========================================

const cakes = [
    {
        id: 1,
        name: "Chocolate Cake",
        image:"images/chocolate-cake.jpg.jpeg",
        description: "Rich and delicious chocolate cake.",
        sizes: [
            { name: "½ KG", price: 450 },
            { name: "1 KG", price: 850 },
            { name: "1½ KG", price: 1250 },
            { name: "2 KG", price: 1650 }
        ]
    },
    {
        id: 2,
        name: "Black Forest Cake",
        image: "images/black-forest.jpg.jpeg",
        description: "Classic black forest with chocolate.",
        sizes: [
            { name: "½ KG", price: 500 },
            { name: "1 KG", price: 950 },
            { name: "1½ KG", price: 1400 },
            { name: "2 KG", price: 1850 }
        ]
    },
    {
        id: 3,
        name: "Vanilla Cake",
         image:"images/vanilla-cake.jpg.jpeg",
        description: "Soft vanilla cake with cream.",
        sizes: [
            { name: "½ KG", price: 400 },
            { name: "1 KG", price: 750 },
            { name: "1½ KG", price: 1100 },
            { name: "2 KG", price: 1450 }
        ]
    },
    {
        id: 4,
        name: "Red Velvet Cake",
         image:"images/red-velvet.jpg.jpeg",
        description: "Premium red velvet cream cake.",
        sizes: [
            { name: "½ KG", price: 550 },
            { name: "1 KG", price: 1050 },
            { name: "1½ KG", price: 1550 },
            { name: "2 KG", price: 2050 }
        ]
    }
];


// ==========================================
// ORDER PAGE ELEMENTS
// ==========================================

const cakeCatalogue = document.getElementById("cakeCatalogue");
const cartItems = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");
const cartTotal = document.getElementById("cartTotal");
const reviewOrderBtn = document.getElementById("reviewOrderBtn");

let cart = [];


// ==========================================
// DISPLAY CAKES
// ==========================================

if (cakeCatalogue) {

    function displayCakes() {

        cakeCatalogue.innerHTML = cakes.map(cake => `
            <div class="cake-card">

            <div class="cake-image">
    <img src="${cake.image}" alt="${cake.name}">
</div>


                <div class="cake-details">

                    <h4>${cake.name}</h4>

                    <p>${cake.description}</p>

                    <label for="size-${cake.id}">
                        Select Size
                    </label>

                    <select id="size-${cake.id}">
                        ${cake.sizes.map((size, index) => `
                            <option value="${index}">
                                ${size.name} - ₹${size.price}
                            </option>
                        `).join("")}
                    </select>

                    <label for="quantity-${cake.id}">
                        Quantity
                    </label>

                    <input
                        type="number"
                        id="quantity-${cake.id}"
                        value="1"
                        min="1"
                        max="100"
                    >

                    <button
                        type="button"
                        class="add-to-order"
                        data-cake-id="${cake.id}">
                        Add to Order
                    </button>

                </div>
            </div>
        `).join("");
    }


    // ======================================
    // ADD CAKE TO CART
    // ======================================

    cakeCatalogue.addEventListener("click", function (event) {

        const button = event.target.closest(".add-to-order");

        if (!button) return;

        const cakeId = Number(button.dataset.cakeId);

        const cake = cakes.find(item => item.id === cakeId);

        const sizeIndex = Number(
            document.getElementById(`size-${cakeId}`).value
        );

        const quantity = Number(
            document.getElementById(`quantity-${cakeId}`).value
        );

        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
            alert("Please enter a quantity between 1 and 100.");
            return;
        }

        const selectedSize = cake.sizes[sizeIndex];

        const existingItem = cart.find(item =>
            item.cakeId === cakeId &&
            item.size === selectedSize.name
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                cakeId: cakeId,
                name: cake.name,
                size: selectedSize.name,
                price: selectedSize.price,
                quantity: quantity
            });
        }

        displayCart();

        alert(cake.name + " added to your order!");
    });


    // ======================================
    // DISPLAY CART AND CALCULATE TOTAL
    // ======================================

    function displayCart() {

        if (cart.length === 0) {

            emptyCart.style.display = "block";
            cartItems.innerHTML = "";
            cartTotal.textContent = "₹0";

            return;
        }

        emptyCart.style.display = "none";

        let total = 0;

        cartItems.innerHTML = cart.map((item, index) => {

            const subtotal = item.price * item.quantity;

            total += subtotal;

            return `
                <div class="cart-item">

                    <div>
                        <strong>${item.name}</strong>
                        <p>${item.size} × ${item.quantity}</p>
                        <small>₹${item.price} each</small>
                    </div>

                    <div>
                        <strong>₹${subtotal.toLocaleString("en-IN")}</strong>

                        <button
                            type="button"
                            class="remove-item"
                            data-index="${index}">
                            Remove
                        </button>
                    </div>

                </div>
            `;

        }).join("");

        cartTotal.textContent = "₹" + total.toLocaleString("en-IN");
    }


    // ======================================
    // REMOVE CART ITEM
    // ======================================

    cartItems.addEventListener("click", function (event) {

        const button = event.target.closest(".remove-item");

        if (!button) return;

        const index = Number(button.dataset.index);

        cart.splice(index, 1);

        displayCart();
    });


    // ======================================
    // REVIEW ORDER
    // ======================================

    if (reviewOrderBtn) {

        reviewOrderBtn.addEventListener("click", function () {

            if (cart.length === 0) {
                alert("Please add at least one cake to your order.");
                return;
            }

            const deliveryDate =
                document.getElementById("deliveryDate").value;

            const notes =
                document.getElementById("orderNotes").value.trim();

            if (!deliveryDate) {
                alert("Please select a requested delivery date.");
                return;
            }

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const selectedDate = new Date(deliveryDate + "T00:00:00");

            if (selectedDate < today) {
                alert("Please select today or a future delivery date.");
                return;
            }

            let total = 0;

            let summary = "FAHRENHEIT ORDER REVIEW\n\n";

            cart.forEach(item => {

                const subtotal = item.price * item.quantity;

                total += subtotal;

                summary +=
                    item.name + " - " +
                    item.size + " × " +
                    item.quantity + " = ₹" +
                    subtotal + "\n";
            });

            summary += "\nDelivery Date: " + deliveryDate;
            summary += "\nEstimated Total: ₹" + total;

            if (notes) {
                summary += "\nNotes: " + notes;
            }

            alert(
                summary +
                "\n\nThis is a demonstration. No order has been submitted."
            );
        });
    }


    // ======================================
    // SET MINIMUM DELIVERY DATE
    // ======================================

    const deliveryDateInput = document.getElementById("deliveryDate");

    if (deliveryDateInput) {

        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        deliveryDateInput.min = `${year}-${month}-${day}`;
    }


    // ======================================
    // START ORDER PAGE
    // ======================================

    displayCakes();
    displayCart();

}

