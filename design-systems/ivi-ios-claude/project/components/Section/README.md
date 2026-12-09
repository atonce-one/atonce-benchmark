Section. The empty spacing shell: padding, background and gap. A page child when no domain section fits, with parts in its children; not a shelf, not a hero, not a button.
It only holds outer spacing, side padding, background and gap. Do not choose it as a shelf or a hero; other components supply the content.
Copy one of these:
- Joined rows — <Section gap="Joined" background="Primary" />.
- Primary background — <Section background="Primary" />.
- Secondary · padded — <Section background="Secondary" spacingTop={6} spacingBottom={8} />.
- Escape inside primary — <Section background="Primary"><Section background="Secondary" sidePadding="Escape" spacingTop={6} spacingBottom={6}><div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">Escape</div></Section></Section>.
- Custom colour — <Section backgroundColor="#1f1f1f" spacingTop={4} spacingBottom={4} gap="Tight" />.

## Use

`window.Ivi.Section`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Joined rows
(
            <Section gap="Joined" background="Primary">
                <div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">Joined</div>
                <div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">Second row</div>
            </Section>
        )

// Primary background
(
            <Section background="Primary">
                <div className="font-bold text-text-base-primary">Default section</div>
            </Section>
        )

// Secondary · padded
(
            <Section background="Secondary" spacingTop={6} spacingBottom={8}>
                <div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">Padded section</div>
            </Section>
        )

// Escape inside primary
(
            <Section background="Primary">
                <Section background="Secondary" sidePadding="Escape" spacingTop={6} spacingBottom={6}>
                    <div className="rounded-md bg-surface-base-plate p-3 text-caption text-text-base-primary">Escape</div>
                </Section>
            </Section>
        )

// Custom colour
(
            <Section backgroundColor="#1f1f1f" spacingTop={4} spacingBottom={4} gap="Tight">
                <div className="text-body font-medium text-text-base-primary">Своя подложка</div>
                <div className="text-caption text-text-base-secondary">backgroundColor перекрывает background</div>
            </Section>
        )
```

## Props

```ts
type SectionSidePadding = "Default" | "None" | "Escape";

type SectionBackground = "Transparent" | "Primary" | "Secondary";

type SectionGap = "None" | "Joined" | "Tight" | "Small" | "Medium" | "Wide";

type SectionProps = {
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: SectionSidePadding;
    background?: SectionBackground;
    backgroundColor?: Color;
    gap?: SectionGap;
    className?: Text;
    ariaLabelledBy?: Text;
    children?: ReactNode;
};
```
