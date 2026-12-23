Part, not a section. A status symbol (add, close, success, warning); not an arrow and not a general interface icon.
Do not confuse it with ArrowIcon or with search and home from DefaultIcon.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Close · 20 — <SymbolIcon name="close" size={20} />.
- Default size · 16 — <SymbolIcon name="add" />.
- Age limit · 56 — <SymbolIcon name="age_limit_16" size={56} />.
- Tinted · brand — <SymbolIcon name="warning" size={20} color="currentColor" className="text-text-brand-primary" />.

## Use

`window.Ivi.SymbolIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Close · 20
<SymbolIcon name="close" size={20} />

// Success · 20
<SymbolIcon name="success" size={20} />

// Default size · 16
<SymbolIcon name="add" />

// Age limit · 56
<SymbolIcon name="age_limit_16" size={56} />

// Tinted · brand
<SymbolIcon name="warning" size={20} color="currentColor" className="text-text-brand-primary" />
```

## Props

```ts
type SymbolName = "add" | "bug_report" | "close" | "close_bold" | "download_simple" | "error" | "error_solid" | "pause" | "pause_downloading" | "paywall" | "round_play" | "round_remove" | "selected" | "success" | "success_fill" | "success_solid" | "success_round" | "stop_loading" | "warning" | "warning_blank" | "warning_filled" | "age_limit_00" | "age_limit_06" | "age_limit_12" | "age_limit_16" | "check" | "no";

type SymbolIconSize = 8 | 12 | 16 | 20 | 32 | 40 | 56 | 72;

type SymbolIconProps = {
    color?: Color;
    name: SymbolName;
    size?: SymbolIconSize;
    className?: Text;
};
```
