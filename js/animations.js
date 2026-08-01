// js/animations.js
/**
 * Interactive Animations Script
 * Stats Counter & Scroll Triggered Observer
 */

document.addEventListener('DOMContentLoaded', () => {
    // Number Counter Animation
    const counters = document.querySelectorAll('.counter-value');
    let animated = false;

    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            const increment = target / (duration / 16);

            let current = 0;
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current).toLocaleString();
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target.toLocaleString() + '+';
                }
            };
            updateCount();
        });
    };

    // Trigger Counter when section enters viewport
    const statsSection = document.querySelector('.bg-gradient-primary');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !animated) {
                animated = true;
                startCounters();
            }
        }, { threshold: 0.5 });

        observer.observe(statsSection);
    }

    // Footer Fade-in Animation
    const footer = document.querySelector('.footer-animate');
    if (footer) {
        const footerObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                footer.classList.add('footer-fade-in');
                footerObserver.unobserve(footer);
            }
        }, { threshold: 0.1 });

        footerObserver.observe(footer);
    }
});