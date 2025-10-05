document.addEventListener('DOMContentLoaded', () => {
    const products = [
        {
            id: 1,
            name: 'محصول ۱',
            price: '10,000 تومان',
            image: 'https://via.placeholder.com/150?text=محصول+۱'
        },
        {
            id: 2,
            name: 'محصول ۲',
            price: '20,000 تومان',
            image: 'https://via.placeholder.com/150?text=محصول+۲'
        },
        {
            id: 3,
            name: 'محصول ۳',
            price: '30,000 تومان',
            image: 'https://via.placeholder.com/150?text=محصول+۳'
        }
    ];

    const productsContainer = document.getElementById('products');

    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.className = 'product';
        productElement.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h2>${product.name}</h2>
            <p class="price">${product.price}</p>
        `;
        productsContainer.appendChild(productElement);
    });
});