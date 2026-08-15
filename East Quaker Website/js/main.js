/* ==========================================================
   EAST QUAKER PROVIDERS
   Main JavaScript
========================================================== */

/* ==========================================================
   INITIALIZATION
========================================================== */

document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", initialize);

/* ==========================================================
   FUNCTIONS
========================================================== */

function initialize() {
    initializeRevealAnimations();
    initializePracticePopup();
    initializeRadialMenu();
    initializeJoinCarousel();
}

/* ==========================================================
   REVEAL ANIMATIONS
========================================================== */

function initializeRevealAnimations() {
    const revealElements = document.querySelectorAll(".reveal");

    if (!revealElements.length) {
        return;
    }

    const observer = new IntersectionObserver(handleRevealEntries, {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px"
    });

    revealElements.forEach((element) => {
        if (isElementInitiallyVisible(element)) {
            element.classList.add("is-visible");
            return;
        }

        observer.observe(element);
    });
}

function handleRevealEntries(entries, observer) {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) {
            return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
    });
}

function isElementInitiallyVisible(element) {
    const rect = element.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.9;
}

/* ==========================================================
   PRIVATE PRACTICE POPUP
========================================================== */

function initializePracticePopup() {
    const popup = document.getElementById("practice-popup");
    const closeButton = document.getElementById("popup-close");

    if (!popup || !closeButton) {
        return;
    }

    const storageKey = "eastQuakerPracticePopupDismissed";

    if (sessionStorage.getItem(storageKey) === "true") {
        return;
    }

    window.setTimeout(() => {
        openPopup(popup);
    }, 500);

    closeButton.addEventListener("click", () => {
        closePopup(popup, storageKey);
    });

    popup.addEventListener("click", (event) => {
        if (event.target === popup) {
            closePopup(popup, storageKey);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && popup.classList.contains("is-active")) {
            closePopup(popup, storageKey);
        }
    });
}

function openPopup(popup) {
    popup.classList.add("is-active");
    popup.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closePopup(popup, storageKey) {
    popup.classList.remove("is-active");
    popup.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    sessionStorage.setItem(storageKey, "true");
}

/* ==========================================================
   RADIAL MOBILE MENU
========================================================== */

function initializeRadialMenu() {
    const toggle = document.getElementById("radial-menu-toggle");
    const menu = document.getElementById("radial-menu");

    if (!toggle || !menu) {
        return;
    }

    const closeTargets = menu.querySelectorAll("[data-radial-close]");
    const menuLinks = menu.querySelectorAll(".radial-menu__link, .radial-menu__contact a");

    toggle.addEventListener("click", () => {
        const isOpen = menu.classList.contains("is-active");

        if (isOpen) {
            closeRadialMenu(menu, toggle);
            return;
        }

        openRadialMenu(menu, toggle);
    });

    closeTargets.forEach((target) => {
        target.addEventListener("click", () => {
            closeRadialMenu(menu, toggle);
        });
    });

    menuLinks.forEach((link) => {
        link.addEventListener("click", () => {
            closeRadialMenu(menu, toggle);
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.classList.contains("is-active")) {
            closeRadialMenu(menu, toggle);
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 980 && menu.classList.contains("is-active")) {
            closeRadialMenu(menu, toggle);
        }
    });
}

function openRadialMenu(menu, toggle) {
    menu.classList.add("is-active");
    toggle.classList.add("is-active");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close mobile navigation");
    menu.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeRadialMenu(menu, toggle) {
    menu.classList.remove("is-active");
    toggle.classList.remove("is-active");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open mobile navigation");
    menu.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

/* ==========================================================
   JOIN PAGE CAROUSEL
========================================================== */

function initializeJoinCarousel() {
    const carousel = document.querySelector(".join-carousel");

    if (!carousel) {
        return;
    }

    const slides = Array.from(
        carousel.querySelectorAll(".join-carousel__slide")
    );

    const dots = Array.from(
        carousel.querySelectorAll(".join-carousel__dot")
    );

    const previousButton = carousel.querySelector(
        ".join-carousel__button--previous"
    );

    const nextButton = carousel.querySelector(
        ".join-carousel__button--next"
    );

    if (
        slides.length === 0 ||
        dots.length !== slides.length ||
        !previousButton ||
        !nextButton
    ) {
        return;
    }

    let activeIndex = 0;

    function showSlide(nextIndex) {
        activeIndex = (nextIndex + slides.length) % slides.length;

        slides.forEach((slide, index) => {
            slide.classList.toggle("is-active", index === activeIndex);
        });

        dots.forEach((dot, index) => {
            const isActive = index === activeIndex;

            dot.classList.toggle("is-active", isActive);

            if (isActive) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });
    }

    previousButton.addEventListener("click", () => {
        showSlide(activeIndex - 1);
    });

    nextButton.addEventListener("click", () => {
        showSlide(activeIndex + 1);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
        });
    });
}