document.addEventListener('DOMContentLoaded', () => {
    const gridItems = document.querySelectorAll('.grid-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    gridItems.forEach(item => {
        item.style.opacity = "0";
        item.style.transform = "translateY(25px)";
        item.style.transition = "all 0.5s ease-out";
        observer.observe(item);
    });
});