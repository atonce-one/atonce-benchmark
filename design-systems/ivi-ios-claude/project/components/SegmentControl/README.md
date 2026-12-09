Part, not a section. A two-way pill that switches the field under it; not category chips and not underline tabs.
Auth uses it above the phone or email field. Do not replace it with CategoryTabs or ScrollableTabs.
Copy one of these:
- Phone — <SegmentControl />.
- Email — <SegmentControl defaultValue={1} />.

## Use

`window.Ivi.SegmentControl`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Phone
<SegmentControl />

// Email
<SegmentControl defaultValue={1} />
```

## Props

```ts
type SegmentItem = {
    label: Text;
};

type SegmentControlProps = {
    items?: SegmentItem[];
    value?: number;
    defaultValue?: number;
    onChange?: (index: number) => void;
    ariaLabel?: Text;
};
```
