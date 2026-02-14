// ======================================
// ROMANTIC & FAITH-BASED ENHANCEMENTS
// ======================================

// Powerful romantic text animations
const romanticMessages = [
    "You're my answer to prayer. ❤️",
    "Forever starts with you. 💍",
    "God brought us together. 🙏",
    "I choose you, every day. ✨",
    "You are my wife in God's timing. 👰",
];

let currentMessageIndex = 0;

function showRandomRomanticMessage() {
    if (Math.random() < 0.15) { // 15% chance on page interactions
        const message = romanticMessages[currentMessageIndex % romanticMessages.length];
        showNotification(message);
        currentMessageIndex++;
    }
}

// ======================================
// ENHANCED EMOTIONAL SCROLL EFFECTS
// ======================================

const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const emotionalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add glow effect to promise items when scrolled into view
            if (entry.target.classList.contains('promise-item')) {
                entry.target.style.animation = 'promiseGlow 0.8s ease-out';
            }
            
            // Add ripple effect to attributes
            if (entry.target.classList.contains('attribute')) {
                entry.target.style.animation = 'attributeRipple 0.6s ease-out';
            }
            
            entry.target.style.opacity = '1';
        }
    });
}, observerOptions);

// ======================================
// PARALLAX EFFECT FOR HERO
// ======================================

window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrolled = window.scrollY;
    
    if (hero && scrolled < hero.offsetHeight) {
        hero.style.backgroundPosition = `0px ${scrolled * 0.5}px`;
    }
});

// ======================================
// ENHANCED NOTIFICATION SYSTEM
// ======================================

function showEnhancedNotification(message, duration = 4000) {
    const notification = document.createElement('div');
    notification.className = 'notification romantic-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #d9534f, #d4a5a5);
        color: white;
        padding: 1.2rem 1.8rem;
        border-radius: 50px;
        box-shadow: 0 10px 40px rgba(217, 83, 79, 0.4);
        z-index: 9999;
        animation: slideInNotif 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        font-family: 'Poppins', sans-serif;
        font-weight: 600;
        letter-spacing: 0.5px;
        border: 2px solid rgba(255, 255, 255, 0.2);
    `;
    
    // Add animation
    const style = document.createElement('style');
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        style.textContent = `
            @keyframes slideInNotif {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutNotif {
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
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutNotif 0.4s cubic-bezier(0.32, 0, 0.67, 0.33)';
        setTimeout(() => notification.remove(), 400);
    }, duration);
}

// ======================================
// PROMISE COUNTER WITH ANIMATION
// ======================================

function animatePromiseCounters() {
    const promiseNumbers = document.querySelectorAll('.promise-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const parent = element.closest('.promise-item');
                
                if (!parent.hasAttribute('data-counted')) {
                    const targetNum = parseInt(element.textContent);
                    let current = 0;
                    const increment = targetNum / 20;
                    const speed = 40;
                    
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= targetNum) {
                            element.textContent = String(targetNum).padStart(2, '0');
                            clearInterval(timer);
                        } else {
                            element.textContent = String(Math.floor(current)).padStart(2, '0');
                        }
                    }, speed);
                    
                    parent.setAttribute('data-counted', 'true');
                }
                
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    promiseNumbers.forEach(num => counterObserver.observe(num));
}

// ======================================
// HEART PULSE EFFECT ON INTERACTION
// ======================================

document.addEventListener('click', (e) => {
    if (e.target.closest('.cta-button')) {
        createHeartParticles(e.clientX, e.clientY);
        showRandomRomanticMessage();
    }
});

function createHeartParticles(x, y) {
    for (let i = 0; i < 8; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            z-index: 10000;
            font-size: ${Math.random() * 20 + 10}px;
            animation: heartFloat ${Math.random() * 2 + 2}s ease-out forwards;
        `;
        
        const angle = (Math.PI * 2 * i) / 8;
        const vx = Math.cos(angle) * 100;
        const vy = Math.sin(angle) * 100 - 50;
        
        heart.style.setProperty('--vx', vx);
        heart.style.setProperty('--vy', vy);
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 3000);
    }
}

// Add heart float animation
const style = document.createElement('style');
style.textContent = `
    @keyframes heartFloat {
        0% {
            opacity: 1;
            transform: translate(0, 0);
        }
        100% {
            opacity: 0;
            transform: translate(var(--vx, 0)px, var(--vy, 0)px);
        }
    }
`;
document.head.appendChild(style);

// ======================================
// INTERACTIVE STORYTELLING
// ======================================

const storyElements = document.querySelectorAll('.story-text p');

storyElements.forEach((element, index) => {
    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            element.style.animation = `fadeInUp 0.8s ease-out ${index * 0.2}s both`;
        }
    }, { threshold: 0.5 });
    
    observer.observe(element);
});

// ======================================
// FAITH-CENTERED MESSAGE ON LOAD
// ======================================

window.addEventListener('load', () => {
    const messages = [
        'God brought us together. 🙏',
        'Forever in His perfect timing. ⏰',
        'A love built on faith. ✝️',
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    
    setTimeout(() => {
        showEnhancedNotification(randomMessage, 3500);
    }, 1500);
});

// ======================================
// ENHANCED SMOOTH SCROLL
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
            
            // Show romantic confirmation
            showRandomRomanticMessage();
        }
    });
});

// ======================================
// PROMISE ITEM GLOW ON HOVER
// ======================================

const promiseItems = document.querySelectorAll('.promise-item');

promiseItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 30px 70px rgba(217, 83, 79, 0.35)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 10px 30px rgba(217, 83, 79, 0.15)';
    });
});

// ======================================
// ATTRIBUTE BUTTON INTERACTIONS
// ======================================

const attributes = document.querySelectorAll('.attribute');

attributes.forEach((attr, index) => {
    attr.addEventListener('click', function() {
        const messages = [
            '❤️ Forever yours',
            '💍 I will marry you',
            '🙏 In God\'s perfect timing',
            '✨ You are my everything',
            '⛪ Till death do us part',
        ];
        
        showEnhancedNotification(messages[index % messages.length]);
    });
});

// ======================================
// SCROLL-BASED TEXT EFFECTS
// ======================================

let ticking = false;

function updateTextEffects() {
    const textElements = document.querySelectorAll('.highlight-p, .closing-message');
    
    textElements.forEach(element => {
        const rect = element.getBoundingClientRect();
        const visibility = 1 - Math.min(Math.max(rect.top / window.innerHeight, 0), 1);
        
        element.style.opacity = 0.4 + visibility * 0.6;
    });
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateTextEffects);
        ticking = true;
    }
});

// ======================================
// GALLERY IMAGE OPTIMIZATION WITH EFFECTS
// ======================================

function optimizeGalleryWithEffects() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach((img, index) => {
        img.setAttribute('loading', 'lazy');
        
        img.addEventListener('load', function() {
            this.style.animation = `fadeInScale 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)`;
        });
        
        img.addEventListener('error', function() {
            console.warn(`Image ${index + 1} failed to load`);
        });
        
        // Add hover effect
        img.parentElement.addEventListener('mouseenter', function() {
            img.style.filter = 'brightness(1.1)';
        });
        
        img.parentElement.addEventListener('mouseleave', function() {
            img.style.filter = 'brightness(1)';
        });
    });
}

// ======================================
// INITIALIZATION
// ======================================

document.addEventListener('DOMContentLoaded', () => {
    console.log(`
╔═══════════════════════════════════════════╗
║        For Joy, My Future Wife ❤️        ║
║     A Christian Love Declaration         ║
║   Built with faith, hope, and love       ║
╚═══════════════════════════════════════════╝
    `);
    
    optimizeGalleryWithEffects();
    animatePromiseCounters();
    
    // Trigger initial animations
    document.body.style.opacity = '1';
});

// ======================================
// MOBILE OPTIMIZATION
// ======================================

if (window.innerWidth < 768) {
    // Reduce animation complexity on mobile for better performance
    document.querySelectorAll('[style*="animation"]').forEach(el => {
        const animationValue = el.style.animation;
        if (animationValue) {
            el.style.animationDuration = '0.6s';
        }
    });
}

// ======================================
// KEYBOARD NAVIGATION WITH FLAIR
// ======================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && document.activeElement.classList.contains('cta-button')) {
        createHeartParticles(window.innerWidth / 2, window.innerHeight / 2);
    }
});

// ======================================
// PRELOAD CRITICAL IMAGES
// ======================================

function preloadCriticalImages() {
    const images = [
        'images/IMG-20260102-WA0008.jpg',
        'images/IMG-20250819-WA0014.jpg',
        'images/IMG-20250824-WA0000.jpg',
    ];
    
    images.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
}

preloadCriticalImages();

// ======================================
// PERFORMANCE: ADD CSS ANIMATION CLASSES
// ======================================

const fadeInUpStyle = document.createElement('style');
fadeInUpStyle.textContent = `
    @keyframes fadeInScale {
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
document.head.appendChild(fadeInUpStyle);
