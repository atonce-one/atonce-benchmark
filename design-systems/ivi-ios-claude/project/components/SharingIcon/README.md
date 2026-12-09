Part, not a section. A family-sharing glyph (member, join, invitation); not a device icon and not a person photo.
Do not confuse it with DeviceIcon or with a person's photo.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Join · 16 — <SharingIcon name="join" />.
- Member · 32 — <SharingIcon name="subscription_member" size={32} />.
- Invitation · 56 — <SharingIcon name="invitation" size={56} />.

## Use

`window.Ivi.SharingIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Join · 16
<SharingIcon name="join" />

// Invitation · 16
<SharingIcon name="invitation" />

// Member · 32
<SharingIcon name="subscription_member" size={32} />

// Invitation · 56
<SharingIcon name="invitation" size={56} />
```

## Props

```ts
type SharingName = "subscription_member" | "join" | "invitation";

type SharingIconSize = 16 | 20 | 32 | 40 | 56 | 64 | 72;

type SharingIconProps = {
    name: SharingName;
    size?: SharingIconSize;
    className?: Text;
};
```
