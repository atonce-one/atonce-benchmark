---
tags: [components]
description: "Component contract: semantic prop types pick the inspector editor, meta, gallery variants, Preview, styling through tokens, and additive-only editing"
---

# ivi Components

A base component is a generic building block that knows nothing about pages. Sections compose
components (`rules/sections.md`); screens compose sections (`rules/pages.md`).

Every component is a flat file `components/Name.tsx`: no subfolders, no CSS module, no companion
Markdown. A sibling is imported as `./Sibling`, by the name it exports. Private helpers live in
`components/internal/` and are not catalogue entries.

**A component's props are a user interface.** The inspector builds itself from them: every visible
prop becomes a control, its editor is chosen by its *type*, and its wording comes from its *name*
and meta. An extra prop is clutter, a missing prop reads as "this cannot be changed", and a colour
typed as `string` gets a text box instead of a swatch.

## File order

```text
1. Imports           — react hooks by name, siblings, ./internal/*, types from ./types
2. Types             — unions, item shapes, NameProps
3. Lookup objects    — Record<Variant, string> class maps
4. Doc comment + component
5. nameMeta, nameVariants
6. Preview (+ preview-only helpers)
7. export { Name }; export { Preview as NamePreview };
```

The doc comment sits right above the component: one English sentence on what it is, then
`@labels ivi, component` (`ivi, section` for sections, `ivi, icon` for icon families). Props are
documented by their types and meta, not by JSDoc tables.

## Types pick the editor

The semantic aliases come from `./types` — never redeclare them locally:

| Value | Type |
|---|---|
| a title, a label, a button caption | `Text` |
| a description, a review, anything that wraps | `Multiline` |
| a colour, including a background override | `Color` |
| a date with a calendar | `DateString` |
| an `/asset-manager/ivi/ios/files/...` poster, avatar, logo | `ImagePath` |
| a bounded number: spacing step, percentage, count | `Range<0, 12>`, `Range<0, 100>` |
| a closed set of variants | a string union in this file |
| an on/off state | `boolean` |
| a repeated group of fields | `{ … }[]` |

- A union lives in the same file as the props that use it, so the inspector resolves it to a select.
- A repeated group is an array, not `poster1 / poster2 / poster3`.
- Editable content is a prop (`title`, `label`, `text`), not `children`. Existing components that
  already accept `children` keep them.
- Names follow `rules/props-naming.md`. Enum values are descriptive (`style="primary"`,
  `size={40}`, `composition="plain"`). Old codenames (`kioshi`, `shinnok`, `tebhat`) stay in the
  union as aliases and are never removed.

## Meta

```tsx
export const subscriptionCardMeta = {
    posters: { label: 'Posters', hideable: true },
    statusText: { hideable: true },
    onButtonClick: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<SubscriptionCardProps>;
```

- `hidden` — the prop exists for code, not for the inspector: callbacks, `className`, `aria*`,
  `ReactNode` slots, `show*` flags a real value already implies.
- `hideable` — a genuine piece of the design a screen may do without: a subtitle, a badge, a hint.
  Decide it for every prop; a size, a variant or a required value is not hideable.
- `label` — only when the code name would read badly. Do not restate the name.

`satisfies` keeps meta honest: a key that is not a real prop fails the type check.

## Variants and Preview

`nameVariants` is the gallery an agent copies from: 3–8 entries named for what they show
(`'Primary · large'`, `'With rating'`, `'Disabled'`), each a literal element — literal values,
arrays and objects, other DS components; no locals, spreads, `.map` or handlers. Use real ivi
content (`rules/texts.md`) and real asset URLs.

`Preview` is the showcase: every meaningful state, grouped under headings, on
`bg-surface-base-page`. Local state, handlers and preview-only helpers are fine there.

Give every editable prop a default that reads as real content; the inspector opens on the defaults.

## Styling

- Utilities from the theme only (`rules/palette.md`). No arbitrary values, no `style={{…}}`, no raw
  `var(--…)`, hex or `rgb()` in class positions.
- Variants are `Record` lookups; states use `hover: active: focus-visible: disabled: aria-*:
  group-* data-[state=x]:`. Join classes with `[…].join(' ')` or a template string.
- Overriding a child component's own classes from the parent uses `*:` variants, not `!important`.
- A value only known at runtime goes through `style={runtimeVars({ … })}` and a `*-runtime-*`
  utility. Static geometry never does.
- Gradients, masks, keyframes and other multi-declaration effects are named `@utility` rules in
  `styles/source.css`, named after the component.
- Touch targets add `tap-highlight-transparent`.

## Editing an existing component

The catalogue is in production and screens depend on it, so an edit is additive:

- Do not rename or drop a prop, and do not change a historical enum value. Retyping `string` to
  `ImagePath` is safe; renaming `poster1` is not.
- When parallel props become an array, keep the old ones as `hidden` fallbacks.
- `Candidate*` components belong to whoever works on that task. Leave them alone.
- A change that cannot be made additively needs a new component.
