document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("learnBtn");
    const form = document.getElementById("contactForm");
    const message = document.getElementById("message");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll(".section");
    const scrollBtn = document.getElementById("scrollTopBtn");

    // Smooth scroll for Learn More
    button.addEventListener("click", () => {
        document.getElementById("features").scrollIntoView({ behavior: "smooth" });
        button.textContent = "Explore Below!";
    });

    // Form submit
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        message.textContent = "Message sent successfully!";
        form.reset();
        setTimeout(() => { message.textContent = ""; }, 3000);
    });

    // Active nav link
    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            navLinks.forEach(item => item.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // Fade-in sections on scroll
    function revealSections() {
        sections.forEach(section => {
            const top = section.getBoundingClientRect().top;
            if (top < window.innerHeight - 100) {
                section.classList.add("visible");
            }
        });
    }

    window.addEventListener("scroll", revealSections);
    revealSections();

    // Scroll-to-top button
    window.addEventListener("scroll", () => {
        scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});