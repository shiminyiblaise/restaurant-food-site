// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('cart.html')) {
        if (!requireAuth()) return;
        displayCartItems();
        setupCheckout();
        setupReservationDate();
    }
});

// Display cart items
function displayCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add some delicious items from our menu!</p>
                <a href="menu.html" class="btn btn-primary">Browse Menu</a>
            </div>
        `;
        updateCartSummary();
        return;
    }

    cartItemsContainer.innerHTML = '';

    cart.forEach(item => {
        const cartItemElement = createCartItemElement(item);
        cartItemsContainer.appendChild(cartItemElement);
    });

    updateCartSummary();
}

// Create cart item element
function createCartItemElement(item) {
    const cartItemDiv = document.createElement('div');
    cartItemDiv.className = 'cart-item';
    cartItemDiv.setAttribute('data-id', item.id);

    cartItemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
            <h4>${item.name}</h4>
            <p>${item.description}</p>
            <p class="item-price">${formatCurrency(item.price)} each</p>
        </div>
        <div class="quantity-controls">
            <button class="quantity-btn" onclick="changeQuantity(${item.id}, ${item.quantity - 1})">-</button>
            <span class="quantity">${item.quantity}</span>
            <button class="quantity-btn" onclick="changeQuantity(${item.id}, ${item.quantity + 1})">+</button>
        </div>
        <div class="item-total">
            <span class="total-price">${formatCurrency(item.price * item.quantity)}</span>
            <button class="remove-btn" onclick="removeItemFromCart(${item.id})">Remove</button>
        </div>
    `;

    return cartItemDiv;
}

// Change quantity
function changeQuantity(itemId, newQuantity) {
    if (newQuantity < 1) {
        removeItemFromCart(itemId);
        return;
    }

    updateCartQuantity(itemId, newQuantity);
    displayCartItems();
}

// Remove item from cart
function removeItemFromCart(itemId) {
    removeFromCart(itemId);
    displayCartItems();
    showMessage('Item removed from cart', 'success');
}

// Update cart summary
function updateCartSummary() {
    const totals = calculateTotal();
    
    // Update summary elements
    const subtotalElement = document.getElementById('subtotal');
    const taxElement = document.getElementById('tax');
    const deliveryElement = document.getElementById('delivery');
    const totalElement = document.getElementById('total');

    if (subtotalElement) subtotalElement.textContent = `$${totals.subtotal}`;
    if (taxElement) taxElement.textContent = `$${totals.tax}`;
    if (deliveryElement) deliveryElement.textContent = `$${totals.delivery}`;
    if (totalElement) totalElement.textContent = `$${totals.total}`;

    // Disable checkout if cart is empty
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
        if (cart.length === 0) {
            checkoutBtn.textContent = 'Cart is Empty';
        } else {
            checkoutBtn.textContent = 'Proceed to Checkout';
        }
    }
}

// Setup reservation date (minimum tomorrow)
function setupReservationDate() {
    const dateInput = document.getElementById('reservation-date');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const minDate = tomorrow.toISOString().split('T')[0];
        dateInput.min = minDate;
        dateInput.value = minDate;
    }
}

// Setup checkout functionality
function setupCheckout() {
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const paymentForm = document.getElementById('payment-form');

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                showMessage('Your cart is empty', 'error');
                return;
            }

            if (!validateReservation()) {
                return;
            }

            // Populate checkout modal
            populateCheckoutModal();
            checkoutModal.style.display = 'block';
        });
    }

    if (checkoutModal) {
        const closeBtn = checkoutModal.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                checkoutModal.style.display = 'none';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === checkoutModal) {
                checkoutModal.style.display = 'none';
            }
        });
    }

    if (paymentForm) {
        paymentForm.addEventListener('submit', handlePayment);
    }
}

// Validate reservation details
function validateReservation() {
    const date = document.getElementById('reservation-date').value;
    const time = document.getElementById('reservation-time').value;
    const partySize = document.getElementById('party-size').value;

    if (!date) {
        showMessage('Please select a reservation date', 'error');
        return false;
    }

    if (!time) {
        showMessage('Please select a reservation time', 'error');
        return false;
    }

    if (!partySize) {
        showMessage('Please select party size', 'error');
        return false;
    }

    return true;
}

// Populate checkout modal
function populateCheckoutModal() {
    const totals = calculateTotal();
    const date = document.getElementById('reservation-date').value;
    const time = document.getElementById('reservation-time').value;
    const partySize = document.getElementById('party-size').value;

    // Update checkout total
    const checkoutTotal = document.getElementById('checkout-total');
    if (checkoutTotal) {
        checkoutTotal.textContent = `$${totals.total}`;
    }

    // Update reservation details
    const checkoutDateTime = document.getElementById('checkout-date-time');
    const checkoutPartySize = document.getElementById('checkout-party-size');

    if (checkoutDateTime) {
        const formattedDate = formatDate(date);
        const formattedTime = formatTime(time);
        checkoutDateTime.textContent = `${formattedDate} at ${formattedTime}`;
    }

    if (checkoutPartySize) {
        checkoutPartySize.textContent = `${partySize} ${partySize === '1' ? 'person' : 'people'}`;
    }
}

// Handle payment
function handlePayment(e) {
    e.preventDefault();

    const cardName = document.getElementById('card-name').value;
    const cardNumber = document.getElementById('card-number').value;
    const cardExpiry = document.getElementById('card-expiry').value;
    const cardCvc = document.getElementById('card-cvc').value;

    // Simple validation (in real app, use proper payment processor)
    if (!cardName || !cardNumber || !cardExpiry || !cardCvc) {
        showMessage('Please fill in all payment details', 'error');
        return;
    }

    if (cardNumber.length < 16) {
        showMessage('Please enter a valid card number', 'error');
        return;
    }

    // Simulate payment processing
    const paymentBtn = e.target.querySelector('button[type="submit"]');
    paymentBtn.disabled = true;
    paymentBtn.textContent = 'Processing...';

    setTimeout(() => {
        processOrder();
        paymentBtn.disabled = false;
        paymentBtn.textContent = 'Complete Order';
    }, 2000);
}

// Process order
function processOrder() {
    const totals = calculateTotal();
    const date = document.getElementById('reservation-date').value;
    const time = document.getElementById('reservation-time').value;
    const partySize = document.getElementById('party-size').value;

    // Create order object
    const order = {
        id: Date.now().toString(),
        items: [...cart],
        totals,
        reservation: {
            date,
            time,
            partySize
        },
        status: 'confirmed',
        orderDate: new Date().toISOString(),
        user: currentUser.id
    };

    // Save order to user's orders
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
        users[userIndex].orders = users[userIndex].orders || [];
        users[userIndex].orders.push(order);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Update current user
        currentUser.orders = users[userIndex].orders;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }

    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Close modal and show success
    document.getElementById('checkout-modal').style.display = 'none';
    showMessage('Order placed successfully! Confirmation sent to your email.', 'success');

    // Redirect to profile page after a delay
    setTimeout(() => {
        window.location.href = 'profile.html';
    }, 3000);
}

// Format time for display
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const time = new Date();
    time.setHours(parseInt(hours), parseInt(minutes));
    
    return time.toLocaleTimeString([], { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
    });
}