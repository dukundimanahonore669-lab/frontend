
// ===================================
// ELECTRONIC REPAIR KIRAMBO
// ADMIN DASHBOARD JAVASCRIPT
// ===================================


// ===================================
// ERK BILINGUAL TEXT
// ===================================

let erkLanguage = localStorage.getItem("erk_language") || "en";

const erkTranslations = {
    "Dashboard": "Imbonerahamwe",
    "Products": "Ibicuruzwa",
    "Repairs": "Ibyo gusana",
    "Customers": "Abakiriya",
    "Sales": "Ibyagurishijwe",
    "Edit": "Hindura",
    "Delete": "Siba",
    "Print Receipt": "Sohora inyemezabwishyu",
    "View Purchases": "Reba ibyo yaguze",
    "No Image": "Nta foto",
    "No sales found.": "Nta bicuruzwa byagurishijwe byabonetse.",
    "No sales recorded yet.": "Nta bicuruzwa byagurishijwe byanditswe kugeza ubu.",
    "All products have sufficient stock.": "Ibicuruzwa byose bifite ububiko buhagije.",
    "Low Stock": "Ibicuruzwa biri hafi gushira",
    "Select product": "Hitamo igicuruzwa",
    "Select Customer": "Hitamo umukiriya",
    "available": "bisigaye",
    "Pending": "Birategereje",
    "In Progress": "Birimo gukorwa",
    "Completed": "Byarangiye",
    "Please select an image file.": "Hitamo dosiye y'ifoto.",
    "Please select a product image.": "Hitamo ifoto y'igicuruzwa.",
    "Please select a valid image.": "Hitamo ifoto yemewe.",
    "Cannot load image.": "Ntibishoboye gufungura ifoto.",
    "Cannot read image.": "Ntibishoboye gusoma ifoto.",
    "Storage is full. Please use a smaller product image or remove unused products.": "Ububiko bwuzuye. Koresha ifoto nto cyangwa ukuremo ibicuruzwa udakoresha.",
    "Product registered successfully with its image!": "Igicuruzwa n'ifoto yacyo byabitswe neza!",
    "Unable to process this image. Please try another image.": "Ntibishoboye gutunganya iyi foto. Gerageza indi foto.",
    "Product registered successfully!": "Igicuruzwa cyanditswe neza!",
    "Repair registered successfully!": "Igikorwa cyo gusana cyanditswe neza!",
    "Customer: ": "Umukiriya: ",
    "Tracking Code: ": "Kode yo gukurikirana: ",
    "Status: ": "Imiterere: ",
    "This customer already exists.": "Uyu mukiriya asanzwe yanditse.",
    "Customer registered successfully!": "Umukiriya yanditswe neza!",
    "Please select a customer.": "Hitamo umukiriya.",
    "Please select a product.": "Hitamo igicuruzwa.",
    "Invalid quantity or insufficient stock.": "Umubare wanditse si wo cyangwa nta bicuruzwa bihagije biri mu bubiko.",
    "Delete this product?": "Urashaka gusiba iki gicuruzwa?",
    "Sale not found!": "Igurisha ntiryabonetse!",
    "Please allow pop-ups to print receipts.": "Emera pop-up kugira ngo usohore inyemezabwishyu.",
    "Sales Receipt": "Inyemezabwishyu y'igurisha",
    "Receipt No: ": "Nimero y'inyemezabwishyu: ",
    "Date: ": "Itariki: ",
    "Customer": "Umukiriya",
    "Product": "Igicuruzwa",
    "Quantity": "Umubare",
    "Unit Price": "Igiciro kimwe",
    "Total": "Igiteranyo",
    "Thank you for choosing us!": "Murakoze kutugana!",
    "Are you sure you want to delete this sale?": "Urashaka koko gusiba iri gurisha?",
    "Sale deleted successfully!": "Igurisha ryasibwe neza!",
    "Repair not found!": "Icyo gikorwa cyo gusana nticyabonetse!",
    "Repair status updated successfully!": "Imiterere yo gusana yahinduwe neza!",
    "Customer not found!": "Umukiriya ntiyabonetse!",
    "Are you sure you want to delete ": "Urashaka koko gusiba ",
    "Customer deleted successfully!": "Umukiriya yasibwe neza!",
    "Enter customer name:": "Andika izina ry'umukiriya:",
    "Enter phone number:": "Andika nimero ya telefoni:",
    "Enter email:": "Andika imeyili:",
    "Name and phone number are required.": "Izina na nimero ya telefoni birakenewe.",
    "Customer updated successfully!": "Amakuru y'umukiriya yahinduwe neza!",
    "product not found": "Igicuruzwa nticyabonetse",
    "Enter product name": "Andika izina ry'igicuruzwa",
    "Enter product category": "Andika ubwoko bw'igicuruzwa",
    "Enter product price": "Andika igiciro cy'igicuruzwa",
    "Enter product quantity": "Andika umubare w'ibicuruzwa",
    "product updated successfully": "Amakuru y'igicuruzwa yahinduwe neza",
    "Enter device name:": "Andika izina ry'igikoresho:",
    "Enter device model:": "Andika ubwoko/model y'igikoresho:",
    "Enter repair problem:": "Sobanura ikibazo cy'igikoresho:",
    "Customer name, phone and device are required.": "Izina ry'umukiriya, telefoni n'igikoresho birakenewe.",
    "Repair updated successfully!": "Amakuru yo gusana yahinduwe neza!",
    "Are you sure you want to delete this repair?": "Urashaka koko gusiba iki gikorwa cyo gusana?",
    "Repair deleted successfully!": "Igikorwa cyo gusana cyasibwe neza!",
    "No purchase history for ": "Nta mateka y'ibyo yaguze kuri ",
    "PURCHASE HISTORY": "AMATEKA Y'IBYO YAGUZE",
    "Phone: ": "Telefoni: ",
    "Purchase ": "Ibyaguzwe ",
    "Your session has expired. Please log in again.": "Igihe cyo gukoresha konti kirarangiye. Ongera winjire."
};

function erkText(text) {
    let result = String(text);

    if (erkLanguage !== "rw") return result;

    Object.keys(erkTranslations)
        .sort((a, b) => b.length - a.length)
        .forEach(key => {
            result = result.split(key).join(erkTranslations[key]);
        });

    return result;
}

function erkLabel(english) {
    return erkLanguage === "rw"
        ? (erkTranslations[english] || english)
        : english;
}


// ===================================
// TRANSLATE ALERTS, CONFIRMS AND PROMPTS
// ===================================

const erkNativeAlert = window.alert.bind(window);
const erkNativeConfirm = window.confirm.bind(window);
const erkNativePrompt = window.prompt.bind(window);

window.alert = message => erkNativeAlert(erkText(message));
window.confirm = message => erkNativeConfirm(erkText(message));
window.prompt = (message, value) =>
    erkNativePrompt(erkText(message), value);


// ===================================
// LOAD SAVED DATA
// ===================================

let products = JSON.parse(localStorage.getItem("erk_products")) || [];
let repairs = JSON.parse(localStorage.getItem("erk_repairs")) || [];
let customers = JSON.parse(localStorage.getItem("erk_customers")) || [];
let sales = JSON.parse(localStorage.getItem("erk_sales")) || [];


// ===================================
// SAVE DATA
// ===================================

function saveData() {
    localStorage.setItem("erk_products", JSON.stringify(products));
    localStorage.setItem("erk_repairs", JSON.stringify(repairs));
    localStorage.setItem("erk_customers", JSON.stringify(customers));
    localStorage.setItem("erk_sales", JSON.stringify(sales));
}


// ===================================
// SAFE TEXT DISPLAY
// ===================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// ===================================
// NAVIGATION
// ===================================

function showPage(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.add("hidden");
    });

    const selectedPage = document.getElementById(page);

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
    }

    const title = document.getElementById("pageTitle");

    if (title) {
        const pageName = page.charAt(0).toUpperCase() + page.slice(1);
        title.textContent = erkLabel(pageName);
    }
}


// ===================================
// PRODUCT IMAGE PREVIEW
// ===================================

const productImageInput = document.getElementById("productImage");

if (productImageInput) {
    productImageInput.addEventListener("change", function() {

        const file = this.files[0];
        const preview = document.getElementById("imagePreview");

        if (!preview) return;

        if (!file) {
            preview.src = "";
            preview.style.display = "none";
            return;
        }

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            this.value = "";
            preview.style.display = "none";
            return;
        }

        const reader = new FileReader();

        reader.onload = function(e) {
            preview.src = e.target.result;
            preview.style.display = "block";
        };

        reader.readAsDataURL(file);
    });
}


// ===================================
// CONVERT AND COMPRESS PRODUCT IMAGE
// ===================================

function convertProductImage(file) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = function(e) {

            const image = new Image();

            image.onload = function() {

                const canvas = document.createElement("canvas");
                const maxSize = 700;

                let width = image.width;
                let height = image.height;

                if (width > height && width > maxSize) {
                    height = height * (maxSize / width);
                    width = maxSize;
                } else if (height > maxSize) {
                    width = width * (maxSize / height);
                    height = maxSize;
                }

                canvas.width = width;
                canvas.height = height;

                const context = canvas.getContext("2d");
                context.drawImage(image, 0, 0, width, height);

                resolve(canvas.toDataURL("image/jpeg", 0.7));
            };

            image.onerror = () => reject(new Error("Cannot load image."));
            image.src = e.target.result;
        };

        reader.onerror = () => reject(new Error("Cannot read image."));
        reader.readAsDataURL(file);
    });
}


// ===================================
// ADD PRODUCT
// ===================================

const productForm = document.getElementById("productForm");

if (productForm) {
    productForm.addEventListener("submit", async function(e) {

        e.preventDefault();

        const imageFile = document.getElementById("productImage").files[0];

        if (!imageFile || !imageFile.type.startsWith("image/")) {
            alert("Please select a valid product image.");
            return;
        }

        try {
            const imageData = await convertProductImage(imageFile);

            const product = {
                name: document.getElementById("productName").value.trim(),
                category: document.getElementById("productCategory").value.trim(),
                price: Number(document.getElementById("productPrice").value),
                quantity: Number(document.getElementById("productQuantity").value),
                image: imageData
            };

            const response = await fetch("http://localhost:8082/api/products", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(product)
            });

            if (!response.ok) {
                throw new Error("Product registration failed.");
            }

            const savedProduct = await response.json();

            products.push(savedProduct);
            saveData();

            this.reset();

            const preview = document.getElementById("imagePreview");

            if (preview) {
                preview.src = "";
                preview.style.display = "none";
            }

            render();
            renderLowStock();

            alert("Product registered successfully with its image!");

        } catch (error) {
            console.error("Product registration error:", error);
            alert("Could not register product in SQL Server.");
        }
    });
}


// ===================================
// REGISTER REPAIR
// ===================================

const repairForm = document.getElementById("repairForm");

if (repairForm) {
    repairForm.addEventListener("submit", async function(e) {

        e.preventDefault();

        const customerName = document.getElementById("repairCustomer").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const device = document.getElementById("deviceName").value.trim();
        const problem = document.getElementById("repairProblem").value.trim();

        try {
            const response = await fetch("http://localhost:8082/api/repairs", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    customerName: customerName,
                    phone: phone,
                    deviceName: device,
                    problemDescription: problem
                })
            });

            if (!response.ok) {
                throw new Error("Could not save repair request.");
            }

            const savedRepair = await response.json();

            repairs.push({
                id: savedRepair.id,
                code: savedRepair.trackingCode,
                name: savedRepair.customerName,
                customer: savedRepair.customerName,
                phone: savedRepair.phone,
                device: savedRepair.deviceName,
                model: savedRepair.model || "",
                problem: savedRepair.problemDescription,
                status: savedRepair.repairStatus,
                date: savedRepair.repairDate || new Date().toLocaleString()
            });

            saveData();
            render();
            this.reset();

            alert(
                "Repair registered successfully!\n\n" +
                "Customer: " + savedRepair.customerName +
                "\nTracking Code: " + savedRepair.trackingCode +
                "\nStatus: " + savedRepair.repairStatus
            );

        } catch (error) {
            console.error("Repair submission error:", error);

            alert(
                "Unable to submit repair request.\n" +
                "Please check that the backend is running."
            );
        }
    });
}


// ===================================
// ADD CUSTOMER
// ===================================

const customerForm = document.getElementById("customerForm");

if (customerForm) {
    customerForm.addEventListener("submit", async function(e) {

        e.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const email = document.getElementById("customerEmail").value.trim();

        const cleanPhone = phone.replace(/\D/g, "");

        const existingCustomer = customers.find(c =>
            (c.phone || "").replace(/\D/g, "") === cleanPhone
        );

        if (existingCustomer) {
            alert("This customer already exists.");
            return;
        }

        try {
            const response = await fetch("http://localhost:8082/api/customers", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fullName: name,
                    phone: phone,
                    email: email
                })
            });

            if (!response.ok) {
                throw new Error("Customer registration failed.");
            }

            const savedCustomer = await response.json();

            customers.push({
                id: savedCustomer.id,
                name: savedCustomer.fullName,
                phone: savedCustomer.phone,
                email: savedCustomer.email,
                address: savedCustomer.address
            });

            saveData();
            this.reset();
            render();

            alert("Customer registered successfully!");

        } catch (error) {
            console.error("Customer registration error:", error);
            alert("Could not save customer to SQL Server.");
        }
    });
}


// ===================================
// RECORD SALE
// ===================================

const saleForm = document.getElementById("saleForm");

if (saleForm) {
    saleForm.addEventListener("submit", async function(e) {

        e.preventDefault();

        const productId = Number(document.getElementById("saleProduct").value);
        const quantity = Number(document.getElementById("saleQuantity").value);
        const customerId = Number(document.getElementById("saleCustomer").value);

        const customer = customers.find(c =>
            Number(c.id) === customerId
        );

        if (!customer) {
            alert("Please select a customer.");
            return;
        }

        const product = products.find(p =>
            Number(p.id) === productId
        );

        if (!product) {
            alert("Please select a product.");
            return;
        }

        if (
            !Number.isInteger(quantity) ||
            quantity <= 0 ||
            quantity > Number(product.quantity)
        ) {
            alert("Invalid quantity or insufficient stock.");
            return;
        }

        const saleData = {
            productId: product.id,
            customerId: customer.id,
            customerName: customer.name,
            customerPhone: customer.phone,
            name: product.name,
            quantity: quantity,
            unitPrice: product.price,
            total: Number(product.price) * quantity,
            date: new Date().toLocaleString()
        };

        try {
            const response = await fetch("http://localhost:8082/api/sales", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(saleData)
            });

            if (!response.ok) {
                throw new Error("Sale registration failed.");
            }

            const savedSale = await response.json();

            const productResponse = await fetch(
                "http://localhost:8082/api/products/" + productId
            );

            if (!productResponse.ok) {
                throw new Error("Could not reload updated product.");
            }

            const savedProduct = await productResponse.json();

            const productIndex = products.findIndex(p =>
                Number(p.id) === productId
            );

            if (productIndex !== -1) {
                products[productIndex] = savedProduct;
            }

            sales.push(savedSale);

            saveData();
            this.reset();

            render();
            renderRecentSales();
            renderLowStock();

            alert("Sale registered successfully!");

        } catch (error) {
            console.error("Sale registration error:", error);
            alert("Could not complete the sale. Please check SQL Server.");
        }
    });
}


// ===================================
// DISPLAY DATA
// ===================================

function render() {

    // PRODUCTS
    const productSearch = document.getElementById("productSearch");

    const search = productSearch
        ? productSearch.value.toLowerCase().trim()
        : "";

    const filteredProducts = products.filter(p =>
        (p.name || "").toLowerCase().includes(search)
    );

    const productList = document.getElementById("productList");

    if (productList) {
        productList.innerHTML = filteredProducts.map(p => `
            <tr>
                <td>${escapeHTML(p.name)}</td>
                <td>${escapeHTML(p.category)}</td>
                <td>${Number(p.price).toLocaleString()} RWF</td>
                <td>${Number(p.quantity)}</td>
                <td>
                    ${p.image
                        ? `<img src="${escapeHTML(p.image)}"
                            alt="${escapeHTML(p.name)}"
                            style="width:70px;height:70px;object-fit:cover;">`
                        : erkLabel("No Image")}
                </td>
                <td>
                    <button onclick="editProduct(${p.id})">
                        ${erkLabel("Edit")}
                    </button>

                    <button class="delete-btn"
                        onclick="deleteProduct(${p.id})">
                        ${erkLabel("Delete")}
                    </button>
                </td>
            </tr>
        `).join("");
    }

    // SALES
    const salesSearch = document.getElementById("salesSearch");

    const searchValue = salesSearch
        ? salesSearch.value.toLowerCase().trim()
        : "";

    const filteredSales = sales.filter(s =>
        (s.name || "").toLowerCase().includes(searchValue)
    );

    const salesList = document.getElementById("salesList");

    if (salesList) {
        salesList.innerHTML =
            filteredSales.length === 0
                ? `<tr><td colspan="5">${erkLabel("No sales found.")}</td></tr>`
                : filteredSales.map(s => `
                    <tr>
                        <td>${escapeHTML(s.name)}</td>
                        <td>${Number(s.quantity)}</td>
                        <td>${Number(s.total).toLocaleString()} RWF</td>
                        <td>${escapeHTML(s.date)}</td>
                        <td>
                            <button onclick="printReceipt(${s.id})">
                                ${erkLabel("Print Receipt")}
                            </button>

                            <button class="delete-btn"
                                onclick="deleteSale(${s.id})">
                                ${erkLabel("Delete")}
                            </button>
                        </td>
                    </tr>
                `).join("");
    }

    // PRODUCT DROPDOWN
    const saleProduct = document.getElementById("saleProduct");

    if (saleProduct) {
        const selectedProduct = saleProduct.value;

        saleProduct.innerHTML =
            `<option value="">${erkLabel("Select product")}</option>` +
            products.filter(p => Number(p.quantity) > 0).map(p => `
                <option value="${p.id}">
                    ${escapeHTML(p.name)}
                    (${p.quantity} ${erkLabel("available")})
                </option>
            `).join("");

        saleProduct.value = selectedProduct;
    }

    // CUSTOMER DROPDOWN
    const saleCustomer = document.getElementById("saleCustomer");

    if (saleCustomer) {
        const selectedCustomer = saleCustomer.value;

        saleCustomer.innerHTML =
            `<option value="">${erkLabel("Select Customer")}</option>` +
            customers.map(c => `
                <option value="${c.id}">
                    ${escapeHTML(c.name)} - ${escapeHTML(c.phone)}
                </option>
            `).join("");

        saleCustomer.value = selectedCustomer;
    }

    // DASHBOARD STATISTICS
    const totalProducts = document.getElementById("totalProducts");
    const totalRepairs = document.getElementById("totalRepairs");
    const totalCustomers = document.getElementById("totalCustomers");
    const totalSalesCount = document.getElementById("totalSalesCount");
    const totalSales = document.getElementById("totalSales");

    if (totalProducts) totalProducts.textContent = products.length;
    if (totalRepairs) totalRepairs.textContent = repairs.length;
    if (totalCustomers) totalCustomers.textContent = customers.length;
    if (totalSalesCount) totalSalesCount.textContent = sales.length;

    const salesTotal = sales.reduce(
        (sum, s) => sum + Number(s.total || 0),
        0
    );

    if (totalSales) {
        totalSales.textContent = salesTotal.toLocaleString() + " RWF";
    }

    // REFRESH OTHER TABLES
    renderRepairs();
    renderCustomers();
    renderRecentSales();
}


// ===================================
// LOAD PRODUCTS FROM SQL SERVER
// ===================================

async function loadProductsFromServer() {

    try {
        const response = await fetch("http://localhost:8082/api/products");

        if (!response.ok) {
            throw new Error("Could not load products.");
        }

        products = await response.json();

        saveData();
        render();
        renderLowStock();

    } catch (error) {
        console.error("Loading products failed:", error);
        alert("Could not load products from SQL Server.");
    }
}


// ===================================
// LOAD CUSTOMERS FROM SQL SERVER
// ===================================

async function loadCustomersFromServer() {

    try {
        const response = await fetch("http://localhost:8082/api/customers");

        if (!response.ok) {
            throw new Error("Could not load customers.");
        }

        const serverCustomers = await response.json();

        customers = serverCustomers.map(c => ({
            id: c.id,
            name: c.fullName,
            phone: c.phone,
            email: c.email,
            address: c.address
        }));

        saveData();
        render();

    } catch (error) {
        console.error("Loading customers failed:", error);
        alert("Could not load customers from SQL Server.");
    }
}


// ===================================
// LOAD SALES FROM SQL SERVER
// ===================================

async function loadSalesFromServer() {

    try {
        const response = await fetch("http://localhost:8082/api/sales");

        if (!response.ok) {
            throw new Error("Could not load sales.");
        }

        sales = await response.json();

        saveData();
        render();
        renderRecentSales();

    } catch (error) {
        console.error("Loading sales failed:", error);
        alert("Could not load sales from SQL Server.");
    }
}


// ===================================
// PRINT SALES RECEIPT
// ===================================

function printReceipt(id) {

    const sale = sales.find(s =>
        String(s.id) === String(id)
    );

    if (!sale) {
        alert("Sale not found!");
        return;
    }

    const unitPrice = Number(
        sale.unitPrice || sale.total / sale.quantity
    );

    const receiptWindow = window.open("", "_blank");

    if (!receiptWindow) {
        alert("Please allow pop-ups to print receipts.");
        return;
    }

    receiptWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Electronic Repair Kirambo Receipt</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                }

                .receipt {
                    max-width: 450px;
                    margin: auto;
                    border: 1px solid #333;
                    padding: 25px;
                }

                h2, p {
                    text-align: center;
                }

                .line {
                    border-top: 1px dashed #333;
                    margin: 15px 0;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                td {
                    padding: 10px 0;
                }

                .total {
                    font-weight: bold;
                    font-size: 18px;
                }

                button {
                    padding: 10px 20px;
                    cursor: pointer;
                }

                @media print {
                    button {
                        display: none;
                    }
                }
            </style>
        </head>

        <body>
            <div class="receipt">
                <h2>ELECTRONIC REPAIR KIRAMBO</h2>
                <p>${erkLabel("Sales Receipt")}</p>

                <div class="line"></div>

                <p>${erkLabel("Receipt No: ")}ERK-${escapeHTML(sale.id)}</p>
                <p>${erkLabel("Date: ")}${escapeHTML(sale.date)}</p>
                <p>${erkLabel("Customer")}: ${escapeHTML(sale.customerName || "")}</p>

                <div class="line"></div>

                <table>
                    <tr>
                        <td>${erkLabel("Product")}</td>
                        <td>${escapeHTML(sale.name)}</td>
                    </tr>

                    <tr>
                        <td>${erkLabel("Quantity")}</td>
                        <td>${Number(sale.quantity)}</td>
                    </tr>

                    <tr>
                        <td>${erkLabel("Unit Price")}</td>
                        <td>${unitPrice.toLocaleString()} RWF</td>
                    </tr>

                    <tr class="total">
                        <td>${erkLabel("Total")}</td>
                        <td>${Number(sale.total).toLocaleString()} RWF</td>
                    </tr>
                </table>

                <div class="line"></div>

                <p>Contact: 0783090718</p>
                <p>${erkLabel("Thank you for choosing us!")}</p>

                <center>
                    <button onclick="window.print()">
                        ${erkLabel("Print Receipt")}
                    </button>
                </center>
            </div>
        </body>
        </html>
    `);

    receiptWindow.document.close();
}


// ===================================
// LOW STOCK ALERT
// ===================================

async function renderLowStock() {

    const lowStockList = document.getElementById("lowStockList");

    if (!lowStockList) return;

    lowStockList.innerHTML =
        `<tr><td colspan="4">Loading...</td></tr>`;

    try {
        const response = await fetch(
            "http://localhost:8082/api/products/low-stock"
        );

        if (!response.ok) {
            throw new Error("Could not load low-stock products.");
        }

        const lowStockProducts = await response.json();

        lowStockList.innerHTML =
            lowStockProducts.length === 0
                ? `<tr><td colspan="4">${erkLabel("All products have sufficient stock.")}</td></tr>`
                : lowStockProducts.map(p => `
                    <tr>
                        <td>${escapeHTML(p.name)}</td>
                        <td>${escapeHTML(p.category)}</td>
                        <td>${Number(p.quantity)}</td>
                        <td>${erkLabel("Low Stock")}</td>
                    </tr>
                `).join("");

    } catch (error) {
        console.error("Low stock error:", error);

        lowStockList.innerHTML =
            `<tr><td colspan="4">Could not load low-stock products.</td></tr>`;
    }
}


// ===================================
// LOAD REPAIRS FROM SQL SERVER
// ===================================

async function loadRepairsFromServer() {

    try {
        const response = await fetch("http://localhost:8082/api/repairs");

        if (!response.ok) {
            throw new Error("Could not load repairs.");
        }

        const serverRepairs = await response.json();

        repairs = serverRepairs.map(r => ({
            id: r.id,
            code: r.trackingCode,
            trackingCode: r.trackingCode,
            name: r.customerName,
            customer: r.customerName,
            customerName: r.customerName,
            phone: r.phone,
            device: r.deviceName,
            deviceName: r.deviceName,
            model: r.model,
            address: r.address,
            problem: r.problemDescription,
            problemDescription: r.problemDescription,
            status: r.repairStatus,
            date: r.repairDate
        }));

        saveData();
        render();

    } catch (error) {
        console.error("Loading repairs failed:", error);

        alert("Could not load repairs from the server. Check that Spring Boot is running.");
    }
}


// ===================================
// DISPLAY REPAIRS
// ===================================

function renderRepairs() {

    const repairList = document.getElementById("repairList");

    if (!repairList) return;

    const repairSearch = document.getElementById("repairSearch");

    const search = repairSearch
        ? repairSearch.value.toLowerCase().trim()
        : "";

    const filteredRepairs = repairs.filter(r => {

        const code = r.trackingCode || r.code || r.id || "";

        return String(code).toLowerCase().includes(search) ||
            (r.customerName || r.name || r.customer || "").toLowerCase().includes(search) ||
            (r.phone || "").toLowerCase().includes(search) ||
            (r.deviceName || r.device || "").toLowerCase().includes(search);
    });

    repairList.innerHTML = filteredRepairs.map(r => {

        const code = r.trackingCode || r.code || r.id;

        return `
            <tr>
                <td>${escapeHTML(code)}</td>
                <td>${escapeHTML(r.customerName || r.name || r.customer || "")}</td>
                <td>${escapeHTML(r.phone || "")}</td>
                <td>${escapeHTML(r.deviceName || r.device || "")}</td>
                <td>${escapeHTML(r.model || "")}</td>
                <td>${escapeHTML(r.problemDescription || r.problem || "")}</td>

                <td>
                    <select
                        data-code="${escapeHTML(code)}"
                        onchange="updateRepairStatus(this.dataset.code, this.value)">

                        <option value="Pending" ${(r.repairStatus || r.status) === "Pending" ? "selected" : ""}>
                            ${erkLabel("Pending")}
                        </option>

                        <option value="In Progress" ${(r.repairStatus || r.status) === "In Progress" ? "selected" : ""}>
                            ${erkLabel("In Progress")}
                        </option>

                        <option value="Completed" ${(r.repairStatus || r.status) === "Completed" ? "selected" : ""}>
                            ${erkLabel("Completed")}
                        </option>
                    </select>
                </td>

                <td>${escapeHTML(r.repairDate || r.date || "")}</td>

                <td>
                    <button onclick="editRepair('${escapeHTML(code)}')">
                        ${erkLabel("Edit")}
                    </button>

                    <button class="delete-btn"
                        onclick="deleteRepair('${escapeHTML(code)}')">
                        ${erkLabel("Delete")}
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}


// ===================================
// DISPLAY CUSTOMERS
// ===================================

function renderCustomers() {

    const customerList = document.getElementById("customerList");

    if (!customerList) return;

    const customerSearch = document.getElementById("customerSearch");

    const search = customerSearch
        ? customerSearch.value.toLowerCase().trim()
        : "";

    const filteredCustomers = customers.filter(c =>
        (c.name || "").toLowerCase().includes(search) ||
        (c.phone || "").toLowerCase().includes(search)
    );

    customerList.innerHTML = filteredCustomers.map(c => `
        <tr>
            <td>${escapeHTML(c.name)}</td>
            <td>${escapeHTML(c.phone)}</td>
            <td>${escapeHTML(c.email)}</td>
            <td>
                <button onclick="editCustomer(${c.id})">
                    ${erkLabel("Edit")}
                </button>

                <button onclick="viewCustomerPurchases(${c.id})">
                    ${erkLabel("View Purchases")}
                </button>

                <button class="delete-btn"
                    onclick="deleteCustomer(${c.id})">
                    ${erkLabel("Delete")}
                </button>
            </td>
        </tr>
    `).join("");
}


// ===================================
// DISPLAY RECENT SALES
// ===================================

function renderRecentSales() {

    const recentSalesList = document.getElementById("recentSalesList");

    if (!recentSalesList) return;

    const recentSales = [...sales].reverse().slice(0, 5);

    recentSalesList.innerHTML = recentSales.length === 0
        ? `<tr><td colspan="4">${erkLabel("No sales recorded yet.")}</td></tr>`
        : recentSales.map(s => `
            <tr>
                <td>${escapeHTML(s.name)}</td>
                <td>${Number(s.quantity)}</td>
                <td>${Number(s.total).toLocaleString()} RWF</td>
                <td>${escapeHTML(s.date)}</td>
            </tr>
        `).join("");
}


// ===================================
// DELETE CUSTOMER
// ===================================

async function deleteCustomer(id) {

    const customer = customers.find(c =>
        String(c.id) === String(id)
    );

    if (!customer) {
        alert("Customer not found!");
        return;
    }

    if (!confirm(
        "Are you sure you want to delete " +
        customer.name + " (" + customer.phone + ")?"
    )) {
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:8082/api/customers/" + id,
            { method: "DELETE" }
        );

        if (!response.ok) {
            throw new Error("Customer deletion failed.");
        }

        customers = customers.filter(c =>
            String(c.id) !== String(id)
        );

        saveData();
        render();

        alert("Customer deleted successfully!");

    } catch (error) {
        console.error("Customer deletion error:", error);
        alert("Could not delete customer from SQL Server.");
    }
}


// ===================================
// DELETE SALE
// ===================================

async function deleteSale(id) {

    const sale = sales.find(s =>
        String(s.id) === String(id)
    );

    if (!sale) {
        alert("Sale not found!");
        return;
    }

    if (!confirm("Are you sure you want to delete this sale?")) {
        return;
    }

    const product = products.find(p =>
        String(p.id) === String(sale.productId)
    );

    if (!product) {
        alert("Product not found. Sale cannot be deleted safely.");
        return;
    }

    const updatedProduct = {
        name: product.name,
        category: product.category,
        price: product.price,
        quantity: Number(product.quantity) + Number(sale.quantity),
        image: product.image
    };

    try {
        // Restore product stock
        const productResponse = await fetch(
            "http://localhost:8082/api/products/" + product.id,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedProduct)
            }
        );

        if (!productResponse.ok) {
            throw new Error("Could not restore product stock.");
        }

        const savedProduct = await productResponse.json();

        // Delete sale
        const response = await fetch(
            "http://localhost:8082/api/sales/" + id,
            { method: "DELETE" }
        );

        if (!response.ok) {
            // Attempt to restore original stock if deletion fails
            await fetch(
                "http://localhost:8082/api/products/" + product.id,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: product.name,
                        category: product.category,
                        price: product.price,
                        quantity: product.quantity,
                        image: product.image
                    })
                }
            );

            throw new Error("Could not delete sale from SQL Server.");
        }

        const productIndex = products.findIndex(p =>
            String(p.id) === String(product.id)
        );

        if (productIndex !== -1) {
            products[productIndex] = savedProduct;
        }

        sales = sales.filter(s =>
            String(s.id) !== String(id)
        );

        saveData();
        render();
        renderLowStock();

        alert("Sale deleted and product stock restored successfully!");

    } catch (error) {
        console.error("Delete sale error:", error);
        alert("Could not complete sale deletion. Please check SQL Server.");
    }
}


// ===================================
// UPDATE REPAIR STATUS
// ===================================

async function updateRepairStatus(repairCode, newStatus) {

    const repair = repairs.find(r =>
        String(r.code || r.id) === String(repairCode)
    );

    if (!repair) {
        alert("Repair not found!");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:8082/api/repairs/" +
            encodeURIComponent(repairCode) + "/status",
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: newStatus
                })
            }
        );

        if (!response.ok) {
            throw new Error("Status update failed: " + response.status);
        }

        const updatedRepair = await response.json();

        repair.status = updatedRepair.repairStatus;

        saveData();
        render();

        alert("Repair status updated successfully!");

    } catch (error) {
        console.error("Status update error:", error);

        alert("Could not save status to SQL Server.");

        await loadRepairsFromServer();
    }
}


// ===================================
// EDIT CUSTOMER
// ===================================

async function editCustomer(id) {

    const customer = customers.find(c =>
        String(c.id) === String(id)
    );

    if (!customer) {
        alert("Customer not found!");
        return;
    }

    const newName = prompt("Enter customer name:", customer.name);
    if (newName === null) return;

    const newPhone = prompt("Enter phone number:", customer.phone);
    if (newPhone === null) return;

    const newEmail = prompt("Enter email:", customer.email || "");
    if (newEmail === null) return;

    if (!newName.trim() || !newPhone.trim()) {
        alert("Name and phone number are required.");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:8082/api/customers/" + id,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    fullName: newName.trim(),
                    phone: newPhone.trim(),
                    email: newEmail.trim()
                })
            }
        );

        if (!response.ok) {
            throw new Error("Customer update failed.");
        }

        const updatedCustomer = await response.json();

        customer.name = updatedCustomer.fullName;
        customer.phone = updatedCustomer.phone;
        customer.email = updatedCustomer.email;

        saveData();
        render();

        alert("Customer updated successfully!");

    } catch (error) {
        console.error("Customer update error:", error);
        alert("Could not update customer in SQL Server.");
    }
}


// ===================================
// EDIT PRODUCT
// ===================================

async function editProduct(id) {

    const product = products.find(p =>
        String(p.id) === String(id)
    );

    if (!product) {
        alert("Product not found!");
        return;
    }

    const newName = prompt("Enter product name", product.name || "");
    if (newName === null) return;

    const newCategory = prompt("Enter product category", product.category || "");
    if (newCategory === null) return;

    const newPrice = prompt("Enter product price", product.price || "");
    if (newPrice === null) return;

    const newQuantity = prompt("Enter product quantity", product.quantity || "");
    if (newQuantity === null) return;

    const priceValue = Number(newPrice);
    const quantityValue = Number(newQuantity);

    if (
        !newName.trim() ||
        !newCategory.trim() ||
        !Number.isFinite(priceValue) ||
        priceValue < 0 ||
        !Number.isInteger(quantityValue) ||
        quantityValue < 0
    ) {
        alert("Please enter valid product information.");
        return;
    }

    const updatedProduct = {
        name: newName.trim(),
        category: newCategory.trim(),
        price: priceValue,
        quantity: quantityValue,
        image: product.image
    };

    try {
        const response = await fetch(
            "http://localhost:8082/api/products/" + id,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedProduct)
            }
        );

        if (!response.ok) {
            throw new Error("Could not update product.");
        }

        const savedProduct = await response.json();

        const index = products.findIndex(p =>
            String(p.id) === String(id)
        );

        if (index !== -1) {
            products[index] = savedProduct;
        }

        saveData();
        render();
        renderLowStock();

        alert("Product updated successfully!");

    } catch (error) {
        console.error("Product update error:", error);
        alert("Could not update product in SQL Server.");
    }
}


// ===================================
// DELETE PRODUCT
// ===================================

async function deleteProduct(id) {

    const product = products.find(p =>
        String(p.id) === String(id)
    );

    if (!product) {
        alert("Product not found!");
        return;
    }

    if (!confirm("Delete this product?")) {
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:8082/api/products/" + id,
            { method: "DELETE" }
        );

        if (!response.ok) {
            throw new Error("Product deletion failed.");
        }

        products = products.filter(p =>
            String(p.id) !== String(id)
        );

        saveData();
        render();
        renderLowStock();

        alert("Product deleted successfully!");

    } catch (error) {
        console.error("Product deletion error:", error);
        alert("Could not delete product from SQL Server.");
    }
}


// ===================================
// EDIT REPAIR
// ===================================

async function editRepair(repairCode) {

    const repair = repairs.find(r =>
        String(r.code || r.trackingCode || r.id) === String(repairCode)
    );

    if (!repair) {
        alert("Repair not found!");
        return;
    }

    const newName = prompt(
        "Enter customer name:",
        repair.name || repair.customerName || repair.customer || ""
    );
    if (newName === null) return;

    const newPhone = prompt("Enter phone number:", repair.phone || "");
    if (newPhone === null) return;

    const newDevice = prompt(
        "Enter device name:",
        repair.device || repair.deviceName || ""
    );
    if (newDevice === null) return;

    const newModel = prompt("Enter device model:", repair.model || "");
    if (newModel === null) return;

    const newProblem = prompt(
        "Enter repair problem:",
        repair.problem || repair.problemDescription || ""
    );
    if (newProblem === null) return;

    if (!newName.trim() || !newPhone.trim() || !newDevice.trim()) {
        alert("Customer name, phone and device are required.");
        return;
    }

    const trackingCode = repair.trackingCode || repair.code;

    if (!trackingCode) {
        alert("Repair tracking code not found.");
        return;
    }

    const updatedRepair = {
        customerName: newName.trim(),
        phone: newPhone.trim(),
        deviceName: newDevice.trim(),
        model: newModel.trim(),
        problemDescription: newProblem.trim()
    };

    try {
        const response = await fetch(
            "http://localhost:8082/api/repairs/" +
            encodeURIComponent(trackingCode),
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedRepair)
            }
        );

        if (!response.ok) {
            throw new Error("Could not update repair in SQL Server.");
        }

        const savedRepair = await response.json();

        Object.assign(repair, {
            name: savedRepair.customerName,
            customer: savedRepair.customerName,
            customerName: savedRepair.customerName,
            phone: savedRepair.phone,
            device: savedRepair.deviceName,
            deviceName: savedRepair.deviceName,
            model: savedRepair.model,
            problem: savedRepair.problemDescription,
            problemDescription: savedRepair.problemDescription
        });

        saveData();
        render();

        alert("Repair updated successfully!");

    } catch (error) {
        console.error("Repair update error:", error);
        alert("Could not update repair. Check that the backend is running.");
    }
}


// ===================================
// DELETE REPAIR
// ===================================

async function deleteRepair(repairCode) {

    const repair = repairs.find(r =>
        String(r.code || r.trackingCode || r.id) === String(repairCode)
    );

    if (!repair) {
        alert("Repair not found!");
        return;
    }

    if (!confirm("Are you sure you want to delete this repair?")) {
        return;
    }

    try {

        const response = await fetch(
            `http://localhost:8082/api/repairs/${encodeURIComponent(repair.code || repair.trackingCode || repair.id)}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error("Failed to delete repair from the server.");
        }

        // Remove the repair from the browser after backend success
        repairs = repairs.filter(r =>
            String(r.code || r.trackingCode || r.id) !== String(repairCode)
        );

        saveData();
        render();

        alert("Repair deleted successfully!");

    } catch (error) {

        console.error("Delete repair error:", error);
        alert("Could not delete repair. Please check your backend.");

    }
}
// ===================================
// VIEW CUSTOMER PURCHASE HISTORY
// ===================================

async function viewCustomerPurchases(customerId) {

    const customer = customers.find(c =>
        Number(c.id) === Number(customerId)
    );

    if (!customer) {
        alert("Customer not found!");
        return;
    }

    try {
        const response = await fetch(
            "http://localhost:8082/api/sales/customer/" + customerId
        );

        if (!response.ok) {
            throw new Error("Could not load purchase history.");
        }

        const customerSales = await response.json();

        if (customerSales.length === 0) {
            alert("No purchase history for " + customer.name);
            return;
        }

        let message = "PURCHASE HISTORY\n";
        message += "Customer: " + customer.name + "\n";
        message += "Phone: " + customer.phone + "\n\n";

        customerSales.forEach((s, index) => {
            message += "Purchase " + (index + 1) + "\n";
            message += "Product: " + s.name + "\n";
            message += "Quantity: " + s.quantity + "\n";
            message += "Total: " +
                Number(s.total).toLocaleString() + " RWF\n";
            message += "Date: " + s.date + "\n\n";
        });

        alert(message);

    } catch (error) {
        console.error("Purchase history error:", error);
        alert("Could not load purchase history from SQL Server.");
    }
}


// ===================================
// ADMIN LOGOUT
// ===================================

function logout() {

    sessionStorage.removeItem("erk_admin_logged_in");

    window.location.href = "login.html";
}


// ===================================
// AUTOMATIC ADMIN SESSION TIMEOUT
// ===================================

let inactivityTimer;

const INACTIVITY_LIMIT = 37 * 60 * 60 * 1000;

function resetInactivityTimer() {

    clearTimeout(inactivityTimer);

    inactivityTimer = setTimeout(function() {

        alert("Your session has expired. Please log in again.");

        logout();

    }, INACTIVITY_LIMIT);
}

document.addEventListener("mousemove", resetInactivityTimer);
document.addEventListener("keydown", resetInactivityTimer);
document.addEventListener("click", resetInactivityTimer);
document.addEventListener("scroll", resetInactivityTimer);

resetInactivityTimer();


// ===================================
// ERK ADMIN LANGUAGE TRANSLATION
// ===================================

function changeLanguage(language) {

    erkLanguage = language;
    localStorage.setItem("erk_language", language);

    document.querySelectorAll("[data-en][data-rw]").forEach(element => {
        element.textContent = element.getAttribute("data-" + language);
    });

    document.querySelectorAll(
        "[data-en-placeholder][data-rw-placeholder]"
    ).forEach(element => {
        element.placeholder =
            element.getAttribute("data-" + language + "-placeholder");
    });

    const selector = document.getElementById("languageSelect");

    if (selector) {
        selector.value = language;
    }

    render();

    const activePage = document.querySelector(".page:not(.hidden)");
    const title = document.getElementById("pageTitle");

    if (activePage && title) {
        const pageName =
            activePage.id.charAt(0).toUpperCase() +
            activePage.id.slice(1);

        title.textContent = erkLabel(pageName);
    }

    renderLowStock();
}


// ===================================
// SEARCH INPUT EVENTS
// ===================================

const productSearchInput = document.getElementById("productSearch");

if (productSearchInput) {
    productSearchInput.addEventListener("input", render);
}

const salesSearchInput = document.getElementById("salesSearch");

if (salesSearchInput) {
    salesSearchInput.addEventListener("input", render);
}

const repairSearchInput = document.getElementById("repairSearch");

if (repairSearchInput) {
    repairSearchInput.addEventListener("input", renderRepairs);
}

const customerSearchInput = document.getElementById("customerSearch");

if (customerSearchInput) {
    customerSearchInput.addEventListener("input", renderCustomers);
}


// ===================================
// LOAD ADMIN DASHBOARD DATA
// ===================================

document.addEventListener("DOMContentLoaded", async function() {

    const savedLanguage = localStorage.getItem("erk_language") || "en";

    changeLanguage(savedLanguage);

    // Load each data collection once
    await Promise.all([
        loadRepairsFromServer(),
        loadProductsFromServer(),
        loadCustomersFromServer(),
        loadSalesFromServer()
    ]);

    render();
    renderRecentSales();
    renderLowStock();
});
