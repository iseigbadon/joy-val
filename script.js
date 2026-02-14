// ======================================
// NAVIGATION & HAMBURGER MENU
// ======================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle hamburger menu
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ======================================
// SMOOTH SCROLL BEHAVIOR
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ======================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ======================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements with fade-in animation
document.querySelectorAll('.fade-in, .story-text p, .message-paragraph, .promise-item, .gallery-item, .recognition-card, .attribute, .vision-item').forEach(el => {
    observer.observe(el);
});

// ======================================
// SCROLL ANIMATIONS FOR ELEMENTS
// ======================================

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.05)';
    }
});

// ======================================
// GALLERY IMAGE LOADING & OPTIMIZATION
// ======================================

function optimizeGalleryImages() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach((img, index) => {
        // Lazy loading
        img.setAttribute('loading', 'lazy');
        
        // Add error handling
        img.addEventListener('error', function() {
            console.warn(`Failed to load image ${index + 1}`);
            this.parentElement.innerHTML = `<div style="
                display: flex;
                align-items: center;
                justify-content: center;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, rgba(212, 165, 165, 0.2), rgba(232, 196, 196, 0.2));
                font-size: 3rem;
            ">📸</div>`;
        });
        
        // Add load animation
        img.addEventListener('load', function() {
            this.style.animation = 'fadeInUp 0.6s ease-out';
        });
    });
    
    // Optimize story image
    const storyImg = document.querySelector('.story-image-img');
    if (storyImg) {
        storyImg.setAttribute('loading', 'lazy');
        storyImg.addEventListener('error', function() {
            console.warn('Failed to load story image');
            this.parentElement.innerHTML = `
                <div style="
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                    font-size: 4rem;
                ">💙</div>
            `;
        });
    }
}

// Load gallery images on page load
document.addEventListener('DOMContentLoaded', () => {
    optimizeGalleryImages();
});

// ======================================
// FORM INTERACTION (if needed in future)
// ======================================

// Add scroll-based opacity/parallax effect
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < hero.offsetHeight) {
        const opacity = 1 - (scrolled / hero.offsetHeight) * 0.3;
        hero.style.opacity = Math.max(opacity, 0.7);
    }
});

// ======================================
// COUNTER ANIMATION FOR PROMISES
// ======================================

const promiseNumbers = document.querySelectorAll('.promise-number');
let hasAnimated = false;

const animateCounters = () => {
    if (hasAnimated) return;
    
    promiseNumbers.forEach((element, index) => {
        const target = index + 1;
        let current = 0;
        const increment = target / 30;
        
        const timer = setInterval(() => {
            current += increment;
            
            if (current >= target) {
                element.textContent = String(target).padStart(2, '0');
                clearInterval(timer);
            } else {
                element.textContent = String(Math.floor(current)).padStart(2, '0');
            }
        }, 30);
    });
    
    hasAnimated = true;
};

// Trigger counter animation when promise section is in view
const promiseSection = document.querySelector('.promise');
if (promiseSection) {
    const promiseObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                promiseObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    promiseObserver.observe(promiseSection);
}

// ======================================
// KEYBOARD NAVIGATION
// ======================================

document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ======================================
// PRELOAD FONTS & RESOURCES
// ======================================

if ('fonts' in document) {
    document.fonts.ready.then(() => {
        document.body.style.fontFamily = 'Lora, serif';
    });
}

// ======================================
// ACCESSIBILITY ENHANCEMENTS
// ======================================

// Add focus-visible styles via JavaScript for better keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ======================================
// PERFORMANCE: LAZY LOADING
// ======================================

// Modern browsers support lazy loading natively via loading="lazy"
// For older browsers, you can add a polyfill
if ('IntersectionObserver' in window && 'IntersectionObserverEntry' in window) {
    const lazyElements = document.querySelectorAll('[loading="lazy"]');
    
    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.src = entry.target.dataset.src;
                lazyObserver.unobserve(entry.target);
            }
        });
    });
    
    lazyElements.forEach(el => lazyObserver.observe(el));
}

// ======================================
// SCROLL TO TOP FUNCTIONALITY
// ======================================

window.addEventListener('scroll', () => {
    // You can add a "scroll to top" button here if desired
});

// ======================================
// DYNAMIC YEAR IN FOOTER
// ======================================

document.addEventListener('DOMContentLoaded', () => {
    const year = new Date().getFullYear();
    // Footer already has 2026, but this can be updated dynamically if needed
});

// ======================================
// SOCIAL SHARING SETUP (Optional Future Feature)
// ======================================

function getShareableText() {
    return `I just visited the most beautiful website. "For Joy, My Future" - a heartfelt declaration of love and commitment. ❤️`;
}

// Note: Can be extended to add share buttons for social media

// ======================================
// PAGE VISIBILITY API
// ======================================

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden
        console.log('Page is hidden');
    } else {
        // Page is visible
        console.log('Welcome back!');
    }
});

// ======================================
// TOUCH & MOBILE OPTIMIZATION
// ======================================

// Improve touch interactions on mobile
if ('ontouchstart' in window) {
    document.documentElement.classList.add('touch-enabled');
    
    // Add active state for buttons on touch
    document.querySelectorAll('.cta-button, .nav-link').forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.opacity = '0.8';
        });
        
        element.addEventListener('touchend', function() {
            this.style.opacity = '1';
        });
    });
}

// ======================================
// THEME DETECTION & DARK MODE SUPPORT (Optional)
// ======================================

// Detect if user prefers dark mode (for future enhancement)
const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (prefersDarkMode) {
    // Could add dark mode variants here if desired
    console.log('User prefers dark mode');
}

// ======================================
// SCROLL PROGRESS INDICATOR (Optional Enhancement)
// ======================================

function updateScrollProgress() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    
    // Could be used to update a progress bar if added to HTML
    document.documentElement.style.setProperty('--scroll-progress', `${scrolled}%`);
}

window.addEventListener('scroll', updateScrollProgress);

// ======================================
// PREVENT LAYOUT SHIFT & OPTIMIZE RENDERING
// ======================================

// Ensure smooth rendering
document.documentElement.style.scrollBehavior = 'smooth';

// ======================================
// NOTIFICATION SYSTEM (For Future Updates)
// ======================================

function showNotification(message, duration = 3000) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: rgba(212, 165, 165, 0.9);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        font-family: 'Poppins', sans-serif;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// ======================================
// SECURITY: PROTECT AGAINST XSS
// ======================================

// Sanitize any user input if implemented in the future
function sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

// ======================================
// ANALYTICS SETUP (Optional)
// ======================================

// Space for Google Analytics or similar tracking code
// window.dataLayer = window.dataLayer || [];

// ======================================
// CONSOLE WELCOME MESSAGE
// ======================================

console.log(`
╔════════════════════════════════════════╗
║     For Joy, My Future ❤️             ║
║  A love story built in code            ║
╚════════════════════════════════════════╝

Welcome! This website is a heartfelt
tribute to an extraordinary person.

Built with:
- Pure HTML5
- Modern CSS3 with animations
- Vanilla JavaScript

No frameworks needed when coding with love.
`);

// ======================================
// INITIALIZATION
// ======================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Website loaded successfully ✨');
    
    // Trigger initial animations if needed
    document.body.style.opacity = '1';
});

// ======================================
// ERROR HANDLING
// ======================================

window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
    // Could send error logs to server if desired
});
