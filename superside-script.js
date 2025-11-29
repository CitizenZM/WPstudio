// ====================================
// SUPERSIDE - DARK THEME INTERACTIONS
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
// NAVBAR SCROLL EFFECT
// ====================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar-dark');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 61, 58, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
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
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe portfolio cards
document.querySelectorAll('.portfolio-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    fadeInObserver.observe(card);
});

// Observe service cards
document.querySelectorAll('.service-card-dark').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    fadeInObserver.observe(card);
});

// Observe work items
document.querySelectorAll('.work-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(40px)';
    item.style.transition = `opacity 0.8s ease ${index * 0.1}s, transform 0.8s ease ${index * 0.1}s`;
    fadeInObserver.observe(item);
});

// ====================================
// STATS COUNTER ANIMATION
// ====================================
const animateCounter = (element, target, duration, suffix = '') => {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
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

                // Parse different stat formats
                if (text.includes('/')) {
                    // Rating format like "10/10"
                    setTimeout(() => {
                        el.textContent = text;
                    }, 200);
                } else if (text.includes('M')) {
                    // Millions format
                    const num = parseFloat(text.replace('$', '').replace('M+', ''));
                    el.textContent = '$0M+';
                    animateCounter(el, num, 2000, 'M+');
                } else if (text.includes('K')) {
                    // Thousands format
                    const num = parseFloat(text.replace('K+', ''));
                    el.textContent = '0K+';
                    animateCounter(el, num, 2000, 'K+');
                } else if (text.includes('+')) {
                    // Simple number with +
                    const num = parseInt(text.replace('+', ''));
                    el.textContent = '0+';
                    animateCounter(el, num, 2000, '+');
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
                    metric.style.transform = 'scale(0.8)';

                    setTimeout(() => {
                        metric.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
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
// PORTFOLIO CARD HOVER EFFECT
// ====================================
document.querySelectorAll('.portfolio-card').forEach(card => {
    const info = card.querySelector('.portfolio-info');

    card.addEventListener('mouseenter', () => {
        info.style.transform = 'translateY(0)';
        info.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
        info.style.transform = 'translateY(10px)';
        info.style.opacity = '0.9';
    });
});

// ====================================
// PARALLAX EFFECT FOR LARGE ELEMENTS
// ====================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Parallax for hero section
    const hero = document.querySelector('.hero-dark');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }

    // Parallax for portfolio images
    document.querySelectorAll('.portfolio-image-placeholder').forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const offset = (window.innerHeight - rect.top) * 0.1;
            img.style.transform = `translateY(${offset}px) scale(1.05)`;
        }
    });
});

// ====================================
// QUOTE REVEAL ANIMATION
// ====================================
const quoteObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const quote = entry.target;
            const words = quote.innerHTML.split(' ');
            quote.innerHTML = '';

            words.forEach((word, index) => {
                const span = document.createElement('span');
                span.textContent = word + ' ';
                span.style.opacity = '0';
                span.style.display = 'inline-block';
                span.style.animation = `fadeInWord 0.5s ease forwards ${index * 0.05}s`;
                quote.appendChild(span);
            });
        }
    });
}, { threshold: 0.5 });

const largeQuote = document.querySelector('.large-quote');
if (largeQuote) {
    quoteObserver.observe(largeQuote);
}

// Add CSS animation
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
`;
document.head.appendChild(style);

// ====================================
// CURSOR TRAIL EFFECT (OPTIONAL)
// ====================================
let cursorTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
    // Only show on desktop
    if (window.innerWidth > 1024) {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.left = e.clientX + 'px';
        trail.style.top = e.clientY + 'px';
        document.body.appendChild(trail);

        cursorTrail.push(trail);

        setTimeout(() => {
            trail.style.opacity = '0';
            trail.style.transform = 'scale(0)';
        }, 10);

        setTimeout(() => {
            trail.remove();
        }, 500);

        if (cursorTrail.length > maxTrailLength) {
            const oldTrail = cursorTrail.shift();
            oldTrail.remove();
        }
    }
});

// Add cursor trail styles
const cursorStyle = document.createElement('style');
cursorStyle.textContent = `
    .cursor-trail {
        position: fixed;
        width: 10px;
        height: 10px;
        background: var(--lime-green);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
        transition: opacity 0.5s ease, transform 0.5s ease;
        opacity: 0.5;
    }
`;
document.head.appendChild(cursorStyle);

// ====================================
// LOG CONSOLE MESSAGE
// ====================================
console.log('%c🎨 Superside Design - Dark Theme', 'color: #B4F34D; background: #0A3D3A; font-size: 16px; font-weight: bold; padding: 8px 16px; border-radius: 4px;');
console.log('%cDesign based on actual Superside.com screenshot', 'color: #8B9A98; font-size: 12px;');
