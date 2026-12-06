const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
const menuLinks = document.querySelectorAll(".menu a");

// Mobile navigation
menuBtn.addEventListener("click", function () {
    menu.classList.toggle("show");

    menuBtn.textContent = menu.classList.contains("show") ? "✕" : "☰";
});

// Close mobile menu after clicking a link
menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        menu.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});

// Scroll reveal animation
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});

// Active navbar link
const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function () {
    let currentSection = "";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    menuLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});

// Back to top button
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
// Contact form popup
const contactForm = document.querySelector(".contact-form");
const successPopup = document.getElementById("successPopup");
const closePopup = document.getElementById("closePopup");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    const formData = new FormData(contactForm);

    fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: {
            "Accept": "application/json"
        }
    })
    .then(function (response) {
        if (response.ok) {
            successPopup.classList.add("active");
            contactForm.reset();
        } else {
            alert("Message could not be sent. Please try again.");
        }
    })
    .catch(function () {
        alert("Something went wrong. Please try again.");
    });
});

// Close popup
closePopup.addEventListener("click", function () {
    successPopup.classList.remove("active");
});

// Close popup by clicking outside
successPopup.addEventListener("click", function (event) {
    if (event.target === successPopup) {
        successPopup.classList.remove("active");
    }
});