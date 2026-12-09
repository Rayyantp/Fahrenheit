
/* ==========================================
   FAHRENHEIT OUTLET PORTAL
   COMPLETE OUTLET JAVASCRIPT
========================================== */


/* ==========================================
   COMMON POPUP FUNCTION
========================================== */

function outletPopup(message, type = "info", title = "") {
    if (typeof window.showPopup === "function") {
        window.showPopup(message, type, title);
    } else {
        console.error("Popup system not loaded:", message);
    }
}


/* ==========================================
   LOGIN FUNCTION
========================================== */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        outletPopup(
            "Login backend is not connected yet.",
            "info",
            "Login Information"
        );
    });
}


/* ==========================================
   REGISTRATION FUNCTION
========================================== */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const password = document.getElementById("password")?.value || "";
        const confirmPassword =
            document.getElementById("confirmPassword")?.value || "";

        if (password !== confirmPassword) {
            outletPopup(
                "Passwords do not match!",
                "error",
                "Password Error"
            );
            return;
        }

        outletPopup(
            "Registration completed! Backend and admin approval will be connected later.",
            "success",
            "Registration Successful"
        );
    });
}


/* ==========================================
   COMMON CAKE CATALOGUE
   DEMO PRICES ONLY
========================================== */

const cakes = [
    {
        id: 1,
        name: "Chocolate Cake",
        image: "images/chocolate-cake.jpg.jpeg",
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
        image: "images/vanilla-cake.jpg.jpeg",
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
        image: "images/red-velvet.jpg.jpeg",
        description: "Premium red velvet cream cake.",
        sizes: [
            { name: "½ KG", price: 550 },
            { name: "1 KG", price: 1050 },
            { name: "1½ KG", price: 1550 },
            { name: "2 KG", price: 2050 }
        ]
    }
];


/* ==========================================
   ORDER PAGE ELEMENTS
========================================== */

const cakeCatalogue = document.getElementById("cakeCatalogue");
const cartItems = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");
const cartTotal = document.getElementById("cartTotal");
const reviewOrderBtn = document.getElementById("reviewOrderBtn");

let cart = [];


/* ==========================================
   DISPLAY CAKES
========================================== */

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


    /* ======================================
       ADD CAKE TO CART
    ====================================== */

    cakeCatalogue.addEventListener("click", function (event) {

        const button = event.target.closest(".add-to-order");

        if (!button) return;

        const cakeId = Number(button.dataset.cakeId);

        const cake = cakes.find(item => item.id === cakeId);

        if (!cake) {
            outletPopup(
                "The selected cake could not be found.",
                "error",
                "Cake Not Found"
            );
            return;
        }

        const sizeInput = document.getElementById(`size-${cakeId}`);
        const quantityInput = document.getElementById(`quantity-${cakeId}`);

        const sizeIndex = Number(sizeInput.value);
        const quantity = Number(quantityInput.value);

        if (
            !Number.isInteger(quantity) ||
            quantity < 1 ||
            quantity > 100
        ) {
            outletPopup(
                "Please enter a quantity between 1 and 100.",
                "warning",
                "Invalid Quantity"
            );
            return;
        }

        const selectedSize = cake.sizes[sizeIndex];

        if (!selectedSize) return;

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

        // POPUP APPEARS IMMEDIATELY AFTER ADDING CAKE
        outletPopup(
            cake.name + " added to your order!",
            "success",
            "Added to Order!"
        );
    });


    /* ======================================
       DISPLAY CART AND CALCULATE TOTAL
    ====================================== */

   
function displayCart() {

    if (!cartItems || !emptyCart || !cartTotal) return;

    // Empty cart
    if (cart.length === 0) {
        emptyCart.style.display = "block";
        cartItems.innerHTML = "";
        cartTotal.textContent = "₹0";
        return;
    }

    emptyCart.style.display = "none";

    let total = 0;

    // Create selected cakes table
    cartItems.innerHTML = `
        <div class="cart-table-wrapper">
            <table class="cart-table">

                <thead>
                    <tr>
                        <th>Sl. No.</th>
                        <th>Cake Name</th>
                        <th>Size</th>
                        <th>Quantity</th>
                        <th>Unit Price</th>
                        <th>Subtotal</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    ${cart.map((item, index) => {

                        const subtotal = item.price * item.quantity;
                        total += subtotal;

                        return `
                            <tr>
                                <td>${index + 1}</td>

                                <td class="cart-cake-name">
                                    ${item.name}
                                </td>

                                <td>${item.size}</td>

                                <td>${item.quantity}</td>

                                <td>
                                    ₹${item.price.toLocaleString("en-IN")}
                                </td>

                                <td>
                                    <strong>
                                        ₹${subtotal.toLocaleString("en-IN")}
                                    </strong>
                                </td>

                                <td>
                                    <button
                                        type="button"
                                        class="cart-remove-btn remove-item"
                                        data-index="${index}">
                                        Remove
                                    </button>
                                </td>
                            </tr>
                        `;

                    }).join("")}
                </tbody>

            </table>
        </div>
    `;

    // Update estimated total
    cartTotal.textContent = "₹" + total.toLocaleString("en-IN");
}



    /* ======================================
       REMOVE CART ITEM
    ====================================== */

    if (cartItems) {

        cartItems.addEventListener("click", function (event) {

            const button = event.target.closest(".remove-item");

            if (!button) return;

            const index = Number(button.dataset.index);

            if (!Number.isInteger(index) || index < 0 || index >= cart.length) {
                return;
            }

            const removedCake = cart[index].name;

            cart.splice(index, 1);

            displayCart();

            outletPopup(
                removedCake + " removed from your cart.",
                "info",
                "Item Removed"
            );
        });
    }


    /* ======================================
       REVIEW ORDER
    ====================================== */

    if (reviewOrderBtn) {

        reviewOrderBtn.addEventListener("click", function () {

            if (cart.length === 0) {
                outletPopup(
                    "Please add at least one cake to your order.",
                    "warning",
                    "Your Cart Is Empty"
                );
                return;
            }

            const deliveryDateInput =
                document.getElementById("deliveryDate");

            const notesInput =
                document.getElementById("orderNotes");

            const deliveryDate = deliveryDateInput
                ? deliveryDateInput.value
                : "";

            const notes = notesInput
                ? notesInput.value.trim()
                : "";

            if (!deliveryDate) {
                outletPopup(
                    "Please select a requested delivery date.",
                    "warning",
                    "Delivery Date Required"
                );
                return;
            }

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const selectedDate = new Date(deliveryDate + "T00:00:00");

            if (selectedDate < today) {
                outletPopup(
                    "Please select today or a future delivery date.",
                    "warning",
                    "Invalid Delivery Date"
                );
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

            outletPopup(
                summary +
                "\n\nThis is a demonstration. No order has been submitted.",
                "info",
                "FAHRENHEIT Order Review"
            );
        });
    }


    /* ======================================
       SET MINIMUM DELIVERY DATE
    ====================================== */

    const deliveryDateInput =
        document.getElementById("deliveryDate");

    if (deliveryDateInput) {

        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        deliveryDateInput.min = `${year}-${month}-${day}`;
    }


    /* ======================================
       START ORDER PAGE
    ====================================== */

    displayCakes();
    displayCart();

}
