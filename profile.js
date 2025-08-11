// Initialize profile page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('profile.html')) {
        if (!requireAuth()) return;
        displayUserInfo();
        displayOrderHistory();
        setupProfileEdit();
    }
});

// Display user information
function displayUserInfo() {
    const userNameElement = document.getElementById('user-name');
    const profileNameElement = document.getElementById('profile-name');
    const profileEmailElement = document.getElementById('profile-email');

    if (currentUser) {
        if (userNameElement) userNameElement.textContent = currentUser.name;
        if (profileNameElement) profileNameElement.textContent = currentUser.name;
        if (profileEmailElement) profileEmailElement.textContent = currentUser.email;
    }
}

// Display order history
function displayOrderHistory() {
    const orderListContainer = document.getElementById('order-list');
    if (!orderListContainer) return;

    const orders = currentUser?.orders || [];

    if (orders.length === 0) {
        orderListContainer.innerHTML = `
            <div class="empty-orders">
                <h4>No orders yet</h4>
                <p>Start by browsing our delicious menu!</p>
                <a href="menu.html" class="btn btn-primary">Browse Menu</a>
            </div>
        `;
        return;
    }

    orderListContainer.innerHTML = '';

    // Sort orders by date (newest first)
    const sortedOrders = orders.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));

    sortedOrders.forEach(order => {
        const orderElement = createOrderElement(order);
        orderListContainer.appendChild(orderElement);
    });
}

// Create order element
function createOrderElement(order) {
    const orderDiv = document.createElement('div');
    orderDiv.className = 'order-item';

    const orderDate = formatDate(order.orderDate);
    const reservationDate = formatDate(order.reservation.date);
    const reservationTime = formatTime(order.reservation.time);

    // Create items list
    const itemsList = order.items.map(item => 
        `${item.name} (${item.quantity}x)`
    ).join(', ');

    orderDiv.innerHTML = `
        <div class="order-header">
            <div class="order-info">
                <span class="order-number">Order #${order.id}</span>
                <span class="order-date">${orderDate}</span>
            </div>
            <span class="order-status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
        </div>
        <div class="order-details">
            <div class="order-items">
                <strong>Items:</strong> ${itemsList}
            </div>
            <div class="order-reservation">
                <strong>Reservation:</strong> ${reservationDate} at ${reservationTime} 
                (${order.reservation.partySize} ${order.reservation.partySize === '1' ? 'person' : 'people'})
            </div>
            <div class="order-total">
                <strong>Total: ${formatCurrency(order.totals.total)}</strong>
            </div>
        </div>
    `;

    return orderDiv;
}

// Setup profile editing
function setupProfileEdit() {
    const editBtn = document.getElementById('edit-profile-btn');
    if (editBtn) {
        editBtn.addEventListener('click', function() {
            openEditProfileModal();
        });
    }
}

// Open edit profile modal
function openEditProfileModal() {
    // Create modal if it doesn't exist
    let editModal = document.getElementById('edit-profile-modal');
    if (!editModal) {
        editModal = createEditProfileModal();
        document.body.appendChild(editModal);
    }

    // Populate form with current data
    const nameInput = editModal.querySelector('#edit-name');
    const emailInput = editModal.querySelector('#edit-email');

    if (nameInput) nameInput.value = currentUser.name;
    if (emailInput) emailInput.value = currentUser.email;

    editModal.style.display = 'block';
}

// Create edit profile modal
function createEditProfileModal() {
    const modal = document.createElement('div');
    modal.id = 'edit-profile-modal';
    modal.className = 'modal';

    modal.innerHTML = `
        <div class="modal-content">
            <span class="close">&times;</span>
            <div class="auth-container">
                <h3>Edit Profile</h3>
                <form id="edit-profile-form">
                    <div class="form-group">
                        <label for="edit-name">Full Name:</label>
                        <input type="text" id="edit-name" required>
                    </div>
                    <div class="form-group">
                        <label for="edit-email">Email:</label>
                        <input type="email" id="edit-email" required>
                    </div>
                    <div class="form-group">
                        <label for="edit-password">New Password (leave blank to keep current):</label>
                        <input type="password" id="edit-password" placeholder="Enter new password">
                    </div>
                    <button type="submit" class="btn btn-primary">Update Profile</button>
                </form>
            </div>
        </div>
    `;

    // Setup event listeners
    const closeBtn = modal.querySelector('.close');
    const form = modal.querySelector('#edit-profile-form');

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    form.addEventListener('submit', handleProfileUpdate);

    return modal;
}

// Handle profile update
function handleProfileUpdate(e) {
    e.preventDefault();

    const name = document.getElementById('edit-name').value;
    const email = document.getElementById('edit-email').value;
    const password = document.getElementById('edit-password').value;

    // Validation
    if (name.length < 2) {
        showMessage('Name must be at least 2 characters', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email', 'error');
        return;
    }

    // Check if email is already taken by another user
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const emailExists = users.find(u => u.email === email && u.id !== currentUser.id);
    
    if (emailExists) {
        showMessage('Email is already taken by another user', 'error');
        return;
    }

    if (password && password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }

    // Update user data
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    if (userIndex !== -1) {
        users[userIndex].name = name;
        users[userIndex].email = email;
        
        if (password) {
            users[userIndex].password = password;
        }

        localStorage.setItem('users', JSON.stringify(users));
        
        // Update current user
        currentUser.name = name;
        currentUser.email = email;
        if (password) {
            currentUser.password = password;
        }
        localStorage.setItem('currentUser', JSON.stringify(currentUser));

        // Close modal and refresh display
        document.getElementById('edit-profile-modal').style.display = 'none';
        displayUserInfo();
        showMessage('Profile updated successfully!', 'success');
    } else {
        showMessage('Error updating profile', 'error');
    }
}

// Format time helper (if not already defined)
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