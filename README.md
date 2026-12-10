# imagen.digital — cómo trabajar con Claude Code

Este paquete no es el sitio. Es el contrato que Claude Code tiene que obedecer mientras lo construye, **una fase por vez**.

La guía vieja de 13 prompts queda retirada. No la pegues. Está escrita para Next 15 y Tailwind 3, y varios componentes vienen con el JSX cortado.

## Qué archivo lee Claude

| Archivo | Cuándo entra |
|---|---|
| `CLAUDE.md` | Siempre, al abrir el proyecto. Importa los tres de abajo. |
| `design.md` | Siempre, vía el import |
| `security.md` | Siempre, vía el import |
| `architecture.md` | Siempre, vía el import |
| `.claude/rules/phase-gate.md` | Siempre. Impide que un prompt se salte la fase. |
| `.claude/rules/contact.md` | Solo cuando toca el formulario |
| `docs/phases.md` | Solo cuando lanzas un `/phase-*` |
| `docs/content.md` | Solo en las fases que pegan el copy |
| `docs/STATUS.md` | El semáforo. `current` es la única fase permitida. |

En Linux el archivo se llama `CLAUDE.md`, con esas mayúsculas. `claude.md` no se carga.

## Puesta en marcha

1. Crea una carpeta vacía y copia **dentro** todo este paquete, incluida la carpeta `.claude`.
2. Ábrela en VS Code. Abre Claude Code en esa carpeta, no en la carpeta padre.
3. Escribe solo esto:

```text
/phase-0
```

4. Cuando termine, lee el diff. Si tocó `CLAUDE.md` o se instaló `gsap`, `lenis` o `framer-motion`, rechaza ese cambio.
5. Commit tuyo, en tu git. Claude no commitea salvo que se lo pidas.
6. Sigue en orden: `/phase-1`, luego `/phase-2`, y así hasta `/phase-7`.

Entre fases, si quieres una segunda opinión sin que añada pantallas:

```text
/review
```

`/status` solo dice en qué fase vas. No escribe código.

## Las fases

| Comando | Qué queda hecho | Qué no debe hacer |
|---|---|---|
| `/phase-0` | Next.js 16, Tailwind 4, dependencias permitidas, página vacía | Secciones, fuentes, animaciones |
| `/phase-1` | Tokens, fuentes con `next/font`, metadata | Componentes |
| `/phase-2` | Botón, badge, reveals | El hero |
| `/phase-3` | Navbar, progreso, footer | WhatsApp flotante, links a páginas que no existen |
| `/phase-4` | Hero, marquee, servicios | Galería |
| `/phase-5` | Trabajos, proceso, flujo | GSAP, secuestrar la rueda del mouse |
| `/phase-6` | Cifras, testimonios, precios, FAQ | Otra librería de animación fuera del toggle de precios |
| `/phase-7` | Formulario, robots, sitemap, imagen OG, `npm run build` | Prometer respuesta en 24 h (el correo aún no está conectado) |

No le pidas "sigue con el resto" en el mismo mensaje. El archivo de reglas le dice que se detenga. Si insiste, ciérralo y abre un chat nuevo para la fase siguiente: así no arrastra el contexto de la fase anterior.

## Qué mirar tú, en dos minutos

Después de cada fase, en `npm run dev`, a ancho de laptop y a 390 px:

- El fondo es casi negro, no el blanco del template de Next.
- No hay scroll horizontal en la página.
- Se puede llegar a los botones con Tab y el anillo violeta se ve.
- El texto del hero se lee entero al cargar, sin scramble.

Si eso falla, no lances la fase siguiente. Pega el error y el nombre del archivo, no un "mejóralo".
