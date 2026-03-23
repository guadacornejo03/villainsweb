window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav-urban');
    // Si bajamos más de 50px, añadimos fondo negro
    nav.style.background = window.scrollY > 50 ? 'rgba(0,0,0,0.95)' : 'transparent';
});

// Suavizar el scroll hacia las secciones
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        window.scrollTo({
            top: target.offsetTop - 70,
            behavior: 'smooth'
        });
    });
});