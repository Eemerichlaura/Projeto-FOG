async function loadComponent(id, file) {
    const response = await fetch(file);
    const data = await response.text();

    document.getElementById(id).innerHTML = data;
}

async function init() {

    // Detecta automaticamente profundidade da página
    const isSectorPage = window.location.pathname.includes("/pages/setores/");

    const navPath = isSectorPage
        ? "../../components/nav.html"
        : "components/nav.html";

    const footerPath = isSectorPage
        ? "../../components/footer.html"
        : "components/footer.html";

    await loadComponent("navbar", navPath);
    await loadComponent("footer", footerPath);

    // MENU MOBILE
    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("navLinks");

    if (toggle && navLinks) {
        toggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    // DISCORD ACCESS
    const link = document.querySelector(".discord-access");
    const screen = document.getElementById("accessScreen");
    const text = document.getElementById("accessText");

    if (link && screen && text) {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            screen.style.display = "flex";

            setTimeout(() => {
                text.innerText = "AUTORIZAÇÃO CONCEDIDA";
            }, 2000);

            setTimeout(() => {
                window.open(link.href, "_blank");

                screen.style.display = "none";
                text.innerText = "VERIFICANDO ACESSO...";
            }, 3500);
        });
    }
}

init();

const accordions = document.querySelectorAll('.accordion-header');

accordions.forEach(button => {

    button.addEventListener('click', () => {

        const content = button.nextElementSibling;
        const icon = button.querySelector('span');

        button.classList.toggle('active');

        if (content.style.maxHeight) {

            content.style.maxHeight = null;
            icon.innerText = '+';

        } else {

            content.style.maxHeight = content.scrollHeight + 'px';
            icon.innerText = '−';

        }

    });

});

/* ========================================
   ANIMAÇÃO DE SCROLL
======================================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

const hiddenElements = document.querySelectorAll(
    "section, .character-card, .accordion-item, h1, h2, p, hr"
);

// garante que observer existe antes de usar
if (typeof observer !== "undefined") {

    hiddenElements.forEach((el) => {
        el.classList.add("hidden");
        observer.observe(el);
    });

}

const introSound = document.getElementById("intro-sound");

let introPlayed = false;

function playIntroSound() {

    if (introPlayed) return;
    if (!introSound) return;

    introSound.volume = 0.2;

    const playPromise = introSound.play();

    if (playPromise !== undefined) {
        playPromise.catch(() => {});
    }

    introPlayed = true;
}

// toca no primeiro contato real do usuário
document.addEventListener("click", playIntroSound, { once: true });
document.addEventListener("keydown", playIntroSound, { once: true });


// fallback leve (caso navegador permita autoplay)
window.addEventListener("load", () => {

    setTimeout(() => {
        playIntroSound();
    }, 300);

});

window.addEventListener("DOMContentLoaded", () => {

    const introScreen = document.getElementById("intro-screen");

    if (!introScreen) return;

    // usa sessionStorage (some ao fechar o navegador)
    const hasSeenIntro = sessionStorage.getItem("oasis_intro_seen");

    // se já viu nessa sessão, remove a intro
    if (hasSeenIntro) {
        introScreen.remove();
        return;
    }

    const enterBtn = document.getElementById("enter-btn");

    if (enterBtn) {

        enterBtn.addEventListener("click", () => {

            // marca como visto na sessão atual
            sessionStorage.setItem("oasis_intro_seen", "true");

            // anima saída
            introScreen.style.opacity = "0";

            setTimeout(() => {
                introScreen.remove();
            }, 500);

            // efeito glitch opcional
            document.body.classList.add("glitch-entry");

            setTimeout(() => {
                document.body.classList.remove("glitch-entry");
            }, 1200);

        });

    }

});