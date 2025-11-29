// ====================================
// SMOOTH SCROLLING FOR NAVIGATION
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
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow on scroll
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.08)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ====================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ====================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observe case study section
const caseStudy = document.querySelector('.case-study');
if (caseStudy) {
    caseStudy.style.opacity = '0';
    caseStudy.style.transform = 'translateY(30px)';
    caseStudy.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(caseStudy);
}

// ====================================
// ANIMATE METRICS ON SCROLL
// ====================================
const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.dataset.suffix || '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

const metricObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const valueElement = entry.target.querySelector('.metric-value');
            const originalText = valueElement.textContent;

            // Extract number and suffix
            const match = originalText.match(/(\d+(?:\.\d+)?)(.*)/);
            if (match) {
                const value = parseFloat(match[1]);
                const suffix = match[2];
                valueElement.dataset.suffix = suffix;
                valueElement.textContent = '0' + suffix;

                // Animate the number
                setTimeout(() => {
                    animateValue(valueElement, 0, value, 2000);
                }, 200);
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.metric').forEach(metric => {
    metricObserver.observe(metric);
});

// ====================================
// LOG CONSOLE MESSAGE
// ====================================
console.log('%c🎨 Website Inspired by Modern Design Principles', 'color: #8B1538; font-size: 16px; font-weight: bold;');
console.log('%cDesign inspired by inbeat.agency', 'color: #666; font-size: 12px;');
