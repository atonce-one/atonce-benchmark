Section only, always full width. A live map filling the screen, with a marker on it; not a poster and not an empty layout band.
This is the map block itself. Do not put a poster here, and do not use the empty Section shell in its place.
center and zoom move the camera. The block stays one full-width map. Copy:
- Default · Berlin — <MapBackground height={320} />.

## Use

`window.Ivi.MapBackground`, from `components/bundle.js`. Its classes are in `components/bundle.css`.

## Examples

```tsx
// Default · Berlin
<MapBackground height={320} />

// Moscow
<MapBackground height={320} center={[37.6176, 55.7558]} zoom={10} />

// Close view
<MapBackground height={320} zoom={15} />

// Overview
<MapBackground height={320} zoom={4} />
```

## Props

```ts
type MapCenter = [
    longitude: number,
    latitude: number,
];

type MapLibreMapInstance = {
    remove: () => void;
    resize: () => void;
    jumpTo: (options: { center?: MapCenter; zoom?: number }) => void;
    setStyle: (styleUrl: string) => void;
    once: (eventName: string, listener: () => void) => unknown;
    off: (eventName: string, listener: () => void) => unknown;
    [key: string]: unknown;
};

type MapLibreNamespace = {
    Map: new (options: {
        container: HTMLElement;
        style: Text;
        center: MapCenter;
        zoom: number;
        attributionControl?: boolean;
        [key: string]: unknown;
    }) => MapLibreMapInstance;
    [key: string]: unknown;
};

type MapBackgroundHandle = {
    getMap: () => MapLibreMapInstance | null;
    getMapLibre: () => MapLibreNamespace | null;
};

type MapBackgroundProps = {
    ref?: Ref<MapBackgroundHandle>;
    center?: MapCenter;
    zoom?: Range<0, 22>;
    styleUrl?: Text;
    height?: CSSProperties["height"];
    className?: Text;
    onMapReady?: (map: MapLibreMapInstance, maplibregl: MapLibreNamespace) => void;
};

type MapLibreWindow = Window & {
    maplibregl?: MapLibreNamespace;
    __mapLibreLoadingPromise?: Promise<MapLibreNamespace>;
};
```
