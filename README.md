# Comandos Git del proyecto — Judo Club Coruña

Trabajo de **Despliegue (DAW 2º) – Unidad 1: control de versiones con Git**.
Recopilación de todos los comandos usados en el repositorio `proyectoDespregamento`, en el orden en que se hicieron.

Repositorio remoto: `https://github.com/SanmartinCarrera/proyectoDespregamento`

> **`switch` vs `checkout`:** `git switch` es el comando moderno solo para cambiar de rama (`git switch -c` crea y cambia).
> `git checkout` hace eso y además restaura archivos, por eso es más fácil equivocarse con él. Aquí se usa casi siempre `switch`.

---

## 0. Crear el repositorio y configuración inicial

```bash
git init
git branch -m main                            # la rama principal se llama main
git config --global user.name "Alejandro Sanmartín Carrera"
git config --global user.email "<tu correo>"
```

## 1. Remoto, primer commit y primera subida (27/11)

```bash
git remote -v                                 # comprobar que todavía no hay remoto
git remote add origin https://github.com/SanmartinCarrera/proyectoDespregamento
git remote -v                                 # ahora aparece origin (fetch y push)

git add .
git commit -m "HTML provisional"              # 74a6bb3 (commit inicial)
git push -u origin main                       # subir main y enlazarla con origin/main
```

> Después el remoto se cambió a SSH (`git@github.com:SanmartinCarrera/proyectoDespregamento.git`), que se haría con `git remote set-url origin <url>`.

## 2. Rama `estilos`: varias pruebas de colores y un `revert`

```bash
git checkout -b estilos                       # crear la rama y cambiarse a ella (forma clásica)

git add .
git commit -m "primera opcion hoja de estilos: morado y rojo"   # dc1d93c
git add .
git commit -m "segunda opcion colores verdes claros"            # d34012d
git add .
git commit -m "tercera opcion colores azules claros"            # 59239ac

# Deshacer la segunda opción SIN borrar historia: crea un commit nuevo que la invierte
git revert d34012d                            # 6d41eb5 Revert "segunda opcion colores verdes claros"

git add .
git commit -m "estilo final"                  # 8b6ccc9

git switch main
git merge estilos                             # Fast-forward
```

> **`revert` vs `reset`:** `revert` añade un commit que deshace otro (seguro si ya está subido). `reset` mueve la rama hacia atrás y "borra" commits de la historia.

## 3. Rama `targetas`: tarjetas de actividades

```bash
git switch -c targetas
git add .
git commit -m "primeras tarjetas de actividades"               # e4d84dd
git add .
git commit -m "imagenes actividades"                           # 1baf7df
git add .
git commit -m "Imagen de portada y correccion de horarios"     # ba5e131

git switch main
git merge targetas                            # Fast-forward
```

## 4. Rama `cabecera` → renombrada a `cabecera_y_pie`

```bash
git switch -c cabecera
git branch -m cabecera cabecera_y_pie         # renombrar la rama

git add .
git commit -m "cabecera"                                       # e705a81
git add .
git commit -m "pie de pagina"                                  # d7c2f12
git add .
git commit -m "botones footer y logo redondeado"               # ea08ec7

git checkout main                             # equivalente a git switch main
git merge cabecera_y_pie                      # Fast-forward
```

## 5. Rama `contacto_historia`

```bash
git switch -c contacto_historia
git add .
git commit -m "mapa boton de whatsapp y seccion de historia del club"   # 4e83ec8

git switch main
git merge contacto_historia                   # Fast-forward
git branch                                    # ver las ramas que hay
```

## 6. `.gitignore` y `AGENTS.md` (28/11)

```bash
git add .gitignore AGENTS.md CLAUDE.md
git commit -m "agents.md y gitignore"         # b5d5d6a
```

## 7. Conflicto de merge con el horario de Aikido (29/11)

### 7.1 Primer intento: **no hubo conflicto**

```bash
git switch -c horario-aikido-a
git switch -c horario-aikido-b                # sale de horario-aikido-a, no de main
git branch -d horario-aikido-b                # error: no se puede borrar la rama en la que estás
git branch -d horario-aikido-b || git branch -D horario-aikido-b
```

> **Por qué no hubo conflicto:** si una rama no tiene commits propios, Git solo "adelanta el puntero" (*fast-forward*).
> Para que haya conflicto, **las dos ramas tienen que cambiar la misma línea partiendo del mismo commit**.

### 7.2 Segundo intento: conflicto real

Las dos ramas salen de `b5d5d6a` y cambian la misma celda (Aikido, sábado):

```bash
git switch main
git switch -c horario-aikido-a
git switch -c horario-aikido-b
# index.html: sábado 21:30 → "-"
git add .
git commit -m "akido sin clase el sabado"     # 273f128

git switch -c horario-aikido-c main           # crear la rama a partir de main
# index.html: sábado 21:30 → "22:00"
git add .
git commit -m "aikido sabado a las 22:00"     # 86ab2e4

git switch main
git merge horario-aikido-b                    # sin conflicto → 258f97b (merge 'ort')
git merge horario-aikido-c                    # CONFLICT (content): Merge conflict in index.html
```

Git deja marcadores en `index.html`:

```html
<<<<<<< HEAD
                        <td>-</td>
=======
                        <td>22:00</td>
>>>>>>> horario-aikido-c
```

### 7.3 Resolución manual

```bash
git status                                    # muestra "both modified: index.html"
# editar index.html: quitar los marcadores y dejar <td>-</td>
git add index.html                            # marcar el conflicto como resuelto
git commit                                    # 7920eaa Merge branch 'horario-aikido-c'
git log --oneline --graph -6                  # ver el merge con sus dos padres
```

> Si se abre **Vim** para el mensaje: `Esc` → `:wq` → `Enter`. O directamente `git commit --no-edit`.
> Para cancelar un merge a medias: `git merge --abort`.

## 8. Limpiar ramas y subir a GitHub

```bash
# borrar las ramas ya fusionadas
git branch -d estilos targetas cabecera_y_pie contacto_historia
git branch -d horario-aikido-b
git branch -d horario-aikido-c
git branch -D horario-aikido-a                # -D: forzar el borrado

git push -u origin main                       # subir main
git push -u origin --all                      # subir todas las ramas
git push -u origin --tags                     # subir las etiquetas (tags)
```

## 9. Comandos de consulta usados durante todo el trabajo

```bash
git status                                    # estado del directorio de trabajo
git log --oneline                             # historial resumido
git log --oneline --graph --all --decorate    # historial con el dibujo de ramas
git branch                                    # ramas locales
git branch -a                                 # ramas locales y remotas
git remote -v                                 # ver los remotos
git diff                                      # cambios sin preparar
git show <commit>                             # ver un commit concreto
git reflog                                    # todo lo que ha hecho HEAD (útil para recuperar)
```

---

## Historial final

```
*   7920eaa (HEAD -> main, origin/main) Merge branch 'horario-aikido-c'
|\
| * 86ab2e4 aikido sabado a las 22:00
* |   258f97b Merge branch 'horario-aikido-b'
|\ \
| |/
|/|
| * 273f128 akido sin clase el sabado
|/
* b5d5d6a agents.md y gitignore
* 4e83ec8 mapa boton de whatsapp y seccion de historia del club
* ea08ec7 botones footer y logo redondeado
* d7c2f12 pie de pagina
* e705a81 cabecera
* ba5e131 Imagen de portada y correccion de horarios
* 1baf7df imagenes actividades
* e4d84dd primeras tarjetas de actividades
* 8b6ccc9 estilo final
* 6d41eb5 Revert "segunda opcion colores verdes claros"
* 59239ac tercera opcion colores azules claros
* d34012d segunda opcion colores verdes claros
* dc1d93c primera opcion hoja de estilos: morado y rojo
* 74a6bb3 HTML provisional
```

## Resumen de conceptos demostrados

| Concepto | Comando | Dónde |
|---|---|---|
| Crear repositorio | `git init` / `git branch -m main` | §0 |
| Remoto | `git remote add` / `git remote -v` | §1 |
| Preparar y confirmar | `git add` / `git commit` | todo |
| Crear y cambiar de rama | `git switch -c` / `git switch` (y `git checkout`) | §2–§7 |
| Renombrar rama | `git branch -m` | §0, §4 |
| Deshacer un commit | `git revert` | §2 |
| Merge fast-forward | `git merge` | §2–§5 |
| Merge de tres vías (`ort`) | `git merge` | §7.2 |
| Conflicto y resolución | `git merge` → editar → `add` → `commit` | §7.3 |
| Borrar ramas | `git branch -d` / `-D` | §7.1, §8 |
| Subida | `git push -u` (`main`, `--all`, `--tags`) | §1, §8 |

## Pendiente (opcional para la memoria)

- Tag `v1.0`: `git tag -a v1.0 -m "Primera versión"` + `git push origin --tags`
- Release en GitHub y publicación con **GitHub Pages** (Settings → Pages → rama `main`)
- Extras: `git stash`, `git cherry-pick`, `git commit --amend`, Pull Request
