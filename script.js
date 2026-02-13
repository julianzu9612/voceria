// Interacciones básicas para Vocia

document.addEventListener('DOMContentLoaded', () => {
    // 1. Revelar elementos al hacer scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.feature-card, .section-title, .cta-box');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        observer.observe(el);
    });

    // 2. Manejo del formulario de lista de espera
    const form = document.getElementById('waitlist-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = form.querySelector('input').value;

            // Simulación de envío
            const btn = form.querySelector('button');
            const originalText = btn.textContent;

            btn.disabled = true;
            btn.textContent = 'Enviando...';
            btn.style.background = '#333';

            setTimeout(() => {
                btn.textContent = '¡Bienvenido a Vocia! 🚀';
                btn.style.background = '#FF00FF';
                form.querySelector('input').value = '';

                setTimeout(() => {
                    btn.disabled = false;
                    btn.textContent = originalText;
                }, 3000);
            }, 1500);
        });
    }

    // 3. Efecto de parallax suave en la esfera del héroe
    window.addEventListener('mousemove', (e) => {
        const sphere = document.querySelector('.pulse-sphere');
        if (sphere) {
            const x = (window.innerWidth / 2 - e.pageX) / 50;
            const y = (window.innerHeight / 2 - e.pageY) / 50;
            sphere.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
        }
    });

    // 4. Navbar dinámico
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) {
            nav.style.padding = '10px 0';
            nav.style.background = 'rgba(0, 0, 0, 0.95)';
        } else {
            nav.style.padding = '20px 0';
            nav.style.background = 'rgba(0, 0, 0, 0.8)';
        }
    });
});
