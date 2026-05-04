// ==========================================
// PAGE LOADER LOGIC
// ==========================================
// window.addEventListener('load', () => {
//     const loader = document.getElementById('pageLoader');
//     if (loader) {
//         // Half second ka delay diya hai taake smooth effect aaye
//         setTimeout(() => {
//             loader.classList.add('fade-out');

//             // Fade out hone ke baad element ko display none kar do taake peeche click issues na hon
//             setTimeout(() => {
//                 loader.style.display = 'none';
//             }, 800); // Yeh CSS transition time (0.8s) se match karta hai
//         }, 500);
//     }
// });

// ==========================================
// 1. HERO SLIDER LOGIC (WHEEL & CLICK)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const aqSlides = document.querySelectorAll('.aq-hero-slide');
    const aqDots = document.querySelectorAll('.aq-hero-dot');
    let aqCurrentIndex = 0;
    let aqIsAnimating = false;

    // Initial setup for the first slide
    if (aqSlides.length > 0) {
        gsap.set(aqSlides[0].querySelector('.aq-hero-bg-text'), { y: 0, opacity: 1 });
        gsap.set(aqSlides[0].querySelector('.aq-hero-image'), { scale: 1, y: 0, opacity: 1 });
        gsap.set(aqSlides[0].querySelector('.aq-hero-subtitle'), { y: 0, opacity: 1 });
    }

    // Main Global Function (Taki HTML onclick isko call kar sake)
    window.aqChangeSlide = function(index) {
        if (index === aqCurrentIndex || aqIsAnimating) return;
        aqIsAnimating = true;

        const currentSlide = aqSlides[aqCurrentIndex];
        const nextSlide = aqSlides[index];

        // Update Dots UI
        aqDots[aqCurrentIndex].classList.remove('aq-hero-dot-active');
        aqDots[index].classList.add('aq-hero-dot-active');

        // --- ANIMATE CURRENT SLIDE OUT ---
        const tlOut = gsap.timeline();
        tlOut.to(currentSlide.querySelector('.aq-hero-image'), {
                scale: 0.8,
                opacity: 0,
                y: -50,
                duration: 0.6,
                ease: "power2.in"
            }, 0)
            .to(currentSlide.querySelector('.aq-hero-bg-text'), {
                y: -30,
                opacity: 0,
                duration: 0.6,
                ease: "power2.in"
            }, 0.1)
            .to(currentSlide.querySelector('.aq-hero-subtitle'), {
                y: -20,
                opacity: 0,
                duration: 0.4,
                ease: "power2.in",
                onComplete: () => { currentSlide.classList.remove('aq-hero-slide-active'); }
            }, 0.2);

        // --- ANIMATE NEXT SLIDE IN ---
        nextSlide.classList.add('aq-hero-slide-active');

        // Set initial state before animation
        gsap.set(nextSlide.querySelector('.aq-hero-image'), { scale: 1.2, opacity: 0, y: 50 });
        gsap.set(nextSlide.querySelector('.aq-hero-bg-text'), { y: 30, opacity: 0 });
        gsap.set(nextSlide.querySelector('.aq-hero-subtitle'), { y: 20, opacity: 0 });

        const tlIn = gsap.timeline({ delay: 0.5, onComplete: () => aqIsAnimating = false });
        tlIn.to(nextSlide.querySelector('.aq-hero-bg-text'), {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "back.out(1.5)"
            }, 0)
            .to(nextSlide.querySelector('.aq-hero-image'), {
                scale: 1,
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "power3.out"
            }, 0.2)
            .to(nextSlide.querySelector('.aq-hero-subtitle'), {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out"
            }, 0.4);

        aqCurrentIndex = index;
    };

    // Add Mouse Wheel support for slider
    const sliderContainer = document.querySelector('.hero-section');
    if (sliderContainer) {
        sliderContainer.addEventListener('wheel', (e) => {
            // Agar window scroll ho chuki hai (Hero section se neeche), toh normal scroll allow karein
            if (window.scrollY > 10) return;

            if (aqIsAnimating) {
                e.preventDefault();
                return;
            }

            if (e.deltaY > 0) {
                // Scroll down
                if (aqCurrentIndex < aqSlides.length - 1) {
                    e.preventDefault();
                    window.aqChangeSlide(aqCurrentIndex + 1);
                } else {
                    // Smooth scroll karwao Feature Section pe jab aakhri slide ho
                    e.preventDefault();
                    document.querySelector('.stack-section').scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                // Scroll up
                if (aqCurrentIndex > 0) {
                    e.preventDefault();
                    window.aqChangeSlide(aqCurrentIndex - 1);
                }
            }
        }, { passive: false });
    }
});

// ==========================================
// 2. SCROLLTRIGGER ANIMATIONS FOR NEW SECTIONS
// ==========================================

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Fade Up Elements Animation
gsap.utils.toArray('.gs-fade-up').forEach(elem => {
    gsap.from(elem, {
        scrollTrigger: {
            trigger: elem,
            start: "top 85%"
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out"
    });
});

// Fade Right Elements Animation
gsap.utils.toArray('.gs-fade-right').forEach(elem => {
    gsap.from(elem, {
        scrollTrigger: {
            trigger: elem,
            start: "top 85%"
        },
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: "power2.out"
    });
});

// Fade Left Elements Animation
gsap.utils.toArray('.gs-fade-left').forEach(elem => {
    gsap.from(elem, {
        scrollTrigger: {
            trigger: elem,
            start: "top 85%"
        },
        opacity: 0,
        x: 50,
        duration: 0.8,
        ease: "power2.out"
    });
});

// ==========================================
// FULL PAGE SCROLL FOR STACK SECTIONS
// ==========================================
let isSectionScrolling = false;
const stackSections = document.querySelectorAll('.stack-section');

window.addEventListener('wheel', (e) => {
    // Agar hum top par hain (Hero Slider pe), toh tumhara purana logic chalne do
    if (window.scrollY < 10) return;

    // Agar hum stack sections mein hain toh default scroll rok do (sirf tab jab humara flag false ho)
    if (isSectionScrolling) {
        e.preventDefault();
        return;
    }

    // Pata lagao ke screen par abhi kon sa section hai
    let currentIndex = -1;
    stackSections.forEach((sec, index) => {
        const rect = sec.getBoundingClientRect();
        // Agar section viewport ke middle ke aas pass hai
        if (rect.top > -window.innerHeight / 2 && rect.top < window.innerHeight / 2) {
            currentIndex = index;
        }
    });

    // Agar hum kisi stack section ke andar hain
    if (currentIndex !== -1) {
        if (e.deltaY > 0) {
            // SCROLL DOWN (Neeche ja rahe hain)
            if (currentIndex < stackSections.length - 1) {
                e.preventDefault();
                snapToSection(currentIndex + 1);
            }
        } else {
            // SCROLL UP (Oopar ja rahe hain)
            if (currentIndex > 0) {
                e.preventDefault();
                snapToSection(currentIndex - 1);
            } else if (currentIndex === 0) {
                // Agar pehle section par hain aur upar scroll karein, toh wapas Hero pe le jao
                e.preventDefault();
                isSectionScrolling = true;
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setTimeout(() => isSectionScrolling = false, 1000);
            }
        }
    }
}, { passive: false });

// Section change karne ka function
function snapToSection(index) {
    isSectionScrolling = true;

    // Smooth scroll karke naye section par jao
    stackSections[index].scrollIntoView({ behavior: 'smooth' });

    // 800ms ka cooldown time taake ek scroll pe multiple sections skip na hon
    // (Aap is time ko apne hisaab se adjust kar sakte ho)
    setTimeout(() => {
        isSectionScrolling = false;
    }, 800);
}