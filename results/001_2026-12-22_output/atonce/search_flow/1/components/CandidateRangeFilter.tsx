import { useRef, useState } from 'react';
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

type RangeFilterThumb = keyof RangeFilterValue;

type CandidateRangeFilterProps = {
    header?: Text;
    min?: number;
    max?: number;
    step?: number;
    value?: RangeFilterValue;
    defaultValue?: RangeFilterValue;
    onChange?: (value: RangeFilterValue) => void;
    minLabel?: Text;
    maxLabel?: Text;
    enabled?: boolean;
    fromAriaLabel?: Text;
    toAriaLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

type RangeFilterDrag = {
    pointerId: number;
    startX: number;
    width: number;
    start: RangeFilterValue;
    // null while the thumbs overlap: the first horizontal move decides which one is dragged.
    thumb: RangeFilterThumb | null;
    last: number | null;
};

const THUMBS: RangeFilterThumb[] = ['from', 'to'];
const TOUCH_RADIUS = 22;
const OVERLAP_DISTANCE = 12;
const DIRECTION_THRESHOLD = 3;
const PAGE_STEPS = 10;

const decimalsOf = (number: number) => {
    const [mantissa = '', exponent = '0'] = String(number).split('e');
    return Math.max(0, (mantissa.split('.')[1] ?? '').length - Number(exponent));
};

const snapToStep = (number: number, min: number, max: number, step: number) => {
    if (number >= max) return max;
    if (!(number > min)) return min;
    const precision = Math.min(20, Math.max(decimalsOf(step), decimalsOf(min)));
    const snapped = Number((min + Math.round((number - min) / step) * step).toFixed(precision));
    return Math.min(max, snapped);
};

const formatRange = (from: string, to: string) => (from === to ? from : `${from} – ${to}`);

/**
 * Section. A numeric range filter: a heading with the selected range on the right, over a track with two draggable thumbs; not a dropdown row and not a swipe-to-confirm knob.
 * Release years, rating. Do not confuse it with DropdownFilters, which only opens a list, or with SliderButton, which confirms an action. The track and thumbs are drawn here because no range slider component exists.
 * Copy one of these:
 * - Full range — <CandidateRangeFilter header="Release year" min={1950} max={2025} />.
 * - Narrowed years — <CandidateRangeFilter header="Release year" min={1950} max={2025} defaultValue={{from: 2010, to: 2020}} />.
 * - Rating · decimal step — <CandidateRangeFilter header="Rating" min={0} max={10} step={0.1} defaultValue={{from: 7.5, to: 10}} />.
 * - Disabled — <CandidateRangeFilter header="Rating" min={0} max={10} step={0.1} enabled={false} />.
 * @labels ivi, section, candidate
 */
const CandidateRangeFilter = ({
    header = 'Release year',
    min = 1950,
    max = 2025,
    step = 1,
    value,
    defaultValue,
    onChange,
    minLabel,
    maxLabel,
    enabled = true,
    fromAriaLabel = 'from',
    toAriaLabel = 'to',
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateRangeFilterProps) => {
    const [localValue, setLocalValue] = useState<RangeFilterValue | undefined>(defaultValue);
    const [pressedThumb, setPressedThumb] = useState<RangeFilterThumb | null>(null);
    const dragRef = useRef<RangeFilterDrag | null>(null);
    const fromRef = useRef<HTMLSpanElement>(null);
    const toRef = useRef<HTMLSpanElement>(null);

    const safeStep = step > 0 ? step : 1;
    const span = Math.max(0, max - min);
    const snap = (number: number) => snapToStep(number, min, max, safeStep);
    const source = value ?? localValue ?? { from: min, to: max };
    const current: RangeFilterValue = {
        from: snap(Math.min(source.from, source.to)),
        to: snap(Math.max(source.from, source.to)),
    };
    const percentOf = (number: number) => (span > 0 ? ((number - min) / span) * 100 : 0);
    const narrowed = current.from > min || current.to < max;
    // Every shown number keeps the decimals of the step, so 7 reads as 7.0 on a 0.1 scale.
    const shownDecimals = Math.min(20, Math.max(decimalsOf(safeStep), decimalsOf(min)));
    const format = (number: number) => number.toFixed(shownDecimals);
    const bottomLabels = { min: minLabel ?? format(min), max: maxLabel ?? format(max) };
    const dimmed = enabled ? '' : 'opacity-48';

    // The moving thumb stops at the other one, so the range never inverts.
    const resolve = (thumb: RangeFilterThumb, number: number): RangeFilterValue => {
        const next = snap(number);
        return thumb === 'from'
            ? { from: Math.min(next, current.to), to: current.to }
            : { from: current.from, to: Math.max(next, current.from) };
    };
    const commit = (next: RangeFilterValue) => {
        if (value === undefined) setLocalValue(next);
        onChange?.(next);
    };
    const grab = (thumb: RangeFilterThumb) => {
        setPressedThumb(thumb);
        (thumb === 'from' ? fromRef : toRef).current?.focus({ preventScroll: true });
    };

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        if (!enabled || dragRef.current || event.button !== 0 || !event.isPrimary) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (rect.width <= 0) return;
        const x = event.clientX - rect.left;
        const fromX = (percentOf(current.from) / 100) * rect.width;
        const toX = (percentOf(current.to) / 100) * rect.width;
        const fromDistance = Math.abs(x - fromX);
        const toDistance = Math.abs(x - toX);
        if (Math.min(fromDistance, toDistance) > TOUCH_RADIUS) return;
        const nearest: RangeFilterThumb = fromDistance <= toDistance ? 'from' : 'to';
        const thumb = toX - fromX < OVERLAP_DISTANCE ? null : nearest;
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            width: rect.width,
            start: current,
            thumb,
            last: thumb ? current[thumb] : null,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
        if (thumb) grab(thumb);
    };
    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!enabled || !drag || drag.pointerId !== event.pointerId) return;
        const distance = event.clientX - drag.startX;
        if (!drag.thumb) {
            if (Math.abs(distance) < DIRECTION_THRESHOLD) return;
            drag.thumb = distance < 0 ? 'from' : 'to';
            drag.last = drag.start[drag.thumb];
            grab(drag.thumb);
        }
        const next = resolve(drag.thumb, drag.start[drag.thumb] + (distance / drag.width) * span);
        if (next[drag.thumb] === drag.last) return;
        drag.last = next[drag.thumb];
        commit(next);
    };
    const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
        if (dragRef.current?.pointerId !== event.pointerId) return;
        dragRef.current = null;
        setPressedThumb(null);
    };
    const handleKeyDown = (thumb: RangeFilterThumb, event: KeyboardEvent<HTMLSpanElement>) => {
        if (!enabled) return;
        const targets: Record<string, number> = {
            ArrowRight: current[thumb] + safeStep,
            ArrowUp: current[thumb] + safeStep,
            ArrowLeft: current[thumb] - safeStep,
            ArrowDown: current[thumb] - safeStep,
            PageUp: current[thumb] + safeStep * PAGE_STEPS,
            PageDown: current[thumb] - safeStep * PAGE_STEPS,
            Home: min,
            End: max,
        };
        const target = targets[event.key];
        if (target === undefined) return;
        event.preventDefault();
        const next = resolve(thumb, target);
        if (next[thumb] !== current[thumb]) commit(next);
    };

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy}
        >
            <div className={`flex w-full items-center justify-between gap-3 font-sans ${dimmed}`}>
                <div className="min-w-0 flex-1">
                    <BlockHeader
                        header={header}
                        size="section"
                        composition="plain"
                        arrowMode="none"
                        fullWidth
                    />
                </div>
                <span
                    className={[
                        'shrink-0 text-body font-medium whitespace-nowrap',
                        narrowed ? 'text-text-base-primary' : 'text-text-base-secondary',
                    ].join(' ')}
                >
                    {formatRange(format(current.from), format(current.to))}
                </span>
            </div>

            <div className={`relative h-11 w-full select-none ${dimmed}`}>
                {/* A 4px line made of its own border: the overlay border colour reads on both the page and the plate. */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 box-border h-1 -translate-y-1/2 rounded-full border-2 border-border-overlay-medium"
                />
                {/* Inset by half a thumb, so the thumbs stop flush with the page gutters. */}
                <div
                    className="absolute inset-x-3 inset-y-0 touch-pan-y"
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerEnd}
                    onPointerCancel={handlePointerEnd}
                    onLostPointerCapture={handlePointerEnd}
                    onMouseDown={(event) => event.preventDefault()}
                >
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-1/2 flex h-1 -translate-y-1/2"
                    >
                        <span className="h-1 w-runtime shrink-0" style={runtimeVars({ width: `${percentOf(current.from)}%` })} />
                        <span
                            className="h-1 w-runtime shrink-0 bg-surface-brand-primary"
                            style={runtimeVars({ width: `${percentOf(current.to) - percentOf(current.from)}%` })}
                        />
                    </span>
                    {THUMBS.map((thumb) => (
                        <span
                            key={thumb}
                            className="pointer-events-none absolute inset-y-0 left-0 w-runtime"
                            style={runtimeVars({ width: `${percentOf(current[thumb])}%` })}
                        >
                            <span
                                ref={thumb === 'from' ? fromRef : toRef}
                                role="slider"
                                aria-label={`${header}, ${thumb === 'from' ? fromAriaLabel : toAriaLabel}`}
                                aria-orientation="horizontal"
                                aria-valuemin={thumb === 'from' ? min : current.from}
                                aria-valuemax={thumb === 'from' ? current.to : max}
                                aria-valuenow={current[thumb]}
                                aria-valuetext={format(current[thumb])}
                                aria-disabled={!enabled || undefined}
                                tabIndex={enabled ? 0 : -1}
                                onKeyDown={(event) => handleKeyDown(thumb, event)}
                                className={[
                                    'group pointer-events-auto absolute top-0 right-0 flex size-11 translate-x-1/2 items-center justify-center outline-none tap-highlight-transparent',
                                    !enabled ? 'cursor-not-allowed' : pressedThumb === thumb ? 'cursor-grabbing' : 'cursor-grab',
                                ].join(' ')}
                            >
                                <span
                                    className={[
                                        'flex size-6 rounded-full text-text-base-primary-strong transition-transform motion-reduce:transition-none',
                                        'group-focus-visible:outline-2 group-focus-visible:outline-offset-3 group-focus-visible:outline-text-base-primary',
                                        enabled && pressedThumb === thumb ? 'scale-110' : '',
                                    ].join(' ')}
                                >
                                    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" focusable="false">
                                        <circle cx="12" cy="12" r="12" fill="currentColor" />
                                    </svg>
                                </span>
                            </span>
                        </span>
                    ))}
                </div>
            </div>

            {(bottomLabels.min || bottomLabels.max) && (
                <div
                    aria-hidden="true"
                    className={`flex w-full items-center justify-between gap-3 font-sans text-caption font-regular text-text-base-tertiary ${dimmed}`}
                >
                    <span>{bottomLabels.min}</span>
                    <span>{bottomLabels.max}</span>
                </div>
            )}
        </Section>
    );
};

export const candidateRangeFilterMeta = {
    value: { hidden: true },
    defaultValue: { label: 'Initial range', hideable: true },
    onChange: { hidden: true },
    minLabel: { hideable: true },
    maxLabel: { hideable: true },
    fromAriaLabel: { hidden: true },
    toAriaLabel: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateRangeFilterProps>;

export const candidateRangeFilterVariants = [
    { name: 'Full range', element: <CandidateRangeFilter header="Release year" min={1950} max={2025} /> },
    {
        name: 'Narrowed years',
        element: <CandidateRangeFilter header="Release year" min={1950} max={2025} defaultValue={{ from: 2010, to: 2020 }} />,
    },
    {
        name: 'Rating · decimal step',
        element: <CandidateRangeFilter header="Rating" min={0} max={10} step={0.1} defaultValue={{ from: 7.5, to: 10 }} />,
    },
    {
        name: 'Single value',
        element: <CandidateRangeFilter header="Release year" min={1950} max={2025} defaultValue={{ from: 2024, to: 2024 }} />,
    },
    {
        name: 'Disabled',
        element: (
            <CandidateRangeFilter header="Rating" min={0} max={10} step={0.1} defaultValue={{ from: 6, to: 9 }} enabled={false} />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_YEARS: RangeFilterValue = { from: 1950, to: 2025 };
const PREVIEW_RATING: RangeFilterValue = { from: 0, to: 10 };

const PreviewHeading = ({ text }: { text: string }) => (
    <p className="m-0 px-4 pb-3 font-sans text-caption font-regular text-text-base-tertiary">{text}</p>
);

const Preview = () => {
    const [years, setYears] = useState<RangeFilterValue>({ from: 2010, to: 2020 });
    const [rating, setRating] = useState<RangeFilterValue>({ from: 7.5, to: 10 });
    return (
        <div className="grid w-full gap-6 bg-surface-base-page py-6">
            <div>
                <PreviewHeading text="Controlled, on the elevated surface. Drag a thumb, or focus it and use the arrow keys" />
                <CandidateRangeFilter
                    header="Release year"
                    min={1950}
                    max={2025}
                    value={years}
                    onChange={setYears}
                    background="Secondary"
                    spacingTop={4}
                />
                <CandidateRangeFilter
                    header="Rating"
                    min={0}
                    max={10}
                    step={0.1}
                    value={rating}
                    onChange={setRating}
                    background="Secondary"
                />
                <Section background="Secondary" spacingBottom={4}>
                    <Button
                        style="secondaryOverlay"
                        size={32}
                        label="Reset"
                        onClick={() => {
                            setYears(PREVIEW_YEARS);
                            setRating(PREVIEW_RATING);
                        }}
                    />
                </Section>
            </div>
            <div>
                <PreviewHeading text="Full range" />
                <CandidateRangeFilter header="Release year" min={1950} max={2025} />
            </div>
            <div>
                <PreviewHeading text="Single value, thumbs together" />
                <CandidateRangeFilter header="Release year" min={1950} max={2025} defaultValue={{ from: 2000, to: 2000 }} />
            </div>
            <div>
                <PreviewHeading text="Disabled" />
                <CandidateRangeFilter
                    header="Rating"
                    min={0}
                    max={10}
                    step={0.1}
                    defaultValue={{ from: 6, to: 9 }}
                    enabled={false}
                />
            </div>
        </div>
    );
};

export { CandidateRangeFilter };
export { Preview as CandidateRangeFilterPreview };
