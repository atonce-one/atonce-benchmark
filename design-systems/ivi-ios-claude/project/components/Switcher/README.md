Part, not a section. The small on/off toggle used in a list row; not the row itself.
A track with a knob. Cell places it on the right. Do not choose it instead of the whole row.
Copy one of these:
- Off — <Switcher ariaLabel="Выключен" />.
- On — <Switcher ariaLabel="Включен" defaultChecked />.
- Disabled — <Switcher ariaLabel="Недоступен" disabled />.
- Disabled · on — <Switcher ariaLabel="Недоступен, включен" defaultChecked disabled />.

## Use

`window.Ivi.Switcher`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Off
<Switcher ariaLabel="Выключен" />

// On
<Switcher ariaLabel="Включен" defaultChecked />

// Disabled
<Switcher ariaLabel="Недоступен" disabled />

// Disabled · on
<Switcher ariaLabel="Недоступен, включен" defaultChecked disabled />
```

## Props

```ts
type SwitcherProps = {
    ariaLabel: Text;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
    className?: Text;
};
```
