# Brand: Muhammad Auwal Abdulaziz, Data Analyst portfolio

Status: active

## Direction

Editorial data storytelling with the feel of a modern analytical workspace.
Restraint carried by specificity: real numbers, hand-built charts, and a
deliberate type pairing, not tasteful defaults. It should read as a document,
not a landing page.

## Palette (tokens live in `src/index.css` `:root`)

| Token          | Value (sRGB)      | Use                                             |
| -------------- | ----------------- | ---------------------------------------------- |
| `--paper`      | `248 247 243`     | Main background, warm off-white                 |
| `--panel`      | `255 254 250`     | Cards, tinted sections, figure frames          |
| `--ink`        | `35 34 31`        | Primary text; the dark contact band            |
| `--muted`      | `91 88 80`        | Secondary copy, captions                       |
| `--line`       | `214 209 197`     | Every border and hairline rule                 |
| `--accent`     | `144 87 33`       | The highlighted bar in a chart only            |
| `--accent-dark`| `92 55 21`        | Links, eyebrows, primary button, focus ring    |

One accent. It marks the single most important thing in a view and nothing else.
`--accent-dark` on `--paper` clears AA for body text; `--accent` is reserved for
fills and large marks.

## Type

A trio, never all-Inter:

- **Source Serif 4** (400/500/600): every `h1`, `h2`, `h3`, the hero flow rail,
  and the resume headings. Normal tracking. No negative letter-spacing, no
  oversized display weights.
- **Inter** (400/500/600/700): body copy, buttons, navigation.
- **Roboto Mono** (400/500): eyebrows, section numbers, case IDs, tool tags, and
  every number rendered inside a chart.

## Figures

Charts are hand-authored inline `<svg>`, driven by the `chart` object on a
featured case study. Rules:

- Bars only, one accent-filled bar per figure, everything else in `--ink` at 80%.
- Hairline gridlines in `--line`; a solid `--ink` baseline.
- Direct labels on every bar. No legends.
- A partial or excluded value is drawn with a hatch fill and a short mono tag.
- Every figure has an SVG `<title>` and `<desc>`, and a plain-language
  "What to notice" caption sits directly beneath it.
- Numbers must trace to a workbook in `/public/projects` or a linked repo.
- The Data Desk headline figure is large Source Serif in `--ink`, never accent;
  the accent stays on the one highlighted bar in each figure.

### Writing posts: video hero and pull quotes

- A post can set `video` (and `poster`) in its frontmatter. The video then
  replaces the thumbnail under the title, centred on a dark band and capped at
  78vh so a vertical reel never fills the screen. The thumbnail still drives
  the writing index card and the share image.
- `<p class="post-pull">` sets one line from the post large, in Source Serif
  with an ink rule on the left. Use one or two per long post, never the accent.
- Figures and screenshots of a project may use that project's own palette when
  the post is about it.

## Motion

Bold but purposeful: every move plays once and points at content. Logic lives in
`src/utils/motion.js`, `CountUp.jsx` and `SplitWords.jsx`; styles in the motion
blocks at the end of `src/index.css`.

- Page headlines rise word by word with a soft focus pull (720ms, 55ms apart);
  the rest of the opening block follows, and the heavy rule under it draws from
  the left. The hero rail steps in one stage at a time.
- Sections rise 32px into view with a light blur-to-sharp (650ms). Lists and
  grids marked `stagger` bring their items in 90ms apart, and their 2px top
  rules draw across.
- Case study images and the portrait wipe up into view and settle from a
  slight zoom.
- Charts draw themselves: gridlines sweep in, bars spring up past their mark and
  settle, then the values rise in. Without JavaScript they render fully drawn.
- Headline figures count up with `CountUp` (1.4s) and always settle on the
  exact original string. Screen readers get only the final value.
- Pointer feedback: an ink underline slides under nav links (and stays under
  the current page), outline buttons fill with ink from the left, buttons press
  down, arrows nudge, cards lift or slide.
- A 2px ink reading-progress bar on posts (scroll-driven CSS), and page changes
  where the old page drifts up and the new one rises in, where supported.
- Still banned: parallax, glow, scanlines, looping or ambient animation, and any
  motion library. Motion never uses the accent colour.
- Everything is removed under `prefers-reduced-motion`.

## Voice

Specific, evidence-first, plain. "The analysis found..." over invented impact.
Every case study ends on a recommendation. No command-centre, protocol, shard,
forensic, or tactical language. No em dashes or en dashes anywhere.
