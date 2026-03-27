/* 
    Nantha Balan T Portfolio Scripts
    Features: Reveal on scroll, smooth links, mobile menu
*/

document.addEventListener('DOMContentLoaded', () => {
    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-up, .animate-left, .animate-right');
    animateElements.forEach(el => observer.observe(el));

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.background = 'rgba(10, 14, 20, 0.95)';
        } else {
            navbar.style.padding = '0';
            navbar.style.background = 'rgba(10, 14, 20, 0.8)';
        }
    });

    // Simple mobile menu toggle (can be expanded)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            // This is a placeholder for a more complex mobile menu
            // For now, let's just log it or add a class
            console.log('Menu clicked');
        });
    }

    // Smooth scroll for nav links (already handled by CSS, but good to ensure)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
