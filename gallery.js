const slider = document.getElementById('gallery-slider');
const progressVal = document.getElementById('progress-val');
const dynamicTitle = document.getElementById('dynamic-title');

let activeCategoryIndex = 1; // 1, 2, or 3
let isAnimating = false;

// Init initial state animation
gsap.from("#cat-1 .bento-item", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.out",
    delay: 0.2
});

slider.addEventListener('input', (e) => {
    const val = e.target.value;
    progressVal.innerText = `${val}%`;

    // Update CSS variable for the custom track fill color
    e.target.style.setProperty('--progress', `${val}%`);

    // Determine Target Category based on percentage rules
    let targetCategoryIndex;
    if (val <= 30) {
        targetCategoryIndex = 1;
    } else if (val <= 60) {
        targetCategoryIndex = 2;
    } else {
        targetCategoryIndex = 3;
    }

    // Trigger change only if the category boundaries are crossed
    if (targetCategoryIndex !== activeCategoryIndex && !isAnimating) {
        switchCategory(activeCategoryIndex, targetCategoryIndex);
        activeCategoryIndex = targetCategoryIndex;
    }
});

function switchCategory(oldIdx, newIdx) {
    isAnimating = true;
    const oldGrid = document.getElementById(`cat-${oldIdx}`);
    const newGrid = document.getElementById(`cat-${newIdx}`);
    const newTitleText = newGrid.getAttribute('data-title');

    // 1. Animate Title Out & In
    gsap.to(dynamicTitle, {
        y: -30,
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
            dynamicTitle.innerText = newTitleText;
            gsap.fromTo(dynamicTitle, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" });
        }
    });

    // 2. Animate Grid Out & In
    gsap.to(oldGrid.children, {
        y: -20,
        opacity: 0,
        duration: 0.3,
        stagger: 0.05,
        onComplete: () => {
            oldGrid.classList.remove('active');
            newGrid.classList.add('active');

            // Set starting state for new grid items
            gsap.set(newGrid.children, { y: 40, opacity: 0 });

            // Animate new grid in
            gsap.to(newGrid.children, {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.1,
                ease: "power3.out",
                onComplete: () => { isAnimating = false; }
            });
        }
    });

    const slider = document.getElementById('gallery-slider');
    const progressVal = document.getElementById('progress-val');

    slider.addEventListener('input', (e) => {
        const val = e.target.value;
        progressVal.innerText = `${val}%`;

        // NAYA LOGIC: CSS variables ko seedha input element par set karein
        e.target.style.setProperty('--progress', `${val}%`);
        // Val * 3.6 ya 4 se multiply karein (rotation speed ke liye)
        e.target.style.setProperty('--rotation', `${val * 3.6}deg`);

        // Determine Target Category based on percentage rules
        let targetCategoryIndex;
        if (val <= 30) {
            targetCategoryIndex = 1;
        } else if (val <= 60) {
            targetCategoryIndex = 2;
        } else {
            targetCategoryIndex = 3;
        }

        // Trigger change only if the category boundaries are crossed
        // Ensure activeCategoryIndex and switchCategory function are defined elsewhere in your code
        if (targetCategoryIndex !== activeCategoryIndex && !isAnimating) {
            switchCategory(activeCategoryIndex, targetCategoryIndex);
            activeCategoryIndex = targetCategoryIndex;
        }
    });
}