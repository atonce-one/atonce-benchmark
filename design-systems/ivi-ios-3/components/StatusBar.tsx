import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Sticky } from './Sticky';
import type { ComponentVariants, ImagePath, PropMeta } from './types';

type StatusBarLayout = 'default' | 'compact';
type StatusBarSurface = 'opaque' | 'transparent';

type StatusBarProps = {
    layout?: StatusBarLayout;
    surface?: StatusBarSurface;
    imageSrc?: ImagePath;
};

// Both layouts share one non-shrinking 54px status area.
const HEIGHT_CLASS = 'box-border h-status-bar min-h-status-bar max-h-status-bar shrink-0';

const LAYOUT_CLASS: Record<StatusBarLayout, string> = {
    default: 'px-6',
    compact: 'pr-6 pl-status-bar-compact-inset',
};

const SURFACE_CLASS: Record<StatusBarSurface, string> = {
    opaque: 'bg-surface-base-page',
    transparent: 'bg-transparent',
};

/**
 * Section, top of the screen only. The thin system strip with the time and the signal icons; not the app navigation bar.
 * Time, cellular, Wi-Fi and battery. Navbar may include it. Do not use it instead of the bar that has a title and the account.
 * Copy one of these:
 * - Default — <StatusBar />.
 * - Compact — <StatusBar layout="compact" />.
 * - Compact · artwork — <StatusBar layout="compact" imageSrc="/asset-manager/ivi/ios/files/images/search-background.jpeg" />.
 * - Transparent — <StatusBar surface="transparent" />.
 * - Transparent · compact — <StatusBar layout="compact" surface="transparent" />.
 * @labels ivi, section
 */
const StatusBar = ({ layout = 'default', surface = 'opaque', imageSrc }: StatusBarProps) => {
    const anchorRef = useRef<HTMLDivElement>(null);
    const [hasPinnedHost, setHasPinnedHost] = useState(false);
    const useStatusBarLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

    useStatusBarLayoutEffect(() => {
        const anchor = anchorRef.current;
        if (!anchor) return;
        setHasPinnedHost(Boolean(
            anchor.parentElement?.closest('[data-sticky-side="top"]') ||
            anchor.closest('[data-statusbar-preview]')
        ));
    }, []);

    const barClasses = [
        HEIGHT_CLASS,
        'relative isolate flex w-full items-center justify-between overflow-hidden',
        LAYOUT_CLASS[layout] ?? LAYOUT_CLASS.default,
        SURFACE_CLASS[surface] ?? SURFACE_CLASS.opaque,
    ].join(' ');
    const indicators = (
        <>
            {imageSrc && (
                <img
                    className="pointer-events-none absolute top-0 left-0 -z-1 h-dvh w-full max-w-none object-cover object-top"
                    src={imageSrc}
                    alt=""
                    aria-hidden="true"
                />
            )}
            <div className="flex h-status-bar-row items-center justify-start pt-status-bar-time-offset">
                <img src="/asset-manager/ivi/ios/files/images/statusbar-time.svg" alt="Time" className="h-status-bar-icon w-auto" />
            </div>
            <div className="flex h-status-bar-row items-center justify-end gap-status-bar-levels-gap pt-px pr-px">
                <img src="/asset-manager/ivi/ios/files/images/statusbar-cellular.svg" alt="Cellular" className="h-status-bar-icon w-auto" />
                <img src="/asset-manager/ivi/ios/files/images/statusbar-wifi.svg" alt="WiFi" className="h-status-bar-icon w-auto" />
                <img src="/asset-manager/ivi/ios/files/images/statusbar-battery.svg" alt="Battery" className="h-status-bar-icon w-auto" />
            </div>
        </>
    );

    if (hasPinnedHost) {
        return <div ref={anchorRef} className={barClasses} data-statusbar="true">{indicators}</div>;
    }

    return (
        <div ref={anchorRef} className={`${HEIGHT_CLASS} w-full`}>
            <Sticky side="top" zIndex={20} disableBodyPadding stackChildren={false}>
                <div className={barClasses} data-statusbar="true">{indicators}</div>
            </Sticky>
        </div>
    );
};

export const statusBarMeta = {
    layout: { label: 'Layout' },
    surface: { label: 'Surface' },
    imageSrc: { hideable: true, label: 'Artwork' },
} satisfies PropMeta<StatusBarProps>;

export const statusBarVariants = [
    { name: 'Default', element: <StatusBar /> },
    { name: 'Compact', element: <StatusBar layout="compact" /> },
    { name: 'Compact · artwork', element: <StatusBar layout="compact" imageSrc="/asset-manager/ivi/ios/files/images/search-background.jpeg" /> },
    { name: 'Transparent', element: <StatusBar surface="transparent" /> },
    { name: 'Transparent · compact', element: <StatusBar layout="compact" surface="transparent" /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div data-statusbar-preview className="flex flex-col gap-3 bg-surface-base-weak-plate p-6 font-sans">
        <span className="text-callout leading-preview-label font-medium text-text-base-secondary">Compact · 54px</span>
        <StatusBar layout="compact" />
        <span className="text-callout leading-preview-label font-medium text-text-base-secondary">Compact · непрозрачная подложка с изображением</span>
        <StatusBar layout="compact" imageSrc="/asset-manager/ivi/ios/files/images/search-background.jpeg" />
        <span className="text-callout leading-preview-label font-medium text-text-base-secondary">Transparent · Default / Compact · 54px</span>
        <div className="overflow-hidden rounded-md bg-linear-135 from-surface-brand-primary to-surface-base-page">
            <StatusBar surface="transparent" />
            <StatusBar layout="compact" surface="transparent" />
        </div>
        <span className="text-callout leading-preview-label font-medium text-text-base-secondary">Default · 54px</span>
        <div className="overflow-hidden rounded-md bg-surface-base-page">
            <StatusBar />
        </div>
    </div>
);

export { StatusBar };
export { Preview as StatusBarPreview };
