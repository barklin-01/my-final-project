// Productos aleatorios
async function loadRandomProduct() {
    try {
        const res = await fetch('data/products.json');

        if (!res.ok) {
            throw new Error('Error loading products');
        }

        const products = await res.json();

        // Mezclar una copia y tomar 3
        const randomProducts = [...products]
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);

        displayRandomProducts(randomProducts);

    } catch (error) {
        console.error(error);
    }
}

function displayRandomProducts(products) {
    const container = document.querySelector('.random-product');

    if (!container) return;

    container.innerHTML = `
        <div class="random-products-row">
            ${products.map(product => `
                <div class="random-card">
                    <a href="store.html?productId=${product.id}" class="random-card-link">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                        <p class="random-name">${product.name}</p>
                    </a>
                </div>
            `).join('')}
        </div>
    `;
}

// iniciar
loadRandomProduct();