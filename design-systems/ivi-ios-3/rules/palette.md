---
tags: [tokens]
description: The ivi token vocabulary (one dark theme) and how to choose a token; use only this vocabulary.
---

# Palette and scales

`styles/theme.css` is the only source of truth for visual tokens. ivi has one dark theme: values are
flat, there is no Light/Dark layer, no `dark:` variant and no `data-theme`. Use only tokens that
already exist and semantically match the intended role. Do not invent token names, arbitrary
values, raw colours or inline styles.

How the vocabulary is organised:

- **Colours by role**: `surface-*` backgrounds (`surface-base-page`, `surface-base-plate`,
  `surface-brand-primary`, …), `text-*`, `icon-*`, `border-*`, `scrim-*`. A utility is the property
  prefix plus the token: `bg-surface-base-plate`, `text-text-base-secondary`, `border-border-overlay-medium`.
- **Domain tokens** are named after one component (`--color-button-*`, `--spacing-poster-*`,
  `--radius-avatar-*`) and are used only inside that component. Never borrow another component's
  domain token for its value.
- **Spacing**: the 4px grid `0 px 0.5 1 1.5 2 2.5 3 3.5 4 … 12 14 16 18 20` plus layout tokens
  (`status-bar`, `tabbar`). Every `p-* m-* gap-* w-* h-* size-* inset-*` utility reads it.
- **Type**: one family `font-sans` (iviSansBase), weights `font-regular` / `font-medium` / `font-bold`,
  and sizes that carry their line-height (`text-hero` 88 … `text-nano` 9).
- **Radius**: `rounded-sm` 4, `rounded-md` 12, `rounded-lg` 16, `rounded-full`, plus domain radii.
- **Runtime values** (a colour or image from props, a measured width) are not tokens: they go
  through `runtimeVars` and a `*-runtime-*` utility, see `rules/components.md`.

If no suitable token exists, explain the missing semantic role, propose the token and its value,
and wait for explicit user confirmation before editing the theme or using a substitute.

@styles/theme.css
