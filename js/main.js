/* ===================================
   JUDO CLUB CORUÑA - JAVASCRIPT
   Cabecera: adaptado de webJCC/judo-club-theme/assets/js/main.js
   =================================== */

document.addEventListener('DOMContentLoaded', function () {

    const header = document.getElementById('header');
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelectorAll('.nav-link');

    // === MENÚ MÓVIL ===
    function setMenu(abierto) {
        nav.classList.toggle('active', abierto);
        navToggle.classList.toggle('active', abierto);   // el CSS convierte ☰ en ✕
        navToggle.setAttribute('aria-expanded', String(abierto));
        navToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    }

    if (navToggle && nav) {
        navToggle.addEventListener('click', function () {
            setMenu(!nav.classList.contains('active'));
        });

        // Cerrar el menú al pulsar un enlace
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                setMenu(false);
            });
        });

        // Cerrar con la tecla Escape (añadido)
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && nav.classList.contains('active')) {
                setMenu(false);
                navToggle.focus();
            }
        });
    }

    // === HEADER AL HACER SCROLL ===
    function updateHeader() {
        header.classList.toggle('scrolled', window.scrollY > 100);
    }

    // === ENLACE ACTIVO SEGÚN LA SECCIÓN VISIBLE ===
    const sections = document.querySelectorAll('section[id]');

    function highlightNav() {
        const scrollY = window.scrollY;

        sections.forEach(function (section) {
            const sectionTop = section.offsetTop - 200;
            const sectionBottom = sectionTop + section.offsetHeight;
            const link = document.querySelector('.nav-link[href="#' + section.id + '"]');

            if (link) {
                const visible = scrollY >= sectionTop && scrollY < sectionBottom;
                link.classList.toggle('active', visible);
            }
        });
    }

    // Un solo listener para las dos funciones de scroll
    window.addEventListener('scroll', function () {
        updateHeader();
        highlightNav();
    }, { passive: true });

    // Estado correcto si la página se abre ya desplazada (p. ej. con #horarios)
    updateHeader();
    highlightNav();

    // El desplazamiento suave con hueco para la cabecera fija lo hace el CSS
    // (scroll-behavior + scroll-padding-top), así funciona también sin JS.
});
