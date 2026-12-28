
// ===================================
// ELECTRONIC REPAIR KIRAMBO
// MAIN JAVASCRIPT
// ===================================

// Get saved data from browser
let selectedCategory = "All";
let products = JSON.parse(localStorage.getItem("erk_products")) || [];
let repairs = JSON.parse(localStorage.getItem("erk_repairs")) || [];
let customers = JSON.parse(localStorage.getItem("erk_customers")) || [];
// Save data
function saveData() {
    localStorage.setItem("erk_products", JSON.stringify(products));
    localStorage.setItem("erk_repairs", JSON.stringify(repairs));
    localStorage.setItem("erk_customers", JSON.stringify(customers));
}

// Prevent HTML injection when displaying user input
function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// ===================================
// 1. DISPLAY ACCESSORIES
// ===================================





function displayProducts() {

    const productList = document.getElementById("product-list");
    const categoryFilters = document.getElementById("category-filters");

    if (!productList) return;

    const savedProducts = JSON.parse(
        localStorage.getItem("erk_products")
    ) || [];

    // GET SEARCH TEXT
    const searchInput = document.getElementById("productSearch");

    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    // GET UNIQUE CATEGORIES
    const categories = [
        "All",
        ...new Set(
            savedProducts
                .map(product => (product.category || "").trim())
                .filter(category => category !== "")
        )
    ];

    // DISPLAY CATEGORY BUTTONS
    if (categoryFilters) {
        categoryFilters.innerHTML = categories.map(category => `
            <button
                class="category-btn ${selectedCategory === category ? "active" : ""}"
                onclick="filterCategory('${safeText(category).replace(/'/g, "&#39;")}')">
                ${safeText(category)}
            </button>
        `).join("");
    }

    // FILTER PRODUCTS
    const filteredProducts = savedProducts.filter(product => {

        const name = (product.name || "").toLowerCase();
        const category = (product.category || "").toLowerCase();

        const matchesSearch =
            name.includes(searchTerm) ||
            category.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory.toLowerCase();

        return matchesSearch && matchesCategory;
    });
// SORT PRODUCTS
const sortSelect = document.getElementById("productSort");
const sortValue = sortSelect ? sortSelect.value : "default";

if (sortValue === "price-low") {
    filteredProducts.sort((a, b) =>
        Number(a.price) - Number(b.price)
    );
} 
else if (sortValue === "price-high") {
    filteredProducts.sort((a, b) =>
        Number(b.price) - Number(a.price)
    );
} 
else if (sortValue === "name-az") {
    filteredProducts.sort((a, b) =>
        (a.name || "").localeCompare(b.name || "")
    );
} 
else if (sortValue === "name-za") {
    filteredProducts.sort((a, b) =>
        (b.name || "").localeCompare(a.name || "")
    );
}
    // NO PRODUCTS FOUND
    if (filteredProducts.length === 0) {
        productList.innerHTML =
            "<p>No products found in this category.</p>";
        return;
    }

    // DISPLAY PRODUCTS
    productList.innerHTML = filteredProducts.map(product => {

        const message = encodeURIComponent(
            `Hello Electronic Repair Kirambo, I am interested in buying ${product.name}. Price: ${Number(product.price).toLocaleString()} RWF. Is it available?`
        );

        const whatsappLink =
            `https://wa.me/250783090718?text=${message}`;

        return `
            <div class="card">

                <div class="image">
                    ${product.image
                        ? `<img src="${product.image}" alt="${safeText(product.name)}">`
                        : "<p>Image unavailable</p>"
                    }
                </div>

                <h3>${safeText(product.name)}</h3>

                <p>${safeText(product.category)}</p>

                <h3>${Number(product.price).toLocaleString()} RWF</h3>

                <p>Available: ${Number(product.quantity)}</p>

                <button class="view-details"
                    onclick="viewProductDetails(${Number(product.id)})">
                    View Details
                </button>

                <a href="${whatsappLink}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="order-whatsapp">
                    Order on WhatsApp
                </a>

            </div>
        `;
    }).join("");
}

// SELECT CATEGORY
function filterCategory(category) {
    selectedCategory = category;
    displayProducts();
}




function viewProductDetails(productId) {

    const savedProducts = JSON.parse(
        localStorage.getItem("erk_products")
    ) || [];

    const product = savedProducts.find(
        item => Number(item.id) === Number(productId)
    );

    if (!product) {
        alert("Product not found!");
        return;
    }

    const message = encodeURIComponent(
        `Hello Electronic Repair Kirambo, I am interested in ${product.name}. Price: ${Number(product.price).toLocaleString()} RWF.`
    );

    const whatsappLink =
        `https://wa.me/250783090718?text=${message}`;

    const details = `
        <div class="product-popup">
            <div class="product-popup-content">

                <button class="close-popup"
                    onclick="closeProductDetails()">×</button>

                ${product.image
                    ? `<img src="${product.image}" alt="${safeText(product.name)}">`
                    : "<p>Image unavailable</p>"
                }

                <h2>${safeText(product.name)}</h2>
                <p>Category: ${safeText(product.category)}</p>
                <h3>${Number(product.price).toLocaleString()} RWF</h3>
                <p>Available: ${Number(product.quantity)}</p>

                <a href="${whatsappLink}"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="order-whatsapp">
                    Order on WhatsApp
                </a>

            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", details);
}

function closeProductDetails() {
    const popup = document.querySelector(".product-popup");

    if (popup) {
        popup.remove();
    }
}


// ===================================
// 2. SUBMIT REPAIR REQUEST
// ===================================


const repairForm = document.getElementById("repairForm");

if (repairForm) {

    repairForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const address = document.getElementById("address").value.trim();

        const device = document.getElementById("deviceName").value.trim();
        const model = document.getElementById("deviceModel").value.trim();
        const problem = document.getElementById("problem").value.trim();

        try {

            const response = await fetch(
                "http://localhost:8082/api/repairs",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                      customerName: name,
                      phone: phone,
                      email: email,
                      deviceName: device,
                      model: model,
                      address: address,
                      problemDescription: problem
})
                }
            );

            if (!response.ok) {
                throw new Error("Could not save repair.");
            }

            const savedRepair = await response.json();

            // Use the tracking code generated by Spring Boot
            const repair = {
                code: savedRepair.trackingCode,
                name: savedRepair.customerName,
                phone: savedRepair.phone,
                email: email,
                address: savedRepair.address,
                device: savedRepair.deviceName,
                model: savedRepair.model,
                problem: savedRepair.problemDescription,
                status: savedRepair.repairStatus,
                date: savedRepair.repairDate
            };

            repairs.push(repair);

            // Update the existing customer list
            const cleanPhone = phone.replace(/\D/g, "");

            const existingCustomer = customers.find(customer =>
                (customer.phone || "").replace(/\D/g, "") === cleanPhone
            );

            if (cleanPhone !== "") {

                if (existingCustomer) {
                    existingCustomer.name = name;
                    existingCustomer.email = email;
                    existingCustomer.address = address;
                } else {
                    customers.push({
                        id: Date.now(),
                        name: name,
                        phone: phone,
                        email: email,
                        address: address
                    });
                }
            }

            saveData();

            document.getElementById("repairMessage").innerHTML = `
                <div class="success-message">
                    <h3>Repair Request Submitted!</h3>
                    <p>Your repair code is:</p>
                    <strong>${safeText(savedRepair.trackingCode)}</strong>
                    <p>Please keep this code to track your repair.</p>
                </div>
            `;

            repairForm.reset();

        } catch (error) {

            console.error("Repair submission error:", error);

            document.getElementById("repairMessage").textContent =
                "Unable to submit repair. Please check that the backend is running.";
        }
    });
}

// ===================================
// 3. TRACK REPAIR
// ===================================


async function trackRepair() {

    const code = document.getElementById("repairCode")
        .value.trim().toUpperCase();

    const result = document.getElementById("trackingResult");

    if (!code) {
        result.textContent = "Please enter your repair code.";
        return;
    }

    result.textContent = "Searching for your repair...";

    try {

        const response = await fetch(
            "http://localhost:8082/api/repairs/track/" +
            encodeURIComponent(code)
        );

        if (response.status === 404) {
            result.textContent =
                "Sorry! No repair request found with this code.";
            return;
        }

        if (!response.ok) {
            throw new Error("Tracking request failed.");
        }

        const repair = await response.json();

        result.innerHTML = `
            <div class="success-message">

                <h3>Repair Found!</h3>

                <p><strong>Repair Code:</strong>
                ${safeText(repair.trackingCode)}</p>

                <p><strong>Customer:</strong>
                ${safeText(repair.customerName)}</p>

                <p><strong>Device:</strong>
                ${safeText(repair.deviceName)}</p>
                 <p><strong>Address:</strong>
                ${safeText(repair.address)}</p>
                <p><strong>Model:</strong>
                ${safeText(repair.model)}</p>

                <p><strong>Problem:</strong>
                ${safeText(repair.problemDescription)}</p>
                <p><strong>Repair Date:</strong>
                ${safeText(repair.repairDate)}</p>

                <p><strong>Current Status:</strong>
                <span class="repair-status">
                ${safeText(repair.repairStatus || "Pending")}
                </span>
                </p>
                

               

            </div>
        `;

    } catch (error) {

        console.error("Tracking error:", error);

        result.textContent =
            "Unable to connect to the repair tracking service.";
    }
}

// MOBILE NAVIGATION MENU
function toggleMenu() {
    const navMenu = document.getElementById("navMenu");

    navMenu.classList.toggle("active");
}

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", function () {
        document.getElementById("navMenu").classList.remove("active");
    });
});
// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
// HIDE WEBSITE LOADER
window.addEventListener("load", function () {
    const loader = document.getElementById("pageLoader");

    if (loader) {
        loader.style.opacity = "0";

        setTimeout(function () {
            loader.style.display = "none";
        }, 500);
    }
});

// =====================================
// ERK WEBSITE LANGUAGE TRANSLATION
// =====================================

function changeLanguage(language) {
    const selectedLanguage = language === "rw" ? "rw" : "en";
    document.documentElement.lang = selectedLanguage;

    document.querySelectorAll("[data-en][data-rw]").forEach(element => {
        element.textContent = element.getAttribute("data-" + selectedLanguage);
    });

    document.querySelectorAll("[data-en-placeholder][data-rw-placeholder]").forEach(element => {
        element.placeholder = element.getAttribute("data-" + selectedLanguage + "-placeholder");
    });

    document.querySelectorAll("[data-en-title][data-rw-title]").forEach(element => {
        element.title = element.getAttribute("data-" + selectedLanguage + "-title");
    });

    try { localStorage.setItem("erk_language", selectedLanguage); } catch (error) {}
}

// Restore the visitor's last selected language.
document.addEventListener("DOMContentLoaded", function () {
    let savedLanguage = "en";
    try { savedLanguage = localStorage.getItem("erk_language") || "en"; } catch (error) {}
    const selector = document.getElementById("languageSelect");
    if (selector) selector.value = savedLanguage;
    changeLanguage(savedLanguage);
});
// Load saved language when website opens
document.addEventListener("DOMContentLoaded", function () {

    const savedLanguage =
        localStorage.getItem("erk_language") || "en";

    changeLanguage(savedLanguage);

});


// ===================================

// 4. LOAD WEBSITE DATA
// ===================================

displayProducts();
