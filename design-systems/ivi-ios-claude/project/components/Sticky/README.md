Part, not a section. Pins whatever chrome you give it to the top or bottom edge; not the bar itself.
It does not draw a bar: it pins an existing one to the screen edge and keeps the parent's offset. Do not choose it instead of Navbar, TabBarApp or StatusBar.
Copy one of these:
- Top chrome — <Sticky side="top" disableBodyPadding stackChildren={false} children />.
- Bottom chrome — <Sticky side="bottom" disableBodyPadding stackChildren={false} children />.
- Stacked bottom layers — <Sticky side="bottom" disableBodyPadding children />.

## Use

`window.Ivi.Sticky`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Top chrome
(
            <Sticky side="top" disableBodyPadding stackChildren={false}>
                <div className="bg-surface-base-plate p-3 text-center font-sans text-callout text-text-base-primary">Top</div>
            </Sticky>
        )

// Bottom chrome
(
            <Sticky side="bottom" disableBodyPadding stackChildren={false}>
                <div className="bg-surface-base-plate p-3 text-center font-sans text-callout text-text-base-primary">Bottom</div>
            </Sticky>
        )

// Stacked bottom layers
(
            <Sticky side="bottom" disableBodyPadding>
                <div className="bg-surface-base-weak-elevated p-3 text-center font-sans text-callout text-text-base-primary">Мини-плеер</div>
                <div className="bg-surface-base-plate p-3 text-center font-sans text-callout text-text-base-primary">Таббар</div>
            </Sticky>
        )
```

## Props

```ts
type StickySide = 'top' | 'bottom';

type StickyProps = {
    side?: StickySide;
    zIndex?: number;
    children?: ReactNode;
    htmlChildren?: ReactNode;
    disableBodyPadding?: boolean;
    stackChildren?: boolean;
    childZIndexStart?: number;
    childZIndexStep?: number;
};

type StickyPaddingEntry = {
    value: Text;
    priority: Text;
    variableValue: Text;
    variablePriority: Text;
    base: number;
    applied: Text;
    layers: Map<object, number>;
};
```
