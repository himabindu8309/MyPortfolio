
// MOBILE NAVIGATION

// ==========================================
// EMAILJS CONFIGURATION
// ==========================================

const EMAILJS_PUBLIC_KEY = "WNEwyRzYJYyYf5yfr";
const EMAILJS_SERVICE_ID = "service_bg8mlar";
const EMAILJS_TEMPLATE_ID = "template_5kta376";

// Initialize EmailJS
if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });
}


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuIcon = document.getElementById("menuIcon");
const navbar = document.getElementById("navbar");

function toggleMenu() {
    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuIcon.setAttribute("aria-expanded", isOpen);
    menuIcon.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
}

menuIcon.addEventListener("click", toggleMenu);

menuIcon.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMenu();
    }
});

// Close menu after clicking a navigation link
document.querySelectorAll(".navbar a").forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
        menuIcon.setAttribute("aria-expanded", "false");
        menuIcon.innerHTML = '<i class="fas fa-bars"></i>';
    });
});


// ==========================================
// ACTIVE NAVIGATION LINK
// ==========================================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

function updateActiveLink() {
    let currentSection = "home";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);


// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        function (entries, observerInstance) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observerInstance.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {
        observer.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });
}


// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ==========================================
// EMAILJS CONTACT FORM
// ==========================================

const contactForm = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");
const sendBtnText = document.getElementById("sendBtnText");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Check EmailJS library
    if (typeof emailjs === "undefined") {
        formStatus.textContent =
            "Email service could not be loaded. Please try again.";
        formStatus.className = "form-status error";
        return;
    }

    // Disable button while sending
    sendBtn.disabled = true;
    sendBtnText.textContent = "Sending...";

    formStatus.textContent = "";
    formStatus.className = "form-status";

    try {

        // Send form details through EmailJS
        await emailjs.sendForm(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            contactForm
        );

        // Success message
        formStatus.textContent =
            "Message sent successfully! Thank you for contacting me.";

        formStatus.className = "form-status success";

        // Clear the form
        contactForm.reset();

    } catch (error) {

        console.error("EmailJS Error:", error);

        formStatus.textContent =
            "Message could not be sent. Please try again later.";

        formStatus.className = "form-status error";

    } finally {

        // Enable button again
        sendBtn.disabled = false;
        sendBtnText.textContent = "Send Message";

    }

});
