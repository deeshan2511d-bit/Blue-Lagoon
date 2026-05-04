document.addEventListener("DOMContentLoaded", (event) => {
    // Register GSAP ScrollTrigger if you include it, 
    // otherwise a simple IntersectionObserver or direct animation works perfectly for footers.
    
    // Create a timeline
    const footerTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // 1. Animate Columns sliding up
    footerTl.from(".pl-col", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15
    });

    // 2. Animate Giant Text Scaling and fading in
    footerTl.from(".pl-giant-title", {
        y: 100,
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: "expo.out"
    }, "-=0.8"); // Starts slightly before column animation finishes
});