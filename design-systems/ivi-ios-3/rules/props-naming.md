---
tags: [always]
description: "Canonical prop names for new ivi components and sections, and why the historical Core prop values must be kept as they are"
---
# ivi Props Naming

Applies to the public API of **new** components and sections: prop types, meta and
examples.

| Prop | Meaning |
|---|---|
| `selected`, `enabled`, `isValid`, `inProgress`, `required` | boolean states, positively named |
| `title` | the main text inside the component |
| `text`, `subtitle`, `value`, `placeholder` | additional texts, as appropriate |
| `prefix`, `suffix`, `leadingView`, `trailingView` | elements before / after the content |
| `image`, `imageSrc`, `leadingImage`, `trailingImage` | images, passed as `/asset-manager/ivi/ios/files/...` path strings typed `ImagePath` |
| `ariaLabel` | accessible name for a screen reader (not `accessibilityLabel`) |
| `onChange`, `onClick` | callbacks shaped `(value) => void` |

- **Boolean props are positive.** Use `enabled`, not `disabled`; `isValid`, not `invalid`;
  `inProgress`, not `loading`. Do not introduce a synonym when a canonical name fits.
- **Images arrive as path strings**, not assembled in JSX by the consumer.
- A section's vertical rhythm and background come from the shared `Section` layout props
  (`spacingTop`, `spacingBottom`, `sidePadding`, `background`, `backgroundColor`, `gap`) — never
  invent per-section synonyms for them.

## The Historical Core Prop Values Stay

Existing base components use opaque enum values: `style="makoto"`, `size="kioshi"`,
`composition="tebhat"`, `variant="linus"` and similar. These are the real public API of components
already in production and are **kept exactly as they are** — they are not normalized, and you may
not "improve" them while editing a component.

So when you use such a component, the only allowed values are the ones in its own interface: a
plausible English value (`size="large"`, `style="primary"`) is a type error. Copy the value from the
component's API or from a working exemplar.
