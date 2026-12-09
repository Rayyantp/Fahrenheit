
/* =====================================================
   FAHRENHEIT CUSTOMER WEBSITE
   COMPLETE JAVASCRIPT
===================================================== */


/* =====================================================
   1. COMMON POPUP SYSTEM
===================================================== */

function websitePopup(message, type = "info", title = "") {

    let overlay = document.getElementById("fhWebsitePopup");

    if (!overlay) {

        const style = document.createElement("style");

        style.textContent = `
            .fh-website-popup-overlay {
                position: fixed;
                inset: 0;
                background: rgba(20,12,14,0.70);
                display: none;
                align-items: center;
                justify-content: center;
                padding: 20px;
                z-index: 1000000;
                backdrop-filter: blur(4px);
            }

            .fh-website-popup-overlay.active {
                display: flex;
            }

            .fh-website-popup-box {
                width: 100%;
                max-width: 420px;
                background: #F8F3EF;
                border-radius: 12px;
                padding: 35px 30px;
                text-align: center;
                box-shadow: 0 20px 60px rgba(0,0,0,.3);
            }

            .fh-website-popup-icon {
                width: 55px;
                height: 55px;
                margin: 0 auto 18px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 27px;
                background: #641E2B;
                color: white;
            }

            .fh-website-popup-box h2 {
                color: #641E2B;
                font-size: 25px;
                margin-bottom: 12px;
            }

            .fh-website-popup-box p {
                color: #35282A;
                font-size: 14px;
                line-height: 1.8;
                white-space: pre-line;
                margin-bottom: 25px;
            }

            .fh-website-popup-button {
                background: #641E2B;
                color: white;
                border: none;
                padding: 13px 35px;
                border-radius: 5px;
                font-size: 13px;
                font-weight: 600;
                cursor: pointer;
            }

            .fh-website-popup-button:hover {
                background: #8B293B;
            }
        `;

        document.head.appendChild(style);

        overlay = document.createElement("div");
        overlay.id = "fhWebsitePopup";
        overlay.className = "fh-website-popup-overlay";

        overlay.innerHTML = `
            <div class="fh-website-popup-box"
                 role="dialog"
                 aria-modal="true">

                <div class="fh-website-popup-icon"
                     id="fhWebsitePopupIcon">i</div>

                <h2 id="fhWebsitePopupTitle">FAHRENHEIT</h2>

                <p id="fhWebsitePopupMessage"></p>

                <button type="button"
                        class="fh-website-popup-button"
                        id="fhWebsitePopupClose">
                    CONTINUE
                </button>

            </div>
        `;

        document.body.appendChild(overlay);

        document.getElementById("fhWebsitePopupClose")
            .addEventListener("click", closeWebsitePopup);

        overlay.addEventListener("click", function(event) {

            if (event.target === overlay) {
                closeWebsitePopup();
            }

        });

    }

    const icons = {
        success: "✓",
        error: "×",
        warning: "!",
        info: "i"
    };

    document.getElementById("fhWebsitePopupIcon").textContent =
        icons[type] || icons.info;

    document.getElementById("fhWebsitePopupTitle").textContent =
        title || "FAHRENHEIT";

    document.getElementById("fhWebsitePopupMessage").textContent =
        message;

    overlay.classList.add("active");

}


function closeWebsitePopup() {

    const overlay = document.getElementById("fhWebsitePopup");

    if (overlay) {
        overlay.classList.remove("active");
    }

}


/* =====================================================
   2. ACCOUNT AND LOGIN WINDOW STYLES
===================================================== */

(function addAccountStyles() {

    if (document.getElementById("fhAccountStyles")) return;

    const style = document.createElement("style");

    style.id = "fhAccountStyles";

    style.textContent = `

        #fhAccountWindow,
        #fhCustomerAuth {
            position: fixed;
            inset: 0;
            z-index: 999998;
            background: rgba(20,12,14,.78);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            overflow-y: auto;
        }

        .fh-account-card,
        .fh-auth-card {
            width: 100%;
            max-width: 460px;
            background: #F8F3EF;
            padding: 38px 30px;
            border-radius: 12px;
            position: relative;
            text-align: center;
            margin: auto;
            font-family: 'DM Sans', sans-serif;
            box-sizing: border-box;
            animation: fhAccountAppear .3s ease;
        }

        @keyframes fhAccountAppear {
            from {
                opacity: 0;
                transform: translateY(15px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .fh-account-close,
        .fh-auth-close {
            position: absolute;
            top: 12px;
            right: 17px;
            border: none;
            background: none;
            font-size: 28px;
            color: #641E2B;
            cursor: pointer;
        }

        .fh-account-logo {
            color: #641E2B;
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 4px;
            margin-bottom: 20px;
        }

        .fh-account-logo span {
            color: #B58A68;
        }

        .fh-account-card h2,
        .fh-auth-card h2 {
            color: #641E2B;
            font-family: 'Playfair Display', serif;
            font-size: 28px;
            margin: 0 0 10px;
        }

        .fh-account-card > p,
        .fh-auth-subtitle {
            color: #75676A;
            font-size: 13px;
            line-height: 1.6;
            margin-bottom: 24px;
        }

        .fh-account-choice {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 17px;
            margin-bottom: 12px;
            background: white;
            border: 1px solid #e8dcd7;
            border-radius: 8px;
            text-align: left;
            cursor: pointer;
            color: #641E2B;
            transition: .25s;
        }

        .fh-account-choice:hover {
            border-color: #641E2B;
            transform: translateY(-2px);
        }

        .fh-account-icon {
            font-size: 25px;
        }

        .fh-account-choice strong {
            display: block;
            font-size: 13px;
            letter-spacing: 1px;
        }

        .fh-account-choice small {
            display: block;
            color: #827477;
            font-size: 11px;
            margin-top: 5px;
        }

        .fh-account-arrow {
            margin-left: auto;
            font-size: 21px;
        }

        .fh-account-footer {
            margin-top: 22px;
            color: #9b8988;
            font-size: 11px;
            letter-spacing: 1px;
        }

        .fh-auth-tabs {
            display: flex;
            border-bottom: 1px solid #dfd1cc;
            margin-bottom: 23px;
        }

        .fh-auth-tabs button {
            flex: 1;
            padding: 13px 5px;
            border: none;
            background: transparent;
            color: #887779;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 1px;
            cursor: pointer;
        }

        .fh-auth-tabs button.active {
            color: #641E2B;
            border-bottom: 2px solid #641E2B;
        }

        .fh-auth-field {
            margin-bottom: 17px;
            text-align: left;
        }

        .fh-auth-field[hidden] {
            display: none;
        }

        .fh-auth-field label {
            display: block;
            color: #49383B;
            font-size: 12px;
            font-weight: 600;
            margin-bottom: 8px;
        }

        .fh-auth-field input {
            width: 100%;
            padding: 13px;
            border: 1px solid #dfd1cc;
            border-radius: 5px;
            background: white;
            color: #333;
            font-family: 'DM Sans', sans-serif;
            font-size: 13px;
            outline: none;
            box-sizing: border-box;
        }

        .fh-auth-field input:focus {
            border-color: #641E2B;
        }

        .fh-auth-submit {
            width: 100%;
            padding: 15px;
            border: none;
            border-radius: 5px;
            background: #641E2B;
            color: white;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 1px;
            cursor: pointer;
        }

        .fh-auth-submit:hover {
            background: #8B293B;
        }

        .fh-auth-note {
            color: #9b8988;
            font-size: 11px;
            margin-top: 20px;
            line-height: 1.6;
        }

        @media(max-width:480px) {
            .fh-account-card,
            .fh-auth-card {
                padding: 35px 22px;
            }
        }

    `;

    document.head.appendChild(style);

})();


/* =====================================================
   3. NAVIGATION
===================================================== */

const cartButton = document.getElementById("cartButton");
const cartCount = document.getElementById("cartCount");
const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelector(".nav-links");
const accountButton = document.getElementById("accountButton");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function() {
        navLinks.classList.toggle("active");
    });

}


/* =====================================================
   4. PRODUCT DATA
===================================================== */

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


/* =====================================================
   5. SHOPPING BAG AND CUSTOMER SESSION
===================================================== */

// Restore shopping bag
let cart = [];

try {

    const savedCart = JSON.parse(
        localStorage.getItem("fahrenheitCart") || "[]"
    );

    cart = Array.isArray(savedCart) ? savedCart : [];

} catch (error) {

    cart = [];

}


// Demo customer session
let customerDemoLoggedIn =
    sessionStorage.getItem("fhCustomerDemoLoggedIn") === "true";


// Store the selected cake until login is completed
let pendingCartProductId = null;


function saveCart() {

    localStorage.setItem(
        "fahrenheitCart",
        JSON.stringify(cart)
    );

}


function updateCartCount() {

    
function updateCartCount() {
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Header Bag count
    const headerCount = document.getElementById("cartCount");

    if (headerCount) {
        headerCount.textContent = totalItems;
    }

    // Floating Bag count
    const floatingCount = document.getElementById("floatingCartCount");

    if (floatingCount) {
        floatingCount.textContent = totalItems;
    }

    // Show floating Bag only when cart has products
    const floatingButton = document.getElementById("floatingCartButton");

    if (floatingButton) {
        floatingButton.classList.toggle("show", totalItems > 0);
    }
}

// Floating Bag opens the existing shopping Bag
document.addEventListener("click", function(event) {
    const floatingButton = event.target.closest("#floatingCartButton");

    if (floatingButton) {
        const headerCartButton = document.getElementById("cartButton");

        if (headerCartButton) {
            headerCartButton.click();
        }
    }
});

}


// Update count when the website opens
updateCartCount();


/* =====================================================
   6. ADD TO BAG
===================================================== */

function addToCart(productId) {

    // Customer must log in before adding a cake
    if (!customerDemoLoggedIn) {

        pendingCartProductId = Number(productId);

        openCustomerAuth();

        return;
    }


    const product = products.find(
        item => item.id === Number(productId)
    );

    if (!product) return;


    const existingItem = cart.find(
        item => item.id === product.id
    );


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }


    saveCart();

    updateCartCount();


    websitePopup(
        product.name + " has been added to your shopping bag.",
        "success",
        "Added to Bag"
    );

}


/* =====================================================
   7. RENDER PRODUCTS
===================================================== */

const productsGrid = document.getElementById("productsGrid");


function renderProducts() {

    if (!productsGrid) return;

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
                            data-product-id="${product.id}">
                            Add to Bag +
                        </button>

                    </div>

                </div>

            </article>
        `;

    }).join("");

}


renderProducts();


/* =====================================================
   8. ADD TO BAG BUTTON EVENT
===================================================== */

if (productsGrid) {

    productsGrid.addEventListener("click", function(event) {

        const button = event.target.closest(".add-to-cart-button");

        if (!button) return;

        addToCart(button.dataset.productId);

    });

}


/* =====================================================
   9. OPEN SHOPPING BAG
===================================================== */

if (cartButton) {

    cartButton.addEventListener("click", function() {

        if (cart.length === 0) {

            websitePopup(
                "Your bag is currently empty. Add a cake to continue.",
                "info",
                "Your Shopping Bag"
            );

            return;
        }


        const summary = cart.map(function(item, index) {

            return (
                (index + 1) + ". " +
                item.name +
                " × " + item.quantity +
                " = ₹" +
                (item.price * item.quantity).toLocaleString("en-IN")
            );

        }).join("\n");


        const total = cart.reduce(function(sum, item) {

            return sum + (item.price * item.quantity);

        }, 0);


        websitePopup(
            summary +
            "\n\nTotal: ₹" +
            total.toLocaleString("en-IN") +
            "\n\nYour checkout page is available at checkout.html.",
            "success",
            "Your Shopping Bag"
        );

    });

}


/* =====================================================
   10. ACCOUNT SELECTION WINDOW
===================================================== */

function openAccountWindow() {

    if (document.getElementById("fhAccountWindow")) return;


    const overlay = document.createElement("div");

    overlay.id = "fhAccountWindow";


    overlay.innerHTML = `

        <div class="fh-account-card">

            <button
                class="fh-account-close"
                id="fhAccountClose"
                type="button">
                &times;
            </button>

            <div class="fh-account-logo">
                FAHRENHEIT<span>.</span>
            </div>

            <h2>Welcome Back</h2>

            <p>Select your account type to continue.</p>

            <button
                class="fh-account-choice"
                id="customerAccount"
                type="button">

                <span class="fh-account-icon">♙</span>

                <span>
                    <strong>CUSTOMER</strong>
                    <small>Order cakes and manage your orders</small>
                </span>

                <span class="fh-account-arrow">→</span>

            </button>

            <button
                class="fh-account-choice"
                id="outletAccount"
                type="button">

                <span class="fh-account-icon">▣</span>

                <span>
                    <strong>OUTLET</strong>
                    <small>Access your outlet dashboard</small>
                </span>

                <span class="fh-account-arrow">→</span>

            </button>

            <div class="fh-account-footer">
                Crafted with care. Served with love.
            </div>

        </div>

    `;


    document.body.appendChild(overlay);


    document.getElementById("fhAccountClose").onclick = function() {
        overlay.remove();
    };


    document.getElementById("customerAccount").onclick = function() {

        overlay.remove();

        openCustomerAuth();

    };


    document.getElementById("outletAccount").onclick = function() {

        window.location.href = "OUTLET/login.html";

    };


    overlay.addEventListener("click", function(event) {

        if (event.target === overlay) {
            overlay.remove();
        }

    });

}


if (accountButton) {

    accountButton.addEventListener("click", openAccountWindow);

}


/* =====================================================
   11. CUSTOMER LOGIN AND REGISTRATION
===================================================== */

function openCustomerAuth() {

    if (document.getElementById("fhCustomerAuth")) return;


    const auth = document.createElement("div");

    auth.id = "fhCustomerAuth";


    auth.innerHTML = `

        <div class="fh-auth-card">

            <button
                type="button"
                class="fh-auth-close"
                id="fhAuthClose">
                &times;
            </button>

            <div class="fh-account-logo">
                FAHRENHEIT<span>.</span>
            </div>

            <h2 id="fhAuthTitle">Welcome Back</h2>

            <p class="fh-auth-subtitle" id="fhAuthSubtitle">
                Login to continue your sweet journey.
            </p>

            <div class="fh-auth-tabs">

                <button
                    type="button"
                    id="fhLoginTab"
                    class="active">
                    LOGIN
                </button>

                <button
                    type="button"
                    id="fhRegisterTab">
                    CREATE ACCOUNT
                </button>

            </div>

            <form id="fhCustomerForm">

                <div class="fh-auth-field" id="fhNameField" hidden>

                    <label for="fhCustomerName">Full Name</label>

                    <input
                        type="text"
                        id="fhCustomerName"
                        name="customerName"
                        placeholder="Enter your full name"
                        autocomplete="name">

                </div>

                <div class="fh-auth-field" id="fhEmailField" hidden>

                    <label for="fhCustomerEmail">Email Address</label>

                    <input
                        type="email"
                        id="fhCustomerEmail"
                        name="email"
                        placeholder="Enter your email"
                        autocomplete="email">

                </div>

                <div class="fh-auth-field" id="fhPhoneField" hidden>

                    <label for="fhCustomerPhone">Mobile Number</label>

                    <input
                        type="tel"
                        id="fhCustomerPhone"
                        name="phone"
                        placeholder="Enter your mobile number"
                        autocomplete="tel"
                        pattern="[0-9+ ]{10,16}">

                </div>

                <div class="fh-auth-field" id="fhLoginField">

                    <label for="fhLoginIdentifier">
                        Email or Mobile Number
                    </label>

                    <input
                        type="text"
                        id="fhLoginIdentifier"
                        name="loginIdentifier"
                        placeholder="Enter email or mobile number"
                        autocomplete="username">

                </div>

                <div class="fh-auth-field">

                    <label for="fhCustomerPassword">Password</label>

                    <input
                        type="password"
                        id="fhCustomerPassword"
                        name="password"
                        placeholder="Enter your password"
                        minlength="8"
                        autocomplete="current-password"
                        required>

                </div>

                <div class="fh-auth-field"
                     id="fhConfirmPasswordField"
                     hidden>

                    <label for="fhConfirmPassword">
                        Confirm Password
                    </label>

                    <input
                        type="password"
                        id="fhConfirmPassword"
                        name="confirmPassword"
                        placeholder="Re-enter your password"
                        minlength="8"
                        autocomplete="new-password">

                </div>

                <button
                    type="submit"
                    class="fh-auth-submit"
                    id="fhAuthSubmit">
                    LOGIN
                </button>

            </form>

            <p class="fh-auth-note">
                This is currently a demonstration account system.
                Secure account verification will be added with the backend.
            </p>

        </div>

    `;


    document.body.appendChild(auth);


    const loginTab = document.getElementById("fhLoginTab");
    const registerTab = document.getElementById("fhRegisterTab");

    const nameField = document.getElementById("fhNameField");
    const emailField = document.getElementById("fhEmailField");
    const phoneField = document.getElementById("fhPhoneField");
    const loginField = document.getElementById("fhLoginField");
    const confirmField = document.getElementById("fhConfirmPasswordField");

    const nameInput = document.getElementById("fhCustomerName");
    const emailInput = document.getElementById("fhCustomerEmail");
    const phoneInput = document.getElementById("fhCustomerPhone");
    const loginInput = document.getElementById("fhLoginIdentifier");

    const passwordInput = document.getElementById("fhCustomerPassword");
    const confirmInput = document.getElementById("fhConfirmPassword");

    const title = document.getElementById("fhAuthTitle");
    const subtitle = document.getElementById("fhAuthSubtitle");
    const submit = document.getElementById("fhAuthSubmit");

    const customerForm = document.getElementById("fhCustomerForm");

    let authMode = "login";


    /* LOGIN / REGISTER SWITCH */

    function setAuthMode(mode) {

        authMode = mode;

        const isRegister = mode === "register";


        nameField.hidden = !isRegister;
        emailField.hidden = !isRegister;
        phoneField.hidden = !isRegister;
        loginField.hidden = isRegister;
        confirmField.hidden = !isRegister;


        nameInput.required = isRegister;
        emailInput.required = isRegister;
        phoneInput.required = isRegister;
        loginInput.required = !isRegister;
        confirmInput.required = isRegister;


        passwordInput.autocomplete = isRegister
            ? "new-password"
            : "current-password";


        loginTab.classList.toggle("active", !isRegister);
        registerTab.classList.toggle("active", isRegister);


        title.textContent = isRegister
            ? "Create Your Account"
            : "Welcome Back";


        subtitle.textContent = isRegister
            ? "Join FAHRENHEIT and enjoy every celebration."
            : "Login to continue your sweet journey.";


        submit.textContent = isRegister
            ? "CREATE ACCOUNT"
            : "LOGIN";

    }


    loginTab.addEventListener("click", function() {
        setAuthMode("login");
    });


    registerTab.addEventListener("click", function() {
        setAuthMode("register");
    });


    /* CLOSE WINDOW */

    function closeCustomerAuth() {

        auth.remove();

        // Do not add the cake if the customer closes the window
        pendingCartProductId = null;

    }


    document.getElementById("fhAuthClose").onclick =
        closeCustomerAuth;


    auth.addEventListener("click", function(event) {

        if (event.target === auth) {
            closeCustomerAuth();
        }

    });


    /* COMPLETE LOGIN OR REGISTRATION */

    function finishCustomerAuth() {

        customerDemoLoggedIn = true;

        sessionStorage.setItem(
            "fhCustomerDemoLoggedIn",
            "true"
        );


        auth.remove();


        // Add the cake that the customer originally selected
        if (pendingCartProductId !== null) {

            const selectedProductId = pendingCartProductId;

            pendingCartProductId = null;

            addToCart(selectedProductId);

        } else {

            websitePopup(
                "You are now logged in for this demo session.",
                "success",
                "Welcome to FAHRENHEIT"
            );

        }

    }


    /* FORM SUBMISSION */

    customerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const password = passwordInput.value;


        /* REGISTRATION */

        if (authMode === "register") {

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const phone = phoneInput.value.trim();
            const confirmPassword = confirmInput.value;


            if (!name || !email || !phone) {

                websitePopup(
                    "Please complete all registration fields.",
                    "warning",
                    "Missing Information"
                );

                return;
            }


            if (!/^[0-9+ ]{10,16}$/.test(phone)) {

                websitePopup(
                    "Please enter a valid mobile number.",
                    "warning",
                    "Invalid Mobile Number"
                );

                return;
            }


            if (password.length < 8) {

                websitePopup(
                    "Your password must contain at least 8 characters.",
                    "warning",
                    "Password Too Short"
                );

                return;
            }


            if (password !== confirmPassword) {

                websitePopup(
                    "Your passwords do not match. Please check again.",
                    "error",
                    "Password Mismatch"
                );

                return;
            }


            // Frontend demonstration only
            finishCustomerAuth();

        }


        /* LOGIN */

        else {

            const identifier = loginInput.value.trim();


            if (!identifier || !password) {

                websitePopup(
                    "Please enter your email or mobile number and password.",
                    "warning",
                    "Login Information"
                );

                return;
            }


            if (password.length < 8) {

                websitePopup(
                    "Your password must contain at least 8 characters.",
                    "warning",
                    "Password Too Short"
                );

                return;
            }


            // Frontend demonstration only
            finishCustomerAuth();

        }

    });


    setAuthMode("login");

}


/* =====================================================
   12. SCROLL REVEAL ANIMATION
===================================================== */

const revealElements = document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function(entries, observer) {

            entries.forEach(function(entry) {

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


    revealElements.forEach(function(element) {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(function(element) {
        element.classList.add("visible");
    });

}


/* =====================================================
   13. CUSTOM CAKE INQUIRY FORM
===================================================== */

const customCakeForm = document.getElementById("customCakeForm");
const deliveryDateInput = document.getElementById("deliveryDate");


/* PREVENT PAST DELIVERY DATES */

if (deliveryDateInput) {

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    deliveryDateInput.min = localToday;

}


/* CUSTOM CAKE FORM SUBMISSION */

if (customCakeForm) {

    customCakeForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const formData = new FormData(customCakeForm);


        const customerName =
            formData.get("customerName") || "Customer";

        const cakeFlavour =
            formData.get("cakeFlavour") || "Not selected";

        const cakeSize =
            formData.get("cakeSize") || "Not selected";

        const deliveryDate =
            formData.get("deliveryDate") || "Not selected";

        const preference =
            formData.get("orderPreference") || "Not selected";


        websitePopup(

            `Thank you, ${customerName}!\n\n` +
            `Your custom cake inquiry form is ready.\n\n` +
            `Flavour: ${cakeFlavour}\n` +
            `Size: ${cakeSize}\n` +
            `Date: ${deliveryDate}\n` +
            `Preference: ${preference}\n\n` +
            `DEMO ONLY: This inquiry has not been sent to the shop.`,

            "success",
            "Custom Cake Inquiry"

        );


        customCakeForm.reset();

    });

}


/* =====================================================
   14. WEBSITE READY
===================================================== */

console.log(
    "FAHRENHEIT website JavaScript loaded successfully."
);
