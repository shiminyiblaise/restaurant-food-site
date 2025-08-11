// Menu data with Pexels images
const menuItems = [
    // Appetizers
    {
        id: 1,
        name: 'Truffle Arancini',
        description: 'Crispy risotto balls with truffle oil and parmesan',
        price: 14.99,
        category: 'appetizers',
        image: 'https://images.pexels.com/photos/2641886/pexels-photo-2641886.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 2,
        name: 'Seared Scallops',
        description: 'Pan-seared scallops with cauliflower puree and pancetta',
        price: 18.99,
        category: 'appetizers',
        image: 'https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 3,
        name: 'Burrata Caprese',
        description: 'Fresh burrata with heirloom tomatoes and basil',
        price: 16.99,
        category: 'appetizers',
        image: 'https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 4,
        name: 'Tuna Tartare',
        description: 'Fresh ahi tuna with avocado and citrus',
        price: 19.99,
        category: 'appetizers',
        image: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=400'
    },

    // Main Dishes
    {
        id: 5,
        name: 'Grilled Salmon',
        description: 'Atlantic salmon with lemon herb butter and seasonal vegetables',
        price: 28.99,
        category: 'mains',
        image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 6,
        name: 'Beef Tenderloin',
        description: 'Grilled beef tenderloin with red wine reduction',
        price: 35.99,
        category: 'mains',
        image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 7,
        name: 'Lobster Risotto',
        description: 'Creamy arborio rice with fresh lobster and saffron',
        price: 32.99,
        category: 'mains',
        image: 'https://images.pexels.com/photos/2679501/pexels-photo-2679501.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 8,
        name: 'Duck Confit',
        description: 'Slow-cooked duck leg with cherry gastrique',
        price: 29.99,
        category: 'mains',
        image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 9,
        name: 'Pasta Primavera',
        description: 'Fresh pasta with seasonal vegetables in garlic oil',
        price: 19.99,
        category: 'mains',
        image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 10,
        name: 'Rack of Lamb',
        description: 'Herb-crusted lamb with rosemary jus',
        price: 34.99,
        category: 'mains',
        image: 'https://images.pexels.com/photos/769969/pexels-photo-769969.jpeg?auto=compress&cs=tinysrgb&w=400'
    },

    // Desserts
    {
        id: 11,
        name: 'Chocolate Soufflé',
        description: 'Warm chocolate soufflé with vanilla ice cream',
        price: 12.99,
        category: 'desserts',
        image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 12,
        name: 'Tiramisu',
        description: 'Classic Italian tiramisu with espresso and mascarpone',
        price: 9.99,
        category: 'desserts',
        image: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 13,
        name: 'Crème Brûlée',
        description: 'Vanilla custard with caramelized sugar crust',
        price: 10.99,
        category: 'desserts',
        image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 14,
        name: 'Lemon Tart',
        description: 'Fresh lemon curd tart with meringue',
        price: 11.99,
        category: 'desserts',
        image: 'https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg?auto=compress&cs=tinysrgb&w=400'
    },

    // Drinks
    {
        id: 15,
        name: 'House Red Wine',
        description: 'Full-bodied Cabernet Sauvignon',
        price: 8.99,
        category: 'drinks',
        image: 'https://images.pexels.com/photos/2506988/pexels-photo-2506988.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 16,
        name: 'Craft Beer Selection',
        description: 'Local brewery rotating selection',
        price: 6.99,
        category: 'drinks',
        image: 'https://images.pexels.com/photos/1552630/pexels-photo-1552630.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 17,
        name: 'Signature Cocktail',
        description: 'House special with premium spirits',
        price: 12.99,
        category: 'drinks',
        image: 'https://images.pexels.com/photos/616836/pexels-photo-616836.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
        id: 18,
        name: 'Fresh Juices',
        description: 'Orange, apple, or cranberry juice',
        price: 4.99,
        category: 'drinks',
        image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
];

let currentCategory = 'all';

// Initialize menu page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('menu.html')) {
        displayMenuItems(menuItems);
        setupCategoryFilters();
    }
});

// Display menu items
function displayMenuItems(items) {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;

    menuGrid.innerHTML = '';

    items.forEach(item => {
        const menuItemElement = createMenuItemElement(item);
        menuGrid.appendChild(menuItemElement);
    });
}

// Create menu item element
function createMenuItemElement(item) {
    const menuItemDiv = document.createElement('div');
    menuItemDiv.className = 'menu-item';
    menuItemDiv.setAttribute('data-category', item.category);

    menuItemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="menu-item-content">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="menu-item-footer">
                <span class="price">${formatCurrency(item.price)}</span>
                <button class="add-to-cart" onclick="addToCart(${JSON.stringify(item).replace(/"/g, '&quot;')})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;

    return menuItemDiv;
}

// Setup category filters
function setupCategoryFilters() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            currentCategory = this.getAttribute('data-category');
            filterMenuItems(currentCategory);
        });
    });
}

// Filter menu items by category
function filterMenuItems(category) {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (category === 'all' || itemCategory === category) {
            item.style.display = 'block';
            // Add animation
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.3s ease';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 100);
        } else {
            item.style.display = 'none';
        }
    });
}

// Search functionality (can be added later)
function searchMenuItems(query) {
    const filteredItems = menuItems.filter(item => 
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
    );
    
    displayMenuItems(filteredItems);
}