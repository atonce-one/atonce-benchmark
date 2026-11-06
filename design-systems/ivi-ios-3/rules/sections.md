---
tags: [components]
description: "Section contract: wrap the base Section, its shared layout prop bag, nesting and Escape, and the checklist"
---

# ivi Sections

A **section** is a reusable page-level block that composes components and icons into a named
domain unit. Content sections are the body of a screen; chrome sections (`Navbar`, `TabBarApp`)
are its frame, and a page pins them with `Sticky`.

A section is identified by `@labels ivi, section`, not by its location — every component is a flat
file under `components/`. Names carry no `Section` prefix or suffix; the props type is `NameProps`.

## Always wrap the base `Section`

```tsx
import { Section } from './Section';

const ActorHeader = ({ name = 'Квентин Дюпье', spacingTop = 2, spacingBottom = 5 }: ActorHeaderProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None">
        <div className="flex flex-col items-center gap-3">…</div>
    </Section>
);
```

`Section` renders an outer `<section>` (background, escape margins) and an inner body (padding and
gap). The body publishes its side padding, which is what makes `Escape` work for nested sections.

## The shared layout prop bag

| Prop | Type | Default | Meaning |
|---|---|---|---|
| `spacingTop` | `Range<0, 12>` | `0` | top padding, step N on the 4px grid |
| `spacingBottom` | `Range<0, 12>` | `6` | bottom padding |
| `sidePadding` | `'Default' \| 'None' \| 'Escape'` | `'Default'` | 16px, none, or reach the parent's edges |
| `background` | `'Transparent' \| 'Primary' \| 'Secondary'` | `'Transparent'` | page or plate surface |
| `backgroundColor` | `Color` | — | a non-semantic surface; wins over `background` |
| `gap` | `'None' \| 'Joined' \| 'Tight' \| 'Small' \| 'Medium' \| 'Wide'` | `'Medium'` | gap between body children |
| `className` | `Text` | — | extra classes on the root |
| `ariaLabelledBy` | `Text` | — | forwarded to `<section>` |

- Vertical padding is a step, clamped to 0..12 — not a px value.
- Prefer `background`; `backgroundColor` is the escape hatch for a promo strip or a coloured banner.
- Enum values are capitalised exactly as above: `background="transparent"` is a type error.
- Accept this bag on your section and pass it through; never invent synonyms (`paddingTop`, `bg`).

## Nesting and Escape

Flat layout is the default. Nest a section only for a real layout reason:

- edge-to-edge media inside a padded parent (gallery, carousel): the child takes
  `sidePadding="Escape"` and stretches to the parent's edges;
- a strip with a different background: a child with its own `background` / `backgroundColor`.

Escape reaches only the nearest section ancestor, no ancestor may clip with `overflow-hidden`, and
vertical padding is preserved.

## Checklist

1. The component contract of `rules/components.md`.
2. `@labels ivi, section` in the doc comment.
3. Tokens only; inner spacing on the 4px grid; no raw colours.
4. Renders through the base `Section` and accepts its layout bag.
5. No margin on the root — vertical rhythm belongs to `spacingTop` / `spacingBottom`.
6. Data-driven: domain props with defaults that read as real content, so `Preview` works with no props.
7. `nameVariants` and a `Preview` with the meaningful states.
8. Importing another section only when it is genuinely a sub-block; prefer composing base components.
