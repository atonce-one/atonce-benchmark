Part, not a section. A device glyph (phone, laptop, Smart TV, console, browser); not a general interface icon.
Sits in the account device list. Do not replace it with DefaultIcon or with a family-sharing icon.
name is any glyph from this component's union. Copy a row for the size or the tint:
- Mobile · 20 — <DeviceIcon name="mobile" size={20} />.
- Default size · 16 — <DeviceIcon name="browser" />.
- Tinted · tertiary — <DeviceIcon name="smart_tv" size={32} color="currentColor" className="text-icon-base-tertiary" />.

## Use

`window.Ivi.DeviceIcon`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Mobile · 20
<DeviceIcon name="mobile" size={20} />

// Laptop · 20
<DeviceIcon name="laptop" size={20} />

// Default size · 16
<DeviceIcon name="browser" />

// Tinted · tertiary
<DeviceIcon name="smart_tv" size={32} color="currentColor" className="text-icon-base-tertiary" />
```

## Props

```ts
type DeviceName = "any_dev" | "browser" | "consoles" | "desktop_devices" | "laptop" | "mobile" | "smart_tv" | "smart_tv_promo" | "telephone" | "tv_consoles" | "tv_plus";

type DeviceIconSize = 16 | 20 | 32 | 40 | 56 | 72;

type DeviceIconProps = {
    name: DeviceName;
    size?: DeviceIconSize;
    className?: Text;
    color?: Color;
};
```
