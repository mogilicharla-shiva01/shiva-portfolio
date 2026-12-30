
// =================================
// 1. MOBILE NAVIGATION MENU
// =================================

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });
}


// =================================
// 2. ANIMATED PROFESSIONAL TITLES
// =================================

// Typing Animation
const roles = [
    "Python Full Stack Developer",
    "Machine Learning Engineer",
    "Data Analyst",
    "AI & Data Science Enthusiast"
];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    typingText.textContent = currentRole.substring(0, charIndex);

    if (!isDeleting && charIndex < currentRole.length) {
        charIndex++;
        setTimeout(typeEffect, 80);
    } 
    else if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
    } 
    else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 40);
    } 
    else {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 300);
    }
}

if (typingText) {
    typeEffect();
}
// =========================================
// CONTACT FORM FUNCTIONALITY
// =========================================

const portfolioContactForm =
    document.getElementById("contact-form");

if (portfolioContactForm) {

    portfolioContactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            // Collect form values

            const name =
                document.getElementById("contact-name").value.trim();

            const email =
                document.getElementById("contact-email").value.trim();

            const subject =
                document.getElementById("contact-subject").value.trim();

            const message =
                document.getElementById("contact-message").value.trim();


            // Status message

            const status =
                document.getElementById("form-status");


            // Validate form

            if (!name || !email || !subject || !message) {

                status.textContent =
                    "Please fill in all the fields.";

                status.style.color = "#ef4444";

                return;
            }


            // Prepare email content

            const emailBody =
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Message:\n${message}`;


            // Create email link

            const mailtoLink =
                "mailto:mogilicharlashiva@gmail.com" +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(emailBody);


            // Open default email application

            status.textContent =
                "Please send your message using your email application.";

            status.style.color = "#38bdf8";

            window.location.href = mailtoLink;

        }
    );

}
// =========================================
// AUTOMATIC COPYRIGHT YEAR
// =========================================

const footerYear = document.getElementById("footer-year");

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}