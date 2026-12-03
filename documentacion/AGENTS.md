# AGENTS.md — Judo Club Coruña (proyectoDespregamento)

Notas para retomar el trabajo (persona o agente de IA). Última actualización: 28/11/2026.

## Qué es

Web estática del **Judo Club Coruña** para el trabajo de **Despliegue (DAW 2º) – Unidad 1: control de versiones con Git**.
El diseño y el contenido se adaptan del tema WordPress de referencia en
`C:\Users\alex\Desktop\webJCC\judo-club-theme` (front-page.php, header.php, footer.php, assets/js/main.js, css/style.css).

## Reglas del proyecto

- **Solo HTML, CSS y JS.** Nada de PHP: cualquier función PHP de la referencia se rehace en JS o como HTML estático.
- **Los commits los hace el alumno.** No hacer `commit` ni `push` sin que lo pida explícitamente.
- Textos de la web y del código en español.
- Estilo visual = el de la web de referencia (rojo `#c8102e`, azul marino `#1a1a2e`, Montserrat + Open Sans). No inventar paletas nuevas.

## Estructura

| Archivo | Contenido |
|---|---|
| `index.html` | Cabecera fija con logo y menú · hero (`img/portada.jpg`) · Actividades (7 tarjetas) · Horarios (`#tabla-horarios`) · Sobre nosotros · Contacto (datos + mapa de Google) · Pie |
| `estilos.css` | Copia adaptada de `webJCC/css/style.css` + bloque final «ADAPTACIÓN AL HTML ACTUAL» |
| `js/main.js` | Menú móvil (Escape cierra), cabecera `.scrolled`, enlace activo según sección, año del pie, botones sociales generados en cada `[data-redes]` desde el array `BOTONES` |
| `img/` | Fotos de actividades, portada, logo y gimnasio (copiadas de la referencia) |

Disciplinas: judo, jiu-jitsu, karate, aikido, iaido, taichi, pilates. Cada una tiene su color con
`[data-disciplina="x"], .x { --color-disciplina: var(--color-x); }`.

## Pendientes de contenido (menores)

- URL de Twitter/X es un placeholder (`https://x.com/`) en `js/main.js` → poner la cuenta real.
- Aikido sábado: en la web vale `21:30`, en WordPress `-`. Confirmar con el club.
- WhatsApp usa el fijo 981 29 07 39: solo funciona si es WhatsApp Business.
- El horario general de contacto: el alumno dijo que se ignore por ahora.

## Estado de Git (28/11/2026)

- 13 commits en `main`. `origin` = GitHub por SSH, pero **`origin/main` sigue en el primer commit** (nada subido desde entonces).
- Ramas: `estilos`, `targetas` (errata de «tarjetas»), `cabecera_y_pie` (renombrada desde `cabecera`), `contacto_historia`.
- Hecho: init, add/commit, ramas por funcionalidad, merges (todos *fast-forward*), `branch -m`, `revert`, remoto.
- Sin tags, sin stash. `.gitignore` y este `AGENTS.md` creados el 28/11 (pendientes de commit).

## Plan para la próxima sesión (operaciones Git para el trabajo)

1. [ ] Commit del `.gitignore` y `AGENTS.md`.
2. [ ] Escenario de **conflicto de merge**: dos ramas cambian la misma línea (horario de Aikido del sábado) → resolver a mano.
3. [ ] Merge con **`--no-ff`** para que se vea la rama en `git log --graph`.
4. [ ] Renombrar `targetas` → `tarjetas` (`git branch -m`).
5. [ ] **Tag** `v1.0` (`git tag -a`) y Release en GitHub.
6. [ ] **`git push -u origin main`** + `git push origin --all` + `--tags`.
7. [ ] Publicar con **GitHub Pages** (Settings → Pages → rama `main`).
8. [ ] Extras cortos para la memoria: `stash`, `cherry-pick`, `reset --soft` vs `revert`, `commit --amend`, Pull Request, borrar ramas fusionadas.
