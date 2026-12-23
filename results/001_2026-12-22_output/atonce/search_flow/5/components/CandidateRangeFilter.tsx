import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { runtimeVars } from '@ds/components/internal/runtime';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type RangeFilterValue = {
    from: number;
    to: number;
};

type RangeFilterHandle = 'from' | 'to';

type CandidateRangeFilterProps = {
    title?: Text;
    min?: number;
    max?: number;
    step?: number;
    value?: RangeFilterValue;
    defaultValue?: RangeFilterValue;
    onChange?: (value: RangeFilterValue) => void;
    formatValue?: (value: number) => string;
    enabled?: boolean;
    ariaLabelFrom?: Text;
    ariaLabelTo?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

type DragState = {
    pointerId: number;
    startX: number;
    travel: number;
    /** `null` while both handles share one value: the drag direction decides which one moves. */
    handle: RangeFilterHandle | null;
    active: RangeFilterHandle;
    start: RangeFilterValue;
    last: RangeFilterValue;
};

const HANDLES: RangeFilterHandle[] = ['from', 'to'];
/** Half of the 48px touch area of a handle. */
const TOUCH_RADIUS = 24;
/** PageUp and PageDown move a handle by this many steps. */
const PAGE_STEPS = 10;

const decimalsOf = (number: number) => (String(number).split('.')[1] ?? '').length;

const isSameRange = (a: RangeFilterValue, b: RangeFilterValue) => a.from === b.from && a.to === b.to;

/**
 * Section. A numeric range filter: a heading with the selected range on the right, over a track with two draggable handles and min and max captions; not a dropdown row and not a swipe-to-confirm knob.
 * Years or rating in the filters sheet. Do not confuse it with DropdownFilters (rows that open a list) or SliderButton (one knob that runs an action).
 * The track is drawn from plain elements because the design system has no range slider.
 * Copy one of these:
 * - Full range — <CandidateRangeFilter title="Years" min={1950} max={2025} />.
 * - Narrowed years — <CandidateRangeFilter title="Years" min={1950} max={2025} defaultValue={{ from: 2010, to: 2025 }} />.
 * - Rating · tenths — <CandidateRangeFilter title="IVI Rating" min={1} max={10} step={0.1} defaultValue={{ from: 7.5, to: 10 }} />.
 * - Disabled — <CandidateRangeFilter title="Years" min={1950} max={2025} enabled={false} />.
 * @labels ivi, section, candidate
 */
const CandidateRangeFilter = ({
    title = 'Years',
    min = 1950,
    max = 2025,
    step = 1,
    value,
    defaultValue,
    onChange,
    formatValue,
    enabled = true,
    ariaLabelFrom,
    ariaLabelTo,
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateRangeFilterProps) => {
    const headingId = useId();
    const travelRef = useRef<HTMLDivElement>(null);
    const fromRef = useRef<HTMLDivElement>(null);
    const toRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<DragState | null>(null);
    const [localValue, setLocalValue] = useState<RangeFilterValue>(() => defaultValue ?? { from: min, to: max });
    const [dragging, setDragging] = useState<RangeFilterHandle | null>(null);

    const span = max - min;
    const safeStep = step > 0 ? step : 1;
    const decimals = Math.max(decimalsOf(safeStep), decimalsOf(min));
    const format = formatValue ?? ((number: number) => number.toFixed(decimals));

    const snap = (number: number) => {
        const snapped = min + Math.round((number - min) / safeStep) * safeStep;
        return Math.min(max, Math.max(min, Number(snapped.toFixed(decimals))));
    };
    const share = (number: number) => (span > 0 ? ((number - min) / span) * 100 : 0);

    const source = value ?? localValue;
    const from = Number.isFinite(source.from) ? snap(source.from) : min;
    const to = Math.max(from, Number.isFinite(source.to) ? snap(source.to) : max);
    const current: RangeFilterValue = { from, to };
    const narrowed = from > min || to < max;

    useEffect(() => {
        if (enabled) return;
        dragRef.current = null;
        setDragging(null);
    }, [enabled]);

    const commit = (next: RangeFilterValue) => {
        if (value === undefined) setLocalValue(next);
        onChange?.(next);
    };

    // The moved handle stops at the other one, so the range never turns inside out.
    const moveHandle = (base: RangeFilterValue, handle: RangeFilterHandle, target: number): RangeFilterValue =>
        handle === 'from'
            ? { from: Math.min(snap(target), base.to), to: base.to }
            : { from: base.from, to: Math.max(snap(target), base.from) };

    const grab = (handle: RangeFilterHandle) => {
        setDragging(handle);
        (handle === 'from' ? fromRef : toRef).current?.focus({ preventScroll: true });
    };

    const endDrag = (event: PointerEvent<HTMLDivElement>, restore: boolean) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        dragRef.current = null;
        setDragging(null);
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        if (restore && !isSameRange(drag.last, drag.start)) commit(drag.start);
    };

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        const rect = travelRef.current?.getBoundingClientRect();
        if (!enabled || dragRef.current || event.button !== 0 || !event.isPrimary || !rect || rect.width <= 0) return;
        const fromX = rect.left + (rect.width * share(from)) / 100;
        const toX = rect.left + (rect.width * share(to)) / 100;
        const nearest: RangeFilterHandle = event.clientX < (fromX + toX) / 2 ? 'from' : 'to';
        // A press on the bare track is ignored, so scrolling the sheet over it never changes the filter.
        if (Math.abs(event.clientX - (nearest === 'from' ? fromX : toX)) > TOUCH_RADIUS) return;
        event.preventDefault();
        const joined = from === to;
        const active: RangeFilterHandle = !joined ? nearest : from === max ? 'from' : 'to';
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            travel: rect.width,
            handle: joined ? null : nearest,
            active,
            start: current,
            last: current,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
        grab(active);
    };

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!enabled || !drag || drag.pointerId !== event.pointerId) return;
        const distance = event.clientX - drag.startX;
        const handle = drag.handle ?? (distance === 0 ? drag.active : distance < 0 ? 'from' : 'to');
        if (handle !== drag.active) {
            drag.active = handle;
            grab(handle);
        }
        const next = moveHandle(drag.start, handle, drag.start[handle] + (distance / drag.travel) * span);
        if (isSameRange(next, drag.last)) return;
        drag.last = next;
        commit(next);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, handle: RangeFilterHandle) => {
        if (!enabled || dragRef.current) return;
        const targets: Record<string, number> = {
            ArrowRight: current[handle] + safeStep,
            ArrowUp: current[handle] + safeStep,
            ArrowLeft: current[handle] - safeStep,
            ArrowDown: current[handle] - safeStep,
            PageUp: current[handle] + safeStep * PAGE_STEPS,
            PageDown: current[handle] - safeStep * PAGE_STEPS,
            Home: min,
            End: max,
        };
        const target = targets[event.key];
        if (target === undefined) return;
        event.preventDefault();
        const next = moveHandle(current, handle, target);
        if (!isSameRange(next, current)) commit(next);
    };

    const dimmed = enabled ? '' : 'opacity-48';
    const cursor = !enabled ? 'cursor-not-allowed' : dragging ? 'cursor-grabbing' : 'cursor-grab';

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? headingId}
        >
            <div className={`flex w-full items-baseline justify-between gap-3 ${dimmed}`}>
                <div id={headingId} className="min-w-0 flex-1">
                    <BlockHeader header={title} size="section" arrowMode="none" />
                </div>
                <span
                    className={`shrink-0 whitespace-nowrap font-sans text-body-l font-medium ${narrowed ? 'text-text-base-primary' : 'text-text-base-secondary'}`}
                >
                    {from === to ? format(from) : `${format(from)}–${format(to)}`}
                </span>
            </div>
            <div className={`w-full ${dimmed}`}>
                {/* The 48px touch areas overhang the content by 12px, which keeps the 24px handles flush with it. */}
                <div
                    className={[
                        'relative h-12 touch-pan-y px-6 select-none tap-highlight-transparent',
                        sidePadding === 'None' ? '' : '-mx-3',
                    ].join(' ')}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={(event) => endDrag(event, false)}
                    onPointerCancel={(event) => endDrag(event, true)}
                    onLostPointerCapture={(event) => endDrag(event, false)}
                >
                    <div className="pointer-events-none absolute inset-0 flex items-center px-3" aria-hidden="true">
                        <span className="block h-1 w-full rounded-full bg-surface-base-selected" />
                    </div>
                    <div ref={travelRef} className="relative h-full w-full">
                        <div className="pointer-events-none absolute inset-0 flex items-center" aria-hidden="true">
                            <span className="block h-1 w-runtime shrink-0" style={runtimeVars({ width: `${share(from)}%` })} />
                            <span
                                className="block h-1 w-runtime shrink-0 bg-surface-brand-primary"
                                style={runtimeVars({ width: `${share(to) - share(from)}%` })}
                            />
                        </div>
                        {HANDLES.map((handle) => (
                            <div
                                key={handle}
                                className={`pointer-events-none absolute inset-y-0 left-0 w-runtime ${dragging === handle ? 'z-10' : 'z-0'}`}
                                style={runtimeVars({ width: `${share(current[handle])}%` })}
                            >
                                <div
                                    ref={handle === 'from' ? fromRef : toRef}
                                    role="slider"
                                    aria-label={handle === 'from' ? (ariaLabelFrom ?? `${title}, from`) : (ariaLabelTo ?? `${title}, to`)}
                                    aria-orientation="horizontal"
                                    aria-valuemin={handle === 'from' ? min : from}
                                    aria-valuemax={handle === 'from' ? to : max}
                                    aria-valuenow={current[handle]}
                                    aria-valuetext={format(current[handle])}
                                    aria-disabled={!enabled || undefined}
                                    tabIndex={enabled ? 0 : -1}
                                    className={[
                                        'pointer-events-auto absolute top-0 right-0 flex size-12 translate-x-1/2 items-center justify-center rounded-full',
                                        'focus-visible:outline-2 focus-visible:outline-text-base-primary',
                                        cursor,
                                    ].join(' ')}
                                    onKeyDown={(event) => handleKeyDown(event, handle)}
                                >
                                    <span
                                        className={`block shrink-0 rounded-full border border-surface-base-page bg-current text-text-base-primary-strong ${dragging === handle ? 'size-8' : 'size-6'}`}
                                        aria-hidden="true"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div
                    className="-mt-1 flex items-center justify-between gap-3 font-sans text-caption font-regular text-text-base-secondary"
                    aria-hidden="true"
                >
                    <span>{format(min)}</span>
                    <span>{format(max)}</span>
                </div>
            </div>
        </Section>
    );
};

export const candidateRangeFilterMeta = {
    min: { label: 'Minimum' },
    max: { label: 'Maximum' },
    value: { label: 'Selected range' },
    defaultValue: { hidden: true },
    onChange: { hidden: true },
    formatValue: { hidden: true },
    ariaLabelFrom: { hidden: true },
    ariaLabelTo: { hidden: true },
    ariaLabelledBy: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<CandidateRangeFilterProps>;

export const candidateRangeFilterVariants = [
    { name: 'Full range', element: <CandidateRangeFilter title="Years" min={1950} max={2025} /> },
    {
        name: 'Narrowed years',
        element: <CandidateRangeFilter title="Years" min={1950} max={2025} defaultValue={{ from: 2010, to: 2025 }} />,
    },
    {
        name: 'Rating · tenths',
        element: <CandidateRangeFilter title="IVI Rating" min={1} max={10} step={0.1} defaultValue={{ from: 7.5, to: 10 }} />,
    },
    {
        name: 'Single year',
        element: <CandidateRangeFilter title="Years" min={1950} max={2025} defaultValue={{ from: 1994, to: 1994 }} />,
    },
    {
        name: 'Disabled',
        element: <CandidateRangeFilter title="Years" min={1950} max={2025} defaultValue={{ from: 1990, to: 2010 }} enabled={false} />,
    },
] satisfies ComponentVariants;

const PreviewHeading = ({ text }: { text: string }) => (
    <h3 className="m-0 px-4 pb-3 font-sans text-caption font-regular text-text-base-secondary">{text}</h3>
);

const Preview = () => {
    const [years, setYears] = useState<RangeFilterValue>({ from: 2010, to: 2025 });
    const [rating, setRating] = useState<RangeFilterValue>({ from: 7.5, to: 10 });
    return (
        <div className="w-full bg-surface-base-page py-6">
            <PreviewHeading text="Narrowed, controlled by the page. Drag a handle to see it grow" />
            <CandidateRangeFilter title="Years" min={1950} max={2025} value={years} onChange={setYears} />
            <CandidateRangeFilter title="IVI Rating" min={1} max={10} step={0.1} value={rating} onChange={setRating} />
            <div className="px-4 pb-8">
                <Button
                    style="secondaryOverlay"
                    size={32}
                    label="Reset"
                    onClick={() => {
                        setYears({ from: 1950, to: 2025 });
                        setRating({ from: 1, to: 10 });
                    }}
                />
            </div>
            <PreviewHeading text="Full range" />
            <CandidateRangeFilter title="Years" min={1950} max={2025} />
            <PreviewHeading text="Both handles on one value" />
            <CandidateRangeFilter title="Years" min={1950} max={2025} defaultValue={{ from: 1994, to: 1994 }} />
            <PreviewHeading text="Disabled" />
            <CandidateRangeFilter title="Years" min={1950} max={2025} defaultValue={{ from: 1990, to: 2010 }} enabled={false} />
        </div>
    );
};

export { CandidateRangeFilter };
export { Preview as CandidateRangeFilterPreview };
