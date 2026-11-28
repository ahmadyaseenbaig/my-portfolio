
/* =================================
   AHMAD BAIG PORTFOLIO
   Interactive Animations
================================= */


/* 1. SCROLL REVEAL ANIMATION */

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
).forEach((element) => {

    observer.observe(element);

});


/* 2. AUTOMATIC TYPING ANIMATION */

const typingElement = document.querySelector(".typing-text");

const words = [
    "Technology",
    "Software Development",
    "Artificial Intelligence",
    "Embedded Systems",
    "Robotics"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1400;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

if (typingElement) {

    typeEffect();

}


/* 3. NAVBAR SCROLL EFFECT */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.height = "70px";

    } else {

        navbar.style.height = "80px";

    }

});
