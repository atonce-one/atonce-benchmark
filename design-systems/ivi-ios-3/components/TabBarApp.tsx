import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import { Button } from './Button';
import { ButtonLoader } from './ButtonLoader';
import { DefaultIcon } from './DefaultIcon';
import { GenreIcon } from './GenreIcon';
import { runtimeVars } from './internal/runtime';
import { PlayerIcon } from './PlayerIcon';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type GenreIconName = ComponentProps<typeof GenreIcon>['name'];
type DefaultIconName = ComponentProps<typeof DefaultIcon>['name'];

type TabBarAppItem = {
    icon: Text;
    iconSrc?: ImagePath;
    iconType?: Text;
    label: Text;
    href?: Text;
    isWide?: boolean;
};

type TabBarAppPlayer = {
    title: Text;
    subtitle?: Text;
    imageSrc?: ImagePath;
    playing?: boolean;
    progress?: Range<0, 100>;
    inProgress?: boolean;
    enabled?: boolean;
    onPlayingChange?: (playing: boolean) => void;
    onClick?: () => void;
};

type TabBarAppProps = {
    hrefs?: (string | undefined)[];
    variant?: 'default' | 'withPlayer' | 'indicatorOnly';
    player?: TabBarAppPlayer;
    /* @deprecated Both values use the shared app geometry and scroll behavior. Omit on pages. */
    layout?: 'adaptive' | 'fixed';
    onItemClick?: (index: number) => void;
    /* @deprecated Use hrefs. Existing item icons, labels and widths are ignored so all screens share the app navigation. */
    items?: TabBarAppItem[];
    activeIndex?: number;
    showGradient?: boolean;
    animateOnScroll?: boolean;
    collapseDistance?: number;
    compactItemWidth?: number;
    parentBottomPadding?: number;
};

const tabBarAppDefaultItems: TabBarAppItem[] = [
    { icon: 'home', label: 'Лента' },
    { icon: 'search', label: 'Поиск' },
    { icon: 'audio', label: 'Аудио' },
    { icon: 'favorite', label: 'Моё' },
    { icon: 'signin', label: 'Войти' },
];

const TAB_BAR_HORIZONTAL_PADDING = 16;
const EXPANDED_WIDE_ITEM_WIDTH = 80;
const LABEL_HEIGHT = 16;
const EXPANDED_ITEM_GAP = 4;

// Icons are white masks of the asset; inactive tabs are dimmed.
const ICON_STATE_CLASS = {
    active: 'opacity-100 brightness-0 saturate-100 invert transition-opacity duration-160 motion-reduce:transition-none',
    inactive: 'opacity-48 brightness-0 saturate-100 invert transition-opacity duration-160 motion-reduce:transition-none',
};

const LABEL_STATE_CLASS = {
    active: 'text-tabbar-text-active',
    inactive: 'text-tabbar-text-inactive',
};

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const lerp = (from: number, to: number, progress: number) => from + (to - from) * progress;

const smoothstep = (progress: number) => progress * progress * (3 - 2 * progress);

/* Custom fixed layers can opt into legacy spacing. Normal-flow bars never mutate ancestors. */
const findBottomLayer = (element: HTMLElement): HTMLElement | null => {
    const view = element.ownerDocument.defaultView;
    if (!view) return null;
    let node = element.parentElement;
    while (node && node !== element.ownerDocument.body && node !== element.ownerDocument.documentElement) {
        const style = view.getComputedStyle(node);
        if ((style.position === 'fixed' || style.position === 'sticky') && style.bottom !== 'auto') return node;
        node = node.parentElement;
    }
    return null;
};

/**
 * Section, bottom of the screen only. A row of icon-and-label tabs, one of them current; not the top app bar.
 * The bottom app bar. Do not put it at the top, and do not use it instead of Navbar.
 * Copy one of these:
 * - My Stuff active — <TabBarApp activeIndex={3} />.
 * - Home active · no gradient — <TabBarApp activeIndex={0} showGradient={false} />.
 * - With player · playing — <TabBarApp variant="withPlayer" activeIndex={2} animateOnScroll={false} parentBottomPadding={0} player={{title: 'Part 1', subtitle: 'Shadows of the Teutons', imageSrc: '/asset-manager/ivi/ios/files/images/mini-player-cover.png', playing: true, progress: 50,}} /> (playing true).
 * - With player · loading — <TabBarApp variant="withPlayer" activeIndex={2} animateOnScroll={false} parentBottomPadding={0} player={{title: 'Part 1', subtitle: 'Shadows of the Teutons', inProgress: true, progress: 0}} />.
 * - With player · disabled — <TabBarApp variant="withPlayer" animateOnScroll={false} parentBottomPadding={0} player={{title: 'Part 1', imageSrc: '/asset-manager/ivi/ios/files/images/mini-player-cover.png', enabled: false, playing: false, progress: 25,}} /> (enabled false; playing false).
 * - Home indicator only — <TabBarApp variant="indicatorOnly" />.
 * @labels ivi, section
 */
const TabBarApp = ({
    items: legacyItems,
    hrefs,
    variant = 'default',
    player,
    onItemClick,
    activeIndex = 0,
    showGradient = true,
    animateOnScroll = true,
    collapseDistance = 120,
    compactItemWidth = 56,
    parentBottomPadding = 44,
}: TabBarAppProps) => {
    // Canonical app navigation is owned here; pages may only supply destinations and active state.
    const items = tabBarAppDefaultItems.map((item, index) => ({ ...item, href: hrefs?.[index] ?? legacyItems?.[index]?.href }));
    const [localPlaying, setLocalPlaying] = useState(true);
    const playerData: TabBarAppPlayer = player ?? { title: 'Part 1', subtitle: 'Shadows of the Teutons', progress: 50 };
    const hasPlayer = variant === 'withPlayer';
    const playerEnabled = playerData.enabled !== false;
    const playing = playerData.playing ?? localPlaying;
    const playerProgress = Number.isFinite(playerData.progress) ? Math.max(0, Math.min(100, playerData.progress ?? 0)) : 0;
    const togglePlaying = () => {
        if (!playerEnabled || playerData.inProgress) return;
        const next = !playing;
        if (playerData.playing === undefined) setLocalPlaying(next);
        playerData.onPlayingChange?.(next);
    };
    const wrapperRef = useRef<HTMLDivElement>(null);

    const extraPadding =
        variant === 'indicatorOnly' ? 0 : Number.isFinite(parentBottomPadding) ? Math.max(0, parentBottomPadding) : 44;
    // Sticky owns compensation. This effect only supports external fixed layers.
    useIsomorphicLayoutEffect(() => {
        const element = wrapperRef.current;
        if (!element || element.closest('[data-sticky-side]')) return;
        const layer = findBottomLayer(element);
        const target = layer?.parentElement;
        const view = element.ownerDocument.defaultView;
        if (!target || !view || extraPadding === 0) return;
        const value = target.style.getPropertyValue('padding-bottom');
        const priority = target.style.getPropertyPriority('padding-bottom');
        const base = Number.parseFloat(view.getComputedStyle(target).paddingBottom) || 0;
        const applied = `${base + extraPadding}px`;
        target.style.setProperty('padding-bottom', applied, priority);
        return () => {
            if (target.style.getPropertyValue('padding-bottom') !== applied) return;
            if (value) target.style.setProperty('padding-bottom', value, priority);
            else target.style.removeProperty('padding-bottom');
        };
    }, [extraPadding]);

    // Scroll-linked transformation. It runs every frame, so the runtime values are written straight to the
    // wrapper; the *-runtime-tabbar-* utilities fall back to the expanded state until the first frame.
    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper || variant === 'indicatorOnly') return;

        let animationFrameId: number | null = null;
        let wrapperWidth = 0;
        let shouldMeasure = true;
        const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

        const updateAnimation = () => {
            animationFrameId = null;
            if (shouldMeasure) {
                wrapperWidth = wrapper.clientWidth;
                shouldMeasure = false;
            }
            const scrollTop = Math.max(
                0,
                window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0,
            );
            const safeCollapseDistance = Number.isFinite(collapseDistance) ? Math.max(0, collapseDistance) : 120;
            let rawProgress = 0;
            if (animateOnScroll) {
                rawProgress =
                    safeCollapseDistance === 0 ? Number(scrollTop > 0) : clamp(scrollTop / safeCollapseDistance, 0, 1);
            }

            // Horizontal compaction runs across the entire animation.
            const densityProgress = reducedMotionQuery.matches ? Number(rawProgress > 0) : smoothstep(rawProgress);

            // Labels disappear before their layout slot starts collapsing, so glyphs are never visibly clipped.
            const labelOpacityRaw = clamp(rawProgress / 0.42, 0, 1);
            const labelLayoutRaw = clamp((rawProgress - 0.42) / 0.58, 0, 1);
            const labelOpacityProgress = reducedMotionQuery.matches ? Number(labelOpacityRaw > 0) : smoothstep(labelOpacityRaw);
            const labelLayoutProgress = reducedMotionQuery.matches ? Number(labelLayoutRaw > 0) : smoothstep(labelLayoutRaw);
            const labelOpacity = 1 - labelOpacityProgress;
            const labelLayoutVisibility = 1 - labelLayoutProgress;

            const expandedItemsWidth = Math.max(0, wrapperWidth - TAB_BAR_HORIZONTAL_PADDING);
            const safeCompactItemWidth = Number.isFinite(compactItemWidth) ? Math.max(40, compactItemWidth) : 56;
            const desiredCompactWidth = safeCompactItemWidth * items.length;
            const compactItemsWidth = Math.min(expandedItemsWidth, desiredCompactWidth);
            const currentItemsWidth = lerp(expandedItemsWidth, compactItemsWidth, densityProgress);
            const compactCellWidth = items.length > 0 ? compactItemsWidth / items.length : safeCompactItemWidth;
            const wideItemMinWidth = lerp(EXPANDED_WIDE_ITEM_WIDTH, compactCellWidth, densityProgress);
            const labelHeight = LABEL_HEIGHT * labelLayoutVisibility;
            const itemGap = EXPANDED_ITEM_GAP * labelLayoutVisibility;
            const labelTranslateY = -1 * labelOpacityProgress;
            const labelScale = lerp(1, 0.985, labelOpacityProgress);

            const vars = runtimeVars({
                'tabbar-collapse-progress': densityProgress.toFixed(4),
                'tabbar-items-width': `${currentItemsWidth.toFixed(3)}px`,
                'tabbar-wide-min-width': `${wideItemMinWidth.toFixed(3)}px`,
                'tabbar-label-opacity': labelOpacity.toFixed(4),
                'tabbar-label-height': `${labelHeight.toFixed(3)}px`,
                'tabbar-item-gap': `${itemGap.toFixed(3)}px`,
                'tabbar-label-translate-y': `${labelTranslateY.toFixed(3)}px`,
                'tabbar-label-scale': labelScale.toFixed(4),
            });
            for (const [name, value] of Object.entries(vars)) wrapper.style.setProperty(name, String(value));
        };

        const scheduleUpdate = () => {
            if (animationFrameId !== null) return;
            animationFrameId = window.requestAnimationFrame(updateAnimation);
        };
        const scheduleMeasurement = () => {
            shouldMeasure = true;
            scheduleUpdate();
        };

        updateAnimation();
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleMeasurement);
        const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleMeasurement) : null;
        resizeObserver?.observe(wrapper);
        if (typeof reducedMotionQuery.addEventListener === 'function') {
            reducedMotionQuery.addEventListener('change', scheduleUpdate);
        }

        return () => {
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleMeasurement);
            resizeObserver?.disconnect();
            if (typeof reducedMotionQuery.removeEventListener === 'function') {
                reducedMotionQuery.removeEventListener('change', scheduleUpdate);
            }
            if (animationFrameId !== null) window.cancelAnimationFrame(animationFrameId);
        };
    }, [variant, animateOnScroll, collapseDistance, compactItemWidth, items.length]);

    const renderIcon = (iconName: string, iconType: string, isActive: boolean) => {
        const iconClass = isActive ? ICON_STATE_CLASS.active : ICON_STATE_CLASS.inactive;
        if (iconType === 'genre') return <GenreIcon name={iconName as GenreIconName} size={24} className={iconClass} />;
        return <DefaultIcon name={iconName as DefaultIconName} size={20} className={iconClass} />;
    };

    if (variant === 'indicatorOnly') {
        return (
            <div ref={wrapperRef} className="relative h-tabbar-indicator-only w-full bg-transparent" aria-hidden="true">
                <span className="pointer-events-none absolute bottom-2 left-1/2 z-2 h-tabbar-home-indicator-h w-tabbar-home-indicator-compact -translate-x-1/2 rounded-full bg-text-base-primary" />
            </div>
        );
    }

    return (
        <div ref={wrapperRef} className="relative isolate w-full" data-tabbar-extra-padding={extraPadding}>
            {showGradient && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-tabbar-backdrop overflow-visible" aria-hidden="true">
                    <span className="pointer-events-none absolute -inset-x-0.5 -top-8 -bottom-0.5 z-0 bg-tabbar-blur-surface backdrop-blur-tabbar-soft backdrop-saturate-108 mask-tabbar-blur-soft" />
                    <span className="pointer-events-none absolute -inset-x-0.5 -top-8 -bottom-0.5 z-1 bg-tabbar-blur-surface backdrop-blur-tabbar-strong backdrop-saturate-108 mask-tabbar-blur-strong" />
                    <span className="pointer-events-none absolute -inset-x-0.5 top-0 -bottom-0.5 z-2 bg-tabbar-shade opacity-75" />
                </div>
            )}

            {hasPlayer && (
                <div className="relative z-1 px-4 pb-4">
                    <div
                        className="relative box-border flex h-14 min-w-0 items-center gap-3 overflow-hidden rounded-lg bg-surface-base-elevated p-2 font-sans text-text-base-primary backdrop-blur-tabbar-player"
                        aria-label="Mini player"
                        role="group"
                        aria-busy={playerData.inProgress || undefined}
                    >
                        <div
                            className={[
                                'flex min-w-0 flex-1 items-center gap-3 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-inverse-primary',
                                playerData.onClick ? 'cursor-pointer' : '',
                                playerEnabled ? '' : 'opacity-48',
                            ].join(' ')}
                            role={playerData.onClick ? 'button' : undefined}
                            tabIndex={playerData.onClick && playerEnabled ? 0 : undefined}
                            aria-label={playerData.onClick ? `Open: ${playerData.subtitle || playerData.title}` : undefined}
                            aria-disabled={!playerEnabled || undefined}
                            onClick={playerEnabled ? playerData.onClick : undefined}
                            onKeyDown={(event) => {
                                if (playerEnabled && playerData.onClick && (event.key === 'Enter' || event.key === ' ')) {
                                    event.preventDefault();
                                    playerData.onClick();
                                }
                            }}
                        >
                            {playerData.imageSrc && (
                                <img
                                    className="block size-10 flex-none rounded-tabbar-player-cover object-cover"
                                    src={playerData.imageSrc}
                                    alt=""
                                    width={40}
                                    height={40}
                                />
                            )}
                            <span className="flex min-w-0 flex-1 flex-col pb-0.5">
                                <span className="block truncate text-body-relaxed font-medium">{playerData.title}</span>
                                {playerData.subtitle && (
                                    <span className="block truncate text-caption font-regular text-text-base-tertiary">
                                        {playerData.subtitle}
                                    </span>
                                )}
                            </span>
                        </div>
                        <span className="flex size-9 flex-none items-center justify-center">
                            <Button
                                style="tertiary"
                                size={40}
                                paddingX="empty"
                                assetOnly
                                assetSize="medium"
                                disabled={!playerEnabled || Boolean(playerData.inProgress)}
                                ariaLabel={playerData.inProgress ? 'Loading' : playing ? 'Pause' : 'Resume playback'}
                                onClick={togglePlaying}
                                leftSide={
                                    playerData.inProgress ? <ButtonLoader size={20} /> : <PlayerIcon name={playing ? 'pause' : 'play'} size={20} />
                                }
                            />
                        </span>
                        <progress
                            className="absolute inset-x-0 bottom-0 block h-0.5 w-full appearance-none overflow-hidden rounded-none border-0 progress-tabbar-player"
                            max={100}
                            value={playerProgress}
                            aria-label="Playback progress"
                        />
                    </div>
                </div>
            )}
            <nav
                className="relative z-1 box-content flex h-tabbar items-end justify-center px-2 pb-tabbar-safe-area"
                aria-label="Main navigation"
            >
                <div className="mx-auto flex h-full w-runtime-tabbar-items max-w-full items-stretch justify-center">
                    {items.map((item, index) => {
                        const isActive = index === activeIndex;
                        return (
                            <a
                                key={`${item.icon}-${item.label}-${index}`}
                                href={item.href || '#'}
                                onClick={(event) => {
                                    if (onItemClick || !item.href) event.preventDefault();
                                    onItemClick?.(index);
                                }}
                                aria-current={isActive ? 'page' : undefined}
                                className={[
                                    'box-border flex h-full min-h-px flex-1 cursor-pointer flex-col items-center justify-center gap-runtime-tabbar-item no-underline',
                                    'focus-visible:rounded-button-32 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-overlay-strong',
                                    item.isWide ? 'min-w-runtime-tabbar-wide' : 'min-w-0',
                                ].join(' ')}
                            >
                                <div
                                    className="relative flex size-6 flex-none transform-gpu items-center justify-center *:inline-flex *:items-center *:justify-center"
                                    aria-hidden="true"
                                >
                                    {item.iconSrc ? (
                                        <img
                                            src={item.iconSrc}
                                            alt=""
                                            width={20}
                                            height={20}
                                            className={`block object-contain ${isActive ? ICON_STATE_CLASS.active : ICON_STATE_CLASS.inactive}`}
                                        />
                                    ) : (
                                        renderIcon(item.icon, item.iconType || 'default', isActive)
                                    )}
                                </div>
                                <span className="pointer-events-none box-border block h-runtime-tabbar-label w-full min-w-0 flex-none overflow-hidden">
                                    <span
                                        className={`box-border block h-4 w-full min-w-0 truncate text-center font-sans text-micro leading-tabbar-label font-medium motion-runtime-tabbar-label ${isActive ? LABEL_STATE_CLASS.active : LABEL_STATE_CLASS.inactive}`}
                                    >
                                        {item.label}
                                    </span>
                                </span>
                            </a>
                        );
                    })}
                </div>
            </nav>
            <span
                className="pointer-events-none absolute bottom-2 left-1/2 z-2 h-tabbar-home-indicator-h w-tabbar-home-indicator -translate-x-1/2 rounded-full bg-text-base-primary"
                aria-hidden="true"
            />
        </div>
    );
};

export const tabBarAppMeta = {
    onItemClick: { hidden: true },
    items: { hidden: true },
    hrefs: { hidden: true },
    layout: { hidden: true },
    showGradient: { hidden: true },
    animateOnScroll: { hidden: true },
    collapseDistance: { hidden: true },
    compactItemWidth: { hidden: true },
    parentBottomPadding: { hidden: true },
    player: { hideable: true },
} satisfies PropMeta<TabBarAppProps>;

export const tabBarAppVariants = [
    { name: 'My Stuff active', element: <TabBarApp activeIndex={3} animateOnScroll={false} parentBottomPadding={0} /> },
    {
        name: 'Home active · no gradient',
        element: <TabBarApp activeIndex={0} showGradient={false} animateOnScroll={false} parentBottomPadding={0} />,
    },
    {
        name: 'With player · playing',
        element: (
            <TabBarApp
                variant="withPlayer"
                activeIndex={2}
                animateOnScroll={false}
                parentBottomPadding={0}
                player={{
                    title: 'Part 1',
                    subtitle: 'Shadows of the Teutons',
                    imageSrc: '/asset-manager/ivi/ios/files/images/mini-player-cover.png',
                    playing: true,
                    progress: 50,
                }}
            />
        ),
    },
    {
        name: 'With player · loading',
        element: (
            <TabBarApp
                variant="withPlayer"
                activeIndex={2}
                animateOnScroll={false}
                parentBottomPadding={0}
                player={{ title: 'Part 1', subtitle: 'Shadows of the Teutons', inProgress: true, progress: 0 }}
            />
        ),
    },
    {
        name: 'With player · disabled',
        element: (
            <TabBarApp
                variant="withPlayer"
                animateOnScroll={false}
                parentBottomPadding={0}
                player={{
                    title: 'Part 1',
                    imageSrc: '/asset-manager/ivi/ios/files/images/mini-player-cover.png',
                    enabled: false,
                    playing: false,
                    progress: 25,
                }}
            />
        ),
    },
    { name: 'Home indicator only', element: <TabBarApp variant="indicatorOnly" /> },
] satisfies ComponentVariants;

const PREVIEW_COVER = '/asset-manager/ivi/ios/files/images/mini-player-cover.png';
const PREVIEW_LABEL = 'm-0 font-sans text-callout leading-tabbar-preview-label text-text-base-secondary';
const PREVIEW_STAGE = 'w-full overflow-hidden rounded-md';

const Preview = () => {
    const [active, setActive] = useState(3);
    const [playing, setPlaying] = useState(true);
    return (
        <div className="flex flex-col gap-6 bg-surface-base-weak-plate p-6">
            <p className={PREVIEW_LABEL}>Adaptive · select a tab</p>
            <div className={`${PREVIEW_STAGE} max-w-tabbar-preview bg-surface-base-page`}>
                <TabBarApp activeIndex={active} onItemClick={setActive} animateOnScroll={false} parentBottomPadding={0} />
            </div>
            <p className={PREVIEW_LABEL}>Shared layout · Audio active</p>
            <div className={`${PREVIEW_STAGE} max-w-tabbar-preview bg-surface-base-page`}>
                <TabBarApp activeIndex={2} animateOnScroll={false} parentBottomPadding={0} />
            </div>
            <p className={PREVIEW_LABEL}>No gradient · narrow layout</p>
            <div className={`${PREVIEW_STAGE} max-w-tabbar-preview-narrow bg-surface-base-page`}>
                <TabBarApp activeIndex={3} animateOnScroll={false} showGradient={false} parentBottomPadding={0} />
            </div>
            <p className={PREVIEW_LABEL}>With player · playing / paused</p>
            <div className={`${PREVIEW_STAGE} max-w-tabbar-preview bg-surface-base-page`}>
                <TabBarApp
                    variant="withPlayer"
                    activeIndex={2}
                    animateOnScroll={false}
                    parentBottomPadding={0}
                    player={{
                        title: 'Part 1',
                        subtitle: 'Shadows of the Teutons',
                        imageSrc: PREVIEW_COVER,
                        playing,
                        progress: 50,
                        onPlayingChange: setPlaying,
                    }}
                />
            </div>
            <p className={PREVIEW_LABEL}>Paused · long title · playback complete</p>
            <div className={`${PREVIEW_STAGE} max-w-tabbar-preview-narrow bg-surface-base-page`}>
                <TabBarApp
                    variant="withPlayer"
                    animateOnScroll={false}
                    parentBottomPadding={0}
                    player={{
                        title: 'Chapter 12. A long audiobook chapter title',
                        subtitle: 'Shadows of the Teutons',
                        imageSrc: PREVIEW_COVER,
                        playing: false,
                        progress: 100,
                    }}
                />
            </div>
            <p className={PREVIEW_LABEL}>Loading · no cover</p>
            <div className={`${PREVIEW_STAGE} max-w-tabbar-preview bg-surface-base-page`}>
                <TabBarApp
                    variant="withPlayer"
                    animateOnScroll={false}
                    parentBottomPadding={0}
                    player={{ title: 'Part 1', subtitle: 'Shadows of the Teutons', inProgress: true, progress: 0 }}
                />
            </div>
            <p className={PREVIEW_LABEL}>Disabled mini-player</p>
            <div className={`${PREVIEW_STAGE} max-w-tabbar-preview bg-surface-base-page`}>
                <TabBarApp
                    variant="withPlayer"
                    animateOnScroll={false}
                    parentBottomPadding={0}
                    player={{ title: 'Part 1', imageSrc: PREVIEW_COVER, enabled: false, playing: false, progress: 25 }}
                />
            </div>
            <p className={PREVIEW_LABEL}>System home indicator only · transparent over content</p>
            <div className={`${PREVIEW_STAGE} max-w-tabbar-preview bg-preview-artwork`}>
                <TabBarApp variant="indicatorOnly" />
            </div>
        </div>
    );
};

export type { TabBarAppItem, TabBarAppProps, TabBarAppPlayer };
export { TabBarApp, Preview as TabBarAppPreview };
