import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { Button } from '@ds/components/Button';
import { runtimeVars } from '@ds/components/internal/runtime';
import type { ComponentVariants, PropMeta, Text } from '@ds/components/types';

type RangeValue = [number, number];
type Thumb = 'lower' | 'upper';

type CandidateRangeSliderProps = {
    title?: Text;
    min?: number;
    max?: number;
    step?: number;
    value?: RangeValue;
    defaultValue?: RangeValue;
    enabled?: boolean;
    decimalSeparator?: '.' | ',';
    onChange?: (value: RangeValue) => void;
    onChangeEnd?: (value: RangeValue) => void;
    lowerAriaLabel?: Text;
    upperAriaLabel?: Text;
    className?: Text;
};

type Drag = {
    pointerId: number;
    startX: number;
    startValue: RangeValue;
    /** null while both thumbs share one spot: the first move decides which one leaves it. */
    thumb: Thumb | null;
    /** Distance from the pointer to the thumb centre, so a grabbed thumb does not jump. */
    grabOffset: number;
    onThumb: boolean;
};

/** Half of the 48px touch target around a thumb. */
const HIT_RADIUS = 24;
const PAGE_STEPS = 10;
const THUMBS: Thumb[] = ['lower', 'upper'];

const clamp = (number: number, low: number, high: number) => Math.min(high, Math.max(low, number));
const countDecimals = (number: number) => (String(number).split('.')[1] ?? '').length;

/**
 * Part, not a section. A labeled two-thumb slider that picks a numeric range; not the swipe-to-confirm SliderButton and not a single value.
 * Title and current bounds on one line, a thin track with a brand fill, scale limits below. Place it inside a filter sheet.
 * The step sets the precision: step={1} for years, step={0.1} for ratings. To reset it from outside, pass value={[min, max]}.
 * Copy one of these:
 * - Years · full range — <CandidateRangeSlider title="Release year" min={1950} max={2025} />.
 * - Years · narrowed — <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={[1990, 2015]} />.
 * - Rating · one decimal — <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} defaultValue={[7.5, 10]} />.
 * - Disabled — <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} defaultValue={[6, 9]} enabled={false} />.
 * @labels ivi, component, candidate
 */
const CandidateRangeSlider = ({
    title = 'Release year',
    min = 1950,
    max = 2025,
    step = 1,
    value,
    defaultValue,
    enabled = true,
    decimalSeparator = '.',
    onChange,
    onChangeEnd,
    lowerAriaLabel = 'from',
    upperAriaLabel = 'to',
    className = '',
}: CandidateRangeSliderProps) => {
    const high = Math.max(min, max);
    const safeStep = step > 0 ? step : 1;
    const decimals = Math.max(countDecimals(safeStep), countDecimals(min));

    const [localValue, setLocalValue] = useState<RangeValue>(defaultValue ?? [min, high]);
    const [activeThumb, setActiveThumb] = useState<Thumb | null>(null);
    const scaleRef = useRef<HTMLDivElement>(null);
    const thumbRefs = useRef<Record<Thumb, HTMLDivElement | null>>({ lower: null, upper: null });
    const dragRef = useRef<Drag | null>(null);

    const source = value ?? localValue;
    const first = clamp(source[0], min, high);
    const second = clamp(source[1], min, high);
    const lower = Math.min(first, second);
    const upper = Math.max(first, second);
    const currentRef = useRef<RangeValue>([lower, upper]);
    currentRef.current = [lower, upper];

    useEffect(() => {
        if (enabled) return;
        dragRef.current = null;
        setActiveThumb(null);
    }, [enabled]);

    const toPercent = (number: number) => (high > min ? ((number - min) / (high - min)) * 100 : 0);
    const format = (number: number) => number.toFixed(decimals).replace('.', decimalSeparator);
    const snap = (number: number) => {
        if (number >= high) return high;
        const stepped = min + Math.round((number - min) / safeStep) * safeStep;
        return clamp(Number(stepped.toFixed(decimals)), min, high);
    };

    const apply = (next: RangeValue) => {
        const previous = currentRef.current;
        if (next[0] === previous[0] && next[1] === previous[1]) return false;
        currentRef.current = next;
        setLocalValue(next);
        onChange?.(next);
        return true;
    };
    // A thumb stops at the other one, so the bounds never cross.
    const moveThumb = (thumb: Thumb, target: number) => {
        const [from, to] = currentRef.current;
        return apply(thumb === 'lower' ? [Math.min(snap(target), to), to] : [from, Math.max(snap(target), from)]);
    };

    const followPointer = (drag: Drag, clientX: number) => {
        const rect = scaleRef.current?.getBoundingClientRect();
        if (!rect || rect.width <= 0) return;
        const target = min + ((clientX + drag.grabOffset - rect.left) / rect.width) * (high - min);
        if (drag.thumb) {
            moveThumb(drag.thumb, target);
            return;
        }
        if (clientX === drag.startX) return;
        const thumb: Thumb = clientX < drag.startX ? 'lower' : 'upper';
        if (!moveThumb(thumb, target)) return;
        drag.thumb = thumb;
        setActiveThumb(thumb);
        thumbRefs.current[thumb]?.focus();
    };

    const stopDrag = (element: HTMLDivElement, pointerId: number) => {
        dragRef.current = null;
        setActiveThumb(null);
        if (element.hasPointerCapture(pointerId)) element.releasePointerCapture(pointerId);
    };

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        if (!enabled || dragRef.current || event.button !== 0 || event.isPrimary === false) return;
        const rect = scaleRef.current?.getBoundingClientRect();
        if (!rect || rect.width <= 0) return;
        event.preventDefault();
        const lowerX = rect.left + (toPercent(lower) / 100) * rect.width;
        const upperX = rect.left + (toPercent(upper) / 100) * rect.width;
        const toLower = Math.abs(event.clientX - lowerX);
        const toUpper = Math.abs(event.clientX - upperX);
        const onThumb = Math.min(toLower, toUpper) <= HIT_RADIUS;
        const stacked = lower === upper;
        const nearest: Thumb = stacked ? (event.clientX < lowerX ? 'lower' : 'upper') : toLower <= toUpper ? 'lower' : 'upper';
        const thumb = stacked && onThumb ? null : nearest;
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startValue: [lower, upper],
            thumb,
            grabOffset: onThumb ? (nearest === 'lower' ? lowerX : upperX) - event.clientX : 0,
            onThumb,
        };
        setActiveThumb(thumb);
        if (thumb) thumbRefs.current[thumb]?.focus();
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!enabled || !drag || drag.pointerId !== event.pointerId) return;
        followPointer(drag, event.clientX);
    };

    const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        // A tap on a thumb only focuses it; a tap on the track brings the nearest thumb there.
        if (!drag.onThumb || event.clientX !== drag.startX) followPointer(drag, event.clientX);
        const [from, to] = currentRef.current;
        stopDrag(event.currentTarget, event.pointerId);
        if (from !== drag.startValue[0] || to !== drag.startValue[1]) onChangeEnd?.([from, to]);
    };

    // The browser cancels the pointer when the page starts to scroll: the range goes back.
    const handlePointerCancel = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        apply(drag.startValue);
        stopDrag(event.currentTarget, event.pointerId);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, thumb: Thumb) => {
        if (!enabled || dragRef.current) return;
        const current = thumb === 'lower' ? lower : upper;
        const targets: Partial<Record<string, number>> = {
            ArrowRight: current + safeStep,
            ArrowUp: current + safeStep,
            ArrowLeft: current - safeStep,
            ArrowDown: current - safeStep,
            PageUp: current + safeStep * PAGE_STEPS,
            PageDown: current - safeStep * PAGE_STEPS,
            Home: min,
            End: high,
        };
        const target = targets[event.key];
        if (target === undefined) return;
        event.preventDefault();
        if (moveThumb(thumb, target)) onChangeEnd?.(currentRef.current);
    };

    const narrowed = lower > min || upper < high;
    const lowerPercent = toPercent(lower);
    const upperPercent = toPercent(upper);
    const fillShare = upperPercent > 0 ? ((upperPercent - lowerPercent) / upperPercent) * 100 : 0;
    const thumbCursor = !enabled ? 'cursor-not-allowed' : activeThumb ? 'cursor-grabbing' : 'cursor-grab';

    return (
        <div
            role="group"
            aria-label={title}
            aria-disabled={!enabled || undefined}
            className={['flex w-full min-w-0 flex-col font-sans', enabled ? '' : 'opacity-48', className].join(' ')}
        >
            <div className="flex items-baseline justify-between gap-3">
                <span className="min-w-0 break-words text-body font-medium text-text-base-primary">{title}</span>
                <span
                    className={[
                        'shrink-0 whitespace-nowrap text-body font-medium',
                        narrowed ? 'text-text-base-primary' : 'text-text-base-secondary',
                    ].join(' ')}
                >
                    {format(lower)}–{format(upper)}
                </span>
            </div>
            <div
                className={[
                    'relative h-12 w-full touch-pan-y select-none tap-highlight-transparent',
                    enabled ? 'cursor-pointer' : 'cursor-not-allowed',
                ].join(' ')}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
            >
                <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-surface-base-selected" aria-hidden="true" />
                <div ref={scaleRef} className="absolute inset-x-3 inset-y-0">
                    <span className="absolute inset-y-0 left-0 w-runtime" style={runtimeVars({ width: `${upperPercent}%` })} aria-hidden="true">
                        <span
                            className="absolute top-1/2 right-0 h-1 w-runtime -translate-y-1/2 bg-surface-brand-primary"
                            style={runtimeVars({ width: `${fillShare}%` })}
                        />
                    </span>
                    {THUMBS.map((thumb) => {
                        const isLower = thumb === 'lower';
                        const number = isLower ? lower : upper;
                        return (
                            <div
                                key={thumb}
                                className="absolute inset-y-0 left-0 w-runtime"
                                style={runtimeVars({ width: `${isLower ? lowerPercent : upperPercent}%` })}
                            >
                                <div
                                    ref={(element) => {
                                        thumbRefs.current[thumb] = element;
                                    }}
                                    role="slider"
                                    tabIndex={enabled ? 0 : -1}
                                    aria-label={`${title}, ${isLower ? lowerAriaLabel : upperAriaLabel}`}
                                    aria-orientation="horizontal"
                                    aria-valuemin={isLower ? min : lower}
                                    aria-valuemax={isLower ? upper : high}
                                    aria-valuenow={number}
                                    aria-valuetext={format(number)}
                                    aria-disabled={!enabled || undefined}
                                    className={[
                                        'absolute top-1/2 right-0 size-6 translate-x-1/2 -translate-y-1/2 rounded-full',
                                        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-base-primary',
                                        thumbCursor,
                                    ].join(' ')}
                                    onKeyDown={(event) => handleKeyDown(event, thumb)}
                                >
                                    <span className="absolute top-1/2 left-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full" />
                                    <span
                                        className={[
                                            'pointer-events-none absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-surface-brand-transparent transition-opacity duration-150 motion-reduce:transition-none',
                                            activeThumb === thumb ? 'opacity-100' : 'opacity-0',
                                        ].join(' ')}
                                    />
                                    <span className="pointer-events-none absolute inset-0 rounded-full bg-text-base-primary" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <div className="-mt-1 flex justify-between gap-3 text-caption font-regular text-text-base-secondary" aria-hidden="true">
                <span>{format(min)}</span>
                <span>{format(high)}</span>
            </div>
        </div>
    );
};

export const candidateRangeSliderMeta = {
    value: { hidden: true },
    defaultValue: { label: 'Initial range' },
    onChange: { hidden: true },
    onChangeEnd: { hidden: true },
    lowerAriaLabel: { hidden: true },
    upperAriaLabel: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<CandidateRangeSliderProps>;

export const candidateRangeSliderVariants = [
    { name: 'Years · full range', element: <CandidateRangeSlider title="Release year" min={1950} max={2025} /> },
    { name: 'Years · narrowed', element: <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={[1990, 2015]} /> },
    { name: 'Rating · one decimal', element: <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} defaultValue={[7.5, 10]} /> },
    { name: 'One year', element: <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={[2021, 2021]} /> },
    { name: 'Disabled', element: <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} defaultValue={[6, 9]} enabled={false} /> },
] satisfies ComponentVariants;

const PREVIEW_YEARS: RangeValue = [1950, 2025];
const PREVIEW_RATING: RangeValue = [0, 10];

const Group = ({ heading, children }: { heading: string; children: ReactNode }) => (
    <section className="grid min-w-0 gap-5">
        <h3 className="m-0 text-body-l font-medium text-text-base-secondary">{heading}</h3>
        {children}
    </section>
);

const Preview = () => {
    const [years, setYears] = useState<RangeValue>([1990, 2015]);
    const [rating, setRating] = useState<RangeValue>([7.5, 10]);
    return (
        <div className="box-border grid w-full gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <Group heading="Interactive: drag, tap the track, or focus a thumb and use the arrows">
                <CandidateRangeSlider title="Release year" min={1950} max={2025} value={years} onChange={setYears} />
                <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} value={rating} onChange={setRating} />
                <div>
                    <Button
                        style="secondaryOverlay"
                        size={32}
                        label="Reset"
                        onClick={() => {
                            setYears(PREVIEW_YEARS);
                            setRating(PREVIEW_RATING);
                        }}
                    />
                </div>
            </Group>
            <Group heading="Full range">
                <CandidateRangeSlider title="Release year" min={1950} max={2025} />
            </Group>
            <Group heading="Narrowed to one year">
                <CandidateRangeSlider title="Release year" min={1950} max={2025} defaultValue={[2021, 2021]} />
            </Group>
            <Group heading="Disabled">
                <CandidateRangeSlider title="Rating" min={0} max={10} step={0.1} defaultValue={[6, 9]} enabled={false} />
            </Group>
        </div>
    );
};

export { CandidateRangeSlider };
export { Preview as CandidateRangeSliderPreview };
