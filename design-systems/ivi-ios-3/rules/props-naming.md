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

## Enum Values Are Descriptive; Old Codenames Are Aliases

Enum values say what they look like: `style="primary"`, `variant="success"`, `size={40}`,
`composition="subheader"`. Older base components were built with opaque codenames
(`style="kioshi"`, `variant="beirut"`, `size="shinnok"`, `composition="tebhat"`). Those still work,
because production screens use them: each component keeps its codename union as `XCodename`, maps
descriptive names to it in `X_CODENAME`, and resolves the prop with `toXCodename()` at the top.

- Use the descriptive value in new code and in doc examples. Write a codename only to match code
  that already uses it.
- Never remove a codename from a component's union: that breaks production screens.
- A new value gets a descriptive name only. Do not invent a new codename.
- Only the values in a component's own interface are allowed. Copy them from the component's doc,
  which lists the descriptive names and the codename each one replaces.
