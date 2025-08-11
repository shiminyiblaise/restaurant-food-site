// Global state management
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM elements
const authModal = document.getElementById('auth-modal');
const authLink = document.getElementById('auth-link');
const profileLink = document.getElementById('profile-link');
const cartCountElement = document.getElementById('cart-count');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    updateUI();
    updateCartCount();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Navigation
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Auth modal
    if (authModal) {
        const closeBtn = authModal.querySelector('.close');
        const loginTab = document.getElementById('login-tab');
        const registerTab = document.getElementById('register-tab');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        // Open modal
        if (authLink) {
            authLink.addEventListener('click', (e) => {
                e.preventDefault();
                if (currentUser) {
                    logout();
                } else {
                    authModal.style.display = 'block';
                }
            });
        }

        // Close modal
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                authModal.style.display = 'none';
            });
        }

        // Click outside to close
        window.addEventListener('click', (e) => {
            if (e.target === authModal) {
                authModal.style.display = 'none';
            }
        });

        // Tab switching
        if (loginTab && registerTab) {
            loginTab.addEventListener('click', () => {
                showLoginForm();
            });

            registerTab.addEventListener('click', () => {
                showRegisterForm();
            });
        }

        // Form submissions
        if (loginForm) {
            loginForm.addEventListener('submit', handleLogin);
        }

        if (registerForm) {
            registerForm.addEventListener('submit', handleRegister);
        }
    }
}

// Auth functions
function showLoginForm() {
    document.getElementById('login-tab').classList.add('active');
    document.getElementById('register-tab').classList.remove('active');
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
}

function showRegisterForm() {
    document.getElementById('register-tab').classList.add('active');
    document.getElementById('login-tab').classList.remove('active');
    document.getElementById('register-form').style.display = 'block';
    document.getElementById('login-form').style.display = 'none';
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Simple validation (in real app, this would be server-side)
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        authModal.style.display = 'none';
        updateUI();
        showMessage('Login successful!', 'success');
    } else {
        showMessage('Invalid email or password', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    // Simple validation
    if (name.length < 2) {
        showMessage('Name must be at least 2 characters', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage('Password must be at least 6 characters', 'error');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showMessage('User with this email already exists', 'error');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password,
        orders: []
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    authModal.style.display = 'none';
    updateUI();
    showMessage('Registration successful!', 'success');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    cart = [];
    localStorage.removeItem('cart');
    updateUI();
    updateCartCount();
    showMessage('Logged out successfully', 'success');
    
    // Redirect to home page if on profile page
    if (window.location.pathname.includes('profile.html')) {
        window.location.href = 'index.html';
    }
}

function updateUI() {
    if (currentUser) {
        if (authLink) {
            authLink.textContent = 'Logout';
        }
        if (profileLink) {
            profileLink.style.display = 'block';
        }
    } else {
        if (authLink) {
            authLink.textContent = 'Login';
        }
        if (profileLink) {
            profileLink.style.display = 'none';
        }
    }
}

// Cart functions
function addToCart(item) {
    if (!currentUser) {
        authModal.style.display = 'block';
        showMessage('Please login to add items to cart', 'error');
        return;
    }

    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showMessage(`${item.name} added to cart!`, 'success');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartQuantity(itemId, quantity) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(itemId);
        } else {
            item.quantity = quantity;
            localStorage.setItem('cart', JSON.stringify(cart));
        }
        updateCartCount();
    }
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    if (cartCountElement) {
        cartCountElement.textContent = count;
        cartCountElement.style.display = count > 0 ? 'inline' : 'none';
    }
}

function calculateTotal() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.085; // 8.5% tax
    const delivery = subtotal > 0 ? 5.99 : 0;
    const total = subtotal + tax + delivery;
    
    return {
        subtotal: subtotal.toFixed(2),
        tax: tax.toFixed(2),
        delivery: delivery.toFixed(2),
        total: total.toFixed(2)
    };
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());

    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'success' ? 'success-message' : 'error-message';
    messageDiv.textContent = message;
    
    // Insert at top of page
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(messageDiv, container.firstChild);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

function formatCurrency(amount) {
    return `$${parseFloat(amount).toFixed(2)}`;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Redirect if not logged in (for protected pages)
function requireAuth() {
    if (!currentUser && (window.location.pathname.includes('profile.html') || window.location.pathname.includes('cart.html'))) {
        showMessage('Please login to access this page', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
        return false;
    }
    return true;
}

// Initialize auth check on protected pages
if (window.location.pathname.includes('profile.html')) {
    if (!requireAuth()) {
        // User will be redirected
    }
}