# segmented-switch

An accessible two-option switch (**"Me / My team"**) with a centred two-line message underneath. The message has a fixed height and is always centred, so **the switch never shifts sideways when the text changes**.

**[Live demo →](https://elenadeg.github.io/segmented-switch/demo/)**

Two variants:

- **slide**: the pill moves from one option to the other.
- **swap**: one pill that never moves; only its label changes (good when space is tight).

Features:

- No dependencies, about 1.5 KB of JavaScript.
- Real `<button>`s with `aria-pressed`, keyboard support (Tab and the ← → arrow keys) and visible focus.
- The message is announced to screen readers (`aria-live="polite"`).
- The indicator only animates `transform`. Reduced motion is respected.
- Themeable with CSS custom properties.

## Origin

I designed and built this switch for **GAME Staff**, the employee platform I designed and coded in Angular for GAME España (head office, logistics and ~230 stores). A store coordinator is also an employee: one component let them switch between their own day and their team's view without a second app. I later rebuilt it for the lab in my portfolio. This repository is a clean, dependency-free rewrite, published as open source in December 2026. It contains no GAME code.

## Install

```html
<link rel="stylesheet" href="src/segmented-switch.css">
<script src="src/segmented-switch.js"></script>
```

## Use

```html
<div class="seg-switch-wrap" data-seg-wrap>
  <div class="seg-switch" data-seg-switch role="group" aria-label="Show">
    <button type="button" aria-pressed="true"  data-value="me"   data-title="Your day:"  data-text="in at 08:04, lunch at 13:31.">Me</button>
    <button type="button" aria-pressed="false" data-value="team" data-title="Your team:" data-text="4 in the office, 3 remote, 1 on leave.">My team</button>
  </div>
  <p class="seg-switch__message" data-seg-message aria-live="polite"></p>
</div>

<script>
  segmentedSwitch.all();   // every [data-seg-switch] on the page
  // or: const s = segmentedSwitch('#my-switch', { onChange: (value, index) => {} });
  //     s.select(1); s.get();
</script>
```

For the **swap** variant add `data-variant="swap"` to `.seg-switch`.

| Attribute | What it does |
|---|---|
| `data-seg-switch` | The switch. It must contain exactly two buttons. |
| `data-variant="swap"` | Fixed pill, only the label changes. |
| `data-title` / `data-text` | First and second line of the message for that option. |
| `data-seg-message` | Where the message is written. Optional. |
| `data-value` | Value passed to `onChange`. |

## Theme

```css
.seg-switch-wrap{
  --seg-accent:#CE0091;   /* pill */
  --seg-track:#F1F1F1;    /* background */
  --seg-ink:#222831;      /* text */
  --seg-on-ink:#fff;      /* text on the pill */
  --seg-muted:#5C6566;    /* message */
}
```

## Why it does not shift

A switch usually sits in a container that shrinks to fit its content. When the message under it gets longer, the container grows and the centred switch moves sideways. Here the wrapper is full width, the switch is centred on its own, and the message has a fixed two-line height, so neither the width nor the height changes.

## Credits

Made by [Elena de Gregorio](https://edegregorio.com), Design Engineer. Part of the lab in my portfolio.

## License

MIT © Elena de Gregorio

---

### En castellano

Lo diseñé y construí para GAME Staff y después lo rehíce para mi portfolio; esta es una versión limpia, sin código de GAME, publicada como open source. Conmutador accesible de dos opciones («Yo / Mi equipo») con un mensaje centrado en dos líneas debajo. El mensaje tiene altura fija y siempre está centrado, así que **el conmutador no se desplaza a los lados cuando cambia el texto**. Dos variantes: **slide** (la píldora pasa de una opción a otra) y **swap** (la píldora se queda fija y solo cambia la etiqueta). Sin dependencias, con teclado y lector de pantalla, y respeta el movimiento reducido. [Ver la demo →](https://elenadeg.github.io/segmented-switch/demo/)
