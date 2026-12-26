# Design System: EventLantern marketing website

Extracted from `src/styles/global.css` and the existing components. The code is the source of truth.

## World
A calm, warm, operationally credible event desk: ivory paper stock, navy ink, lantern brass.

## Typography
- Family: Sora for everything; IBM Plex Mono for small labels and indexes. Both loaded by a Google Fonts link in `src/layouts/BaseLayout.astro` with `display=swap`.
- Scale: `.display`, `.h-section`, `.lead` in `global.css`; navigation and body links at 14px (`text-sm`), 16px on the mobile menu.
- Weights: 450 body, 500 secondary links, 600 navigation and links, 650 headings and buttons.

## Color
- Accent, `--color-ink` #111b3a: primary actions, text and dark surfaces.
- `--color-ink-soft` #3b4466: secondary text. `--color-ink-deep` #0b1228: primary hover.
- `--color-brass` #b98222: signature highlight (current page underline, focus ring). `--color-brass-text` #85580f on ivory, `--color-brass-glow` #e0ac52 on ink.
- `--color-ivory` #f7f3e8 page, `--color-paper` #fbf9f2 raised surface, `--color-paper-deep` #ece4d0 recessed or hovered surface, `--color-rule` #d9cfb6 borders.
- Destructive / danger: #9b2c1f, used for form errors only.

## Radii
- `--radius-control` 10px: buttons, inputs, menu rows.
- `--radius-surface` 14px: cards and panels.

## Spacing
- Base unit 4px (Tailwind scale): 4 / 8 / 12 / 16 / 20 / 24 / 32 / 56.
- Tight inside a group, generous between sections. Touch targets at least 44px.

## States
- Hover: links move from `ink-soft` to `ink`; primary buttons move to `ink-deep` and lift 1px.
- Focus: 2px `brass` outline, 3px offset.
- Disabled: 60% opacity, `progress` cursor.

## Status and badges
- Error: #9b2c1f on #f5eae9 (10% danger on white), 6.4:1.
- Current page / highlight: `brass-text` #85580f on `ivory` #f7f3e8, 5.6:1.

## Motion
- 160 to 220ms for hover and color, `cubic-bezier(0.16, 1, 0.3, 1)`. Respect `prefers-reduced-motion`.

## Voice
- Sentence case, plain words, verbs on buttons.
