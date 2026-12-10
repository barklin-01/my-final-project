const container = document.querySelector('.store');
const buttons = document.querySelectorAll('.filters button');
const currencySelect = document.getElementById('currency');
const rateInfo = document.getElementById('rate-info');

let allProducts = [];
let currentList = [];
let currency = 'USD';
let rate = 1;

// MONEDA (API Frankfurter)
function formatPrice(usd) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(usd * rate);
}

async function updateRate(newCurrency) {
    if (newCurrency === 'USD') {
        currency = 'USD';
        rate = 1;
        if (rateInfo) rateInfo.textContent = '';
        localStorage.setItem('currency', 'USD');
        return;
    }

    try {
        const response = await fetch(
            `https://api.frankfurter.dev/v1/latest?base=USD&symbols=${newCurrency}`
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        rate = data.rates[newCurrency];
        currency = newCurrency;

        if (rateInfo) {
            rateInfo.textContent = `1 USD = ${rate} ${newCurrency} (rates of ${data.date})`;
        }
        localStorage.setItem('currency', newCurrency);

    } catch (error) {
        console.error('Could not load exchange rate:', error);
        currency = 'USD';
        rate = 1;
        if (currencySelect) currencySelect.value = 'USD';
        if (rateInfo) rateInfo.textContent = 'Exchange rates are not available right now. Showing prices in USD.';
    }
}

// FETCH
async function loadProducts() {
    try {
        const response = await fetch('data/products.json');

        if (!response.ok) {
            throw new Error('Error loading products');
        }

        const data = await response.json();
        allProducts = data;

        // moneda guardada
        const savedCurrency = localStorage.getItem('currency') || 'USD';
        if (currencySelect) currencySelect.value = savedCurrency;
        await updateRate(savedCurrency);

        // revisar si hay filtro guardado
        const savedCategory = localStorage.getItem("selectedCategory");

        if (savedCategory && savedCategory !== "all") {
            const filtered = allProducts.filter(product => product.category === savedCategory);
            displayProducts(filtered);
        } else {
            displayProducts(allProducts);
        }

    } catch (error) {
        console.error(error);
        container.innerHTML = "<p>Error loading products</p>";
    }
}

// MOSTRAR PRODUCTOS
function displayProducts(products) {
    currentList = products;
    container.innerHTML = "";

    if (products.length === 0) {
        container.innerHTML = "<p>No products found</p>";
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <h2>${product.name}</h2>
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <p class="price"><strong>${formatPrice(product.price)}</strong></p>
            <p class="description">${product.description}</p>
        `;

        container.appendChild(card);
    });
}

// FILTROS
buttons.forEach(button => {
    button.addEventListener('click', () => {

        const category = button.dataset.category;

        // guardar categoría en localStorage
        localStorage.setItem("selectedCategory", category);

        if (category === "all") {
            displayProducts(allProducts);
        } else {
            const filtered = allProducts.filter(product => product.category === category);
            displayProducts(filtered);
        }

    });
});

// CAMBIO DE MONEDA
if (currencySelect) {
    currencySelect.addEventListener('change', async () => {
        await updateRate(currencySelect.value);
        displayProducts(currentList);
    });
}

// iniciar (solo si estamos en la página de la tienda)
if (container) {
    loadProducts();
}