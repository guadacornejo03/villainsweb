document.addEventListener('DOMContentLoaded', () => {
    const newsItems = document.querySelectorAll('.news-item');
    const socialBoxes = document.querySelectorAll('.social-box');

    // Efecto cascada para noticias
    newsItems.forEach((item, index) => {
        item.style.opacity = "0";
        item.style.transform = "translateY(20px)";
        setTimeout(() => {
            item.style.transition = "all 0.5s ease-out";
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
        }, index * 150);
    });

    // Efecto cascada para redes
    socialBoxes.forEach((box, index) => {
        box.style.opacity = "0";
        box.style.transform = "translateX(30px)";
        setTimeout(() => {
            box.style.transition = "all 0.5s ease-out";
            box.style.opacity = "1";
            box.style.transform = "translateX(0)";
        }, (index * 150) + 500);
    });
});