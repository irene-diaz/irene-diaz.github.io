/* ========================================
   MENÚ MÓVIL
======================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    menuToggle.classList.toggle("active");
    navLinks.classList.toggle("active");

});


/* ========================================
   CERRAR MENÚ AL PULSAR UN ENLACE
======================================== */

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((item) => {

    item.addEventListener("click", () => {

        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");

    });

});


/* ========================================
   ANIMACIONES AL HACER SCROLL
======================================== */

const animatedElements = document.querySelectorAll(
    ".section-label, .section h2, .about-text, " +
    ".project, .mini-project, " +
    ".daw-projects, .daw-project-featured, .daw-mini-project, " +
    ".skill, .education-item, .contact"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


animatedElements.forEach((element) => {

    element.classList.add("hidden");

    observer.observe(element);

});


/* ========================================
   FALLBACK DE IMÁGENES DE PROYECTO
   ======================================== */

const projectImages = document.querySelectorAll("[data-project-image]");

projectImages.forEach((image) => {

    const placeholder = image.closest(
        ".project-placeholder, .daw-project-placeholder"
    );

    if (!placeholder) {
        return;
    }

    const showImage = () => {
        image.hidden = false;
        placeholder.classList.add("has-image");
    };

    const hideImage = () => {
        image.hidden = true;
        placeholder.classList.remove("has-image");
    };

    image.addEventListener("load", showImage);
    image.addEventListener("error", hideImage);

    // La imagen puede haberse cargado antes de ejecutar este script.
    if (image.complete) {
        if (image.naturalWidth > 0) {
            showImage();
        } else {
            hideImage();
        }
    }

});


/* ========================================
   AÑO AUTOMÁTICO DEL FOOTER
======================================== */

const footerYear = document.querySelector(".footer p");

if (footerYear) {

    footerYear.textContent =
        `© ${new Date().getFullYear()} Irene Díaz`;

}

/* ========================================
   CAMBIO DE IDIOMA
======================================== */

const languageToggle = document.querySelector("#language-toggle");

if (languageToggle) {

    languageToggle.addEventListener("click", () => {

        const select = document.querySelector(
            ".gtranslate_wrapper select"
        );

        if (!select) {
            console.log("No se encontró el selector de GTranslate.");
            return;
        }

        const currentLanguage = select.value;

        const newLanguage =
            currentLanguage === "es|en"
                ? "es|es"
                : "es|en";

        console.log("Cambiando de", currentLanguage, "a", newLanguage);

        select.value = newLanguage;

        select.dispatchEvent(
            new Event("change", {
                bubbles: true
            })
        );

        languageToggle.textContent =
            newLanguage === "es|en"
                ? "EN"
                : "ES";

        languageToggle.setAttribute(
            "data-tooltip",
            newLanguage === "es|en"
                ? "Cambiar a español"
                : "Cambiar a inglés"
        );

    });

}

/* ========================================
   CAMBIO DE TEMA
======================================== */

const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        themeToggle.classList.add("changing");

        document.documentElement.classList.toggle("light-theme");

        const isLight =
            document.documentElement.classList.contains("light-theme");

        themeToggle.innerHTML = isLight
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';

        themeToggle.setAttribute(
            "data-tooltip",
            isLight
                ? "Cambiar a modo oscuro"
                : "Cambiar a modo claro"
        );

        setTimeout(() => {
            themeToggle.classList.remove("changing");
        }, 350);

    });

}


/* ========================================
   CARRUSEL DE PROYECTO
   ======================================== */

document.querySelectorAll(".project-carousel").forEach((carousel) => {

    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const dots = [...carousel.querySelectorAll(".carousel-dot")];

    if (slides.length === 0) {
        return;
    }

    let index = 0;

    const show = (i) => {
        index = (i + slides.length) % slides.length;

        slides.forEach((slide, k) => {
            slide.classList.toggle("is-active", k === index);
        });

        dots.forEach((dot, k) => {
            dot.classList.toggle("is-active", k === index);
        });
    };

    carousel.querySelector(".carousel-prev")
        ?.addEventListener("click", () => show(index - 1));

    carousel.querySelector(".carousel-next")
        ?.addEventListener("click", () => show(index + 1));

    dots.forEach((dot, k) => {
        dot.addEventListener("click", () => show(k));
    });

});