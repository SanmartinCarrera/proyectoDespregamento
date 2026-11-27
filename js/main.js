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

    // === PIE: REDES Y CONTACTO (antes jcc_get_option() en PHP) ===
    // Igual que en WordPress: un botón con la url vacía no se muestra.
    const TELEFONO = '34981290739';   // con prefijo de país, sin + ni espacios

    const BOTONES = [
        {
            id: 'instagram',
            nombre: 'Instagram',
            url: 'https://www.instagram.com/judoclubcoruna/',
            icono: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>'
        },
        {
            id: 'facebook',
            nombre: 'Facebook',
            url: 'https://www.facebook.com/Judo-Club-Coru%C3%B1a-114301045261292/',
            icono: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v8h4v-8h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z"/></svg>'
        },
        {
            id: 'twitter',
            nombre: 'Twitter / X',
            url: 'https://x.com/',   // PENDIENTE: poner la cuenta del club, p. ej. https://x.com/judoclubcoruna
            icono: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z"/></svg>'
        },
        {
            id: 'whatsapp',
            nombre: 'Escribir por WhatsApp',
            url: 'https://wa.me/' + TELEFONO,
            icono: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.7.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z"/></svg>'
        },
        {
            id: 'llamar',
            nombre: 'Llamar al 981 29 07 39',
            url: 'tel:+' + TELEFONO,
            mismaPestana: true,   // tel: abre la app de llamadas, no una web
            icono: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>'
        }
    ];

    // Se rellenan todos los contenedores con data-redes (pie y contacto).
    // El valor del atributo es la clase extra de cada enlace, p. ej. "social-link".
    document.querySelectorAll('[data-redes]').forEach(function (contenedor) {
        const claseExtra = contenedor.dataset.redes;

        BOTONES.forEach(function (boton) {
            if (!boton.url) return;

            const a = document.createElement('a');
            a.href = boton.url;
            a.className = ('social-' + boton.id + ' ' + claseExtra).trim();
            a.setAttribute('aria-label', boton.nombre);
            a.title = boton.nombre;
            if (!boton.mismaPestana) {
                a.target = '_blank';
                a.rel = 'noopener';
            }
            a.innerHTML = boton.icono;   // SVG fijo definido arriba, no datos externos
            contenedor.appendChild(a);
        });
    });
});
