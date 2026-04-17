const sheetURL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQ0zX9jHdx9TMDnTb_IgR6jU9MxIH1W0LIGIohe_5PgR2hnySIffs07-CZbvFh_Yvf3cMeoFDatrexQ/pub?output=csv";

let allProducts = [];
let currentCategory = "all";

fetch(sheetURL)
    .then(res => res.text())
    .then(data => {
        let rows = data.split("\n").slice(1);

        rows.forEach(row => {
            let cols = row.split(",");
            let name = cols[0];
            let price = cols[1];

            if (name) {
                let category = detectCategory(name);

                allProducts.push({
                    name,
                    price,
                    category
                });
            }
        });

        renderProducts(allProducts);
    });

function detectCategory(name) {
    if (name.includes("تروس")) return "gear";
    if (name.includes("فلتر")) return "filter";
    if (name.includes("ريزول") || name.includes("منظف")) return "add";
    return "oil";
}

function renderProducts(products) {
    let container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(p => {
        let div = document.createElement("div");
        div.className = "product";

        div.innerHTML = `
            <h3>${p.name}</h3>
            <div class="price">${p.price} جنيه</div>
            <button class="buy" onclick="order('${p.name}')">
                📲 اطلب الآن
            </button>
        `;

        container.appendChild(div);
    });
}

function order(name) {
    window.location.href = `https://wa.me/201019388501?text=عايز ${name}`;
}

function filterCategory(cat) {
    currentCategory = cat;
    applyFilters();
}

function searchProduct() {
    applyFilters();
}

function applyFilters() {
    let search = document.getElementById("search").value.toLowerCase();

    let filtered = allProducts.filter(p => {
        let matchSearch = p.name.toLowerCase().includes(search);
        let matchCat = currentCategory === "all" || p.category === currentCategory;
        return matchSearch && matchCat;
    });

    renderProducts(filtered);
}
