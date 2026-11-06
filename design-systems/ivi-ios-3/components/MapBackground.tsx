import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import type { CSSProperties, Ref } from 'react';
import { runtimeVars } from './internal/runtime';
import type { ComponentVariants, PropMeta, Range, Text } from './types';

export type MapCenter = [
    longitude: number,
    latitude: number,
];

/* Local MapLibre map type: the package types are not available without npm, so only the used methods are typed. */
export type MapLibreMapInstance = {
    remove: () => void;
    resize: () => void;
    jumpTo: (options: { center?: MapCenter; zoom?: number }) => void;
    setStyle: (styleUrl: string) => void;
    once: (eventName: string, listener: () => void) => unknown;
    off: (eventName: string, listener: () => void) => unknown;
    [key: string]: unknown;
};

/* The global `maplibregl` object loaded from the CDN (Marker, Popup, NavigationControl, …). */
export type MapLibreNamespace = {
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

export type MapBackgroundHandle = {
    getMap: () => MapLibreMapInstance | null;
    getMapLibre: () => MapLibreNamespace | null;
};

export type MapBackgroundProps = {
    ref?: Ref<MapBackgroundHandle>;
    center?: MapCenter;
    zoom?: Range<0, 22>;
    styleUrl?: Text;
    height?: CSSProperties["height"];
    className?: Text;
    onMapReady?: (map: MapLibreMapInstance, maplibregl: MapLibreNamespace) => void;
};

/* The UMD build of MapLibre creates the global window.maplibregl. */
const MAPLIBRE_VERSION = "5.23.0";
const MAPLIBRE_SCRIPT_URL = `https://unpkg.com/maplibre-gl@${MAPLIBRE_VERSION}/dist/maplibre-gl.js`;
const MAPLIBRE_CSS_URL = `https://unpkg.com/maplibre-gl@${MAPLIBRE_VERSION}/dist/maplibre-gl.css`;
const MAPLIBRE_SCRIPT_ID = "map-background-maplibre-script";
const MAPLIBRE_CSS_ID = "map-background-maplibre-css";

type MapLibreWindow = Window & {
    maplibregl?: MapLibreNamespace;
    __mapLibreLoadingPromise?: Promise<MapLibreNamespace>;
};

const ensureMapLibreCss = () => {
    if (typeof document === "undefined" || document.getElementById(MAPLIBRE_CSS_ID)) {
        return;
    }
    const link = document.createElement("link");
    link.id = MAPLIBRE_CSS_ID;
    link.rel = "stylesheet";
    link.href = MAPLIBRE_CSS_URL;
    document.head.appendChild(link);
};

const loadMapLibre = (): Promise<MapLibreNamespace> => {
    if (typeof window === "undefined" || typeof document === "undefined") {
        return Promise.reject(new Error("MapLibre можно загрузить только в браузере"));
    }
    const browserWindow = window as MapLibreWindow;
    ensureMapLibreCss();
    // Already loaded by another instance.
    if (browserWindow.maplibregl) {
        return Promise.resolve(browserWindow.maplibregl);
    }
    // Another instance has started loading.
    if (browserWindow.__mapLibreLoadingPromise) {
        return browserWindow.__mapLibreLoadingPromise;
    }
    browserWindow.__mapLibreLoadingPromise = new Promise<MapLibreNamespace>((resolve, reject) => {
        const resolveFromWindow = () => {
            if (browserWindow.maplibregl) {
                resolve(browserWindow.maplibregl);
                return;
            }
            reject(new Error("Скрипт MapLibre загрузился, но window.maplibregl не появился"));
        };
        const rejectLoading = () => {
            reject(new Error("Не удалось загрузить MapLibre через CDN"));
        };
        const existingScript = document.getElementById(MAPLIBRE_SCRIPT_ID) as HTMLScriptElement | null;
        if (existingScript) {
            existingScript.addEventListener("load", resolveFromWindow, { once: true });
            existingScript.addEventListener("error", rejectLoading, { once: true });
            return;
        }
        const script = document.createElement("script");
        script.id = MAPLIBRE_SCRIPT_ID;
        script.src = MAPLIBRE_SCRIPT_URL;
        script.async = true;
        script.addEventListener("load", resolveFromWindow, { once: true });
        script.addEventListener("error", rejectLoading, { once: true });
        document.head.appendChild(script);
    }).catch((error) => {
        // Allow a retry after a failed load.
        browserWindow.__mapLibreLoadingPromise = undefined;
        throw error;
    });
    return browserWindow.__mapLibreLoadingPromise;
};

const DEFAULT_CENTER: MapCenter = [13.388, 52.517];
const DEFAULT_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";

/**
 * Section only, always full width. A live map filling the screen, with a marker on it; not a poster and not an empty layout band.
 * This is the map block itself. Do not put a poster here, and do not use the empty Section shell in its place.
 * center and zoom move the camera. The block stays one full-width map. Copy:
 * - Default · Berlin — <MapBackground height={320} />.
 * @labels ivi, component
 */
const MapBackground = ({
    ref,
    center = DEFAULT_CENTER,
    zoom = 9.5,
    styleUrl = DEFAULT_STYLE_URL,
    height = 500,
    className = '',
    onMapReady,
}: MapBackgroundProps) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<MapLibreMapInstance | null>(null);
    const mapLibreRef = useRef<MapLibreNamespace | null>(null);
    const appliedStyleUrlRef = useRef(styleUrl);
    const latestPropsRef = useRef({ center, zoom, styleUrl, onMapReady });
    const [error, setError] = useState<string | null>(null);
    const [settled, setSettled] = useState(false);

    // Props may change while the CDN is still loading; the map is created from the latest ones.
    latestPropsRef.current = { center, zoom, styleUrl, onMapReady };

    useImperativeHandle(ref, () => ({
        getMap: () => mapRef.current,
        getMapLibre: () => mapLibreRef.current,
    }), []);

    // The map is created once.
    useEffect(() => {
        const container = containerRef.current;
        if (!container) {
            return;
        }
        let disposed = false;
        let resizeObserver: ResizeObserver | null = null;
        let handleWindowResize: (() => void) | null = null;
        let handleMapLoad: (() => void) | null = null;
        setError(null);
        loadMapLibre()
            .then((maplibregl) => {
                if (disposed) {
                    return;
                }
                const current = latestPropsRef.current;
                const map = new maplibregl.Map({
                    container,
                    style: current.styleUrl,
                    center: current.center,
                    zoom: current.zoom,
                    // The export reads the WebGL canvas back; a discarded buffer exports as black.
                    canvasContextAttributes: { preserveDrawingBuffer: true },
                });
                if (disposed) {
                    map.remove();
                    return;
                }
                mapRef.current = map;
                mapLibreRef.current = maplibregl;
                appliedStyleUrlRef.current = current.styleUrl;
                handleMapLoad = () => {
                    if (disposed) {
                        return;
                    }
                    latestPropsRef.current.onMapReady?.(map, maplibregl);
                };
                map.once("load", handleMapLoad);
                map.once("idle", () => {
                    if (!disposed) {
                        setSettled(true);
                    }
                });
                if (typeof ResizeObserver !== "undefined") {
                    resizeObserver = new ResizeObserver(() => {
                        map.resize();
                    });
                    resizeObserver.observe(container);
                } else {
                    handleWindowResize = () => {
                        map.resize();
                    };
                    window.addEventListener("resize", handleWindowResize);
                }
            })
            .catch((loadingError: unknown) => {
                if (disposed) {
                    return;
                }
                const message = loadingError instanceof Error ? loadingError.message : "Не удалось загрузить карту";
                console.error("[MapBackground]", loadingError);
                setError(message);
                setSettled(true);
            });
        return () => {
            disposed = true;
            resizeObserver?.disconnect();
            if (handleWindowResize) {
                window.removeEventListener("resize", handleWindowResize);
            }
            const map = mapRef.current;
            if (map && handleMapLoad) {
                map.off("load", handleMapLoad);
            }
            map?.remove();
            mapRef.current = null;
            mapLibreRef.current = null;
        };
    }, []);

    // Center and zoom update without recreating the map.
    useEffect(() => {
        mapRef.current?.jumpTo({ center: [center[0], center[1]], zoom });
    }, [center[0], center[1], zoom]);

    // The style changes without recreating the map.
    useEffect(() => {
        const map = mapRef.current;
        if (!map || appliedStyleUrlRef.current === styleUrl) {
            return;
        }
        appliedStyleUrlRef.current = styleUrl;
        map.setStyle(styleUrl);
    }, [styleUrl]);

    return (
        <div
            className={['relative h-runtime min-h-0 w-full min-w-0 overflow-hidden bg-map-background-surface', className].join(' ')}
            style={runtimeVars({ height })}
            aria-busy={settled ? undefined : true}
        >
            <div ref={containerRef} className="absolute inset-0 size-full" />
            {error && (
                <div className="absolute inset-0 box-border flex items-center justify-center bg-map-background-error-surface p-6 text-center text-callout leading-map-background-error text-map-background-error-text">
                    {error}
                </div>
            )}
        </div>
    );
};

MapBackground.displayName = "MapBackground";

export const mapBackgroundMeta = {
    zoom: { label: 'Zoom' },
    styleUrl: { label: 'Map style URL' },
    ref: { hidden: true },
    className: { hidden: true },
    onMapReady: { hidden: true },
} satisfies PropMeta<MapBackgroundProps>;

export const mapBackgroundVariants = [
    { name: 'Default · Berlin', element: <MapBackground height={320} /> },
    { name: 'Moscow', element: <MapBackground height={320} center={[37.6176, 55.7558]} zoom={10} /> },
    { name: 'Close view', element: <MapBackground height={320} zoom={15} /> },
    { name: 'Overview', element: <MapBackground height={320} zoom={4} /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="h-screen w-full bg-surface-base-page">
        <MapBackground height="100%" />
    </div>
);

export { MapBackground };
export { Preview as MapBackgroundPreview };
