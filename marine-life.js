// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// 1. Page Load par Heading aur Text ko show karna
gsap.to(".main-heading", {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out"
});

gsap.to(".intro-paragraph", {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: "power2.out",
    delay: 0.4
});

// 2. Table ko scroll karne par show karna
gsap.to(".table-wrapper", {
    scrollTrigger: {
        trigger: ".table-wrapper",
        start: "top 85%",
    },
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out"
});

// 3. Table ki rows ko ek ek karke show karna
gsap.from(".table-row", {
    scrollTrigger: {
        trigger: ".table-wrapper",
        start: "top 80%",
    },
    y: 20,
    opacity: 1,
    duration: 0.6,
    stagger: 0.15,
    ease: "power2.out",
    delay: 0.3
});
