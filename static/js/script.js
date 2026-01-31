// Mobile Navigation Toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

if (burger) {
    burger.addEventListener('click', () => {
        nav.classList.toggle('active');
        
        // Burger Animation
        burger.classList.toggle('toggle');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (nav.classList.contains('active')) {
            nav.classList.remove('active');
            burger.classList.remove('toggle');
        }
    });
});

// Search Functionality
const searchBtn = document.querySelector('.btn-search');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const destination = document.getElementById('searchDestination').value;
        const date = document.getElementById('searchDate').value;
        const type = document.getElementById('searchType').value;
        
        if (destination || date || type) {
            alert(`Searching for:\nDestination: ${destination || 'Any'}\nDate: ${date || 'Flexible'}\nType: ${type || 'Any type'}`);
        } else {
            alert('Please enter at least one search criteria');
        }
    });
}

// Newsletter Subscription
function subscribeNewsletter() {
    const emailInput = document.getElementById('emailInput');
    const message = document.getElementById('subscribeMessage');
    const email = emailInput.value.trim();
    
    if (email === '') {
        message.textContent = 'Please enter your email address';
        message.style.color = '#e74c3c';
        return;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        message.textContent = 'Please enter a valid email address';
        message.style.color = '#e74c3c';
        return;
    }
    
    // Simulate subscription
    message.textContent = '✓ Thank you for subscribing! Check your email for exclusive deals.';
    message.style.color = '#2ecc71';
    emailInput.value = '';
    
    // Hide message after 5 seconds
    setTimeout(() => {
        message.textContent = '';
    }, 5000);
}

// Filter Destinations (for destinations page)
function filterDestinations(category) {
    const cards = document.querySelectorAll('.destination-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Update active button
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter cards
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            // Fade in animation
            card.style.animation = 'fadeIn 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
}

// Contact Form Submission
function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    const formMessage = document.getElementById('formMessage');
    
    // Simple validation
    if (!name || !email || !subject || !message) {
        formMessage.textContent = 'Please fill in all required fields';
        formMessage.style.color = '#e74c3c';
        return false;
    }
    
    // Simulate form submission
    formMessage.textContent = '✓ Thank you for your message! We\'ll get back to you soon.';
    formMessage.style.color = '#2ecc71';
    
    // Reset form
    document.getElementById('contactForm').reset();
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.textContent = '';
    }, 5000);
    
    return false;
}

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.destination-card, .feature-card, .value-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Add CSS for fadeIn animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Destination Card Click (could be expanded to show modal)
document.addEventListener('DOMContentLoaded', () => {
    const destinationCards = document.querySelectorAll('.destination-card');
    
    destinationCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            console.log(`Clicked on: ${title}`);
            // Here you could open a modal or navigate to a detail page
        });
    });
});

// Add loading animation for images
window.addEventListener('load', () => {
    const images = document.querySelectorAll('.destination-image');
    images.forEach(img => {
        img.style.opacity = '1';
    });
});