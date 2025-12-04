/* ═══════════════════════════════════════════════════════════════
   THE OLD DILLY SHOP - JavaScript Interactions
   Est. 1972 - "Where Every Item Has a Story"
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ═══════════════════════════════════════════════════════════
    // SMOOTH SCROLLING FOR NAVIGATION LINKS
    // ═══════════════════════════════════════════════════════════
    
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.retro-nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ═══════════════════════════════════════════════════════════
    // NAVBAR BACKGROUND CHANGE ON SCROLL
    // ═══════════════════════════════════════════════════════════
    
    const navbar = document.querySelector('.retro-nav');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
            navbar.style.background = 'linear-gradient(180deg, rgba(61, 41, 20, 0.98) 0%, rgba(92, 64, 51, 0.98) 100%)';
        } else {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
            navbar.style.background = 'linear-gradient(180deg, var(--dark-brown) 0%, var(--brown) 100%)';
        }
        
        lastScroll = currentScroll;
    });

    // ═══════════════════════════════════════════════════════════
    // SCROLL REVEAL ANIMATIONS
    // ═══════════════════════════════════════════════════════════
    
    const revealElements = document.querySelectorAll(
        '.product-card, .testimonial-card, .contact-card, .feature-item, .polaroid'
    );
    
    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealOnScroll.observe(el);
    });

    // ═══════════════════════════════════════════════════════════
    // PARALLAX EFFECT FOR HERO SECTION
    // ═══════════════════════════════════════════════════════════
    
    const hero = document.querySelector('.hero');
    const heroBorder = document.querySelector('.hero-border');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;
        
        if (scrolled < heroHeight) {
            heroBorder.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });

    // ═══════════════════════════════════════════════════════════
    // TYPEWRITER EFFECT FOR TAGLINE
    // ═══════════════════════════════════════════════════════════
    
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Trigger typewriter on hero tagline after page load
    const tagline = document.querySelector('.hero-tagline');
    if (tagline) {
        const originalText = tagline.textContent;
        setTimeout(() => {
            typeWriter(tagline, originalText, 80);
        }, 500);
    }

    // ═══════════════════════════════════════════════════════════
    // NEWSLETTER FORM HANDLING
    // ═══════════════════════════════════════════════════════════
    
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const button = this.querySelector('.newsletter-button');
            const originalButtonText = button.textContent;
            
            // Simulate form submission
            button.textContent = 'Subscribing...';
            button.disabled = true;
            
            setTimeout(() => {
                button.textContent = '✓ Subscribed!';
                button.style.background = 'var(--avocado)';
                button.style.color = 'var(--cream)';
                emailInput.value = '';
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    button.textContent = originalButtonText;
                    button.style.background = '';
                    button.style.color = '';
                    button.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // ═══════════════════════════════════════════════════════════
    // PRODUCT CARD HOVER SOUND EFFECT (Visual Feedback)
    // ═══════════════════════════════════════════════════════════
    
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add a subtle "paper rustle" visual effect
            this.style.transition = 'all 0.1s ease';
            this.style.transform = 'translateY(-10px) rotate(0.5deg)';
            
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) rotate(-0.5deg)';
            }, 100);
            
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) rotate(0deg)';
                this.style.transition = 'all 0.3s ease';
            }, 200);
        });
    });

    // ═══════════════════════════════════════════════════════════
    // COUPON CODE COPY FUNCTIONALITY
    // ═══════════════════════════════════════════════════════════
    
    const coupon = document.querySelector('.coupon');
    
    if (coupon) {
        coupon.style.cursor = 'pointer';
        coupon.title = 'Click to copy coupon code!';
        
        coupon.addEventListener('click', function() {
            const couponCode = this.querySelector('.coupon-code').textContent;
            
            // Copy to clipboard
            navigator.clipboard.writeText(couponCode).then(() => {
                // Visual feedback
                const originalBg = this.style.background;
                this.style.background = 'var(--avocado)';
                this.querySelector('.coupon-text').textContent = '✓ COPIED!';
                
                setTimeout(() => {
                    this.style.background = originalBg;
                    this.querySelector('.coupon-text').textContent = 'CLIP & SAVE';
                }, 2000);
            });
        });
    }

    // ═══════════════════════════════════════════════════════════
    // VINTAGE CLOCK IN HERO (Optional Enhancement)
    // ═══════════════════════════════════════════════════════════
    
    function updateVintageClock() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        
        hours = hours % 12;
        hours = hours ? hours : 12;
        
        const timeString = `${hours}:${minutes} ${ampm}`;
        
        // If you want to add a clock element later
        const clockElement = document.querySelector('.vintage-clock');
        if (clockElement) {
            clockElement.textContent = timeString;
        }
    }
    
    setInterval(updateVintageClock, 1000);
    updateVintageClock();

    // ═══════════════════════════════════════════════════════════
    // RANDOM VINTAGE QUOTES
    // ═══════════════════════════════════════════════════════════
    
    const vintageQuotes = [
        "Every antique tells a story of hands that held it.",
        "The past is never dead. It's not even past.",
        "Old things have soul that new things envy.",
        "Collect moments, not things... but also, collect things.",
        "Yesterday's treasure is today's discovery."
    ];
    
    // Function to get random quote (can be used for tooltips or hover effects)
    function getRandomQuote() {
        return vintageQuotes[Math.floor(Math.random() * vintageQuotes.length)];
    }

    // ═══════════════════════════════════════════════════════════
    // SCROLL PROGRESS INDICATOR
    // ═══════════════════════════════════════════════════════════
    
    // Create progress bar element
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, var(--mustard), var(--burnt-orange));
        width: 0%;
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // ═══════════════════════════════════════════════════════════
    // EASTER EGG: KONAMI CODE
    // ═══════════════════════════════════════════════════════════
    
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
    let konamiIndex = 0;
    
    document.addEventListener('keydown', function(e) {
        if (e.code === konamiCode[konamiIndex]) {
            konamiIndex++;
            
            if (konamiIndex === konamiCode.length) {
                // Activate groovy mode!
                document.body.style.animation = 'groovy 0.5s ease infinite';
                
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes groovy {
                        0%, 100% { filter: hue-rotate(0deg); }
                        50% { filter: hue-rotate(30deg); }
                    }
                `;
                document.head.appendChild(style);
                
                // Show message
                const message = document.createElement('div');
                message.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: var(--mustard);
                    color: var(--dark-brown);
                    padding: 30px 50px;
                    font-family: var(--font-script);
                    font-size: 2rem;
                    border: 5px solid var(--dark-brown);
                    box-shadow: 10px 10px 0 var(--dark-brown);
                    z-index: 99999;
                `;
                message.textContent = '— Groovy Mode Activated! —';
                document.body.appendChild(message);
                
                setTimeout(() => {
                    message.remove();
                    document.body.style.animation = '';
                    style.remove();
                }, 5000);
                
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });

    // ═══════════════════════════════════════════════════════════
    // MOBILE MENU TOGGLE (For smaller screens)
    // ═══════════════════════════════════════════════════════════
    
    // Add hamburger menu for mobile
    const nav = document.querySelector('.retro-nav');
    const navContainer = document.querySelector('.nav-container');
    
    if (window.innerWidth <= 768) {
        const hamburger = document.createElement('button');
        hamburger.className = 'hamburger-menu';
        hamburger.innerHTML = '☰';
        hamburger.style.cssText = `
            display: none;
            background: transparent;
            border: 2px solid var(--mustard);
            color: var(--mustard);
            font-size: 1.5rem;
            padding: 5px 15px;
            cursor: pointer;
            position: absolute;
            right: 20px;
            top: 50%;
            transform: translateY(-50%);
        `;
        
        // Show hamburger on mobile
        if (window.innerWidth <= 768) {
            hamburger.style.display = 'block';
            document.querySelector('.nav-links').style.display = 'none';
        }
        
        hamburger.addEventListener('click', function() {
            const navLinks = document.querySelector('.nav-links');
            if (navLinks.style.display === 'none') {
                navLinks.style.display = 'flex';
                this.innerHTML = '✕';
            } else {
                navLinks.style.display = 'none';
                this.innerHTML = '☰';
            }
        });
        
        nav.style.position = 'relative';
        nav.appendChild(hamburger);
    }

    // ═══════════════════════════════════════════════════════════
    // LAZY LOADING FOR IMAGES (Performance Enhancement)
    // ═══════════════════════════════════════════════════════════
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));

    // ═══════════════════════════════════════════════════════════
    // CONSOLE WELCOME MESSAGE
    // ═══════════════════════════════════════════════════════════
    
    console.log(`
    ========================================================
                                                            
       THE OLD DILLY SHOP - Est. 1972                       
       "Where Every Item Has a Story"                       
                                                            
       Thanks for visiting! We love curious minds.          
       Try the Konami Code for a groovy surprise!           
                                                            
    ========================================================
    `);

});

// ═══════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════════════════════════════════════

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
