import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { ButtonHTMLAttributes, KeyboardEvent } from 'react';
import { ArrowIcon } from './ArrowIcon';
import type { ComponentVariants, PropMeta, Text } from './types';

type ScrollableTabsSize = 'small' | 'large';
type TabExtraColor = 'default' | 'green';

type TabItem = {
    id: Text;
    title: Text;
    subscription?: Text;
    extra?: Text;
    extraColor?: TabExtraColor;
    disabled?: boolean;
    panelId?: Text;
};

type ScrollableTabsProps = {
    tabs: TabItem[];
    size?: ScrollableTabsSize;
    activeIndex?: number;
    defaultActiveIndex?: number;
    onTabClick?: (index: number) => void;
    showArrows?: boolean;
    ariaLabel?: Text;
    id?: Text;
};

type TabItemStandaloneProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'title' | 'style'> & {
    title: Text;
    subscription?: Text;
    extra?: Text;
    extraColor?: TabExtraColor;
    active?: boolean;
    disabled?: boolean;
    size?: ScrollableTabsSize;
};

const TITLE_SIZE_CLASS: Record<ScrollableTabsSize, string> = {
    small: 'text-body',
    large: 'text-subtitle',
};

const SUBSCRIPTION_SIZE_CLASS: Record<ScrollableTabsSize, string> = {
    small: 'text-caption',
    large: 'text-body',
};

const EXTRA_SIZE_CLASS: Record<ScrollableTabsSize, string> = {
    small: 'text-micro font-medium',
    large: 'text-caption font-regular',
};

const EXTRA_COLOR_CLASS: Record<TabExtraColor, string> = {
    default: 'text-text-base-tertiary',
    green: 'text-text-success-primary',
};

// Inactive labels are dimmed; hovering an enabled tab brings them to full opacity.
const dimmedClass = (active: boolean, disabled: boolean) =>
    active ? '' : disabled ? 'opacity-72' : 'opacity-72 group-hover:opacity-100';

const LIST_GAP_CLASS: Record<ScrollableTabsSize, string> = {
    small: 'gap-5',
    large: 'gap-6',
};

// The viewport is exactly one tab tall (label line + gap + indicator), so the indicator sits on the divider.
const VIEWPORT_HEIGHT_CLASS: Record<ScrollableTabsSize, string> = {
    small: 'h-8',
    large: 'h-9',
};

const EDGE_ARROW_CLASS: Record<ScrollableTabsSize, string> = {
    small: 'w-6 px-2 pb-scrollable-tabs-arrow-s-bottom',
    large: 'w-8 px-3 pb-8',
};

/* Shared tab button. Native button props include onClick, onKeyDown, id and aria-controls. */
const TabItemComponent = ({
    title,
    subscription,
    extra,
    extraColor = 'default',
    active = false,
    disabled = false,
    size = 'small',
    className = '',
    onClick,
    role,
    ...buttonProps
}: TabItemStandaloneProps) => (
    <button
        {...buttonProps}
        type="button"
        role={role}
        disabled={disabled}
        aria-selected={role === 'tab' ? active : undefined}
        aria-pressed={role === 'tab' ? undefined : active}
        onClick={(event) => {
            if (!disabled) onClick?.(event);
        }}
        className={[
            'group flex shrink-0 cursor-pointer items-start gap-1 overflow-visible text-left transition-opacity duration-200 motion-reduce:transition-none',
            'focus-visible:rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary',
            'disabled:cursor-default disabled:opacity-32',
            className,
        ].join(' ')}
    >
        <span className="flex flex-col items-start gap-2 overflow-visible">
            <span className="inline-flex flex-nowrap items-baseline gap-1 font-sans font-medium whitespace-nowrap text-text-base-primary">
                <span className={`m-0 font-medium ${TITLE_SIZE_CLASS[size]} ${dimmedClass(active, disabled)}`}>{title}</span>
                {subscription && <span className={`font-medium opacity-48 ${SUBSCRIPTION_SIZE_CLASS[size]}`}>{subscription}</span>}
            </span>
            <span
                aria-hidden="true"
                className={`relative z-1 h-1 w-full shrink-0 bg-surface-brand-primary ${active ? 'opacity-100' : 'opacity-0'}`}
            />
        </span>
        {extra && (
            <span
                className={`shrink-0 font-sans ${EXTRA_SIZE_CLASS[size]} ${EXTRA_COLOR_CLASS[extraColor]} ${dimmedClass(active, disabled)}`}
            >
                {extra}
            </span>
        )}
    </button>
);

/**
 * Part, not a section. A sideways row of tab buttons with edge arrows; not the seasons block and not a category-chip row.
 * Seasons and filmography put their tabs in this row. Do not replace SeasonsAndEpisodes or CategoryTabs with it.
 * Copy one of these:
 * - Small · with count and extra — <ScrollableTabs tabs={[ {id: 'all', title: 'Все'}, {id: 'films', title: 'Фильмы', subscription: '120'}, {id: 'series', title: 'Сериалы', extra: '+5', extraColor: 'green'}, {id: 'cartoons', title: 'Мультфильмы'}, {id: 'soon', title: 'Скоро на Иви', disabled: true}, ]} />.
 * - Large — <ScrollableTabs size="large" defaultActiveIndex={1} tabs={[ {id: 'season-1', title: '1 сезон'}, {id: 'season-2', title: '2 сезон'}, {id: 'season-3', title: '3 сезон', extra: 'Новый', extraColor: 'green'}, ]} />.
 * - Without arrows — <ScrollableTabs showArrows={false} defaultActiveIndex={2} tabs={[ {id: 'actor', title: 'Актёр', subscription: '48'}, {id: 'producer', title: 'Продюсер', subscription: '6'}, {id: 'director', title: 'Режиссёр', subscription: '3'}, ]} />.
 * - All disabled — <ScrollableTabs tabs={[ {id: 'films', title: 'Фильмы', disabled: true}, {id: 'series', title: 'Сериалы', disabled: true}, ]} /> (every tab disabled).
 * - Empty — <ScrollableTabs tabs={[]} />.
 * @labels ivi, component
 */
const ScrollableTabs = ({
    tabs,
    size = 'small',
    activeIndex,
    defaultActiveIndex = 0,
    onTabClick,
    showArrows = true,
    ariaLabel = 'Разделы',
    id,
}: ScrollableTabsProps) => {
    const generatedId = useId();
    const tabListId = id ?? generatedId;
    const viewportRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const [selectedId, setSelectedId] = useState<string | undefined>(() => tabs[defaultActiveIndex]?.id);
    const [edges, setEdges] = useState({ left: false, right: false });
    const requestedIndex = activeIndex ?? tabs.findIndex((tab) => tab.id === selectedId);
    const selectedIndex =
        Number.isInteger(requestedIndex) && tabs[requestedIndex] && !tabs[requestedIndex].disabled
            ? requestedIndex
            : tabs.findIndex((tab) => !tab.disabled);

    const updateEdges = useCallback(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;
        const max = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        const position = Math.max(0, Math.min(max, viewport.scrollLeft));
        const left = position > 1;
        const right = position < max - 1;
        setEdges((previous) => (previous.left === left && previous.right === right ? previous : { left, right }));
    }, []);

    // Move only this horizontal viewport; scrollIntoView would also move the page.
    const revealTab = useCallback(
        (index: number) => {
            const viewport = viewportRef.current;
            const tab = listRef.current?.children[index] as HTMLElement | undefined;
            if (!viewport || !tab || viewport.clientWidth === 0) return;
            const start = tab.offsetLeft;
            const end = start + tab.offsetWidth;
            const visibleEnd = viewport.scrollLeft + viewport.clientWidth;
            const target =
                start < viewport.scrollLeft || tab.offsetWidth > viewport.clientWidth
                    ? start
                    : end > visibleEnd
                      ? end - viewport.clientWidth
                      : viewport.scrollLeft;
            if (target !== viewport.scrollLeft) viewport.scrollTo({ left: target, behavior: 'auto' });
            updateEdges();
        },
        [updateEdges],
    );

    useEffect(() => {
        const viewport = viewportRef.current;
        const list = listRef.current;
        if (!viewport || !list) return;
        const view = viewport.ownerDocument.defaultView;
        let disposed = false;
        const refresh = () => {
            if (!disposed) updateEdges();
        };
        const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(refresh);
        observer?.observe(viewport);
        observer?.observe(list);
        viewport.addEventListener('scroll', refresh, { passive: true });
        view?.addEventListener('resize', refresh);
        viewport.ownerDocument.fonts?.ready.then(refresh);
        refresh();
        return () => {
            disposed = true;
            observer?.disconnect();
            viewport.removeEventListener('scroll', refresh);
            view?.removeEventListener('resize', refresh);
        };
    }, [updateEdges]);

    useEffect(() => {
        revealTab(selectedIndex);
        updateEdges();
    }, [selectedIndex, tabs, size, showArrows, revealTab, updateEdges]);

    const selectTab = (index: number) => {
        const tab = tabs[index];
        if (!tab || tab.disabled) return;
        if (activeIndex === undefined) setSelectedId(tab.id);
        onTabClick?.(index);
        revealTab(index);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const enabled = tabs.map((tab, tabIndex) => (tab.disabled ? -1 : tabIndex)).filter((tabIndex) => tabIndex >= 0);
        if (!enabled.length) return;
        const position = enabled.indexOf(index);
        let target: number | undefined;
        if (event.key === 'Home') target = enabled[0];
        else if (event.key === 'End') target = enabled[enabled.length - 1];
        else if (event.key === 'ArrowRight') target = enabled[(position + 1) % enabled.length];
        else if (event.key === 'ArrowLeft') target = enabled[(position - 1 + enabled.length) % enabled.length];
        else return;
        if (target === undefined) return;
        event.preventDefault();
        const button = listRef.current?.children[target] as HTMLButtonElement | undefined;
        button?.focus({ preventScroll: true });
        selectTab(target);
    };

    const scroll = (direction: -1 | 1) => {
        const viewport = viewportRef.current;
        if (!viewport) return;
        const reduceMotion = viewport.ownerDocument.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        viewport.scrollBy({ left: direction * viewport.clientWidth * 0.8, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    const edgeArrowClass = `flex shrink-0 cursor-pointer items-start pt-2.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-inverse-primary disabled:pointer-events-none disabled:invisible ${EDGE_ARROW_CLASS[size]}`;

    return (
        <div className="relative flex w-full flex-col">
            <div className="flex w-full items-stretch">
                {showArrows && (
                    <button
                        type="button"
                        aria-label="Прокрутить вкладки влево"
                        disabled={!edges.left}
                        onClick={() => scroll(-1)}
                        className={edgeArrowClass}
                    >
                        <ArrowIcon name="left" size={20} className="opacity-72" />
                    </button>
                )}
                <div className={`relative min-w-0 flex-1 overflow-hidden ${VIEWPORT_HEIGHT_CLASS[size]}`}>
                    <div
                        ref={viewportRef}
                        className="absolute top-0 left-0 flex size-full flex-col items-start overflow-x-auto overflow-y-hidden overscroll-x-contain scrollbar-none"
                    >
                        <div
                            ref={listRef}
                            id={tabListId}
                            role="tablist"
                            aria-label={ariaLabel}
                            aria-orientation="horizontal"
                            className={`relative flex w-max min-w-full items-center overflow-visible ${LIST_GAP_CLASS[size]}`}
                        >
                            {tabs.map((tab, index) => (
                                <TabItemComponent
                                    key={tab.id}
                                    id={`${tabListId}-tab-${index}`}
                                    role="tab"
                                    title={tab.title}
                                    subscription={tab.subscription}
                                    extra={tab.extra}
                                    extraColor={tab.extraColor}
                                    size={size}
                                    active={index === selectedIndex}
                                    disabled={tab.disabled}
                                    tabIndex={index === selectedIndex ? 0 : -1}
                                    aria-controls={tab.panelId}
                                    onClick={() => selectTab(index)}
                                    onKeyDown={(event) => handleKeyDown(event, index)}
                                    onFocus={() => revealTab(index)}
                                />
                            ))}
                        </div>
                    </div>
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-border-overlay-medium" />
                </div>
                {showArrows && (
                    <button
                        type="button"
                        aria-label="Прокрутить вкладки вправо"
                        disabled={!edges.right}
                        onClick={() => scroll(1)}
                        className={edgeArrowClass}
                    >
                        <ArrowIcon name="right" size={20} className="opacity-72" />
                    </button>
                )}
            </div>
        </div>
    );
};

export const scrollableTabsMeta = {
    tabs: { label: 'Tabs' },
    onTabClick: { hidden: true },
    showArrows: { hidden: true },
    ariaLabel: { hidden: true },
    id: { hidden: true },
} satisfies PropMeta<ScrollableTabsProps>;

export const scrollableTabsVariants = [
    {
        name: 'Small · with count and extra',
        element: (
            <ScrollableTabs
                tabs={[
                    { id: 'all', title: 'Все' },
                    { id: 'films', title: 'Фильмы', subscription: '120' },
                    { id: 'series', title: 'Сериалы', extra: '+5', extraColor: 'green' },
                    { id: 'cartoons', title: 'Мультфильмы' },
                    { id: 'soon', title: 'Скоро на Иви', disabled: true },
                ]}
            />
        ),
    },
    {
        name: 'Large',
        element: (
            <ScrollableTabs
                size="large"
                defaultActiveIndex={1}
                tabs={[
                    { id: 'season-1', title: '1 сезон' },
                    { id: 'season-2', title: '2 сезон' },
                    { id: 'season-3', title: '3 сезон', extra: 'Новый', extraColor: 'green' },
                ]}
            />
        ),
    },
    {
        name: 'Without arrows',
        element: (
            <ScrollableTabs
                showArrows={false}
                defaultActiveIndex={2}
                tabs={[
                    { id: 'actor', title: 'Актёр', subscription: '48' },
                    { id: 'producer', title: 'Продюсер', subscription: '6' },
                    { id: 'director', title: 'Режиссёр', subscription: '3' },
                ]}
            />
        ),
    },
    {
        name: 'All disabled',
        element: (
            <ScrollableTabs
                tabs={[
                    { id: 'films', title: 'Фильмы', disabled: true },
                    { id: 'series', title: 'Сериалы', disabled: true },
                ]}
            />
        ),
    },
    { name: 'Empty', element: <ScrollableTabs tabs={[]} /> },
] satisfies ComponentVariants;

const PREVIEW_TABS: TabItem[] = [
    { id: 'all', title: 'All' },
    { id: 'films', title: 'Films', subscription: '120' },
    { id: 'series', title: 'Series', extra: '+5', extraColor: 'green' },
    { id: 'cartoons', title: 'Cartoons' },
    { id: 'soon', title: 'Coming soon', disabled: true },
];

const PREVIEW_LABEL = 'font-sans text-callout leading-normal font-medium text-text-base-tertiary';

const Preview = () => {
    const [largeIndex, setLargeIndex] = useState(1);
    const [standalone, setStandalone] = useState('Active');
    return (
        <div className="flex flex-col gap-8 bg-surface-base-page p-6">
            <div className="flex flex-col gap-3">
                <span className={PREVIEW_LABEL}>Small</span>
                <ScrollableTabs tabs={PREVIEW_TABS} size="small" />
            </div>
            <div className="flex flex-col gap-3">
                <span className={PREVIEW_LABEL}>Large</span>
                <ScrollableTabs tabs={PREVIEW_TABS} size="large" activeIndex={largeIndex} onTabClick={setLargeIndex} />
            </div>
            <div className="flex flex-col gap-3">
                <span className={PREVIEW_LABEL}>Without arrows</span>
                <ScrollableTabs tabs={PREVIEW_TABS} size="small" showArrows={false} defaultActiveIndex={2} />
            </div>
            <div className="flex flex-col gap-3">
                <span className={PREVIEW_LABEL}>Все вкладки отключены</span>
                <ScrollableTabs tabs={PREVIEW_TABS.map((tab) => ({ ...tab, disabled: true }))} />
            </div>
            <div className="flex flex-col gap-3">
                <span className={PREVIEW_LABEL}>Пустой список</span>
                <ScrollableTabs tabs={[]} />
            </div>
            <div className="flex flex-col gap-3">
                <span className={PREVIEW_LABEL}>Standalone tab items</span>
                <div className="flex flex-wrap gap-5">
                    <TabItemComponent title="Active" active={standalone === 'Active'} onClick={() => setStandalone('Active')} />
                    <TabItemComponent title="Inactive" active={standalone === 'Inactive'} onClick={() => setStandalone('Inactive')} />
                    <TabItemComponent
                        title="With count"
                        subscription="42"
                        active={standalone === 'With count'}
                        onClick={() => setStandalone('With count')}
                    />
                    <TabItemComponent
                        title="Extra"
                        extra="+5"
                        extraColor="green"
                        active={standalone === 'Extra'}
                        onClick={() => setStandalone('Extra')}
                    />
                    <TabItemComponent title="Disabled" disabled />
                </div>
            </div>
        </div>
    );
};

export { ScrollableTabs, TabItemComponent };
export { Preview as ScrollableTabsPreview };
