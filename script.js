document.addEventListener("DOMContentLoaded", () => {
    // 1. Sticky Navbar Positional Shift
    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // 2. Cinematic Scroll Reveal (Intersection Observer)
    const revealElements = document.querySelectorAll(".reveal");
    const trackProgress = document.getElementById("track-progress");
    const trackSteps = document.querySelectorAll(".step-item");

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");

                // Specific logic for animating the process track line
                if (entry.target.classList.contains("process-track") || entry.target.closest("#process")) {
                    setTimeout(() => {
                        if(trackProgress) trackProgress.style.width = "100%";
                        trackSteps.forEach((step, index) => {
                            setTimeout(() => {
                                step.classList.add("active");
                            }, index * 300); // Sequence the red glowing dots
                        });
                    }, 400);
                }

                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    // Add process section to observer to trigger track line
    const processSection = document.getElementById("process");
    if(processSection) revealOnScroll.observe(processSection);

    // 3. Subtle Hero Parallax Effect
    const heroBg = document.getElementById("hero-bg");

    window.addEventListener("scroll", () => {
        let scrollValue = window.scrollY;
        // Move background image slowly down as user scrolls
        if (scrollValue < window.innerHeight && heroBg) {
            heroBg.style.transform = `translateY(${scrollValue * 0.3}px) scale(1.05)`;
        }
    });
});