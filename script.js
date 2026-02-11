const menuItems = [
    {
        id: 1,
        category: 'burger',
        name: "Classic Cheeseburger",
        description: "Juicy beef patty, cheddar, lettuce, tomato, secret sauce.",
        price: "8.99",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        category: 'burger',
        name: "Double Bacon Blast",
        description: "Double patty, crispy bacon, caramelized onions, BBQ sauce.",
        price: "12.99",
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        category: 'pizza',
        name: "Pepperoni Passion",
        description: "Loaded with double pepperoni and extra mozzarella cheese.",
        price: "15.99",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        category: 'pizza',
        name: "Veggie Supreme",
        description: "Mushrooms, peppers, onions, olives, fresh basil.",
        price: "14.50",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        category: 'drinks',
        name: "Strawberry Shake",
        description: "Real strawberries, vanilla ice cream, whipped cream.",
        price: "5.50",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        category: 'burger',
        name: "Spicy Chicken Burger",
        description: "Crispy chicken fillet, jalapenos, spicy mayo, lettuce.",
        price: "9.50",
        image: "https://images.unsplash.com/photo-1615557960916-5f4791effe9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
];

function createItemCard(item) {
    return `
        <div class="col-md-6 col-lg-4 menu-item" data-category="${item.category}">
            <div class="card h-100">
                <img src="${item.image}" class="card-img-top" alt="${item.name}">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <h5 class="card-title fw-bold mb-0">${item.name}</h5>
                        <span class="price-tag">$${item.price}</span>
                    </div>
                    <p class="card-text text-secondary small mb-4">${item.description}</p>
                    <button class="btn btn-outline-primary w-100 rounded-pill fw-semibold">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

function renderMenu(category = 'all') {
    const container = document.getElementById('menu-container');
    const filteredItems = category === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === category);

    container.innerHTML = filteredItems.map(createItemCard).join('');
}

// Filter Logic
document.querySelectorAll('#menu-filters .nav-link').forEach(button => {
    button.addEventListener('click', (e) => {
        // Remove active class from all
        document.querySelectorAll('#menu-filters .nav-link').forEach(btn => btn.classList.remove('active'));
        // Add active to clicked
        e.target.classList.add('active');

        // Render
        const filter = e.target.getAttribute('data-filter');
        renderMenu(filter);
    });
});

// Initial Render
document.addEventListener('DOMContentLoaded', () => renderMenu('all'));
