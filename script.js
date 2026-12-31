// ===================================
// 1. TYPING ANIMATION
// ===================================

const typingElement = document.getElementById("typing");

const roles = [
    "BCA Student",
    "Web Developer",
    "Programmer",
    "Tech Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typingAnimation() {

    const currentRole = roles[roleIndex];

    typingElement.textContent = currentRole.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typingAnimation, 1200);
            return;
        }

    } else {
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typingAnimation, deleting ? 60 : 110);
}

typingAnimation();


// ===================================
// 2. MOBILE NAVIGATION MENU
// ===================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });

});


// ===================================
// 3. DARK / LIGHT THEME
// ===================================

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight =
        document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "🌙" : "☀️";

});


// ===================================
// 4. SCROLL REVEAL ANIMATION
// ===================================

const sections = document.querySelectorAll(".section");

sections.forEach(section => {
    section.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


// ===================================
// 5. CONTACT FORM VALIDATION
// ===================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        formStatus.textContent = "Please fill in all fields.";
        formStatus.style.color = "#ef4444";

        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent = "Please enter a valid email address.";
        formStatus.style.color = "#ef4444";

        return;
    }

    formStatus.textContent =
        "Your information passed validation! Form submission is not connected yet.";

    formStatus.style.color = "#22c55e";

    contactForm.reset();

});