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

    // === PIE: AÑO ACTUAL (antes date('Y') en PHP) ===
    const year = document.getElementById('footer-year');
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // === PIE: REDES SOCIALES (antes jcc_get_option() en PHP) ===
    // Igual que en WordPress: una red sin URL no se muestra.
    const REDES = {
        instagram: 'https://www.instagram.com/judoclubcoruna/',
        facebook: 'https://www.facebook.com/Judo-Club-Coru%C3%B1a-114301045261292/',
        twitter: ''   // sin cuenta configurada → no aparece
    };

    // Iconos en SVG (sustituyen a Font Awesome: fa-instagram, fa-facebook-f, fa-twitter)
    const ICONOS = {
        instagram: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
        facebook: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v8h4v-8h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z"/></svg>',
        twitter: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>'
    };

    const NOMBRES = { instagram: 'Instagram', facebook: 'Facebook', twitter: 'Twitter / X' };

    const footerSocial = document.getElementById('footer-social');
    if (footerSocial) {
        Object.keys(REDES).forEach(function (red) {
            const url = REDES[red];
            if (!url) return;

            const a = document.createElement('a');
            a.href = url;
            a.target = '_blank';
            a.rel = 'noopener';
            a.setAttribute('aria-label', NOMBRES[red]);
            a.innerHTML = ICONOS[red];
            footerSocial.appendChild(a);
        });
    }
});
