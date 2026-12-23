import { useId, useRef, useState } from 'react';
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
    decimals?: 0 | 1;
    decimalSeparator?: '.' | ',';
    value?: RangeFilterValue;
    defaultValue?: RangeFilterValue;
    enabled?: boolean;
    onChange?: (value: RangeFilterValue) => void;
    fromLabel?: Text;
    toLabel?: Text;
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
    /** null while the handles overlap and the drag direction has not picked one yet. */
    handle: RangeFilterHandle | null;
    startX: number;
    startValue: RangeFilterValue;
    width: number;
};

const HANDLES: RangeFilterHandle[] = ['from', 'to'];

/** Half of the 44px touch area. */
const TOUCH_RADIUS = 22;
/** Handles closer than this are picked by drag direction, not by distance. */
const OVERLAP_DISTANCE = 14;
/** Horizontal travel that decides the direction. */
const DIRECTION_THRESHOLD = 2;
const PAGE_STEPS = 10;

const clamp = (number: number, min: number, max: number) => Math.max(min, Math.min(max, number));

/**
 * Section. A numeric range filter: a heading, the selected range on the right, and one thin track with two round handles; not a dropdown filter row and not a swipe-to-confirm knob.
 * Release years, rating. Do not confuse it with DropdownFilters (rows that open a list) or with SliderButton (one knob that runs an action).
 * Copy one of these:
 * - Years · full range — <CandidateRangeFilter title="Release year" min={1950} max={2025} />.
 * - Years · narrowed — <CandidateRangeFilter title="Release year" min={1950} max={2025} defaultValue={{from: 1994, to: 2016}} />.
 * - Rating · one decimal — <CandidateRangeFilter title="Rating" min={0} max={10} step={0.1} decimals={1} defaultValue={{from: 7.5, to: 10}} />.
 * - Disabled — <CandidateRangeFilter title="Release year" min={1950} max={2025} enabled={false} />.
 * @labels ivi, section, candidate
 */
const CandidateRangeFilter = ({
    title = 'Release year',
    min = 1950,
    max = 2025,
    step = 1,
    decimals = 0,
    decimalSeparator = '.',
    value,
    defaultValue,
    enabled = true,
    onChange,
    fromLabel = 'from',
    toLabel = 'to',
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateRangeFilterProps) => {
    const titleId = useId();
    const railRef = useRef<HTMLDivElement>(null);
    const knobRefs = useRef<Record<RangeFilterHandle, HTMLSpanElement | null>>({ from: null, to: null });
    const dragRef = useRef<RangeFilterDrag | null>(null);
    const [localValue, setLocalValue] = useState<RangeFilterValue>(() => defaultValue ?? { from: min, to: max });
    const [pressed, setPressed] = useState<RangeFilterHandle | null>(null);

    const source = value ?? localValue;
    const current: RangeFilterValue = {
        from: clamp(Math.min(source.from, source.to), min, max),
        to: clamp(Math.max(source.from, source.to), min, max),
    };
    const lastRef = useRef(current);
    lastRef.current = current;

    const span = max - min;
    const share = (number: number) => (span > 0 ? (number - min) / span : 0);
    const format = (number: number) => number.toFixed(decimals).replace('.', decimalSeparator);
    const valueText = current.from === current.to ? format(current.from) : `${format(current.from)}–${format(current.to)}`;

    const snap = (number: number) => {
        const stepped = step > 0 ? min + Math.round((number - min) / step) * step : number;
        return clamp(Number(stepped.toFixed(decimals)), min, max);
    };
    // A handle stops at the other one, so the range never turns inside out.
    const moveHandle = (base: RangeFilterValue, handle: RangeFilterHandle, number: number): RangeFilterValue =>
        handle === 'from'
            ? { from: Math.min(snap(number), base.to), to: base.to }
            : { from: base.from, to: Math.max(snap(number), base.from) };

    const commit = (next: RangeFilterValue) => {
        if (next.from === lastRef.current.from && next.to === lastRef.current.to) return;
        lastRef.current = next;
        if (value === undefined) setLocalValue(next);
        onChange?.(next);
    };

    const press = (handle: RangeFilterHandle) => {
        setPressed(handle);
        knobRefs.current[handle]?.focus({ preventScroll: true });
    };

    const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
        if (!enabled || dragRef.current || event.button !== 0 || !event.isPrimary) return;
        const rect = railRef.current?.getBoundingClientRect();
        if (!rect || rect.width <= 0 || span <= 0) return;
        const fromX = rect.left + share(current.from) * rect.width;
        const toX = rect.left + share(current.to) * rect.width;
        const fromDistance = Math.abs(event.clientX - fromX);
        const toDistance = Math.abs(event.clientX - toX);
        // The bare track does not react, so scrolling the filters never changes a value.
        if (Math.min(fromDistance, toDistance) > TOUCH_RADIUS) return;

        let handle: RangeFilterHandle | null = fromDistance < toDistance ? 'from' : 'to';
        if (toX - fromX < OVERLAP_DISTANCE) {
            if (current.from >= max) handle = 'from';
            else if (current.to <= min) handle = 'to';
            else handle = null;
        }
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
            pointerId: event.pointerId,
            handle,
            startX: event.clientX,
            startValue: current,
            width: rect.width,
        };
        if (handle) press(handle);
        else setPressed('to');
    };

    const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
        const drag = dragRef.current;
        if (!enabled || !drag || drag.pointerId !== event.pointerId) return;
        const distance = event.clientX - drag.startX;
        if (!drag.handle) {
            if (Math.abs(distance) < DIRECTION_THRESHOLD) return;
            drag.handle = distance < 0 ? 'from' : 'to';
            press(drag.handle);
        }
        commit(moveHandle(drag.startValue, drag.handle, drag.startValue[drag.handle] + (distance / drag.width) * span));
    };

    const finishDrag = (event: PointerEvent<HTMLDivElement>, restore: boolean) => {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        dragRef.current = null;
        setPressed(null);
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
        // The browser cancels the pointer when the gesture becomes a page scroll.
        if (restore && enabled) commit(drag.startValue);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>, handle: RangeFilterHandle) => {
        if (!enabled || dragRef.current) return;
        const targets: Record<string, number> = {
            ArrowRight: current[handle] + step,
            ArrowUp: current[handle] + step,
            ArrowLeft: current[handle] - step,
            ArrowDown: current[handle] - step,
            PageUp: current[handle] + step * PAGE_STEPS,
            PageDown: current[handle] - step * PAGE_STEPS,
            Home: min,
            End: max,
        };
        const target = targets[event.key];
        if (target === undefined) return;
        event.preventDefault();
        commit(moveHandle(current, handle, target));
    };

    const upperShare = share(current.to);
    const selectedShare = upperShare > 0 ? (upperShare - share(current.from)) / upperShare : 0;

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
            <div className={['flex w-full items-baseline justify-between gap-3 font-sans', enabled ? '' : 'opacity-48'].join(' ')}>
                <div id={titleId} className="min-w-0">
                    <BlockHeader header={title} composition="plain" arrowMode="none" />
                </div>
                <span className="shrink-0 text-body-l font-regular text-text-base-secondary tabular-nums">{valueText}</span>
            </div>
            <div
                className={[
                    'relative h-11 w-full touch-pan-y select-none tap-highlight-transparent',
                    enabled ? '' : 'cursor-not-allowed opacity-48',
                ].join(' ')}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={(event) => finishDrag(event, false)}
                onPointerCancel={(event) => finishDrag(event, true)}
                onLostPointerCapture={(event) => finishDrag(event, false)}
            >
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 box-border h-1 -translate-y-1/2 rounded-full border-2 border-border-overlay-medium"
                />
                {/* Handle centres travel on this rail; its inset is half a handle, so handles stay inside the column. */}
                <div ref={railRef} className="pointer-events-none absolute inset-x-3.5 inset-y-0">
                    <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-runtime"
                        style={runtimeVars({ width: `${upperShare * 100}%` })}
                    >
                        <span
                            className="absolute top-1/2 right-0 h-1 w-runtime -translate-y-1/2 rounded-full bg-surface-brand-primary"
                            style={runtimeVars({ width: `${selectedShare * 100}%` })}
                        />
                    </span>
                    {HANDLES.map((handle) => {
                        const isPressed = enabled && pressed === handle;
                        return (
                            <span
                                key={handle}
                                className="absolute inset-y-0 left-0 w-runtime"
                                style={runtimeVars({ width: `${share(current[handle]) * 100}%` })}
                            >
                                <span
                                    ref={(node) => {
                                        knobRefs.current[handle] = node;
                                    }}
                                    role="slider"
                                    tabIndex={enabled ? 0 : -1}
                                    aria-label={`${title}, ${handle === 'from' ? fromLabel : toLabel}`}
                                    aria-orientation="horizontal"
                                    aria-valuemin={handle === 'from' ? min : current.from}
                                    aria-valuemax={handle === 'from' ? current.to : max}
                                    aria-valuenow={current[handle]}
                                    aria-valuetext={format(current[handle])}
                                    aria-disabled={!enabled || undefined}
                                    data-pressed={isPressed || undefined}
                                    className={[
                                        'pointer-events-auto absolute top-1/2 right-0 flex size-7 translate-x-1/2 -translate-y-1/2 rounded-full text-text-base-primary-strong',
                                        'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-text-base-primary',
                                        !enabled ? 'cursor-not-allowed' : isPressed ? 'cursor-grabbing' : 'cursor-grab',
                                    ].join(' ')}
                                    onKeyDown={(event) => handleKeyDown(event, handle)}
                                >
                                    {/* 44px touch area; it shows as a halo while the handle is pressed. */}
                                    <span
                                        aria-hidden="true"
                                        className={[
                                            'absolute top-1/2 left-1/2 box-border size-11 -translate-x-1/2 -translate-y-1/2 rounded-full',
                                            isPressed ? 'border-8 border-border-overlay-medium' : '',
                                        ].join(' ')}
                                    />
                                    <svg viewBox="0 0 28 28" className="pointer-events-none relative size-7" aria-hidden="true">
                                        <circle cx="14" cy="14" r="14" fill="currentColor" />
                                    </svg>
                                </span>
                            </span>
                        );
                    })}
                </div>
            </div>
            <div
                aria-hidden="true"
                className={[
                    'flex w-full justify-between gap-3 font-sans text-caption font-regular text-text-base-tertiary',
                    enabled ? '' : 'opacity-48',
                ].join(' ')}
            >
                <span>{format(min)}</span>
                <span>{format(max)}</span>
            </div>
        </Section>
    );
};

export const candidateRangeFilterMeta = {
    min: { label: 'Lower bound' },
    max: { label: 'Upper bound' },
    defaultValue: { label: 'Initial range' },
    value: { hidden: true },
    onChange: { hidden: true },
    fromLabel: { hidden: true },
    toLabel: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateRangeFilterProps>;

export const candidateRangeFilterVariants = [
    { name: 'Years · full range', element: <CandidateRangeFilter title="Release year" min={1950} max={2025} /> },
    {
        name: 'Years · narrowed',
        element: <CandidateRangeFilter title="Release year" min={1950} max={2025} defaultValue={{ from: 1994, to: 2016 }} />,
    },
    {
        name: 'Rating · one decimal',
        element: (
            <CandidateRangeFilter title="Rating" min={0} max={10} step={0.1} decimals={1} defaultValue={{ from: 7.5, to: 10 }} />
        ),
    },
    {
        name: 'Single year',
        element: <CandidateRangeFilter title="Release year" min={1950} max={2025} defaultValue={{ from: 2021, to: 2021 }} />,
    },
    {
        name: 'Disabled',
        element: (
            <CandidateRangeFilter
                title="Release year"
                min={1950}
                max={2025}
                defaultValue={{ from: 1994, to: 2016 }}
                enabled={false}
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_YEARS: RangeFilterValue = { from: 1950, to: 2025 };
const PREVIEW_RATING: RangeFilterValue = { from: 0, to: 10 };

const PreviewHeading = ({ text }: { text: string }) => (
    <h3 className="m-0 px-4 pb-3 text-caption font-regular text-text-base-tertiary">{text}</h3>
);

const Preview = () => {
    const [years, setYears] = useState<RangeFilterValue>({ from: 1994, to: 2016 });
    const [rating, setRating] = useState<RangeFilterValue>({ from: 7.5, to: 10 });
    return (
        <div className="grid w-full gap-6 bg-surface-base-page py-6 font-sans text-text-base-primary">
            <div>
                <PreviewHeading text="Controlled · drag a handle to see it pressed, press Tab to see it focused" />
                <CandidateRangeFilter title="Release year" min={1950} max={2025} value={years} onChange={setYears} />
                <CandidateRangeFilter
                    title="Rating"
                    min={0}
                    max={10}
                    step={0.1}
                    decimals={1}
                    value={rating}
                    onChange={setRating}
                />
                <div className="px-4">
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
            </div>
            <div>
                <PreviewHeading text="Full range" />
                <CandidateRangeFilter title="Release year" min={1950} max={2025} />
            </div>
            <div>
                <PreviewHeading text="Handles together" />
                <CandidateRangeFilter title="Release year" min={1950} max={2025} defaultValue={{ from: 2021, to: 2021 }} />
            </div>
            <div>
                <PreviewHeading text="Disabled" />
                <CandidateRangeFilter
                    title="Rating"
                    min={0}
                    max={10}
                    step={0.1}
                    decimals={1}
                    defaultValue={{ from: 6, to: 8.5 }}
                    enabled={false}
                />
            </div>
        </div>
    );
};

export { CandidateRangeFilter };
export { Preview as CandidateRangeFilterPreview };
