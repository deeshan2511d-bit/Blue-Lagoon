// GSAP aur ScrollTrigger initialize karein
gsap.registerPlugin(ScrollTrigger);

// 1. Saari .say-hi lines ko target karein
const lines = document.querySelectorAll('.say-hi');

// 2. Har line ke text ko words mein split karein
lines.forEach(line => {
    const text = line.innerText;
    const words = text.split(" ");
    line.innerHTML = ""; // Purana text clear karein

    words.forEach(word => {
        if (word.trim() !== "") {
            const span = document.createElement("span");
            span.className = "reveal-word"; // CSS wali class de di
            span.innerText = word + "\u00A0"; // Space ke sath add kiya
            line.appendChild(span);
        }
    });
});

// 3. ScrollTrigger Timeline Banayein
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: "#text-pin-wrapper", // Is div par aate hi animation start hogi
        start: "top top", // Jab div ka top, screen ke top par touch kare
        end: "+=150%", // Scroll karne ki duration (150% lamba scroll)
        pin: true, // Screen ko yahan ROK (Pin) dega
        scrub: 1, // IMPORTANT: Jaise jaise scroll karoge, animation waise chale gi
    }
});

// 4. Animate karein
tl.to(".reveal-word", {
    opacity: 1, // Fade in
    y: 0, // Apni original position par aana
    stagger: 0.1, // Ek word ke aane ke baad dusra thodi der baad aayega
    ease: "none" // Scrubbing ke liye 'none' best rehta hai
});