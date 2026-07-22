// =============================
// Navbar Scroll Effect
// =============================

window.addEventListener("scroll", function () {

    const navbar = document.getElementById("navbar");

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

// =============================
// Smooth Scroll for Navbar Links
// =============================

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {

    link.addEventListener('click', function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {

            target.scrollIntoView({

                behavior: 'smooth'

            });

        }

    });

});

// =============================
// Hero Button Scroll
// =============================

const heroButton = document.querySelector(".btn");

if (heroButton) {

    heroButton.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector("#services").scrollIntoView({

            behavior: "smooth"

        });

    });

}

// =============================
// Simple Reveal Animation
// =============================

const revealElements = document.querySelectorAll(
    ".service-card, .about-image, .about-content, .stat-box, form"
);

function revealOnScroll() {

    const trigger = window.innerHeight - 100;

    revealElements.forEach((element) => {

        const top = element.getBoundingClientRect().top;

        if (top < trigger) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach((element) => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();
// Contact Form

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

alert("✅ Thank You! Your message has been sent successfully.");

form.reset();

});

}