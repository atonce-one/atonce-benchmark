import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { runtimeVars } from '@ds/components/internal/runtime';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type RangeHandle = 'from' | 'to';

type RangeSliderValue = {
    from: number;
    to: number;
};

type RangeSliderSidePadding = 'Default' | 'None' | 'Escape';
type RangeSliderBackground = 'Transparent' | 'Primary' | 'Secondary';
type RangeSliderGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type CandidateRangeSliderProps = {
    title?: Text;
    min?: number;
    max?: number;
    step?: number;
    value?: RangeSliderValue;
    defaultValue?: RangeSliderValue;
    fullRangeText?: Text;
    enabled?: boolean;
    formatValue?: (value: number) => string;
    onChange?: (value: RangeSliderValue) => void;
    ariaLabelFrom?: Text;
    ariaLabelTo?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: RangeSliderSidePadding;
    background?: RangeSliderBackground;
    backgroundColor?: Color;
    gap?: RangeSliderGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

type DragState = {
    pointerId: number;
    startX: number;
    /** Distance between the finger and the centre of the grabbed handle. */
    offset: number;
    /** Null while both handles share one point: the first move decides which one goes. */
    handle: RangeHandle | null;
    onTrack: boolean;
    moved: boolean;
    startValue: RangeSliderValue;
};

/** Half of the 44px touch target. */
const HANDLE_REACH = 22;
/** Movement that turns a press into a drag, so a vertical scroll never changes the value. */
const DRAG_THRESHOLD = 3;
const PAGE_STEPS = 10;

const HANDLE_CLASS =
    'pointer-events-auto absolute top-1/2 right-0 size-6 translate-x-1/2 -translate-y-1/2 rounded-full text-text-base-primary tap-highlight-transparent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-text-base-primary';

const fractionDigits = (number: number) => String(number).split('.')[1]?.length ?? 0;

const clamp = (number: number, min: number, max: number) => Math.max(min, Math.min(max, number));

/**
 * Section. A filter block for a numeric range: a heading, the current range as text and a track with two handles; not a dropdown filter row and not a swipe-to-confirm knob.
 * Years, rating, duration inside a filter sheet. Do not confuse it with DropdownFilters, which only opens a list, or with SliderButton, which confirms an action.
 * Copy one of these:
 * - Full range · years — <CandidateRangeSlider title="Release year" min={1950} max={2025} />.
 * - Narrowed · years — <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={{from: 1994, to: 2019}} />.
 * - Narrowed · rating — <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} defaultValue={{from: 7.5, to: 10}} />.
 * - Full range as a word — <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} fullRangeText="Any" />.
 * - Disabled — <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={{from: 1994, to: 2019}} enabled={false} />.
 * @labels ivi, section, candidate
 */
const CandidateRangeSlider = ({
    title = 'Release year',
    min = 1950,
    max = 2025,
    step = 1,
    value,
    defaultValue,
    fullRangeText = '',
    enabled = true,
    formatValue,
    onChange,
    ariaLabelFrom = 'From',
    ariaLabelTo = 'To',
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateRangeSliderProps) => {
    const titleId = useId();
    const railRef = useRef<HTMLDivElement>(null);
    const fromRef = useRef<HTMLDivElement>(null);
    const toRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<DragState | null>(null);
    const [localValue, setLocalValue] = useState<RangeSliderValue>(() => defaultValue ?? { from: min, to: max });
    const [draggingHandle, setDraggingHandle] = useState<RangeHandle | null>(null);

    const safeStep = step > 0 ? step : 1;
    const digits = Math.max(fractionDigits(safeStep), fractionDigits(min));
    const span = Math.max(0, max - min);

    const snap = (raw: number) => {
        if (!Number.isFinite(raw) || raw <= min) return min;
        if (raw >= max) return max;
        const stepped = min + Math.round((raw - min) / safeStep) * safeStep;
        return clamp(Number(stepped.toFixed(digits)), min, max);
    };

    const source = value ?? localValue;
    const from = snap(source.from);
    const to = Math.max(from, snap(source.to));
    const isFullRange = from === min && to === max;

    const format = formatValue ?? ((number: number) => number.toFixed(digits));
    const share = (number: number) => (span > 0 ? ((number - min) / span) * 100 : 0);
    const fromShare = share(from);
    const toShare = share(to);
    const rangeText = isFullRange && fullRangeText ? fullRangeText : from === to ? format(from) : `${format(from)}–${format(to)}`;

    const commit = (next: RangeSliderValue) => {
        if (next.from === from && next.to === to) return;
        if (value === undefined) setLocalValue(next);
        onChange?.(next);
    };

    const moveHandle = (handle: RangeHandle, raw: number) => {
        const next = snap(raw);
        commit(handle === 'from' ? { from: Math.min(next, to), to } : { from, to: Math.max(next, from) });
    };

    const focusHandle = (handle: RangeHandle) => {
        (handle === 'from' ? fromRef : toRef).current?.focus({ preventScroll: true });
    };

    const valueAt = (clientX: number) => {
        const rect = railRef.current?.getBoundingClientRect();
        if (!rect || rect.width <= 0) return min;
        return min + clamp((clientX - rect.left) / rect.width, 0, 1) * span;
    };

    const endDrag = (element: HTMLDivElement, pointerId: number) => {
        dragRef.current = null;
        setDraggingHandle(null);
        if (element.hasPointerCapture(pointerId)) element.releasePointerCapture(pointerId);
    };

    useEffect(() => {
        if (enabled) return;
        dragRef.current = null;
        setDraggingHandle(null);
    }, [enabled]);

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        const rect = railRef.current?.getBoundingClientRect();
        if (!enabled || !rect || rect.width <= 0 || dragRef.current || event.button !== 0 || !event.isPrimary) return;
        event.preventDefault();
        const fromX = rect.left + (rect.width * fromShare) / 100;
        const toX = rect.left + (rect.width * toShare) / 100;
        const fromDistance = Math.abs(event.clientX - fromX);
        const toDistance = Math.abs(event.clientX - toX);
        const onTrack = Math.min(fromDistance, toDistance) > HANDLE_REACH;
        let handle: RangeHandle | null = fromDistance < toDistance ? 'from' : 'to';
        if (from === to) handle = !onTrack ? null : event.clientX < fromX ? 'from' : 'to';
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            offset: onTrack ? 0 : event.clientX - (handle === 'from' ? fromX : toX),
            handle,
            onTrack,
            moved: false,
            startValue: { from, to },
        };
        event.currentTarget.setPointerCapture(event.pointerId);
        if (handle && !onTrack) {
            focusHandle(handle);
            setDraggingHandle(handle);
        }
    };

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!enabled || !drag || drag.pointerId !== event.pointerId) return;
        const delta = event.clientX - drag.startX;
        if (!drag.moved && Math.abs(delta) < DRAG_THRESHOLD) return;
        const handle = drag.handle ?? (delta < 0 ? 'from' : 'to');
        if (!drag.moved) {
            drag.moved = true;
            drag.handle = handle;
            focusHandle(handle);
            setDraggingHandle(handle);
        }
        moveHandle(handle, valueAt(event.clientX - drag.offset));
    };

    const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        if (enabled && drag.onTrack && !drag.moved && drag.handle) {
            // A tap on the track is the no-drag way to move the nearest handle.
            focusHandle(drag.handle);
            moveHandle(drag.handle, valueAt(event.clientX));
        }
        endDrag(event.currentTarget, event.pointerId);
    };

    const handlePointerCancel = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        if (drag.moved) commit(drag.startValue);
        endDrag(event.currentTarget, event.pointerId);
    };

    const handleKeyDown = (handle: RangeHandle) => (event: KeyboardEvent<HTMLDivElement>) => {
        if (!enabled || dragRef.current) return;
        const current = handle === 'from' ? from : to;
        const targets: Record<string, number> = {
            ArrowRight: current + safeStep,
            ArrowUp: current + safeStep,
            ArrowLeft: current - safeStep,
            ArrowDown: current - safeStep,
            PageUp: current + safeStep * PAGE_STEPS,
            PageDown: current - safeStep * PAGE_STEPS,
            Home: min,
            End: max,
        };
        const target = targets[event.key];
        if (target === undefined) return;
        event.preventDefault();
        moveHandle(handle, target);
    };

    const handles = [
        { name: 'from' as const, ref: fromRef, label: ariaLabelFrom, current: from, low: min, high: to, position: fromShare },
        { name: 'to' as const, ref: toRef, label: ariaLabelTo, current: to, low: from, high: max, position: toShare },
    ];
    const cursor = !enabled ? 'cursor-not-allowed' : draggingHandle ? 'cursor-grabbing' : 'cursor-grab';

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? titleId}
        >
            <div className={`flex w-full min-w-0 items-center justify-between gap-3 font-sans ${enabled ? '' : 'opacity-48'}`}>
                <div id={titleId} className="min-w-0 flex-1">
                    <BlockHeader header={title} />
                </div>
                <p
                    className={`m-0 shrink-0 text-body-l font-medium whitespace-nowrap ${isFullRange ? 'text-text-base-secondary' : 'text-text-base-primary'}`}
                >
                    {rangeText}
                </p>
            </div>
            <div className={`w-full min-w-0 font-sans ${enabled ? '' : 'opacity-48'}`}>
                <div
                    role="group"
                    aria-labelledby={ariaLabelledBy ?? titleId}
                    aria-disabled={!enabled || undefined}
                    data-dragging={draggingHandle ?? undefined}
                    className={`relative box-border h-11 w-full touch-pan-y px-3 select-none tap-highlight-transparent ${cursor}`}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerCancel}
                    onLostPointerCapture={() => {
                        if (!dragRef.current) return;
                        dragRef.current = null;
                        setDraggingHandle(null);
                    }}
                >
                    <span
                        className="pointer-events-none absolute top-1/2 left-0 block h-1 w-full -translate-y-1/2 rounded-full bg-surface-base-selected"
                        aria-hidden="true"
                    />
                    <div ref={railRef} className="relative h-full w-full">
                        <span className="pointer-events-none absolute top-1/2 left-0 flex h-1 w-full -translate-y-1/2" aria-hidden="true">
                            <span className="block h-full w-runtime shrink-0" style={runtimeVars({ width: `${fromShare}%` })} />
                            <span
                                className="block h-full w-runtime shrink-0 bg-surface-brand-primary"
                                style={runtimeVars({ width: `${toShare - fromShare}%` })}
                            />
                        </span>
                        {handles.map((handle) => (
                            <div
                                key={handle.name}
                                className="pointer-events-none absolute inset-y-0 left-0 w-runtime"
                                style={runtimeVars({ width: `${handle.position}%` })}
                            >
                                <div
                                    ref={handle.ref}
                                    role="slider"
                                    tabIndex={enabled ? 0 : -1}
                                    aria-label={`${title}: ${handle.label}`}
                                    aria-orientation="horizontal"
                                    aria-valuemin={handle.low}
                                    aria-valuemax={handle.high}
                                    aria-valuenow={handle.current}
                                    aria-valuetext={format(handle.current)}
                                    aria-disabled={!enabled || undefined}
                                    className={HANDLE_CLASS}
                                    onKeyDown={handleKeyDown(handle.name)}
                                >
                                    <span
                                        className={`absolute top-1/2 left-1/2 block size-11 -translate-x-1/2 -translate-y-1/2 rounded-full ${draggingHandle === handle.name ? 'bg-surface-base-selected opacity-48' : ''}`}
                                        aria-hidden="true"
                                    />
                                    <span className="relative block size-6 rounded-full bg-surface-base-page" aria-hidden="true">
                                        <svg viewBox="0 0 24 24" className="block size-6" focusable="false">
                                            <circle cx="12" cy="12" r="12" fill="currentColor" />
                                        </svg>
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex w-full justify-between gap-3 text-caption font-regular text-text-base-secondary" aria-hidden="true">
                    <span>{format(min)}</span>
                    <span>{format(max)}</span>
                </div>
            </div>
        </Section>
    );
};

export const candidateRangeSliderMeta = {
    min: { label: 'Minimum' },
    max: { label: 'Maximum' },
    defaultValue: { hidden: true },
    fullRangeText: { label: 'Full range text', hideable: true },
    formatValue: { hidden: true },
    onChange: { hidden: true },
    ariaLabelFrom: { hidden: true },
    ariaLabelTo: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateRangeSliderProps>;

export const candidateRangeSliderVariants = [
    { name: 'Full range · years', element: <CandidateRangeSlider title="Release year" min={1950} max={2025} /> },
    {
        name: 'Narrowed · years',
        element: <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={{ from: 1994, to: 2019 }} />,
    },
    {
        name: 'Narrowed · rating',
        element: <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} defaultValue={{ from: 7.5, to: 10 }} />,
    },
    {
        name: 'Full range as a word',
        element: <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} fullRangeText="Any" />,
    },
    {
        name: 'Single value',
        element: <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={{ from: 2021, to: 2021 }} />,
    },
    {
        name: 'Disabled',
        element: (
            <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={{ from: 1994, to: 2019 }} enabled={false} />
        ),
    },
] satisfies ComponentVariants;

const FULL_YEARS: RangeSliderValue = { from: 1950, to: 2025 };
const FULL_RATING: RangeSliderValue = { from: 0, to: 10 };

const Sample = ({ caption, children }: { caption: string; children: ReactNode }) => (
    <div className="flex w-full min-w-0 flex-col gap-3">
        <p className="m-0 px-4 text-caption font-regular text-text-base-tertiary">{caption}</p>
        {children}
    </div>
);

const Preview = () => {
    const [years, setYears] = useState<RangeSliderValue>({ from: 1994, to: 2019 });
    const [rating, setRating] = useState<RangeSliderValue>({ from: 7.5, to: 10 });
    return (
        <div className="box-border flex w-full flex-col gap-6 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <Sample caption="Controlled by the page · drag, tap the track or use the arrow keys">
                <CandidateRangeSlider title="Release year" min={1950} max={2025} value={years} onChange={setYears} />
                <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} value={rating} onChange={setRating} />
                <div className="px-4">
                    <Button
                        style="secondaryOverlay"
                        size={32}
                        label="Reset"
                        onClick={() => {
                            setYears(FULL_YEARS);
                            setRating(FULL_RATING);
                        }}
                    />
                </div>
            </Sample>
            <Sample caption="Full range">
                <CandidateRangeSlider title="Release year" min={1950} max={2025} />
            </Sample>
            <Sample caption="Full range as a word">
                <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} fullRangeText="Any" />
            </Sample>
            <Sample caption="Both handles on one value">
                <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={{ from: 2021, to: 2021 }} />
            </Sample>
            <Sample caption="Custom format · decimal comma, step 0.5">
                <CandidateRangeSlider
                    title="Rating"
                    min={0}
                    max={10}
                    step={0.5}
                    defaultValue={{ from: 6.5, to: 9 }}
                    formatValue={(number) => number.toFixed(1).replace('.', ',')}
                />
            </Sample>
            <Sample caption="Disabled">
                <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={{ from: 1994, to: 2019 }} enabled={false} />
            </Sample>
        </div>
    );
};

export { CandidateRangeSlider };
export { Preview as CandidateRangeSliderPreview };
