/* ==========================================================
   MODERN PORTFOLIO JAVASCRIPT
   Vanilla JS
========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================================
       1. SMOOTH SCROLL
    ====================================================== */
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    /* ======================================================
       2. LOOPING TYPING ANIMATION (Upgraded! 🔥)
    ====================================================== */
    const typingElement = document.getElementById("typing-text");
    const phrases = ["Cyber Security Student 🛡️", "Ethical Hacker in training 💻", "Constant Learner 🚀"];
    let phraseIndex = 0;
    let characterIndex = 0;

    function typeEffect() {
        if (!typingElement) return;

        if (characterIndex < phrases[phraseIndex].length) {
            typingElement.textContent += phrases[phraseIndex].charAt(characterIndex);
            characterIndex++;
            setTimeout(typeEffect, 100);
        } else {
            setTimeout(eraseEffect, 2000);
        }
    }

    function eraseEffect() {
        if (characterIndex > 0) {
            typingElement.textContent = phrases[phraseIndex].substring(0, characterIndex - 1);
            characterIndex--;
            setTimeout(eraseEffect, 50);
        } else {
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(typeEffect, 500);
        }
    }

    // Start typing effect
    typeEffect();

    /* ======================================================
       3. CONTACT FORM
    ====================================================== */
    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("✅ Message Sent Successfully via AI! 🚀");
            form.reset();
        });
    }

    /* ======================================================
       5. VISITOR COUNTER (Local Storage Magic 🔢)
    ====================================================== */
    let visits = localStorage.getItem('visitorCount');
    if (!visits) {
        visits = 1;
    } else {
        visits = parseInt(visits) + 1;
    }
    localStorage.setItem('visitorCount', visits);

    // Create and show counter badge at the footer cleanly
    const footerDiv = document.querySelector('footer div');
    if (footerDiv) {
        footerDiv.innerHTML += `<p class="text-xs text-[#FFA826] mt-2 font-mono">⚡ Profile Views: ${visits}</p>`;
    }
});

/* ==========================================================
   4. DARK MODE TOGGLE (Global Scope)
========================================================== */
function toggleTheme() {
    document.body.classList.toggle("light-theme");
}

/* ==========================================================
   OPTIONAL: Auto Highlight Active Navbar Link
========================================================== */
const sections = document.querySelectorAll("section");
const menuLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    menuLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});