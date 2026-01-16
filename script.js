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

// Scroll button functionality
document.addEventListener('DOMContentLoaded', function() {
    const scroll = document.querySelector('.scroll');
    if (scroll) {
        scroll.addEventListener('click', () => {
            window.scrollTo({
                top: 700,
                behavior: 'smooth'
            });
        });
    }
});

// ====================== 
// PRELOADER LOGIC
// ====================== 
window.addEventListener("load", function () {
    const loader = document.getElementById("preloader");
    
    setTimeout(() => {
        loader.classList.add("hide");
        
        setTimeout(() => {
            loader.style.display = "none";
            document.body.style.overflow = "auto";
            
            // Initialize AOS
            if (typeof AOS !== 'undefined') {
                AOS.init({
                    duration: 1000,
                    once: false,
                    offset: 100,
                    easing: 'ease-in-out',
                    disable: false
                });
                AOS.refresh();
            }
            
            // Initialize GSAP animations after preloader is done
            setTimeout(() => {
                initGSAPAnimations();
            }, 100);
            
        }, 600);
    }, 3000);
});

// Initialize GSAP animations
function initGSAPAnimations() {
    // Check if GSAP and ScrollTrigger are loaded
    if (typeof gsap === 'undefined') {
        console.error('GSAP is not loaded!');
        return;
    }
    
    if (typeof ScrollTrigger === 'undefined') {
        console.error('ScrollTrigger is not loaded!');
        return;
    }
    
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Optional: Enable markers for debugging (remove in production)
    // ScrollTrigger.defaults({ markers: true });
    
    console.log('GSAP and ScrollTrigger initialized');
    
    // ========== HOME SECTION - Initial animations (no scroll trigger) ==========
    gsap.from("#home .gyan > *", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.2
    });
    
    gsap.from("#home .img1", {
        x: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.5
    });
    
    // ========== ABOUT SECTION ==========
    gsap.from("#about .img2 img", {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#about",
            start: "top 75%",
            end: "top 25%",
            toggleActions: "play none none reverse",
            // markers: true, // Uncomment for debugging
        }
    });
    
    gsap.from("#about .content1 p", {
        x: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#about .content1",
            start: "top 80%",
            toggleActions: "play none none reverse",
        }
    });
    
    gsap.from("#about .content1 h2", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#about .content1 h2",
            start: "top 90%",
            toggleActions: "play none none reverse",
        }
    });
    
    gsap.from("#about .skills i", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
            trigger: "#about .skills",
            start: "top 85%",
            toggleActions: "play none none reverse",
        }
    });
    
    // ========== SERVICES SECTION ==========
    // gsap.from("#services .card", {
    //     y: 100,
    //     opacity: 0,
    //     duration: 1,
    //     stagger: 0.3,
    //     ease: "power3.out",
    //     scrollTrigger: {
    //         trigger: "#services",
    //         start: "top 70%",
    //         toggleActions: "play none none reverse",
    //     }
    // });
    
    // ========== PROJECTS SECTION ==========
    gsap.from("#project .projects", {
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#project",
            start: "top 70%",
            toggleActions: "play none none reverse",
        }
    });
    
    gsap.from("#project .testinomials", {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#project .testinomials",
            start: "top 85%",
            toggleActions: "play none none reverse",
        }
    });
    
    gsap.from("#project .testimonial1, #project .testimonial2", {
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#project .testinomials",
            start: "top 80%",
            toggleActions: "play none none reverse",
        }
    });
    
    // ========== CONTACT SECTION ==========
    gsap.from("#contact .connect-slot", {
        x: -80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#contact",
            start: "top 75%",
            toggleActions: "play none none reverse",
        }
    });
    
    gsap.from("#contact .connect", {
        x: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#contact",
            start: "top 75%",
            toggleActions: "play none none reverse",
        }
    });
    
    // Refresh ScrollTrigger to ensure all triggers are calculated correctly
    ScrollTrigger.refresh();
    
    console.log('All ScrollTrigger animations initialized');
}