/* Animação de entrada */

const elements = document.querySelectorAll(
    ".hero, .about, .skills, .projects, .education, .contact"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.15
});

elements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});


/* Menu ativo */

const sections = document.querySelectorAll("main section");
const menuLinks = document.querySelectorAll(".nav-menu a");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            menuLinks.forEach((link) => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${currentId}`) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    threshold: 0.4
});

sections.forEach((section) => {
    sectionObserver.observe(section);
});


/* Cabeçalho */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (header) {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

});


/* Fundo geométrico */

const shapes = document.querySelectorAll(".shape");

window.addEventListener("scroll", () => {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const scroll = window.scrollY;

    shapes.forEach((shape, index) => {
        const movement = scroll * (0.08 + index * 0.03);
        shape.style.translate = `0 ${movement}px`;
    });

});