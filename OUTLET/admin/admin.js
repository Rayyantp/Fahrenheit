// ADMIN PANEL CUSTOM POPUP
function adminPopup(message, type = "info", title = "") {
    if (typeof window.showPopup === "function") {
        window.showPopup(message, type, title);
    } else {
        console.error("Admin popup is not connected. Check ../js/popup.js.");
    }
}
// =================================
// FAHRENHEIT CENTRAL ADMIN
// LOGIN INTERFACE
// =================================

const passwordInput = document.getElementById("adminPassword");
const showPassword = document.getElementById("showPassword");
const loginForm = document.getElementById("adminLoginForm");
const loginMessage = document.getElementById("loginMessage");

// SHOW / HIDE PASSWORD
if (showPassword && passwordInput) {
    showPassword.addEventListener("change", function () {
        passwordInput.type = this.checked ? "text" : "password";
    });
}

// LOGIN FORM
if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        loginMessage.textContent =
            "Login interface ready. Secure authentication will be connected through PHP and MySQL.";
    });
}

// CENTRAL ADMIN DASHBOARD

const logoutButton = document.getElementById("adminLogout");

if (logoutButton) {
    logoutButton.addEventListener("click", function () {
        adminPopup("Secure logout will be connected after backend integration.");
    });
}

// =================================
// OUTLET MANAGEMENT
// FRONTEND DEMONSTRATION
// =================================

const outletModal = document.getElementById("outletModal");
const addOutletBtn = document.getElementById("addOutletBtn");
const closeOutletModal = document.getElementById("closeOutletModal");
const outletForm = document.getElementById("outletForm");
const outletGrid = document.getElementById("outletGrid");

if (addOutletBtn && outletModal) {
    addOutletBtn.addEventListener("click", () => {
        outletModal.classList.add("show");
    });
}

if (closeOutletModal && outletModal) {
    closeOutletModal.addEventListener("click", () => {
        outletModal.classList.remove("show");
    });
}

if (outletModal) {
    outletModal.addEventListener("click", (event) => {
        if (event.target === outletModal) {
            outletModal.classList.remove("show");
        }
    });
}

// ADD OUTLET (TEMPORARY DEMO)
if (outletForm && outletGrid) {
    outletForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("newOutletName").value.trim();
        const location = document.getElementById("newOutletLocation").value.trim();
        const manager = document.getElementById("newOutletManager").value.trim();
        const code = document.getElementById("newOutletCode").value.trim();

        if (!name || !location || !manager || !code) return;

        const card = document.createElement("article");
        card.className = "outlet-card";
        card.dataset.status = "active";

        card.innerHTML = `
            <div class="outlet-card-top">
                <div class="outlet-icon">
                    <i class="fa-solid fa-store"></i>
                </div>
                <span class="outlet-status active-status">Active</span>
            </div>
            <h3></h3>
            <p><i class="fa-solid fa-location-dot"></i> <span></span></p>
            <div class="outlet-details">
                <div><span>Manager</span><strong></strong></div>
                <div><span>Today's Orders</span><strong>0</strong></div>
                <div><span>Outlet Code</span><strong></strong></div>
            </div>
            <button class="outlet-view-btn" type="button">View Outlet</button>
        `;

        card.querySelector("h3").textContent = name;
        card.querySelector("p span").textContent = location;
        card.querySelectorAll(".outlet-details strong")[0].textContent = manager;
        card.querySelectorAll(".outlet-details strong")[2].textContent = code;

        outletGrid.appendChild(card);

        const total = document.getElementById("totalOutlets");
        const active = document.getElementById("activeOutlets");

        if (total) total.textContent = outletGrid.querySelectorAll(".outlet-card").length;
        if (active) active.textContent = outletGrid.querySelectorAll('[data-status="active"]').length;

        outletForm.reset();
        outletModal.classList.remove("show");

        adminPopup("Outlet added to this demo page. It will not be saved permanently until backend integration.");
    });
}

// SEARCH OUTLETS
const outletSearch = document.getElementById("outletSearch");

if (outletSearch && outletGrid) {
    outletSearch.addEventListener("input", function() {
        const searchText = this.value.toLowerCase();

        outletGrid.querySelectorAll(".outlet-card").forEach(card => {
            card.style.display = card.textContent.toLowerCase().includes(searchText)
                ? ""
                : "none";
        });
    });
}

// FILTER OUTLETS
const outletFilter = document.getElementById("outletFilter");

if (outletFilter && outletGrid) {
    outletFilter.addEventListener("change", function() {
        const selected = this.value;

        outletGrid.querySelectorAll(".outlet-card").forEach(card => {
            card.style.display =
                selected === "all" || card.dataset.status === selected
                    ? ""
                    : "none";
        });
    });
}

// =================================
// PRODUCTION MANAGEMENT
// FRONTEND DEMONSTRATION
// =================================

const productionModal = document.getElementById("productionModal");
const addProductionBtn = document.getElementById("addProductionBtn");
const closeProductionModal = document.getElementById("closeProductionModal");
const productionForm = document.getElementById("productionForm");
const productionTableBody = document.getElementById("productionTableBody");

if (addProductionBtn && productionModal) {
    addProductionBtn.addEventListener("click", () => {
        productionModal.classList.add("show");
    });
}

if (closeProductionModal && productionModal) {
    closeProductionModal.addEventListener("click", () => {
        productionModal.classList.remove("show");
    });
}

if (productionModal) {
    productionModal.addEventListener("click", event => {
        if (event.target === productionModal) {
            productionModal.classList.remove("show");
        }
    });
}

// ADD PRODUCTION BATCH
if (productionForm && productionTableBody) {
    productionForm.addEventListener("submit", event => {
        event.preventDefault();

        const cake = document.getElementById("productionCake").value.trim();
        const quantity = Number(document.getElementById("productionQuantity").value);
        const destination = document.getElementById("productionDestination").value;
        const time = document.getElementById("productionTime").value;

        if (!cake || !Number.isInteger(quantity) || quantity < 1 || !destination || !time) {
            adminPopup("Please enter valid production details.");
            return;
        }

        const row = productionTableBody.insertRow();
        row.dataset.status = "planned";

        const values = [
            `#PR${String(productionTableBody.rows.length).padStart(3, "0")}`,
            cake,
            quantity,
            destination,
            time,
            ""
        ];

        values.forEach((value, index) => {
            const cell = row.insertCell();
            if (index === 5) {
                cell.innerHTML = '<span class="status-badge pending">Planned</span>';
            } else {
                cell.textContent = value;
            }
        });

        const actionCell = row.insertCell();
        const updateButton = document.createElement("button");
        updateButton.className = "production-action";
        updateButton.textContent = "Update";
        actionCell.appendChild(updateButton);

        productionForm.reset();
        productionModal.classList.remove("show");

        adminPopup("Production batch added to this demo page.");
        updateProductionSummary();
    });
}

// UPDATE PRODUCTION STATUS
if (productionTableBody) {
    productionTableBody.addEventListener("click", event => {
        if (!event.target.classList.contains("production-action")) return;

        const row = event.target.closest("tr");
        const current = row.dataset.status;

        const next = {
            planned: "progress",
            progress: "completed",
            completed: "planned"
        };

        const newStatus = next[current];
        row.dataset.status = newStatus;

        const statusCell = row.cells[5];
        const labels = {
            planned: ["Planned", "pending"],
            progress: ["In Progress", "processing"],
            completed: ["Completed", "delivered"]
        };

        statusCell.innerHTML =
            `<span class="status-badge ${labels[newStatus][1]}">${labels[newStatus][0]}</span>`;

        updateProductionSummary();
    });
}

// SEARCH PRODUCTION
const productionSearch = document.getElementById("productionSearch");

if (productionSearch && productionTableBody) {
    productionSearch.addEventListener("input", function() {
        const search = this.value.toLowerCase();

        Array.from(productionTableBody.rows).forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(search)
                ? ""
                : "none";
        });
    });
}

// FILTER PRODUCTION STATUS
const productionFilter = document.getElementById("productionFilter");

if (productionFilter && productionTableBody) {
    productionFilter.addEventListener("change", function() {
        Array.from(productionTableBody.rows).forEach(row => {
            row.style.display =
                this.value === "all" || row.dataset.status === this.value
                    ? ""
                    : "none";
        });
    });
}

// UPDATE PRODUCTION COUNTS
function updateProductionSummary() {
    if (!productionTableBody) return;

    const rows = Array.from(productionTableBody.rows);
    const planned = rows.filter(row => row.dataset.status === "planned");
    const progress = rows.filter(row => row.dataset.status === "progress");
    const completed = rows.filter(row => row.dataset.status === "completed");

    const plannedQty = rows.reduce((sum, row) => sum + Number(row.cells[2].textContent), 0);
    const progressQty = progress.reduce((sum, row) => sum + Number(row.cells[2].textContent), 0);
    const completedQty = completed.reduce((sum, row) => sum + Number(row.cells[2].textContent), 0);
    const remainingQty = rows
        .filter(row => row.dataset.status !== "completed")
        .reduce((sum, row) => sum + Number(row.cells[2].textContent), 0);

    const completedCount = document.getElementById("completedCount");
    const progressCount = document.getElementById("progressCount");
    const remainingCount = document.getElementById("remainingCount");
    const plannedCount = document.getElementById("plannedCount");
    const percentage = document.getElementById("productionPercentage");
    const bar = document.getElementById("productionProgressBar");

    if (plannedCount) plannedCount.textContent = plannedQty;
    if (completedCount) completedCount.textContent = completedQty;
    if (progressCount) progressCount.textContent = progressQty;
    if (remainingCount) remainingCount.textContent = remainingQty;

    const percent = plannedQty ? Math.round(completedQty / plannedQty * 100) : 0;

    if (percentage) percentage.textContent = percent + "%";
    if (bar) bar.style.width = percent + "%";
}

// =================================
// DISTRIBUTION MANAGEMENT
// FRONTEND DEMONSTRATION
// =================================

const dispatchModal = document.getElementById("dispatchModal");
const addDispatchBtn = document.getElementById("addDispatchBtn");
const closeDispatchModal = document.getElementById("closeDispatchModal");
const dispatchForm = document.getElementById("dispatchForm");
const dispatchTableBody = document.getElementById("dispatchTableBody");

if (addDispatchBtn && dispatchModal) {
    addDispatchBtn.addEventListener("click", () => {
        dispatchModal.classList.add("show");
    });
}

if (closeDispatchModal && dispatchModal) {
    closeDispatchModal.addEventListener("click", () => {
        dispatchModal.classList.remove("show");
    });
}

if (dispatchModal) {
    dispatchModal.addEventListener("click", event => {
        if (event.target === dispatchModal) {
            dispatchModal.classList.remove("show");
        }
    });
}

// CREATE DISPATCH
if (dispatchForm && dispatchTableBody) {
    dispatchForm.addEventListener("submit", event => {
        event.preventDefault();

        const outlet = document.getElementById("dispatchOutlet").value;
        const cake = document.getElementById("dispatchCake").value.trim();
        const quantity = Number(document.getElementById("dispatchQuantity").value);
        const staff = document.getElementById("dispatchStaff").value.trim();
        const date = document.getElementById("dispatchDate").value;
        const time = document.getElementById("dispatchTime").value;

        if (!outlet || !cake || !Number.isInteger(quantity) || quantity < 1 ||
            !staff || !date || !time) {
            adminPopup("Please complete all dispatch details.");
            return;
        }

        const row = dispatchTableBody.insertRow();
        row.dataset.status = "pending";

        const dispatchId = "#DS" +
            String(dispatchTableBody.rows.length).padStart(3, "0");

        const values = [
            dispatchId,
            outlet,
            `${cake} (${quantity})`,
            staff,
            `${date} ${time}`
        ];

        values.forEach(value => {
            const cell = row.insertCell();
            cell.textContent = value;
        });

        const statusCell = row.insertCell();
        statusCell.innerHTML = '<span class="status-badge pending">Pending</span>';

        const actionCell = row.insertCell();
        const button = document.createElement("button");
        button.className = "dispatch-action";
        button.textContent = "Update";
        actionCell.appendChild(button);

        dispatchForm.reset();
        dispatchModal.classList.remove("show");

        updateDispatchSummary();
        adminPopup("Dispatch created in this demo page.");
    });
}

// UPDATE DISPATCH STATUS
if (dispatchTableBody) {
    dispatchTableBody.addEventListener("click", event => {
        if (!event.target.classList.contains("dispatch-action")) return;

        const row = event.target.closest("tr");
        const next = {
            pending: "transit",
            transit: "delivered",
            delivered: "pending"
        };

        row.dataset.status = next[row.dataset.status];

        const statusInfo = {
            pending: ["Pending", "pending"],
            transit: ["In Transit", "processing"],
            delivered: ["Delivered", "delivered"]
        };

        row.cells[5].innerHTML =
            `<span class="status-badge ${statusInfo[row.dataset.status][1]}">${statusInfo[row.dataset.status][0]}</span>`;

        updateDispatchSummary();
    });
}

// SEARCH DISPATCHES
const dispatchSearch = document.getElementById("dispatchSearch");

if (dispatchSearch && dispatchTableBody) {
    dispatchSearch.addEventListener("input", function() {
        const search = this.value.toLowerCase();

        Array.from(dispatchTableBody.rows).forEach(row => {
            row.style.display = row.textContent.toLowerCase().includes(search)
                ? ""
                : "none";
        });
    });
}

// FILTER DISPATCH STATUS
const dispatchFilter = document.getElementById("dispatchFilter");

if (dispatchFilter && dispatchTableBody) {
    dispatchFilter.addEventListener("change", function() {
        Array.from(dispatchTableBody.rows).forEach(row => {
            row.style.display =
                this.value === "all" || row.dataset.status === this.value
                    ? ""
                    : "none";
        });
    });
}

// UPDATE SUMMARY
function updateDispatchSummary() {
    if (!dispatchTableBody) return;

    const rows = Array.from(dispatchTableBody.rows);

    const pending = rows.filter(row => row.dataset.status === "pending").length;
    const transit = rows.filter(row => row.dataset.status === "transit").length;
    const delivered = rows.filter(row => row.dataset.status === "delivered").length;

    document.getElementById("totalDispatches").textContent = rows.length;
    document.getElementById("pendingDispatchCount").textContent = pending;
    document.getElementById("transitCount").textContent = transit;
    document.getElementById("deliveredCount").textContent = delivered;
}

// =================================
// WEBSITE ORDERS MANAGEMENT
// FRONTEND DEMONSTRATION
// =================================

const websiteOrdersTable = document.getElementById("websiteOrdersTable");
const websiteOrderSearch = document.getElementById("websiteOrderSearch");
const websiteOrderFilter = document.getElementById("websiteOrderFilter");

// Update order status
if (websiteOrdersTable) {
    websiteOrdersTable.addEventListener("click", function(event) {
        if (!event.target.classList.contains("order-update-button")) return;

        const row = event.target.closest("tr");

        const statuses = {
            new: ["preparing", "Preparing", "processing"],
            preparing: ["ready", "Ready", "ready"],
            ready: ["completed", "Completed", "delivered"],
            completed: ["new", "New", "pending"]
        };

        const next = statuses[row.dataset.status];

        if (!next) return;

        row.dataset.status = next[0];

        row.cells[5].innerHTML =
            `<span class="status-badge ${next[2]}">${next[1]}</span>`;

        updateWebsiteOrderSummary();
    });
}

// Search orders
if (websiteOrderSearch && websiteOrdersTable) {
    websiteOrderSearch.addEventListener("input", function() {
        const search = this.value.toLowerCase();

        Array.from(websiteOrdersTable.rows).forEach(row => {
            row.style.display =
                row.textContent.toLowerCase().includes(search) ? "" : "none";
        });
    });
}

// Filter orders
if (websiteOrderFilter && websiteOrdersTable) {
    websiteOrderFilter.addEventListener("change", function() {
        Array.from(websiteOrdersTable.rows).forEach(row => {
            row.style.display =
                this.value === "all" || row.dataset.status === this.value
                    ? ""
                    : "none";
        });
    });
}

// Update statistics
function updateWebsiteOrderSummary() {
    if (!websiteOrdersTable) return;

    const rows = Array.from(websiteOrdersTable.rows);

    const count = status =>
        rows.filter(row => row.dataset.status === status).length;

    document.getElementById("webTotalOrders").textContent = rows.length;
    document.getElementById("webNewOrders").textContent = count("new");
    document.getElementById("webPreparingOrders").textContent = count("preparing");
    document.getElementById("webCompletedOrders").textContent =
        count("completed");
}

// =================================
// CUSTOMER MANAGEMENT
// FRONTEND DEMONSTRATION
// =================================

const customerModal = document.getElementById("customerModal");
const addCustomerBtn = document.getElementById("addCustomerBtn");
const closeCustomerModal = document.getElementById("closeCustomerModal");
const customerForm = document.getElementById("customerForm");
const customerTableBody = document.getElementById("customerTableBody");

const customerDetailsModal = document.getElementById("customerDetailsModal");
const closeCustomerDetails = document.getElementById("closeCustomerDetails");
const customerDetailsContent = document.getElementById("customerDetailsContent");

if (addCustomerBtn && customerModal) {
    addCustomerBtn.addEventListener("click", () => {
        customerModal.classList.add("show");
    });
}

if (closeCustomerModal && customerModal) {
    closeCustomerModal.addEventListener("click", () => {
        customerModal.classList.remove("show");
    });
}

if (closeCustomerDetails && customerDetailsModal) {
    closeCustomerDetails.addEventListener("click", () => {
        customerDetailsModal.classList.remove("show");
    });
}

// ADD CUSTOMER
if (customerForm && customerTableBody) {
    customerForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const email = document.getElementById("customerEmail").value.trim();
        const address = document.getElementById("customerAddress").value.trim();

        const row = customerTableBody.insertRow();
        row.dataset.type = "new";

        const id = "#CUS" +
            String(customerTableBody.rows.length).padStart(3, "0");

        const values = [id, name, phone, email, "0", "₹0"];

        values.forEach(value => {
            const cell = row.insertCell();
            cell.textContent = value;
        });

        const actionCell = row.insertCell();
        const button = document.createElement("button");
        button.className = "customer-view-btn";
        button.textContent = "View";
        actionCell.appendChild(button);

        // Keep the address available on this temporary row.
        row.dataset.address = address;

        customerForm.reset();
        customerModal.classList.remove("show");

        const total = document.getElementById("totalCustomers");
        if (total) {
            total.textContent = customerTableBody.rows.length;
        }

        adminPopup("Customer added to the demo directory.");
    });
}

// VIEW CUSTOMER DETAILS
if (customerTableBody && customerDetailsModal) {
    customerTableBody.addEventListener("click", event => {
        if (!event.target.classList.contains("customer-view-btn")) return;

        const row = event.target.closest("tr");
        const cells = row.cells;

        const details = [
            ["Customer ID", cells[0].textContent],
            ["Name", cells[1].textContent],
            ["Phone", cells[2].textContent],
            ["Email", cells[3].textContent],
            ["Total Orders", cells[4].textContent],
            ["Total Spending", cells[5].textContent],
            ["Address", row.dataset.address || "Not available in demo record"]
        ];

        customerDetailsContent.innerHTML = details.map(([label, value]) =>
            `<p><strong>${label}:</strong> ${escapeCustomerText(value)}</p>`
        ).join("");

        customerDetailsModal.classList.add("show");
    });
}

// Safely display customer text in the details modal.
function escapeCustomerText(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// SEARCH CUSTOMERS
const customerSearch = document.getElementById("customerSearch");

if (customerSearch && customerTableBody) {
    customerSearch.addEventListener("input", function() {
        const search = this.value.toLowerCase();

        Array.from(customerTableBody.rows).forEach(row => {
            row.style.display =
                row.textContent.toLowerCase().includes(search) ? "" : "none";
        });
    });
}

// FILTER CUSTOMERS
const customerFilter = document.getElementById("customerFilter");

if (customerFilter && customerTableBody) {
    customerFilter.addEventListener("change", function() {
        Array.from(customerTableBody.rows).forEach(row => {
            row.style.display =
                this.value === "all" || row.dataset.type === this.value
                    ? ""
                    : "none";
        });
    });
}

/* =================================
   CAKE CATALOGUE MANAGEMENT
   FRONTEND DEMONSTRATION
================================= */

const productModal = document.getElementById("productModal");
const addProductBtn = document.getElementById("addProductBtn");
const closeProductModal = document.getElementById("closeProductModal");
const productForm = document.getElementById("productForm");
const catalogueGrid = document.getElementById("catalogueGrid");

let editingProductCard = null;
let temporaryImageURL = null;

if (addProductBtn && productModal) {
    addProductBtn.addEventListener("click", () => {
        editingProductCard = null;
        productForm.reset();

        document.getElementById("productModalTitle").textContent = "Add New Cake";
        document.getElementById("saveProductBtn").textContent = "Save Cake";

        productModal.classList.add("show");
    });
}

if (closeProductModal && productModal) {
    closeProductModal.addEventListener("click", () => {
        productModal.classList.remove("show");

        if (temporaryImageURL) {
            URL.revokeObjectURL(temporaryImageURL);
            temporaryImageURL = null;
        }
    });
}

// ADD OR EDIT PRODUCT
if (productForm && catalogueGrid) {
    productForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("productName").value.trim();
        const category = document.getElementById("productCategory").value;
        const price = Number(document.getElementById("productPrice").value);
        const description = document.getElementById("productDescription").value.trim();
        const availability = document.getElementById("productAvailability").value;
        const imageFile = document.getElementById("productImage").files[0];

        if (!name || !category || !Number.isFinite(price) || price <= 0 || !description) {
            adminPopup("Please enter valid product information.");
            return;
        }

        const card = editingProductCard || document.createElement("article");
        card.className = "catalogue-product-card";
        card.dataset.category = category;
        card.dataset.availability = availability;

        let imageSource = "../images/chocolate-cake.jpg.jpeg";

        if (imageFile) {
            imageSource = URL.createObjectURL(imageFile);
        } else if (editingProductCard) {
            const existingImage = editingProductCard.querySelector("img");
            if (existingImage) imageSource = existingImage.src;
        }

        const categoryNames = {
            birthday: "Birthday Cakes",
            chocolate: "Chocolate Cakes",
            premium: "Premium Cakes",
            other: "Other Cakes"
        };

        const escapedName = escapeProductText(name);
        const escapedDescription = escapeProductText(description);
        const escapedImage = escapeProductText(imageSource);

        card.innerHTML = `
            <div class="product-image-box">
                <img src="${escapedImage}" alt="${escapedName}">
                <span class="product-availability ${availability}">
                    ${availability === "available" ? "Available" : "Unavailable"}
                </span>
            </div>
            <div class="catalogue-product-info">
                <span class="product-category">${categoryNames[category]}</span>
                <h3>${escapedName}</h3>
                <p>${escapedDescription}</p>
                <div class="product-card-footer">
                    <strong>₹${price.toLocaleString("en-IN")}</strong>
                    <button class="edit-product-btn">Edit</button>
                </div>
            </div>
        `;

        if (!editingProductCard) {
            catalogueGrid.appendChild(card);
        }

        editingProductCard = null;
        productForm.reset();
        productModal.classList.remove("show");

        updateCatalogueSummary();
        adminPopup("Product saved in the demo catalogue.");
    });
}

// EDIT PRODUCT
if (catalogueGrid && productModal) {
    catalogueGrid.addEventListener("click", event => {
        if (!event.target.classList.contains("edit-product-btn")) return;

        const card = event.target.closest(".catalogue-product-card");
        editingProductCard = card;

        document.getElementById("productName").value =
            card.querySelector("h3").textContent;

        document.getElementById("productCategory").value = card.dataset.category;

        document.getElementById("productPrice").value =
            card.querySelector(".product-card-footer strong").textContent
                .replace(/[₹,]/g, "");

        document.getElementById("productDescription").value =
            card.querySelector(".catalogue-product-info p").textContent;

        document.getElementById("productAvailability").value =
            card.dataset.availability;

        document.getElementById("productModalTitle").textContent = "Edit Cake";
        document.getElementById("saveProductBtn").textContent = "Update Cake";

        productModal.classList.add("show");
    });
}

// SEARCH PRODUCTS
const productSearch = document.getElementById("productSearch");

if (productSearch && catalogueGrid) {
    productSearch.addEventListener("input", filterCatalogue);
}

// CATEGORY FILTER
const productCategoryFilter = document.getElementById("productCategoryFilter");

if (productCategoryFilter) {
    productCategoryFilter.addEventListener("change", filterCatalogue);
}

// AVAILABILITY FILTER
const productAvailabilityFilter = document.getElementById("productAvailabilityFilter");

if (productAvailabilityFilter) {
    productAvailabilityFilter.addEventListener("change", filterCatalogue);
}

function filterCatalogue() {
    if (!catalogueGrid) return;

    const search = productSearch ? productSearch.value.toLowerCase() : "";
    const category = productCategoryFilter ? productCategoryFilter.value : "all";
    const availability = productAvailabilityFilter
        ? productAvailabilityFilter.value
        : "all";

    catalogueGrid.querySelectorAll(".catalogue-product-card").forEach(card => {
        const matchesSearch = card.textContent.toLowerCase().includes(search);
        const matchesCategory = category === "all" || card.dataset.category === category;
        const matchesAvailability =
            availability === "all" || card.dataset.availability === availability;

        card.style.display =
            matchesSearch && matchesCategory && matchesAvailability ? "" : "none";
    });
}

// UPDATE CATALOGUE STATISTICS
function updateCatalogueSummary() {
    if (!catalogueGrid) return;

    const cards = Array.from(catalogueGrid.children);
    const available = cards.filter(card => card.dataset.availability === "available").length;
    const unavailable = cards.length - available;

    document.getElementById("catalogueTotal").textContent = cards.length;
    document.getElementById("catalogueAvailable").textContent = available;
    document.getElementById("catalogueUnavailable").textContent = unavailable;
}

// SAFE TEXT HELPER
function escapeProductText(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

/* =========================================
   FAHRENHEIT CAKE REQUESTS & REMINDERS
   FRONTEND DEMONSTRATION
========================================= */

const cakeOrderTableBody = document.getElementById("cakeOrderTableBody");
const cakeOrderModal = document.getElementById("cakeOrderModal");
const cakeOrderForm = document.getElementById("cakeOrderForm");
const addCakeOrderBtn = document.getElementById("addCakeOrderBtn");
const closeCakeOrderModal = document.getElementById("closeCakeOrderModal");

const cakeDetailsModal = document.getElementById("cakeOrderDetailsModal");
const closeCakeDetailsModal = document.getElementById("closeCakeDetailsModal");
const cakeOrderDetailsContent = document.getElementById("cakeOrderDetailsContent");

let cakeOrderRecords = [];
let cakeOrderCounter = 1;

// Format date and time for display
function formatCakeDateTime(value) {
    return new Date(value).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
}

// Calculate reminder time: 24 hours before delivery
function calculateCakeReminder(deliveryDate) {
    return new Date(new Date(deliveryDate).getTime() - 24 * 60 * 60 * 1000);
}

// Create a local date/time string for demo records
function cakeDemoDateTime(hoursFromNow) {
    const date = new Date(Date.now() + hoursFromNow * 60 * 60 * 1000);

    const pad = number => String(number).padStart(2, "0");

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// Demo records from all three sources
cakeOrderRecords = [
    {
        id: "CR001",
        source: "outlet",
        customer: "Malappuram Outlet",
        phone: "9876543210",
        cake: "Chocolate Cake",
        details: "1 KG, regular chocolate design",
        quantity: 10,
        delivery: cakeDemoDateTime(48),
        method: "Outlet Supply",
        advance: "Not Recorded",
        status: "pending",
        reminderSent: false
    },
    {
        id: "CR002",
        source: "website",
        customer: "Website Customer",
        phone: "9876543211",
        cake: "Black Forest Cake",
        details: "2 KG, birthday message required",
        quantity: 1,
        delivery: cakeDemoDateTime(36),
        method: "Customer Delivery",
        advance: "Paid",
        status: "preparing",
        reminderSent: false
    },
    {
        id: "CR003",
        source: "direct",
        customer: "Direct Customer",
        phone: "9876543212",
        cake: "Custom Red Velvet Cake",
        details: "2 KG, custom decoration and name on cake",
        quantity: 1,
        delivery: cakeDemoDateTime(12),
        method: "Main Shop Pickup",
        advance: "Partially Paid",
        status: "pending",
        reminderSent: false
    }
];

function getCakeSourceName(source) {
    const names = {
        outlet: "Outlet Order",
        website: "Website Order",
        direct: "Direct Customer"
    };

    return names[source] || source;
}

function getCakeReminderInfo(order) {
    if (order.status === "delivered") {
        return { label: "Order Delivered", className: "completed" };
    }

    if (order.reminderSent) {
        return { label: "Reminder Sent", className: "sent" };
    }

    const reminderTime = calculateCakeReminder(order.delivery);
    const remaining = reminderTime.getTime() - Date.now();

    if (remaining <= 0) {
        return { label: "Reminder Due", className: "due" };
    }

    return { label: "Scheduled", className: "scheduled" };
}

// Draw order table
function renderCakeOrders() {
    if (!cakeOrderTableBody) return;

    cakeOrderTableBody.innerHTML = "";

    cakeOrderRecords.forEach(order => {
        const reminder = getCakeReminderInfo(order);
        const row = document.createElement("tr");

        row.dataset.source = order.source;
        row.dataset.status = order.status;
        row.dataset.orderId = order.id;

        const cells = [
            order.id,
            getCakeSourceName(order.source),
            order.customer,
            `${order.cake} × ${order.quantity}`,
            formatCakeDateTime(order.delivery),
            order.status,
            reminder.label
        ];

        cells.forEach((value, index) => {
            const cell = document.createElement("td");

            if (index === 1) {
                const source = document.createElement("span");
                source.className = `cake-source-label ${order.source}`;
                source.textContent = value;
                cell.appendChild(source);
            } else if (index === 5) {
                const status = document.createElement("span");
                status.className = `status-badge ${order.status === "prepared" || order.status === "delivered" ? "delivered" : order.status === "preparing" ? "processing" : "pending"}`;
                status.textContent = value.charAt(0).toUpperCase() + value.slice(1);
                cell.appendChild(status);
            } else if (index === 6) {
                const reminderLabel = document.createElement("span");
                reminderLabel.className = `reminder-status ${reminder.className}`;
                reminderLabel.textContent = reminder.label;
                cell.appendChild(reminderLabel);
            } else {
                cell.textContent = value;
            }

            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        actionCell.className = "cake-table-actions";

        const viewButton = document.createElement("button");
        viewButton.textContent = "View";
        viewButton.dataset.action = "view";

        const updateButton = document.createElement("button");
        updateButton.textContent = "Update";
        updateButton.dataset.action = "update";

        actionCell.append(viewButton, updateButton);
        row.appendChild(actionCell);

        cakeOrderTableBody.appendChild(row);
    });

    updateCakeOrderSummary();
    filterCakeOrders();
}

// Update summary cards
function updateCakeOrderSummary() {
    const total = cakeOrderRecords.length;

    const scheduled = cakeOrderRecords.filter(order =>
        getCakeReminderInfo(order).className === "scheduled"
    ).length;

    const due = cakeOrderRecords.filter(order =>
        getCakeReminderInfo(order).className === "due"
    ).length;

    const prepared = cakeOrderRecords.filter(order =>
        order.status === "prepared" || order.status === "delivered"
    ).length;

    document.getElementById("cakeTotalOrders").textContent = total;
    document.getElementById("cakeScheduledReminders").textContent = scheduled;
    document.getElementById("cakeDueReminders").textContent = due;
    document.getElementById("cakePreparedOrders").textContent = prepared;
}

// Add order modal
if (addCakeOrderBtn && cakeOrderModal) {
    addCakeOrderBtn.addEventListener("click", () => {
        cakeOrderForm.reset();
        cakeOrderModal.classList.add("show");
    });
}

if (closeCakeOrderModal && cakeOrderModal) {
    closeCakeOrderModal.addEventListener("click", () => {
        cakeOrderModal.classList.remove("show");
    });
}

// Add new order
if (cakeOrderForm) {
    cakeOrderForm.addEventListener("submit", event => {
        event.preventDefault();

        const deliveryDate = document.getElementById("cakeDeliveryDate").value;
        const deliveryTime = document.getElementById("cakeDeliveryTime").value;

        const delivery = new Date(`${deliveryDate}T${deliveryTime}`);

        if (Number.isNaN(delivery.getTime()) || delivery <= new Date()) {
            adminPopup("Please select a future delivery date and time.");
            return;
        }

        const order = {
            id: "CR" + String(++cakeOrderCounter + 3).padStart(3, "0"),
            source: document.getElementById("cakeOrderSource").value,
            customer: document.getElementById("cakeOrderCustomer").value.trim(),
            phone: document.getElementById("cakeOrderPhone").value.trim(),
            cake: document.getElementById("cakeOrderName").value.trim(),
            details: document.getElementById("cakeOrderDetails").value.trim(),
            quantity: Number(document.getElementById("cakeOrderQuantity").value),
            delivery: `${deliveryDate}T${deliveryTime}`,
            method: document.getElementById("cakeDeliveryMethod").value,
            advance: document.getElementById("cakeAdvanceStatus").value,
            status: "pending",
            reminderSent: false
        };

        if (!order.source || !order.customer || !order.phone ||
            !order.cake || !order.details || order.quantity < 1) {
            adminPopup("Please complete all required order details.");
            return;
        }

        cakeOrderRecords.push(order);

        cakeOrderForm.reset();
        cakeOrderModal.classList.remove("show");

        renderCakeOrders();

        adminPopup(
            "Cake order added. Its reminder is scheduled for " +
            formatCakeDateTime(calculateCakeReminder(order.delivery)) +
            ". Actual messaging will be connected through the backend."
        );
    });
}

// View and update order
if (cakeOrderTableBody) {
    cakeOrderTableBody.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const row = button.closest("tr");
        const order = cakeOrderRecords.find(item => item.id === row.dataset.orderId);

        if (!order) return;

        if (button.dataset.action === "view") {
            const details = [
                ["Order ID", order.id],
                ["Source", getCakeSourceName(order.source)],
                ["Customer / Outlet", order.customer],
                ["Contact", order.phone],
                ["Cake", order.cake],
                ["Specifications", order.details],
                ["Quantity", order.quantity],
                ["Delivery", formatCakeDateTime(order.delivery)],
                ["Reminder Time", formatCakeDateTime(calculateCakeReminder(order.delivery))],
                ["Delivery Method", order.method],
                ["Advance Payment", order.advance],
                ["Preparation Status", order.status]
            ];

            cakeOrderDetailsContent.innerHTML = details.map(([label, value]) =>
                `<p><strong>${escapeCakeRequestText(label)}:</strong> ${escapeCakeRequestText(value)}</p>`
            ).join("");

            cakeDetailsModal.classList.add("show");
        }

        if (button.dataset.action === "update") {
            const stages = ["pending", "preparing", "prepared", "delivered"];
            const currentIndex = stages.indexOf(order.status);
            order.status = stages[(currentIndex + 1) % stages.length];

            renderCakeOrders();
        }
    });
}

if (closeCakeDetailsModal && cakeDetailsModal) {
    closeCakeDetailsModal.addEventListener("click", () => {
        cakeDetailsModal.classList.remove("show");
    });
}

// Search and filters
const cakeOrderSearch = document.getElementById("cakeOrderSearch");
const cakeSourceFilter = document.getElementById("cakeSourceFilter");
const cakeStatusFilter = document.getElementById("cakeStatusFilter");

function filterCakeOrders() {
    if (!cakeOrderTableBody) return;

    const search = cakeOrderSearch ? cakeOrderSearch.value.toLowerCase() : "";
    const source = cakeSourceFilter ? cakeSourceFilter.value : "all";
    const status = cakeStatusFilter ? cakeStatusFilter.value : "all";

    Array.from(cakeOrderTableBody.rows).forEach(row => {
        const matchesSearch = row.textContent.toLowerCase().includes(search);
        const matchesSource = source === "all" || row.dataset.source === source;
        const matchesStatus = status === "all" || row.dataset.status === status;

        row.style.display =
            matchesSearch && matchesSource && matchesStatus ? "" : "none";
    });
}

[cakeOrderSearch, cakeSourceFilter, cakeStatusFilter].forEach(control => {
    if (control) {
        control.addEventListener("input", filterCakeOrders);
        control.addEventListener("change", filterCakeOrders);
    }
});

// Reminder settings demo
const reminderSettingsForm = document.getElementById("reminderSettingsForm");

if (reminderSettingsForm) {
    reminderSettingsForm.addEventListener("submit", event => {
        event.preventDefault();

        const number = document.getElementById("adminReminderNumber").value.trim();

        if (!number) {
            adminPopup("Enter the main shop admin number.");
            return;
        }

        adminPopup("Reminder settings accepted for this demo. Secure saving and message delivery will be connected through PHP.");
    });
}

// Safe text display helper
function escapeCakeRequestText(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// First page render
if (cakeOrderTableBody) {
    renderCakeOrders();
}

// Refresh reminder display while this page remains open.
// This only updates the interface; it does not send messages.
if (cakeOrderTableBody) {
    setInterval(() => {
        renderCakeOrders();
    }, 60000);
}

/* =========================================
   FAHRENHEIT INVENTORY MANAGEMENT
   FRONTEND DEMONSTRATION
========================================= */

const inventoryTableBody = document.getElementById("inventoryTableBody");
const materialModal = document.getElementById("materialModal");
const materialForm = document.getElementById("materialForm");
const addMaterialBtn = document.getElementById("addMaterialBtn");
const closeMaterialModal = document.getElementById("closeMaterialModal");

const inventorySearch = document.getElementById("inventorySearch");
const inventoryCategoryFilter = document.getElementById("inventoryCategoryFilter");
const inventoryStockFilter = document.getElementById("inventoryStockFilter");

let inventoryRecords = [
    { id: "MAT001", name: "Wheat Flour", category: "Baking Ingredients", quantity: 85, unit: "kg", reorder: 30, cost: 48 },
    { id: "MAT002", name: "Sugar", category: "Baking Ingredients", quantity: 42, unit: "kg", reorder: 20, cost: 46 },
    { id: "MAT003", name: "Butter", category: "Dairy Products", quantity: 8, unit: "kg", reorder: 15, cost: 520 },
    { id: "MAT004", name: "Fresh Cream", category: "Dairy Products", quantity: 5, unit: "litre", reorder: 10, cost: 220 },
    { id: "MAT005", name: "Dark Chocolate", category: "Decoration", quantity: 18, unit: "kg", reorder: 8, cost: 650 },
    { id: "MAT006", name: "Eggs", category: "Baking Ingredients", quantity: 240, unit: "pieces", reorder: 100, cost: 7 },
    { id: "MAT007", name: "Vanilla Essence", category: "Other Materials", quantity: 12, unit: "litre", reorder: 5, cost: 350 },
    { id: "MAT008", name: "Cake Decoration Sprinkles", category: "Decoration", quantity: 0, unit: "packets", reorder: 5, cost: 90 }
];

let inventoryEditingId = null;
let inventoryCounter = 8;

function getInventoryStatus(material) {
    if (material.quantity <= 0) return "out";
    if (material.quantity <= material.reorder) return "low";
    return "available";
}

function formatInventoryCurrency(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

function renderInventory() {
    if (!inventoryTableBody) return;

    inventoryTableBody.innerHTML = "";

    inventoryRecords.forEach(material => {
        const status = getInventoryStatus(material);

        const row = document.createElement("tr");
        row.dataset.id = material.id;

        const values = [
            material.id,
            material.name,
            material.category,
            `${material.quantity} ${material.unit}`,
            `${material.reorder} ${material.unit}`,
            formatInventoryCurrency(material.cost),
            formatInventoryCurrency(material.quantity * material.cost),
            status
        ];

        values.forEach((value, index) => {
            const cell = document.createElement("td");

            if (index === 7) {
                const badge = document.createElement("span");
                badge.className = `inventory-status ${status}`;
                badge.textContent =
                    status === "available" ? "Available" :
                    status === "low" ? "Low Stock" : "Out of Stock";

                cell.appendChild(badge);
            } else if (index === 6) {
                cell.className = "inventory-stock-value";
                cell.textContent = value;
            } else {
                cell.textContent = value;
            }

            row.appendChild(cell);
        });

        const actions = document.createElement("td");
        actions.className = "inventory-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.dataset.action = "edit";

        const stockButton = document.createElement("button");
        stockButton.textContent = "Add Stock";
        stockButton.dataset.action = "stock";

        actions.append(editButton, stockButton);
        row.appendChild(actions);

        inventoryTableBody.appendChild(row);
    });

    updateInventorySummary();
    filterInventoryRecords();
}

function updateInventorySummary() {
    const total = inventoryRecords.length;

    const low = inventoryRecords.filter(item =>
        getInventoryStatus(item) === "low"
    ).length;

    const out = inventoryRecords.filter(item =>
        getInventoryStatus(item) === "out"
    ).length;

    const value = inventoryRecords.reduce(
        (sum, item) => sum + item.quantity * item.cost,
        0
    );

    document.getElementById("inventoryTotal").textContent = total;
    document.getElementById("inventoryLow").textContent = low;
    document.getElementById("inventoryOut").textContent = out;
    document.getElementById("inventoryValue").textContent =
        formatInventoryCurrency(value);
}

// Open add material modal
if (addMaterialBtn && materialModal) {
    addMaterialBtn.addEventListener("click", () => {
        inventoryEditingId = null;
        materialForm.reset();

        document.getElementById("materialModalTitle").textContent =
            "Add New Material";

        document.getElementById("materialQuantity").value = 0;

        materialModal.classList.add("show");
    });
}

// Close modal
if (closeMaterialModal && materialModal) {
    closeMaterialModal.addEventListener("click", () => {
        materialModal.classList.remove("show");
    });
}

// Save new or edited material
if (materialForm) {
    materialForm.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("materialName").value.trim();
        const category = document.getElementById("materialCategory").value;
        const quantity = Number(document.getElementById("materialQuantity").value);
        const unit = document.getElementById("materialUnit").value;
        const reorder = Number(document.getElementById("materialReorder").value);
        const cost = Number(document.getElementById("materialCost").value);

        if (!name || !category || quantity < 0 || reorder < 0 || cost < 0) {
            adminPopup("Please enter valid material information.");
            return;
        }

        if (inventoryEditingId) {
            const material = inventoryRecords.find(
                item => item.id === inventoryEditingId
            );

            if (material) {
                Object.assign(material, {
                    name, category, quantity, unit, reorder, cost
                });
            }
        } else {
            inventoryRecords.push({
                id: "MAT" + String(++inventoryCounter).padStart(3, "0"),
                name, category, quantity, unit, reorder, cost
            });
        }

        materialForm.reset();
        materialModal.classList.remove("show");

        renderInventory();

        adminPopup("Inventory material saved successfully in this demo.");
    });
}

// Edit material and add stock
if (inventoryTableBody) {
    inventoryTableBody.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const row = button.closest("tr");
        const material = inventoryRecords.find(
            item => item.id === row.dataset.id
        );

        if (!material) return;

        if (button.dataset.action === "edit") {
            inventoryEditingId = material.id;

            document.getElementById("materialModalTitle").textContent =
                "Edit Material";

            document.getElementById("materialName").value = material.name;
            document.getElementById("materialCategory").value = material.category;
            document.getElementById("materialQuantity").value = material.quantity;
            document.getElementById("materialUnit").value = material.unit;
            document.getElementById("materialReorder").value = material.reorder;
            document.getElementById("materialCost").value = material.cost;

            materialModal.classList.add("show");
        }

        if (button.dataset.action === "stock") {
            const amount = prompt(
                `Current stock: ${material.quantity} ${material.unit}\nEnter quantity to add:`
            );

            if (amount === null || amount.trim() === "") return;

            const added = Number(amount);

            if (!Number.isFinite(added) || added <= 0) {
                adminPopup("Enter a valid quantity greater than zero.");
                return;
            }

            material.quantity += added;

            renderInventory();

            adminPopup("Stock quantity updated successfully.");
        }
    });
}

// Search and filtering
function filterInventoryRecords() {
    if (!inventoryTableBody) return;

    const search = inventorySearch ?
        inventorySearch.value.toLowerCase() : "";

    const category = inventoryCategoryFilter ?
        inventoryCategoryFilter.value : "all";

    const stock = inventoryStockFilter ?
        inventoryStockFilter.value : "all";

    Array.from(inventoryTableBody.rows).forEach(row => {
        const material = inventoryRecords.find(
            item => item.id === row.dataset.id
        );

        if (!material) return;

        const matchesSearch =
            `${material.id} ${material.name} ${material.category}`
                .toLowerCase().includes(search);

        const matchesCategory =
            category === "all" || material.category === category;

        const matchesStock =
            stock === "all" || getInventoryStatus(material) === stock;

        row.style.display =
            matchesSearch && matchesCategory && matchesStock ? "" : "none";
    });
}

[inventorySearch, inventoryCategoryFilter, inventoryStockFilter].forEach(control => {
    if (control) {
        control.addEventListener("input", filterInventoryRecords);
        control.addEventListener("change", filterInventoryRecords);
    }
});

// Initial rendering
if (inventoryTableBody) {
    renderInventory();
}

/* =========================================
   FAHRENHEIT STAFF MANAGEMENT
   FRONTEND DEMONSTRATION
========================================= */

const staffTableBody = document.getElementById("staffTableBody");
const staffModal = document.getElementById("staffModal");
const staffForm = document.getElementById("staffForm");
const addStaffBtn = document.getElementById("addStaffBtn");
const closeStaffModal = document.getElementById("closeStaffModal");

const staffDetailsModal = document.getElementById("staffDetailsModal");
const closeStaffDetails = document.getElementById("closeStaffDetails");
const staffDetailsContent = document.getElementById("staffDetailsContent");

const staffSearch = document.getElementById("staffSearch");
const staffRoleFilter = document.getElementById("staffRoleFilter");
const staffStatusFilter = document.getElementById("staffStatusFilter");

let staffRecords = [
    { id: "STF001", name: "Arun Kumar", phone: "9876543210", email: "arun@example.com", role: "Manager", location: "Main Shop", joining: "2025-04-10", status: "Active" },
    { id: "STF002", name: "Rahul Das", phone: "9876543211", email: "rahul@example.com", role: "Production Staff", location: "Main Shop", joining: "2025-05-12", status: "Active" },
    { id: "STF003", name: "Anjali P", phone: "9876543212", email: "anjali@example.com", role: "Sales Staff", location: "Main Shop", joining: "2025-06-15", status: "Active" },
    { id: "STF004", name: "Niyas M", phone: "9876543213", email: "niyas@example.com", role: "Manager", location: "Malappuram Outlet", joining: "2025-07-01", status: "Active" },
    { id: "STF005", name: "Fahad K", phone: "9876543214", email: "fahad@example.com", role: "Outlet Staff", location: "Kozhikode Outlet", joining: "2025-08-20", status: "Inactive" },
    { id: "STF006", name: "Shamil T", phone: "9876543215", email: "shamil@example.com", role: "Delivery Staff", location: "Vengara Outlet", joining: "2025-09-05", status: "Active" }
];

let staffCounter = 6;
let editingStaffId = null;

function renderStaffRecords() {
    if (!staffTableBody) return;

    staffTableBody.innerHTML = "";

    staffRecords.forEach(staff => {
        const row = document.createElement("tr");
        row.dataset.id = staff.id;

        const idCell = document.createElement("td");
        idCell.textContent = staff.id;

        const employeeCell = document.createElement("td");
        const employee = document.createElement("div");
        employee.className = "staff-employee";

        const avatar = document.createElement("div");
        avatar.className = "staff-avatar";
        avatar.textContent = staff.name.charAt(0).toUpperCase();

        const employeeText = document.createElement("div");
        const name = document.createElement("strong");
        name.textContent = staff.name;

        const email = document.createElement("small");
        email.textContent = staff.email || "No email";

        employeeText.append(name, email);
        employee.append(avatar, employeeText);
        employeeCell.appendChild(employee);

        const phoneCell = document.createElement("td");
        phoneCell.textContent = staff.phone;

        const roleCell = document.createElement("td");
        roleCell.textContent = staff.role;

        const locationCell = document.createElement("td");
        locationCell.textContent = staff.location;

        const joiningCell = document.createElement("td");
        joiningCell.textContent = staff.joining;

        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");
        statusBadge.className = `staff-status ${staff.status.toLowerCase()}`;
        statusBadge.textContent = staff.status;
        statusCell.appendChild(statusBadge);

        const actionCell = document.createElement("td");
        actionCell.className = "staff-actions";

        const viewButton = document.createElement("button");
        viewButton.textContent = "View";
        viewButton.dataset.action = "view";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.dataset.action = "edit";

        const toggleButton = document.createElement("button");
        toggleButton.textContent = staff.status === "Active" ? "Disable" : "Enable";
        toggleButton.dataset.action = "toggle";

        actionCell.append(viewButton, editButton, toggleButton);

        row.append(
            idCell, employeeCell, phoneCell, roleCell,
            locationCell, joiningCell, statusCell, actionCell
        );

        staffTableBody.appendChild(row);
    });

    updateStaffSummary();
    filterStaffRecords();
}

function updateStaffSummary() {
    document.getElementById("staffTotal").textContent = staffRecords.length;

    document.getElementById("staffActive").textContent =
        staffRecords.filter(staff => staff.status === "Active").length;

    document.getElementById("staffOutlet").textContent =
        staffRecords.filter(staff => staff.location !== "Main Shop").length;

    document.getElementById("staffManagers").textContent =
        staffRecords.filter(staff =>
            staff.role === "Manager" || staff.role === "Administrator"
        ).length;
}

// Open add modal
if (addStaffBtn && staffModal) {
    addStaffBtn.addEventListener("click", () => {
        editingStaffId = null;
        staffForm.reset();

        document.getElementById("staffModalTitle").textContent =
            "Add New Staff";

        staffModal.classList.add("show");
    });
}

// Close add/edit modal
if (closeStaffModal && staffModal) {
    closeStaffModal.addEventListener("click", () => {
        staffModal.classList.remove("show");
    });
}

// Add or edit employee
if (staffForm) {
    staffForm.addEventListener("submit", event => {
        event.preventDefault();

        const staffData = {
            name: document.getElementById("staffName").value.trim(),
            phone: document.getElementById("staffPhone").value.trim(),
            email: document.getElementById("staffEmail").value.trim(),
            role: document.getElementById("staffRole").value,
            location: document.getElementById("staffLocation").value,
            joining: document.getElementById("staffJoiningDate").value,
            status: document.getElementById("staffStatus").value
        };

        if (!staffData.name || !staffData.phone ||
            !staffData.role || !staffData.location ||
            !staffData.joining) {
            adminPopup("Please complete all required fields.");
            return;
        }

        if (editingStaffId) {
            const staff = staffRecords.find(item => item.id === editingStaffId);
            if (staff) Object.assign(staff, staffData);
        } else {
            staffRecords.push({
                id: "STF" + String(++staffCounter).padStart(3, "0"),
                ...staffData
            });
        }

        staffForm.reset();
        staffModal.classList.remove("show");
        renderStaffRecords();

        adminPopup("Employee information saved in this demo.");
    });
}

// View, edit and activate/deactivate staff
if (staffTableBody) {
    staffTableBody.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const row = button.closest("tr");
        const staff = staffRecords.find(item => item.id === row.dataset.id);
        if (!staff) return;

        if (button.dataset.action === "view") {
            const details = [
                ["Staff ID", staff.id],
                ["Name", staff.name],
                ["Phone", staff.phone],
                ["Email", staff.email || "Not provided"],
                ["Role", staff.role],
                ["Assigned Location", staff.location],
                ["Joining Date", staff.joining],
                ["Account Status", staff.status]
            ];

            staffDetailsContent.innerHTML = details.map(([label, value]) =>
                `<p><strong>${escapeStaffText(label)}:</strong> ${escapeStaffText(value)}</p>`
            ).join("");

            staffDetailsModal.classList.add("show");
        }

        if (button.dataset.action === "edit") {
            editingStaffId = staff.id;

            document.getElementById("staffModalTitle").textContent =
                "Edit Employee";

            document.getElementById("staffName").value = staff.name;
            document.getElementById("staffPhone").value = staff.phone;
            document.getElementById("staffEmail").value = staff.email;
            document.getElementById("staffRole").value = staff.role;
            document.getElementById("staffLocation").value = staff.location;
            document.getElementById("staffJoiningDate").value = staff.joining;
            document.getElementById("staffStatus").value = staff.status;

            staffModal.classList.add("show");
        }

        if (button.dataset.action === "toggle") {
            staff.status = staff.status === "Active" ? "Inactive" : "Active";
            renderStaffRecords();
        }
    });
}

// Close details modal
if (closeStaffDetails && staffDetailsModal) {
    closeStaffDetails.addEventListener("click", () => {
        staffDetailsModal.classList.remove("show");
    });
}

// Search and filters
function filterStaffRecords() {
    if (!staffTableBody) return;

    const search = staffSearch ? staffSearch.value.toLowerCase() : "";
    const role = staffRoleFilter ? staffRoleFilter.value : "all";
    const status = staffStatusFilter ? staffStatusFilter.value : "all";

    Array.from(staffTableBody.rows).forEach(row => {
        const staff = staffRecords.find(item => item.id === row.dataset.id);
        if (!staff) return;

        const matchesSearch =
            `${staff.id} ${staff.name} ${staff.phone} ${staff.email}`
                .toLowerCase().includes(search);

        const matchesRole = role === "all" || staff.role === role;
        const matchesStatus = status === "all" || staff.status === status;

        row.style.display =
            matchesSearch && matchesRole && matchesStatus ? "" : "none";
    });
}

[staffSearch, staffRoleFilter, staffStatusFilter].forEach(control => {
    if (control) {
        control.addEventListener("input", filterStaffRecords);
        control.addEventListener("change", filterStaffRecords);
    }
});

// Safe text helper
function escapeStaffText(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Initial page render
if (staffTableBody) {
    renderStaffRecords();
}

/* =========================================
   FINANCE & REPORTS MANAGEMENT
========================================= */

(function () {
    const financeBody = document.getElementById("financeTransactionBody");
    const expenseBody = document.getElementById("financeExpenseBody");

    if (!financeBody || !expenseBody) return;

    const financePeriodSelect = document.getElementById("financePeriod");
    const financeSearchInput = document.getElementById("financeSearch");
    const financeSourceSelect = document.getElementById("financeSourceFilter");
    const expenseCategorySelect = document.getElementById("expenseCategoryFilter");
    const expenseModal = document.getElementById("expenseModal");
    const expenseForm = document.getElementById("expenseForm");

    function financeDateOffset(days) {
        const date = new Date();
        date.setDate(date.getDate() + days);
        return [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");
    }

    function financeTodayDate() {
        return financeDateOffset(0);
    }

    function financeFormatDate(dateString) {
        if (!dateString) return "-";
        const date = new Date(dateString + "T00:00:00");
        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    function financeRupees(amount) {
        return "₹" + Number(amount || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2
        });
    }

    function financeEscape(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[character];
        });
    }

    // Sample sales transactions
    let financeTransactions = [
        {
            id: "TXN1001",
            customer: "Malappuram Outlet",
            source: "Outlet",
            payment: "Bank Transfer",
            date: financeDateOffset(0),
            amount: 12500,
            status: "Paid"
        },
        {
            id: "TXN1002",
            customer: "Aisha Rahman",
            source: "Website",
            payment: "UPI",
            date: financeDateOffset(0),
            amount: 1850,
            status: "Paid"
        },
        {
            id: "TXN1003",
            customer: "Walk-in Customer",
            source: "Direct",
            payment: "Cash",
            date: financeDateOffset(-1),
            amount: 950,
            status: "Paid"
        },
        {
            id: "TXN1004",
            customer: "Kozhikode Outlet",
            source: "Outlet",
            payment: "Bank Transfer",
            date: financeDateOffset(-2),
            amount: 9800,
            status: "Paid"
        },
        {
            id: "TXN1005",
            customer: "Muhammed N",
            source: "Website",
            payment: "UPI",
            date: financeDateOffset(-3),
            amount: 2400,
            status: "Paid"
        },
        {
            id: "TXN1006",
            customer: "Walk-in Customer",
            source: "Direct",
            payment: "Cash",
            date: financeDateOffset(-5),
            amount: 1250,
            status: "Paid"
        },
        {
            id: "TXN1007",
            customer: "Vengara Outlet",
            source: "Outlet",
            payment: "Bank Transfer",
            date: financeDateOffset(-8),
            amount: 7600,
            status: "Paid"
        },
        {
            id: "TXN1008",
            customer: "Fathima K",
            source: "Website",
            payment: "UPI",
            date: financeDateOffset(-12),
            amount: 3200,
            status: "Paid"
        },
        {
            id: "TXN1009",
            customer: "Walk-in Customer",
            source: "Direct",
            payment: "Cash",
            date: financeDateOffset(-18),
            amount: 1450,
            status: "Paid"
        },
        {
            id: "TXN1010",
            customer: "Malappuram Outlet",
            source: "Outlet",
            payment: "Bank Transfer",
            date: financeDateOffset(-25),
            amount: 11200,
            status: "Paid"
        }
    ];

    // Sample business expenses
    let financeExpensesList = [
        {
            id: "EXP001",
            category: "Ingredients",
            description: "Flour, sugar and butter purchase",
            payment: "UPI",
            date: financeDateOffset(0),
            amount: 4500
        },
        {
            id: "EXP002",
            category: "Electricity",
            description: "Production unit electricity bill",
            payment: "Bank Transfer",
            date: financeDateOffset(-2),
            amount: 2800
        },
        {
            id: "EXP003",
            category: "Packaging",
            description: "Cake boxes and packaging materials",
            payment: "Cash",
            date: financeDateOffset(-4),
            amount: 1600
        },
        {
            id: "EXP004",
            category: "Transport",
            description: "Outlet distribution fuel expense",
            payment: "Cash",
            date: financeDateOffset(-7),
            amount: 1200
        },
        {
            id: "EXP005",
            category: "Salary",
            description: "Staff salary payment",
            payment: "Bank Transfer",
            date: financeDateOffset(-15),
            amount: 12000
        },
        {
            id: "EXP006",
            category: "Rent",
            description: "Main shop monthly rent",
            payment: "Bank Transfer",
            date: financeDateOffset(-20),
            amount: 8000
        }
    ];

    function financeWithinPeriod(dateString) {
        const period = financePeriodSelect.value;
        const recordDate = new Date(dateString + "T00:00:00");
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (period === "all") return true;

        if (period === "today") {
            return dateString === financeTodayDate();
        }

        const days = period === "week" ? 7 : 30;
        const startDate = new Date(today);
        startDate.setDate(today.getDate() - (days - 1));

        return recordDate >= startDate && recordDate <= today;
    }

    function financeGetFilteredRecords() {
        return financeTransactions.filter(function (transaction) {
            return financeWithinPeriod(transaction.date);
        });
    }

    function financeUpdateDashboard() {
        const records = financeGetFilteredRecords();
        const expenses = financeExpensesList.filter(function (expense) {
            return financeWithinPeriod(expense.date);
        });

        const totalRevenue = records.reduce((sum, item) => sum + item.amount, 0);
        const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);

        const outletSales = records
            .filter(item => item.source === "Outlet")
            .reduce((sum, item) => sum + item.amount, 0);

        const websiteSales = records
            .filter(item => item.source === "Website")
            .reduce((sum, item) => sum + item.amount, 0);

        const directSales = records
            .filter(item => item.source === "Direct")
            .reduce((sum, item) => sum + item.amount, 0);

        const netProfit = totalRevenue - totalExpenses;

        document.getElementById("financeRevenue").textContent =
            financeRupees(totalRevenue);

        document.getElementById("financeExpenses").textContent =
            financeRupees(totalExpenses);

        document.getElementById("financeProfit").textContent =
            financeRupees(netProfit);

        document.getElementById("financeProfit").style.color =
            netProfit >= 0 ? "#347448" : "#C6283D";

        document.getElementById("financeTransactions").textContent =
            records.length;

        document.getElementById("outletRevenue").textContent =
            financeRupees(outletSales);

        document.getElementById("websiteRevenue").textContent =
            financeRupees(websiteSales);

        document.getElementById("directRevenue").textContent =
            financeRupees(directSales);

        const safeTotal = totalRevenue || 1;

        const outletPercentage = (outletSales / safeTotal) * 100;
        const websitePercentage = (websiteSales / safeTotal) * 100;
        const directPercentage = (directSales / safeTotal) * 100;

        document.getElementById("outletPercent").textContent =
            outletPercentage.toFixed(1) + "%";

        document.getElementById("websitePercent").textContent =
            websitePercentage.toFixed(1) + "%";

        document.getElementById("directPercent").textContent =
            directPercentage.toFixed(1) + "%";

        document.getElementById("outletBar").style.width =
            outletPercentage + "%";

        document.getElementById("websiteBar").style.width =
            websitePercentage + "%";

        document.getElementById("directBar").style.width =
            directPercentage + "%";

        document.getElementById("expenseCount").textContent =
            expenses.length;

        document.getElementById("expenseCategories").textContent =
            new Set(expenses.map(item => item.category)).size;
    }

    function financeRenderTransactions() {
        const search = financeSearchInput.value.toLowerCase().trim();
        const source = financeSourceSelect.value;

        const filtered = financeGetFilteredRecords().filter(function (item) {
            const matchesSearch =
                item.id.toLowerCase().includes(search) ||
                item.customer.toLowerCase().includes(search);

            const matchesSource =
                source === "all" || item.source === source;

            return matchesSearch && matchesSource;
        });

        if (filtered.length === 0) {
            financeBody.innerHTML =
                '<tr><td colspan="7">No matching transactions found.</td></tr>';
            return;
        }

        financeBody.innerHTML = filtered.map(function (item) {
            return `
                <tr>
                    <td>${financeEscape(item.id)}</td>
                    <td>${financeEscape(item.customer)}</td>
                    <td>${financeEscape(item.source)}</td>
                    <td>${financeEscape(item.payment)}</td>
                    <td>${financeFormatDate(item.date)}</td>
                    <td><strong>${financeRupees(item.amount)}</strong></td>
                    <td><span class="finance-status">${financeEscape(item.status)}</span></td>
                </tr>
            `;
        }).join("");
    }

    function financeRenderExpenses() {
        const category = expenseCategorySelect.value;

        const filtered = financeExpensesList
            .filter(item => financeWithinPeriod(item.date))
            .filter(item => category === "all" || item.category === category)
            .sort((a, b) => b.date.localeCompare(a.date));

        if (filtered.length === 0) {
            expenseBody.innerHTML =
                '<tr><td colspan="6">No expenses found for this selection.</td></tr>';
            return;
        }

        expenseBody.innerHTML = filtered.map(function (item) {
            return `
                <tr>
                    <td>${financeEscape(item.id)}</td>
                    <td>${financeEscape(item.category)}</td>
                    <td>${financeEscape(item.description)}</td>
                    <td>${financeEscape(item.payment)}</td>
                    <td>${financeFormatDate(item.date)}</td>
                    <td><strong>${financeRupees(item.amount)}</strong></td>
                </tr>
            `;
        }).join("");
    }

    function financeRefreshAll() {
        financeUpdateDashboard();
        financeRenderTransactions();
        financeRenderExpenses();
    }

    // Current date display
    const financeTodayElement = document.getElementById("financeToday");

    if (financeTodayElement) {
        financeTodayElement.textContent = new Date().toLocaleDateString(
            "en-IN",
            {
                weekday: "short",
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
    }

    // Modal controls
    document.getElementById("openExpenseModal").addEventListener("click", function () {
        expenseModal.classList.add("show");
        document.getElementById("expenseDate").value = financeTodayDate();
    });

    function financeCloseModal() {
        expenseModal.classList.remove("show");
    }

    document.getElementById("closeExpenseModal").addEventListener("click", financeCloseModal);
    document.getElementById("cancelExpense").addEventListener("click", financeCloseModal);

    expenseModal.addEventListener("click", function (event) {
        if (event.target === expenseModal) {
            financeCloseModal();
        }
    });

    // Add new expense
    expenseForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const category = document.getElementById("expenseCategory").value;
        const description = document.getElementById("expenseDescription").value.trim();
        const amount = Number(document.getElementById("expenseAmount").value);
        const date = document.getElementById("expenseDate").value;
        const payment = document.getElementById("expensePayment").value;

        if (!category || !description || amount <= 0 || !date || !payment) {
            adminPopup("Please complete all expense details correctly.");
            return;
        }

        financeExpensesList.unshift({
            id: "EXP" + String(Date.now()).slice(-6),
            category: category,
            description: description,
            amount: amount,
            date: date,
            payment: payment
        });

        expenseForm.reset();
        financeCloseModal();
        financeRefreshAll();

        adminPopup("Expense added successfully to this demo session.");
    });

    // Filters
    financePeriodSelect.addEventListener("change", financeRefreshAll);
    financeSearchInput.addEventListener("input", financeRenderTransactions);
    financeSourceSelect.addEventListener("change", financeRenderTransactions);
    expenseCategorySelect.addEventListener("change", financeRenderExpenses);

    // Initial display
    document.getElementById("expenseDate").value = financeTodayDate();
    financeRefreshAll();

})();

/* =========================================
   FAHRENHEIT WEBSITE CONTROL
========================================= */

(function () {
    const websiteToggle = document.getElementById("websiteStatusToggle");

    // This script runs only on the Website Control page.
    if (!websiteToggle) return;

    const websiteStatusBadge = document.getElementById("websiteStatusBadge");
    const websiteStatusText = document.getElementById("websiteStatusText");

    // Current date
    const websiteDateElement = document.getElementById("websiteControlDate");

    if (websiteDateElement) {
        websiteDateElement.textContent = new Date().toLocaleDateString("en-IN", {
            weekday: "short",
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }

    // Website availability toggle
    websiteToggle.addEventListener("change", function () {
        if (websiteToggle.checked) {
            websiteStatusBadge.textContent = "ONLINE";
            websiteStatusBadge.className = "website-online-badge";
            websiteStatusText.textContent = "Your website is currently online.";
        } else {
            websiteStatusBadge.textContent = "OFFLINE";
            websiteStatusBadge.className = "website-offline-badge";
            websiteStatusText.textContent =
                "Website is marked offline in this demo. The public website is not affected yet.";
        }
    });

    // Homepage banner preview
    const bannerHeading = document.getElementById("bannerHeading");
    const bannerDescription = document.getElementById("bannerDescription");
    const bannerImage = document.getElementById("bannerImage");
    const bannerPreview = document.getElementById("websiteBannerPreview");
    const bannerForm = document.getElementById("websiteBannerForm");

    function updateWebsiteBannerPreview() {
        const heading = bannerHeading.value.trim() ||
            "Every Celebration Deserves a Cake";

        const description = bannerDescription.value.trim() ||
            "Freshly made moments, delivered with love.";

        const headingElement = bannerPreview.querySelector("h2");
        const descriptionElement = bannerPreview.querySelector("p");

        headingElement.textContent = heading;
        descriptionElement.textContent = description;
    }

    bannerHeading.addEventListener("input", updateWebsiteBannerPreview);
    bannerDescription.addEventListener("input", updateWebsiteBannerPreview);

    let websiteBannerObjectURL = null;

    bannerImage.addEventListener("change", function () {
        const file = bannerImage.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            adminPopup("Please select a valid image.");
            bannerImage.value = "";
            return;
        }

        if (websiteBannerObjectURL) {
            URL.revokeObjectURL(websiteBannerObjectURL);
        }

        websiteBannerObjectURL = URL.createObjectURL(file);

        bannerPreview.style.backgroundImage =
            `linear-gradient(90deg, rgba(45,13,20,.88), rgba(45,13,20,.15)), url("${websiteBannerObjectURL}")`;
        bannerPreview.style.backgroundSize = "cover";
        bannerPreview.style.backgroundPosition = "center";
    });

    bannerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        updateWebsiteBannerPreview();

        adminPopup(
            "Homepage banner settings updated in this demo. " +
            "The public website will be connected later."
        );
    });

    // Featured cakes
    const featuredCakeCheckboxes = document.querySelectorAll(
        ".featured-cake-checkbox"
    );

    const featuredCakeCount = document.getElementById("featuredCakeCount");

    function updateFeaturedCakeCount() {
        const selectedCount = document.querySelectorAll(
            ".featured-cake-checkbox:checked"
        ).length;

        featuredCakeCount.textContent =
            selectedCount + (selectedCount === 1 ? " cake selected" : " cakes selected");
    }

    featuredCakeCheckboxes.forEach(function (checkbox) {
        checkbox.addEventListener("change", updateFeaturedCakeCount);
    });

    document.getElementById("saveFeaturedCakes").addEventListener("click", function () {
        const selectedCakes = Array.from(featuredCakeCheckboxes)
            .filter(item => item.checked)
            .map(item => item.value);

        if (selectedCakes.length === 0) {
            adminPopup("Please select at least one featured cake.");
            return;
        }

        adminPopup(
            "Featured cakes selected:\n\n" +
            selectedCakes.join("\n") +
            "\n\nThese selections are currently demo-only."
        );
    });

    updateFeaturedCakeCount();

    // Website announcement
    const announcementForm = document.getElementById(
        "websiteAnnouncementForm"
    );

    const announcementInput = document.getElementById("announcementText");
    const announcementEnabled = document.getElementById("announcementEnabled");
    const announcementPreviewText = document.getElementById(
        "announcementPreviewText"
    );
    const announcementPreview = document.getElementById(
        "announcementPreview"
    );

    function updateAnnouncementPreview() {
        const message = announcementInput.value.trim();

        announcementPreviewText.textContent =
            message || "Your announcement preview will appear here.";

        announcementPreview.style.display =
            announcementEnabled.value === "enabled" ? "flex" : "none";
    }

    announcementInput.addEventListener("input", updateAnnouncementPreview);
    announcementEnabled.addEventListener("change", updateAnnouncementPreview);

    announcementForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (
            announcementEnabled.value === "enabled" &&
            !announcementInput.value.trim()
        ) {
            adminPopup("Enter an announcement message or disable the announcement.");
            return;
        }

        updateAnnouncementPreview();

        adminPopup(
            "Announcement settings updated in this demo. " +
            "The customer website is not connected yet."
        );
    });

    // Customer website information
    const websiteInformationForm = document.getElementById(
        "websiteInformationForm"
    );

    websiteInformationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const phone = document.getElementById("websitePhone").value.trim();
        const email = document.getElementById("websiteEmail").value.trim();
        const delivery = document.getElementById("websiteDelivery").value.trim();
        const hours = document.getElementById("websiteHours").value.trim();

        if (!phone && !email && !delivery && !hours) {
            adminPopup("Please enter at least one website information field.");
            return;
        }

        adminPopup(
            "Website contact and delivery information updated in this demo."
        );
    });

})();

/* =========================================
   WEBSITE PRODUCT ADDITION
========================================= */

(function () {
    const productForm = document.getElementById("websiteProductForm");

    if (!productForm) return;

    const productImageInput = document.getElementById("newProductImage");
    const productImagePreview = document.getElementById("newProductImagePreview");
    const productList = document.getElementById("websiteAddedProducts");
    const productCount = document.getElementById("websiteProductCount");

    let websiteNewProducts = [];
    let websitePreviewURL = null;

    function websiteProductEscape(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[character];
        });
    }

    function websiteRenderNewProducts() {
        productCount.textContent =
            websiteNewProducts.length +
            (websiteNewProducts.length === 1 ? " product" : " products");

        if (websiteNewProducts.length === 0) {
            productList.innerHTML =
                '<p class="website-empty-products">No new products added yet.</p>';
            return;
        }

        productList.innerHTML = websiteNewProducts.map(function (product) {
            return `
                <div class="website-added-product-card">
                    <img src="${product.image}" alt="${websiteProductEscape(product.name)}">

                    <div class="website-added-product-details">
                        <h4>${websiteProductEscape(product.name)}</h4>
                        <p>${websiteProductEscape(product.category)}</p>
                        <strong>₹${Number(product.price).toLocaleString("en-IN")}</strong>
                        <br>
                        <span class="website-product-visibility ${product.published ? "visible" : "hidden"}">
                            ${product.published ? "Visible on website" : "Hidden from website"}
                        </span>
                    </div>
                </div>
            `;
        }).join("");
    }

    // Product image preview
    productImageInput.addEventListener("change", function () {
        const file = productImageInput.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            adminPopup("Please select a valid image file.");
            productImageInput.value = "";
            return;
        }

        if (websitePreviewURL) {
            URL.revokeObjectURL(websitePreviewURL);
        }

        websitePreviewURL = URL.createObjectURL(file);
        productImagePreview.src = websitePreviewURL;
        productImagePreview.hidden = false;
    });

    // Add product
    productForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("newProductName").value.trim();
        const category = document.getElementById("newProductCategory").value;
        const price = Number(document.getElementById("newProductPrice").value);
        const availability = document.getElementById("newProductAvailability").value;
        const description = document.getElementById("newProductDescription").value.trim();
        const imageFile = productImageInput.files[0];
        const published = document.getElementById("publishNewProduct").checked;

        if (!name || !category || price <= 0 || !description || !imageFile) {
            adminPopup("Please complete all product details.");
            return;
        }

        if (!imageFile.type.startsWith("image/")) {
            adminPopup("Please select a valid product image.");
            return;
        }

        if (published && availability !== "Available") {
            adminPopup("An unavailable product cannot be published. Change its availability first.");
            return;
        }

        const imageURL = URL.createObjectURL(imageFile);

        websiteNewProducts.unshift({
            name: name,
            category: category,
            price: price,
            availability: availability,
            description: description,
            image: imageURL,
            published: published
        });

        websiteRenderNewProducts();

        productForm.reset();
        productImagePreview.hidden = true;
        productImagePreview.removeAttribute("src");

        if (websitePreviewURL) {
            URL.revokeObjectURL(websitePreviewURL);
            websitePreviewURL = null;
        }

        adminPopup(
            published
                ? "Product added to the website-control demo and marked visible."
                : "Product added to the demo but kept hidden from the website."
        );
    });

    websiteRenderNewProducts();

})();

