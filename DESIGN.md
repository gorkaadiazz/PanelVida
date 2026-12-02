---
name: Mi Panel
description: Panel de vida personal en grafito con un solo acento lima; cifras grandes, anillos que se llenan y un color apagado por módulo de SMR.
colors:
  dark-bg: "#16181a"
  dark-surface: "#1f2225"
  dark-surface-raised: "#262a2d"
  dark-surface-sunken: "#1b1e20"
  dark-surface-hover: "#2a2e31"
  dark-text: "#f2f3f1"
  dark-text-2: "#9a9f99"
  dark-text-3: "#8d928c"
  dark-border: "#2c3033"
  dark-border-field: "#737870"
  dark-accent: "#c6f24e"
  dark-accent-hover: "#d3f76d"
  dark-accent-soft: "#2e3a14"
  dark-progreso: "#c6f24e"
  dark-pista: "#2c3033"
  dark-barra-inactiva: "#6b7069"
  dark-grafica: "#9a9f99"
  dark-ok: "#7fb08a"
  dark-warn: "#cfa765"
  dark-danger: "#d9837c"
  dark-info: "#78b3d6"
  lima: "#c6f24e"
  on-lima: "#16181a"
  bg: "#f3f4f2"
  surface: "#ffffff"
  surface-sunken: "#ebedea"
  surface-hover: "#eceee9"
  text: "#16181a"
  text-2: "#5a5f59"
  text-3: "#676c65"
  border: "#e1e4de"
  border-field: "#81877d"
  accent: "#4a6500"
  accent-hover: "#b6e03a"
  accent-soft: "#e3f4a8"
  accent-ink: "#3f5600"
  progreso: "#5f8a00"
  pista: "#e3e6e0"
  barra-inactiva: "#858b81"
  grafica: "#5a5f59"
  ok: "#397247"
  warn: "#aa732b"
  danger: "#af3c3a"
  info: "#236b8f"
  mod-sor: "#5284b7"
  mod-si: "#b2686b"
  mod-sr: "#22928f"
  mod-ao: "#a6753d"
  mod-cnv: "#7f76b5"
  mod-ipe2: "#57905f"
  mod-pi: "#a36a97"
  mod-fe: "#77828a"
  dark-mod-sor: "#7ba9d8"
  dark-mod-si: "#d58f90"
  dark-mod-sr: "#5eb6b2"
  dark-mod-ao: "#c89b69"
  dark-mod-cnv: "#a39cd7"
  dark-mod-ipe2: "#80b487"
  dark-mod-pi: "#c691ba"
  dark-mod-fe: "#9ba6af"
typography:
  cifra:
    fontFamily: "Red Hat Display Variable, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontFeature: "tnum"
  racha:
    fontFamily: "Red Hat Display Variable, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontFeature: "tnum"
  numero:
    fontFamily: "Red Hat Display Variable, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  euros:
    fontFamily: "Red Hat Display Variable, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  screen:
    fontFamily: "Red Hat Display Variable, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  section:
    fontFamily: "Red Hat Display Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: "Red Hat Display Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Red Hat Display Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.35
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  pill: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
components:
  button-primary:
    backgroundColor: "{colors.lima}"
    textColor: "{colors.on-lima}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 16px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 16px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 12px"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 16px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "16px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "10px 12px"
  nav-bottom-active:
    backgroundColor: "{colors.lima}"
    textColor: "{colors.on-lima}"
    rounded: "{rounded.pill}"
    size: "56px 30px"
  sidebar:
    backgroundColor: "{colors.surface-sunken}"
    width: "240px"
---

# Design System: Mi Panel

## Overview

**Creative North Star: "Grafito y lima"**

Un cuadro de mandos de bolsillo: superficies de grafito, cifras grandes y contundentes y **un único acento lima** que señala lo que importa ahora. El modo oscuro es el principal (la app se abre muchas veces al día, de noche y en el bus); el claro sigue al sistema con fondo gris muy claro, tarjetas blancas y texto casi negro.

Es una app de uso diario (modo Operate): lo que el usuario ya conoce de Android (barra inferior con indicador en píldora, campos, casillas) se mantiene. La personalidad sale de tres cosas: la **cifra protagonista** (el % del día, los euros, las rachas, en Red Hat Display 800-900 con cifras tabulares), el **anillo que se llena** al aparecer y la **disciplina del lima**: si algo es lima, es progreso, el dato principal, lo activo o la acción principal.

Se rechaza expresamente (ver PRODUCT.md): prompt `~$`, etiquetas `[SOR]`, cuentas atrás `T-3d`, monoespaciada como disfraz, degradados, brillos, neón, sombras decorativas y aspecto de red social.

**Key Characteristics:**
- Grafito en capas tonales (fondo, tarjeta, hundido, elevado) y un solo acento lima.
- Red Hat Display en toda la app; cifras tabulares con peso 800-900 e interletrado ligeramente negativo.
- Anillos y barras propios en SVG, con su valor también escrito.
- Plano: tarjetas por tono + filete de 1 px; sombra solo para lo que flota.
- Esquinas pequeñas (6-8 px), píldora solo en barras y en el indicador de navegación.
- Movimiento corto que informa; el único gesto largo es el llenado de anillos y barras (700 ms).

## Colors

Grafito neutro con un punto de calor, un acento lima y colores apagados que significan algo (módulo o estado). Fuente de verdad: `src/styles/tokens.css`. Todos los contrastes están calculados con la fórmula de luminancia relativa de WCAG y anotados en el propio archivo.

### Primary: el lima y sus dos caras
El lima puro (#c6f24e) brilla sobre grafito (12.3:1 sobre la tarjeta oscura) pero sobre blanco da 1.3:1. Por eso tiene tres tokens:

| Token | Oscuro | Claro | Uso | Contraste |
|---|---|---|---|---|
| `--accent-fill` | #c6f24e | #c6f24e | **Solo relleno**: botón principal, casilla de hábito hecha, píldora activa de la barra inferior, botón «+» | con `--on-accent` 13.7:1 |
| `--on-accent` | #16181a | #16181a | texto e iconos encima del lima | 13.7 (11.6 sobre `--accent-hover` claro) |
| `--accent-hover` | #d3f76d | #b6e03a | relleno lima al pasar o pulsar | con `--on-accent` 15.0 / 11.6 |
| `--accent` | #c6f24e | #4a6500 (oliva) | **texto o trazo fino** de acento: cifra principal (`.num--acento`), foco, caret, borde de campo enfocado, borde de casilla hecha | 12.3 / 6.7 sobre la tarjeta |
| `--accent-soft` | #2e3a14 | #e3f4a8 | fondo de lo seleccionado: lateral activa, `.segmentos`, pestañas, selección de texto, halo de foco | decorativo |
| `--accent-ink` | #c6f24e | #3f5600 | texto sobre `--accent-soft`; etiqueta activa de la barra inferior | 9.4 / 7.0 |
| `--focus` | #c6f24e | #4a6500 | anillo de foco de 2 px | 12.3 / 6.7 |

### Datos: anillos, barras y gráficas

| Token | Oscuro | Claro | Uso | Contraste |
|---|---|---|---|---|
| `--progreso` | #c6f24e | #5f8a00 («lima de hoja») | relleno de anillos, barras de progreso, barra del mes actual, barra señalada de Dinero | oscuro: 12.3 tarjeta, 10.3 sobre pista · claro: 4.1 tarjeta, 3.7 fondo, 3.3 sobre pista |
| `--pista` | #2c3033 | #e3e6e0 | pista de anillos y barras; esqueletos de carga | decorativa (lo que informa es el relleno contra ella) |
| `--barra-inactiva` | #6b7069 | #858b81 | barras de meses que no son el actual | 3.2 / 3.5 sobre la tarjeta |
| `--grafica` | #9a9f99 | #5a5f59 | líneas de la previsión y barras de categorías de Dinero (neutras) | 5.9 / 6.5 |

En claro, los anillos y barras usan `--progreso` (#5f8a00) y no el lima puro: una marca de datos tiene que leerse contra la tarjeta y contra su pista (≥ 3:1) y el lima puro no llega. El tono sigue siendo lima; solo baja la luminosidad.

### Neutral

| Token | Oscuro | Claro | Uso | Contraste del texto (tarjeta / fondo / hundido / elevado) |
|---|---|---|---|---|
| `--bg` | #16181a | #f3f4f2 | fondo de la app, theme-color | |
| `--surface` | #1f2225 | #ffffff | tarjetas, barra inferior, campos | |
| `--surface-raised` | #262a2d | #ffffff | menús, hojas, diálogos (flotan) | |
| `--surface-sunken` | #1b1e20 | #ebedea | barra lateral, carriles, etiquetas | |
| `--surface-hover` | #2a2e31 | #eceee9 | respuesta al pasar o pulsar | |
| `--text` | #f2f3f1 | #16181a | texto principal | oscuro 14.4 / 16.0 / 15.1 / 13.0 · claro 17.8 / 16.1 / 15.1 / 17.8 |
| `--text-2` | #9a9f99 | #5a5f59 | texto secundario | oscuro 5.9 / 6.6 / 6.2 / 5.4 · claro 6.5 / 5.9 / 5.5 / 6.5 |
| `--text-3` | #8d928c | #676c65 | pistas, placeholder | oscuro 5.0 / 5.6 / 5.3 / 4.6 · claro 5.4 / 4.9 / 4.6 / 5.4 |
| `--link` | = `--text` | = `--text` | enlaces, siempre subrayados (subrayado en `--text-3`) | |
| `--border` | #2c3033 | #e1e4de | filete de tarjeta y separadores (decorativo) | |
| `--border-field` | #737870 | #81877d | borde de campos y casillas (1.4.11) | oscuro 3.5 / 3.9 / 3.7 / 3.2 · claro 3.7 / 3.3 / 3.1 |

### Estados
Apagados, menos saturados que el lima para no competir con él. Cada estado tiene base (puntos, barras, bordes), `-soft` (fondo de aviso o etiqueta) e `-ink` (texto, ≥ 4.5:1 sobre `-soft` y sobre la tarjeta).
- **Correcto** (`--ok*`, verde hoja frío; oscuro #7fb08a, 6.5:1): meta cumplida, guardado, PC encendido.
- **Aviso** (`--warn*`, ocre; oscuro #cfa765, 7.1:1): tarea para hoy o mañana, cumpleaños hoy, deseo de prioridad alta, aparato desconocido.
- **Peligro** (`--danger*`, teja; oscuro #d9837c, 5.7:1): tarea atrasada, ahorro negativo, borrar. `--on-danger` 6.4 (oscuro) / 5.9 (claro).
- **Info** (`--info*`, azul petróleo): sin conexión, sincronizando, plan «Planeado».

### Módulos de 2º SMR
Tonos repartidos, croma moderado y lejos del lima (IPE2 es verde hoja, ~130°; el lima, ~77°). Cada uno tiene `--mod-x` (sólido: puntos, pestañas, barras), `--mod-x-soft` (fondo de etiqueta) y `--mod-x-ink` (texto, ≥ 6.4:1 sobre su fondo suave).

| Módulo | Token | Claro (sobre blanco) | Oscuro (sobre #1f2225) | Tono |
|---|---|---|---|---|
| SOR · Sistemas Operativos en Red | `--mod-sor` | #5284b7 · 3.9 | #7ba9d8 · 6.5 | azul acero |
| SI · Seguridad Informática | `--mod-si` | #b2686b · 4.1 | #d58f90 · 6.2 | granate rosado |
| SR · Servicios en Red | `--mod-sr` | #22928f · 3.8 | #5eb6b2 · 6.7 | verde azulado |
| AO · Aplicaciones Ofimáticas | `--mod-ao` | #a6753d · 4.0 | #c89b69 · 6.4 | ocre |
| CNV · Nube y Virtualización | `--mod-cnv` | #7f76b5 · 4.0 | #a39cd7 · 6.3 | lavanda |
| IPE2 · Itinerario Empleabilidad II | `--mod-ipe2` | #57905f · 3.8 | #80b487 · 6.7 | verde hoja |
| PI · Proyecto Intermodular | `--mod-pi` | #a36a97 · 4.2 | #c691ba · 6.2 | ciruela |
| FE · Formación en Empresa | `--mod-fe` | #77828a · 3.9 | #9ba6af · 6.4 | gris azulado (va aparte) |

### Named Rules
**La regla del lima.** El lima solo marca cuatro cosas: progreso, el dato principal de una tarjeta, lo activo en la navegación y la acción principal (una por pantalla). Enlaces, botones fantasma, días de hoy, iconos y títulos van en grises. Si algo es lima y no es ninguna de esas cuatro, es un error.

**La regla de las dos caras.** Lima como relleno lleva siempre `--on-accent` encima. Lima como texto o trazo solo en oscuro; en claro, ese papel lo hace el oliva (`--accent`, `--accent-ink`) y las marcas de datos usan `--progreso`.

**La regla de la doble señal.** Ningún color va solo: un estado lleva palabra o icono; un módulo, su abreviatura; un anillo o una barra, su valor escrito o en `aria-label`; el día hecho, su tic.

**La regla del rojo escaso.** El rojo es para lo que ya va mal. Lo que puede ir mal es ocre.

## Typography

**Familia única:** Red Hat Display Variable (`@fontsource-variable/red-hat-display`, OFL, autoalojada: funciona sin conexión y no pide nada a Google), con `system-ui` de respaldo. `--font-num` es la misma familia; `.num` le añade `tabular-nums`.
**Código literal:** `--font-code` (monoespaciada del sistema) solo para el comando del agente (`.pc__comando`) y el código de invitación del hogar (`.hogar-codigo`): es texto que se copia o se teclea y hay que distinguir 0/O y 1/l. Nunca como estética.

**Character:** una display geométrica con carácter, cómoda a 14 px y contundente a 44 px en 900. Los números son la voz principal; el texto se queda en 400/500 para que las cifras manden.

### Hierarchy

| Rol | Clase | Tamaño | Peso | Interlineado | Interletrado |
|---|---|---|---|---|---|
| Cifra principal (% del día, ahorro del mes) | `.num.num--cifra` | 44 px (`--fs-cifra`; 52 px desde 900 px) | 900 | 1 | -0.035em |
| Racha grande (Hábitos) | `.num.num--racha` | 36 px (`--fs-3xl`) | 800 | 1 | -0.035em |
| Cifra destacada (x/y, ideas) | `.num.num--xl` | 28 px (`--fs-2xl`) | 800 | 1.1 | -0.02em |
| Cifra mediana | `.num.num--lg` | 22 px (`--fs-xl`) | 800 | 1.2 | -0.02em |
| Euros en tarjeta | `.num.num--euros` | 20 px (`--fs-euros`) | 800 | 1.2 | -0.02em |
| Título de pantalla | `.t-screen` | 22 px | 700 | 1.2 | -0.015em |
| Título de tarjeta | `.t-section`, `.card__titulo` | 18 px | 700 | 1.35 | -0.01em |
| Cuerpo | — | 16 px (también en campos: sin zoom en móvil) | 400 | 1.5 | 0 |
| Etiqueta | `.t-label` | 14 px | 500 | 1.35 | 0 |
| Mini | `.tag`, barra inferior | 12 px (nunca menos) | 500-600 | 1.2 | 0 |

- Unidad pegada a la cifra: `.num--unit` (0.6em, 500, `--text-2`); dentro de `.num--acento` toma el color de la cifra.
- Dato principal en lima: `.num--acento` (lima en oscuro, oliva en claro). A 44 px es texto grande: el oliva da 6.7:1 y el lima 12.3:1.
- Botones y elemento activo: 600. Importes en filas (`.importe`): 700.
- Escala fija en `rem`; solo la cifra principal crece en PC.

### Named Rules
**La regla de la cifra.** Toda cifra, fecha, hora e importe lleva `.num` (cifras tabulares). Las protagonistas, 800-900; nunca más de -0.04em de interletrado.

**Sin antetítulos.** No se ponen etiquetas pequeñas en mayúsculas encima de los títulos.

## Layout

- **Rejilla de 4 px** (`--sp-1` … `--sp-12`). Grupos apretados (8-12 px), separación generosa entre bloques (24-32 px).
- **Margen lateral** `--gutter`: 16 px en móvil, 24 px en PC, más `env(safe-area-inset-*)`.
- **Punto de corte: 900 px.** Por debajo, barra inferior fija (`.nav-bottom`, 64 px + safe-area) con Inicio, Hábitos, Tareas, Estudios, Más. Desde 900 px, barra lateral fija (`.sidebar`, 240 px) con todos los destinos.
- **Contenido** centrado con `--content-max` (68rem); formularios y textos largos a `--reading-max` (40rem).
- **Inicio**: `.grid-cards` (columnas automáticas de 18rem mínimo).
- Nada desborda a 360 px: textos largos con ajuste de línea o `.truncate`; cifras en bloque (`p.num--xl`, `.semana .num--lg`) se parten antes que salirse. La cifra de 44 px necesita la misma salvaguarda (`white-space: normal; overflow-wrap: anywhere` si va en bloque) y hay que probarla con importes enormes a 360 px.
- Altura de app con `100dvh`.

## Elevation & Depth

Plano por tonos. En oscuro la profundidad es luminosidad: fondo #16181a → tarjeta #1f2225 → elevado #262a2d; lo hundido (#1b1e20) queda por debajo de la tarjeta. Las tarjetas llevan además un filete de 1 px `--border`. Sin sombras decorativas, sin brillos y sin degradados (ni siquiera en los esqueletos de carga, que laten con opacidad).

### Shadow Vocabulary
- **Flotante** (`--shadow-float`): solo menús, hojas inferiores, avisos emergentes, diálogos y el botón «+». Desplazamiento y desenfoque suave, en negro neutro.
- **Barra inferior** (`--shadow-nav`): una línea superior de 1 px, no una sombra.

### Named Rules
**La regla de una sola elevación.** Borde o sombra, nunca los dos en el mismo elemento.

## Shapes

Esquinas pequeñas y constantes: 4 px en etiquetas (`--r-sm`), 6 px en botones, campos y casillas (`--r-md`), 8 px en tarjetas, hojas y diálogos (`--r-lg`). Píldora (`--r-pill`) solo en barras de progreso y de gráficas, el indicador activo de la barra inferior y el botón «+». Los anillos llevan extremos redondos. La tarjeta de módulo conserva su pestaña superior de 36 × 5 px en `--mod`.

## Components

Clases en `src/styles/base.css`. Los `:hover` van dentro de `@media (hover: hover) and (pointer: fine)`; en táctil la respuesta está en `:active`.

### Anillo (`Anillo.tsx`, componente propio)
- SVG con `role="img"` y `aria-label` en español («Hábitos de hoy: 2 de 3»). Dos círculos: `.anillo__pista` (`--pista`) y `.anillo__valor` (`--progreso`, extremo redondo) con `pathLength="100"` y `style="--valor: 66"` (0-100). El componente gira el SVG −90° para empezar arriba.
- Grosor recomendado: ~10 % del diámetro (tarjeta «Tu día»: 96-112 px y 10-12 px de trazo; hábito: 56 px y 6 px; examen: 44 px y 4 px).
- Con valor 0 se añade `.anillo__valor--cero` (si no, el extremo redondo pinta un punto).
- Cifra del centro: `.anillo__centro` (o una cifra HTML encima). El % grande de «Tu día» va al lado, en `.num--cifra.num--acento`.

### Barras (`Barras.tsx`, componente propio)
- Verticales (ahorro de 6 meses): `.barras__barra` en `--barra-inactiva`; el mes actual con `.barras__barra--actual` (`--progreso`); las negativas con `.barras__barra--negativa` (crecen hacia abajo). Extremos en píldora. `role="img"` + `aria-label`, y el valor del mes actual escrito al lado.
- Horizontales (Hábitos x/y, Tareas x/y, Meta %): `.barra` (pista de 8 px; `.barra--lg` 12 px) con `.barra__relleno` y `style="--valor: 0.66"` (0-1). La cifra va escrita al lado en `.num`.
- `.progress` (antigua, con `--p: 60%`) sigue funcionando con los colores nuevos.

### Movimiento de anillos y barras
- Al aparecer se llenan desde cero: `--dur-llenado` (700 ms) con `--ease-llenado` (cubic-bezier(0.16, 1, 0.3, 1)). Solo `stroke-dashoffset` y `transform` (`translateX` en las horizontales, `scaleY` en las verticales); nunca el ancho ni el alto.
- Al marcar un hábito, el anillo se corrige con `--dur-actualizar` (240 ms) y `--ease-out`. La animación de entrada usa `fill-mode: backwards` para que, al acabar, la transición vuelva a funcionar.
- Con `prefers-reduced-motion: reduce` la regla global deja duraciones a 0: aparecen ya llenos.
- Sin escalonar decenas de elementos: si hay muchos anillos (lista de hábitos), entran a la vez.

### Cards / Containers
- **`.card`**: `--surface`, filete 1 px `--border`, radio 8 px, relleno 16 px. Si es pulsable, `<a class="card">` o `<button class="card">` (se hunde a 0.99). Nunca tarjetas dentro de tarjetas.
- **`.card--mod`** + `.mod-x`: pestaña de separador del módulo.

### Buttons
- 44 px de alto mínimo, radio 6 px, 600, 16 px. Al pulsar `scale(0.97)` en 120 ms.
- **`.btn--primary`**: relleno lima con texto grafito. Una por pantalla.
- **`.btn--secondary`**: tarjeta con borde de campo. **`.btn--ghost`**: sin fondo, texto `--text` (no lima). **`.btn--danger`**: teja.
- `.btn--sm` (36 px, solo PC o junto a otro objetivo grande), `.btn--block`, `aria-busy="true"` (giro), `disabled` / `aria-disabled="true"`.
- **`.icon-btn`**: 44 × 44, siempre con `aria-label`. Pulsado/hover en `--surface-hover`.

### Inputs / Fields
- **`.field`** agrupa `<label class="field__label">`, `.input`, `.field__hint` y `.field__error`.
- **`.input`**: 44 px, borde `--border-field`, radio 6 px, 16 px de letra. Foco: borde `--accent` + halo de 3 px `--accent-soft`. Error: `aria-invalid="true"` y mensaje enlazado.

### Casilla de hábito
- **`.check`**: `<button aria-pressed>` de 44 × 44 con caja de 36 px. Hecha: relleno lima, borde `--accent` y tic grafito (13.7:1). Hoy (`.check--today`): borde de 2 px en `--text`, no en lima (el lima significa «hecho»). Días futuros `disabled`.
- **`.week`**: 7 columnas iguales; cabecera `.week__day` con hoy en `--text` 700.

### Chips / Etiquetas
- **`.tag`**: 24 px, radio 4 px, 12 px. **`.tag--mod`** + `.mod-x`: fondo suave del módulo, tinta y cuadradito de color, con la abreviatura. **`.tag--ok|warn|danger|info`**: siempre con palabra.

### Navigation
- **Barra inferior (`.nav-bottom`)**: 64 px + safe-area, fondo tarjeta, línea superior. Activo: píldora lima de 56 × 30 detrás del icono (icono en grafito) y etiqueta en `--accent-ink` 700.
- **Barra lateral (`.sidebar`)**: 240 px, fondo hundido. Activo: fondo `--accent-soft` y texto `--accent-ink`.
- **Destino externo** (Estudios): flecha de salida y «(se abre en otra pestaña)» oculto; nunca activo.
- **Iconos:** SVG propios, trazo 1.75 sobre 24 px, `currentColor`.

### Estados vacío, carga y error
- **Vacío (`.empty`)**: icono de 40 px en `--text-3`, título 700 y qué hacer.
- **Carga:** `.skeleton` en `--pista` que late con opacidad (sin degradado; quieto con movimiento reducido). Nunca un «0,00 €» falso.
- **Aviso (`.alert--ok|warn|danger|info`)**: fondo suave del estado, icono y texto. Sin barra lateral de color.

### Superficies flotantes
`.float`, `.sheet` e `.idea-dialogo`: `--surface-raised` + `--shadow-float`, radio 8 px. Fondo de diálogo: `--backdrop`. Botón «+» (`.idea-boton`): círculo lima de 56 px con icono grafito.

### Dinero, Negocio, Casa
- `.segmentos` y `.pestanas`: carril `--surface-sunken`, opción elegida `--accent-soft` + `--accent-ink` + filete interior de 1 px `--accent`.
- Gráfica de ahorro (`.grafica`): barras en `--barra-inactiva`; la del mes señalado en `--progreso`. Previsión y categorías en `--grafica` (gris).
- `.importe--ingreso` en `--ok-ink` como segunda señal del signo «+».

## Do's and Don'ts

### Do:
- **Do** sacar todo color, espacio, radio y tipo de `tokens.css`; si falta un token, se añade allí y se documenta aquí.
- **Do** usar `.num` en toda cifra y fecha, y las variantes `--cifra`, `--racha`, `--xl`, `--euros` para las protagonistas.
- **Do** poner el lima solo en progreso, dato principal, navegación activa y acción principal.
- **Do** escribir el valor de cada anillo y barra (texto visible o `aria-label`), y acompañar cada estado de una palabra o un icono.
- **Do** mantener 44 px de objetivo táctil y foco visible (2 px `--focus`).
- **Do** probar a 360 px y a 1280 px, en claro y en oscuro, y en el móvil real a pleno sol.

### Don't:
- **Don't** usar el lima como texto o trazo fino en modo claro (1.3:1 sobre blanco): ahí va el oliva (`--accent`) o `--progreso`.
- **Don't** usar degradados, brillos, neón, glassmorphism ni sombras decorativas.
- **Don't** usar prompt `~$`, corchetes `[SOR]`, cuentas atrás `T-3d` ni monoespaciada fuera de código literal.
- **Don't** animar `width`, `height` ni `r` en anillos y barras; solo `stroke-dashoffset` y `transform`.
- **Don't** poner bordes laterales de color de más de 1 px en tarjetas, filas o avisos.
- **Don't** enlazar fuentes ni iconos desde un CDN.
- **Don't** usar `:hover` fuera de `(hover: hover) and (pointer: fine)`.
