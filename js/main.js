// ============================================
// ThreadCraft Landing Page - Main JavaScript
// ============================================

// Cart functionality
const cartBtn = document.querySelector('.cart-btn');
const cartCount = document.querySelector('.cart-count');
let cartItems = 0;

// Initialize cart from localStorage
function initializeCart() {
    const savedCart = localStorage.getItem('threadcraft_cart');
    if (savedCart) {
        cartItems = parseInt(savedCart);
        updateCartDisplay();
    }
}

function updateCartDisplay() {
    cartCount.textContent = cartItems;
    localStorage.setItem('threadcraft_cart', cartItems);
}

cartBtn.addEventListener('click', () => {
    cartItems++;
    updateCartDisplay();
    showNotification('Item added to cart!');
});

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #27ae60;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;

        // Simulate API call
        console.log('Newsletter signup:', email);
        showNotification('Thanks for subscribing! Check your email for the discount code.');
        newsletterForm.reset();
    });
}

// Explore button functionality
const exploreButtons = document.querySelectorAll('.btn-secondary');
exploreButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Coming soon! This collection will be available shortly.');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Skip navigation with Tab key is handled by browser by default
    // Alt+Home goes to top
    if (e.altKey && e.key === 'Home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// Lazy load images (optional enhancement)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// CSS animations keyframes (injected dynamically)
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeCart);
