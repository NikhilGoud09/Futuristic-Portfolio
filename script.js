const skillsSection = document.querySelector("#skills");

window.addEventListener("scroll", () => {
    const sectionTop = skillsSection.offsetTop;
    const scrollPosition = window.scrollY + window.innerHeight;

    if (scrollPosition > sectionTop) {
        skillsSection.classList.add("show");
    }
});

const projectCards = document.querySelectorAll(".project-card");

window.addEventListener("scroll", () => {
    projectCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (cardTop < screenHeight - 100) {
            card.classList.add("show-card");
        }
    });
});  
// Typing Effect
const textArray = ["Full Stack Developer", "AI Enthusiast", "Java Developer"];
const typingElement = document.getElementById("typing");

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentText = textArray[textIndex];
    
    if (!isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex++);
        
        if (charIndex > currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1000);
            return;
        }
    } else {
        typingElement.textContent = currentText.substring(0, charIndex--);
        
        if (charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textArray.length;
        }
    }
    
    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();
particlesJS("particles-js", {
  particles: {
    number: {
      value: 80
    },
    color: {
      value: "#00f7ff"
    },
    shape: {
      type: "circle"
    },
    opacity: {
      value: 0.5
    },
    size: {
      value: 3
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#00f7ff",
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 3
    }
  },

  interactivity: {
    events: {
      onhover: {
        enable: true,
        mode: "repulse"
      },
      onclick: {
        enable: true,
        mode: "push"
      }
    }
  },

  retina_detect: true
});
// Scroll Animation
const faders = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
    faders.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight - 100;

        if (sectionTop < triggerPoint) {
            section.classList.add("show");
        }
    });
});
// Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        toggleBtn.textContent = "☀";
    } else {
        toggleBtn.textContent = "🌙";
    }
});
// Hamburger Menu
document.addEventListener("DOMContentLoaded", function () {

    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector("nav ul");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }

});
// ===== EFFECT 3D EFFECT =====

const ultraCards = document.querySelectorAll(".project-card");

ultraCards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.05)
        `;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });

});
// =====================
// EMAILJS CONTACT FORM
// =====================

document.addEventListener("DOMContentLoaded", function () {

    console.log("DOM Loaded");

    emailjs.init("Adub3ubanc59pCuKl"); // keep your real key

    const contactForm = document.getElementById("contact-form");

    if (!contactForm) {
        console.log("Contact form not found ❌");
        return;
    }

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        console.log("Form Submitted");

        emailjs.sendForm(
            "service_yu5t2uj",
            "template_vei3si4",
            this
        )
        .then(function () {
            alert("Message Sent Successfully 🚀");
            contactForm.reset();
        })
        .catch(function (error) {
            alert("Failed to send message ❌");
            console.log(error);
        });
    });

});
// ============================
// Style  profile
// ============================

const profile = document.querySelector(".profile-img");

if (profile) {

    profile.addEventListener("mousemove", (e) => {
        const rect = profile.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        profile.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    profile.addEventListener("mouseleave", () => {
        profile.style.transform =
            "rotateX(0deg) rotateY(0deg) scale(1)";
    });

}
// ===== Hide Loader After Page Fully Loads =====
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");
    loader.classList.add("hidden");
});