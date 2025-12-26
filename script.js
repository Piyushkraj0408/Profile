document.addEventListener('DOMContentLoaded', function () {

    // CARD VIDEO LOGIC
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const video = card.querySelector('.card-video');

        card.addEventListener('mouseenter', function () {
            if (video) video.play();
        });

        card.addEventListener('mouseleave', function () {
            if (video) {
                video.pause();
                video.currentTime = 0;
            }
        });
    });
});


// ======================
// PRELOADER + WAVE LOGIC
// ======================
window.addEventListener("load", function () {
    const loader = document.getElementById("preloader");

    setTimeout(() => {
        loader.classList.add("hide");

        setTimeout(() => {
            loader.style.display = "none";
            
            // Enable scrolling
            document.body.style.overflow = "auto";
            
            // Initialize AOS right after preloader
            AOS.init({
                duration: 1000,
                once: false,
                offset: 100,
                easing: 'ease-in-out',
                disable: false
            });
            
            // Refresh AOS
            AOS.refresh();

        }, 600);

    }, 3000); // Your 5 second preloader

});

const scroll = document.querySelector('.scroll');
scroll.addEventListener('click', () => {
    window.scrollTo({ top:700, behavior: 'smooth' });
});