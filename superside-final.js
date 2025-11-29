// ====================================
// SUPERSIDE FINAL - ENHANCED INTERACTIONS
// Complete animation and interaction system
// ====================================

// ====================================
// SMOOTH SCROLLING
// ====================================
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

// ====================================
// NAVBAR SCROLL EFFECT WITH GLASSMORPHISM
// ====================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar-dark');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 61, 58, 0.9)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'var(--primary-teal)';
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ====================================
// INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
// ====================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards with stagger
document.querySelectorAll('.service-card-dark').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(60px)';
    card.style.transition = `opacity 0.8s ease ${index * 0.1}s, transform 0.8s ease ${index * 0.1}s`;
    fadeInObserver.observe(card);
});

// Observe customer story cards
document.querySelectorAll('.story-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(60px)';
    card.style.transition = `opacity 0.8s ease ${index * 0.15}s, transform 0.8s ease ${index * 0.15}s`;
    fadeInObserver.observe(card);
});

// Observe testimonial cards
document.querySelectorAll('.testimonial-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(60px)';
    card.style.transition = `opacity 0.8s ease ${index * 0.15}s, transform 0.8s ease ${index * 0.15}s`;
    fadeInObserver.observe(card);
});

// Observe pricing cards
document.querySelectorAll('.pricing-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'scale(0.9)';
    card.style.transition = `opacity 0.8s ease ${index * 0.15}s, transform 0.8s ease ${index * 0.15}s`;
    fadeInObserver.observe(card);
});

// ====================================
// STATS COUNTER ANIMATION
// ====================================
const animateCounter = (element, target, duration, prefix = '', suffix = '') => {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = prefix + target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = prefix + Math.floor(current) + suffix;
        }
    }, 16);
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const valueElements = entry.target.querySelectorAll('.stat-value-large');

            valueElements.forEach(el => {
                const text = el.textContent;

                // Parse different formats
                if (text.includes('%')) {
                    const num = parseInt(text.replace('%', ''));
                    el.textContent = '0%';
                    setTimeout(() => animateCounter(el, num, 2000, '', '%'), 300);
                } else if (text.includes('K')) {
                    const num = parseFloat(text.replace('K+', ''));
                    el.textContent = '0K+';
                    setTimeout(() => animateCounter(el, num, 2000, '', 'K+'), 300);
                } else if (text.includes('mo')) {
                    const num = parseInt(text.replace('mo', ''));
                    el.textContent = '0mo';
                    setTimeout(() => animateCounter(el, num, 2000, '', 'mo'), 300);
                } else if (text.includes('+')) {
                    const num = parseInt(text.replace('+', ''));
                    el.textContent = '0+';
                    setTimeout(() => animateCounter(el, num, 2000, '', '+'), 300);
                }
            });
        }
    });
}, observerOptions);

const statsSection = document.querySelector('.stats-dark');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ====================================
// CASE STUDY METRICS ANIMATION
// ====================================
const metricsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const metrics = entry.target.querySelectorAll('.metric-value-lime');

            metrics.forEach((metric, index) => {
                setTimeout(() => {
                    metric.style.opacity = '0';
                    metric.style.transform = 'scale(0.5)';
                    metric.style.transition = 'opacity 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';

                    setTimeout(() => {
                        metric.style.opacity = '1';
                        metric.style.transform = 'scale(1)';
                    }, 50);
                }, index * 200);
            });
        }
    });
}, observerOptions);

const caseMetrics = document.querySelector('.case-metrics-dark');
if (caseMetrics) {
    metricsObserver.observe(caseMetrics);
}

// ====================================
// QUOTE REVEAL ANIMATION
// ====================================
const quoteObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('revealed')) {
            entry.target.classList.add('revealed');
            const quote = entry.target;
            const originalHTML = quote.innerHTML;
            const text = quote.textContent;
            const words = text.split(' ');

            quote.innerHTML = '';

            words.forEach((word, index) => {
                const span = document.createElement('span');
                span.textContent = word + ' ';
                span.style.opacity = '0';
                span.style.display = 'inline-block';
                span.style.animation = `fadeInWord 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards ${index * 0.04}s`;

                // Preserve lime green highlight
                if (originalHTML.includes('highlight-lime') && index > words.length / 2) {
                    span.style.color = 'var(--lime-green)';
                }

                quote.appendChild(span);
            });
        }
    });
}, { threshold: 0.5 });

const largeQuote = document.querySelector('.large-quote');
if (largeQuote) {
    quoteObserver.observe(largeQuote);
}

// ====================================
// BRAND LOGOS ANIMATION
// ====================================
const brandsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const logos = entry.target.querySelectorAll('.brand-logo');
            logos.forEach((logo, index) => {
                logo.style.opacity = '0';
                logo.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    logo.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    logo.style.opacity = '0.6';
                    logo.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }
    });
}, observerOptions);

const brandsSection = document.querySelector('.brands-section');
if (brandsSection) {
    brandsObserver.observe(brandsSection);
}

// ====================================
// PARALLAX EFFECT
// ====================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Parallax for hero section
    const hero = document.querySelector('.hero-dark');
    if (hero) {
        const heroContent = hero.querySelector('.hero-content-dark');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    }

    // Parallax for case study images
    const caseImages = document.querySelectorAll('.case-image-large, .case-image-small');
    caseImages.forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const offset = (window.innerHeight - rect.top) * 0.05;
            img.style.transform = `translateY(${-offset}px)`;
        }
    });
});

// ====================================
// BUTTON RIPPLE EFFECT
// ====================================
document.querySelectorAll('.btn-lime, .btn-outline-cream, .btn-dark').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// ====================================
// PLATFORM MOCKUP ANIMATION
// ====================================
const platformObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');

            const sidebar = entry.target.querySelector('.mockup-sidebar');
            const cards = entry.target.querySelectorAll('.mockup-card');

            if (sidebar) {
                sidebar.style.opacity = '0';
                sidebar.style.transform = 'translateX(-30px)';
                setTimeout(() => {
                    sidebar.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    sidebar.style.opacity = '1';
                    sidebar.style.transform = 'translateX(0)';
                }, 200);
            }

            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 400 + (index * 150));
            });
        }
    });
}, observerOptions);

const platformMockup = document.querySelector('.platform-mockup');
if (platformMockup) {
    platformObserver.observe(platformMockup);
}

// ====================================
// SECTION TITLE ANIMATIONS
// ====================================
document.querySelectorAll('.section-title-cream').forEach(title => {
    title.style.opacity = '0';
    title.style.transform = 'translateY(30px)';
});

const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.section-title-cream').forEach(title => {
    titleObserver.observe(title);
});

// ====================================
// ADD CSS ANIMATIONS
// ====================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInWord {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
    }

    @keyframes rippleEffect {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }

    /* Smooth scroll behavior */
    html {
        scroll-behavior: smooth;
    }

    /* Selection color */
    ::selection {
        background: var(--lime-green);
        color: var(--primary-teal);
    }

    /* Custom scrollbar */
    ::-webkit-scrollbar {
        width: 12px;
    }

    ::-webkit-scrollbar-track {
        background: var(--primary-dark-teal);
    }

    ::-webkit-scrollbar-thumb {
        background: var(--lime-green);
        border-radius: 6px;
    }

    ::-webkit-scrollbar-thumb:hover {
        background: #9FE03A;
    }

    /* Button positioning for ripple */
    .btn-lime, .btn-outline-cream, .btn-dark {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// ====================================
// PAGE LOAD ANIMATION
// ====================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ====================================
// CONSOLE BRANDING
// ====================================
console.log('%c🎨 Superside - Your creative team\'s creative team™', 'color: #B4F34D; background: #0A3D3A; font-size: 18px; font-weight: bold; padding: 12px 20px; border-radius: 8px; font-family: Raleway, sans-serif;');
console.log('%cDesign System: Dark Teal + Lime Green', 'color: #8B9A98; font-size: 12px; font-family: Raleway, sans-serif;');
console.log('%cFont: Raleway | Animations: Enhanced | Status: ✓ Complete', 'color: #B4F34D; font-size: 12px; font-family: Raleway, sans-serif;');

// ====================================
// PERFORMANCE MONITORING
// ====================================
if (window.performance) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`%c⚡ Page loaded in ${pageLoadTime}ms`, 'color: #B4F34D; font-weight: bold;');
        }, 0);
    });
}

// ====================================
// ACCESSIBILITY ENHANCEMENTS
// ====================================
// Keyboard navigation for cards
document.querySelectorAll('.service-card-dark, .story-card, .testimonial-card, .pricing-card').forEach(card => {
    card.setAttribute('tabindex', '0');

    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            card.click();
        }
    });
});

// Focus visible for better keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .keyboard-nav *:focus {
        outline: 3px solid var(--lime-green);
        outline-offset: 4px;
    }
`;
document.head.appendChild(focusStyle);

// ====================================
// ENHANCED CURSOR TRAIL ANIMATION
// ====================================
let cursorTrail = [];
let mouseX = 0;
let mouseY = 0;

// Track mouse position
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Create cursor trail on desktop only
if (window.innerWidth > 1024) {
    // Create multiple cursor followers for trail effect
    for (let i = 0; i < 5; i++) {
        const follower = document.createElement('div');
        follower.className = 'cursor-follower';
        follower.style.animationDelay = `${i * 0.05}s`;
        document.body.appendChild(follower);
        cursorTrail.push(follower);
    }

    // Animate cursor followers with smooth easing
    let currentX = 0;
    let currentY = 0;

    function animateCursor() {
        // Smooth following with easing
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        cursorTrail.forEach((follower, index) => {
            const delay = (index + 1) * 0.1;
            const offsetX = (mouseX - currentX) * delay;
            const offsetY = (mouseY - currentY) * delay;

            follower.style.left = (currentX - offsetX) + 'px';
            follower.style.top = (currentY - offsetY) + 'px';
        });

        requestAnimationFrame(animateCursor);
    }

    animateCursor();
}

// Add cursor follower styles
const cursorStyle = document.createElement('style');
cursorStyle.textContent = `
    .cursor-follower {
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, var(--lime-green), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        transform: translate(-50%, -50%);
        opacity: 0.3;
        mix-blend-mode: screen;
        transition: opacity 0.3s ease;
    }

    .cursor-follower:nth-child(1n+100) {
        width: 30px;
        height: 30px;
        opacity: 0.15;
    }

    .cursor-follower:nth-child(2n+100) {
        width: 25px;
        height: 25px;
        opacity: 0.2;
    }

    .cursor-follower:nth-child(3n+100) {
        width: 20px;
        height: 20px;
        opacity: 0.25;
    }

    .cursor-follower:nth-child(4n+100) {
        width: 15px;
        height: 15px;
        opacity: 0.3;
    }

    .cursor-follower:nth-child(5n+100) {
        width: 10px;
        height: 10px;
        opacity: 0.35;
    }

    /* Glow effect on hover */
    body:hover .cursor-follower {
        opacity: 0.5;
    }
`;
document.head.appendChild(cursorStyle);
