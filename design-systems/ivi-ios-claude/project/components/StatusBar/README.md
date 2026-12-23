Section, top of the screen only. The thin system strip with the time and the signal icons; not the app navigation bar.
Time, cellular, Wi-Fi and battery. Navbar may include it. Do not use it instead of the bar that has a title and the account.
Copy one of these:
- Default — <StatusBar />.
- Compact — <StatusBar layout="compact" />.
- Compact · artwork — <StatusBar layout="compact" imageSrc="/asset-manager/ivi/ios/files/images/search-background.jpeg" />.
- Transparent — <StatusBar surface="transparent" />.
- Transparent · compact — <StatusBar layout="compact" surface="transparent" />.

## Use

`window.Ivi.StatusBar`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default
<StatusBar />

// Compact
<StatusBar layout="compact" />

// Compact · artwork
<StatusBar layout="compact" imageSrc="/asset-manager/ivi/ios/files/images/search-background.jpeg" />

// Transparent
<StatusBar surface="transparent" />

// Transparent · compact
<StatusBar layout="compact" surface="transparent" />
```

## Props

```ts
type StatusBarLayout = 'default' | 'compact';

type StatusBarSurface = 'opaque' | 'transparent';

type StatusBarProps = {
    layout?: StatusBarLayout;
    surface?: StatusBarSurface;
    imageSrc?: ImagePath;
};
```
