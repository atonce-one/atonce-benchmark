Part, not a section. One rounded reason row with a checkbox; not a settings switch and not the survey page.
Survey stacks these in a Section. Do not replace it with Cell or with Switcher.
Copy one of these:
- Off — <CheckOption label="Слишком дорого" />.
- On — <CheckOption label="Слишком дорого" defaultChecked />.

## Use

`window.Ivi.CheckOption`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Off
<CheckOption label="Слишком дорого" />

// On
<CheckOption label="Слишком дорого" defaultChecked />

// Disabled
<CheckOption label="Не пользуюсь" disabled />
```

## Props

```ts
type CheckOptionProps = {
    label: Text;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
};
```
