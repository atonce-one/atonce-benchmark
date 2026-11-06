import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Button } from './Button';
import { ButtonLoader } from './ButtonLoader';
import { ArrowIcon } from './ArrowIcon';
import { runtimeVars } from './internal/runtime';
import type { ComponentVariants, PropMeta, Range, Text } from './types';

type SliderButtonProps = {
    composition?: 'switch' | 'fixed';
    title?: Text;
    subtitle?: Text;
    progress?: Range<0, 100>;
    defaultProgress?: Range<0, 100>;
    onProgressChange?: (progress: number) => void;
    onComplete?: () => void;
    disabled?: boolean;
    readOnly?: boolean;
    ariaLabel?: Text;
    className?: Text;
};

const clamp = (number: number) => (Number.isFinite(number) ? Math.max(0, Math.min(100, number)) : 0);

/**
 * Part, not a section. A swipe-to-confirm knob: a short drag returns, a long drag runs the action; not a labeled button.
 * A short drag springs back; a long drag runs the action and shows a loader. Do not confuse it with Button.
 * Copy one of these:
 * - Switch · at start — <SliderButton />.
 * - Switch · 25% — <SliderButton progress={25} readOnly />.
 * - Fixed · 50% — <SliderButton composition="fixed" progress={50} readOnly />.
 * - Disabled — <SliderButton disabled />.
 * @labels ivi, component
 */
const SliderButton = ({
    composition = 'switch', title = 'Сегодня бесплатно', subtitle = 'Тяни для подключения',
    progress, defaultProgress = 0, onProgressChange, onComplete,
    disabled = false, readOnly = false, ariaLabel = 'Подтвердить подключение', className = '',
}: SliderButtonProps) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const [localProgress, setLocalProgress] = useState(() => clamp(defaultProgress ?? 0));
    const [dragging, setDragging] = useState(false);
    const current = clamp(progress !== undefined ? progress : localProgress);
    const completedRef = useRef(false);
    const dragRef = useRef<{ pointerId: number; startX: number; startProgress: number; travel: number } | null>(null);
    const loading = !dragging && current >= 100;
    const blocked = disabled || readOnly || loading;
    const stage = current < 25 ? 0 : current < 50 ? 25 : current < 75 ? 50 : !loading ? 75 : 100;
    const swapped = composition === 'switch' && stage === 25;
    useEffect(() => {
        if (current < 100) completedRef.current = false;
    }, [current]);
    useEffect(() => {
        if ((disabled || readOnly || loading) && dragRef.current) {
            const pointerId = dragRef.current.pointerId;
            dragRef.current = null;
            setDragging(false);
            const root = rootRef.current;
            if (root?.hasPointerCapture(pointerId)) root.releasePointerCapture(pointerId);
            if (disabled || readOnly) {
                if (progress === undefined) setLocalProgress(0);
                onProgressChange?.(0);
            }
        }
    }, [disabled, readOnly, loading]);
    const changeProgress = (next: number) => {
        const number = clamp(next);
        if (progress === undefined) setLocalProgress(number);
        onProgressChange?.(number);
    };
    const complete = () => {
        if (disabled || readOnly || completedRef.current || loading) return;
        completedRef.current = true;
        changeProgress(100);
        onComplete?.();
    };
    const finish = (next: number) => {
        if (disabled || readOnly) return;
        if (next >= 75) complete();
        else changeProgress(0);
    };
    const releaseCapture = (element: HTMLDivElement, pointerId: number) => {
        if (element.hasPointerCapture(pointerId)) element.releasePointerCapture(pointerId);
    };
    const cursor = readOnly || loading ? 'cursor-default' : disabled ? 'cursor-not-allowed' : dragging ? 'cursor-grabbing' : 'cursor-grab';

    return (
        <div
            ref={rootRef}
            role="slider"
            aria-label={ariaLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(current)}
            aria-valuetext={loading ? 'Подключение' : Math.round(current) + '%'}
            aria-orientation="horizontal"
            aria-disabled={disabled || undefined}
            aria-readonly={readOnly || loading || undefined}
            aria-busy={loading || undefined}
            tabIndex={disabled || readOnly ? -1 : 0}
            data-progress={stage}
            data-at-start={current === 0 || undefined}
            className={[
                'relative box-border flex h-12 w-full min-w-0 touch-pan-y items-center justify-center overflow-hidden rounded-lg bg-slider-button-track p-0.5 font-sans font-medium text-text-base-primary select-none tap-highlight-transparent',
                'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-text-base-primary',
                cursor,
                disabled ? 'opacity-48' : '',
                className,
            ].join(' ')}
            onPointerDown={(event) => {
                if (blocked || dragRef.current || event.button !== 0 || event.isPrimary === false) return;
                const rect = event.currentTarget.getBoundingClientRect();
                const width = Math.max(0, rect.width - 4);
                if (width <= 0 || event.clientX < rect.left + 2 || event.clientX > rect.left + 2 + width * (0.2 + current * 0.008)) return;
                event.preventDefault();
                event.currentTarget.focus();
                dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startProgress: current, travel: width * 0.8 };
                setDragging(true);
                event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
                const drag = dragRef.current;
                if (blocked || !drag || drag.pointerId !== event.pointerId) return;
                const next = clamp(drag.startProgress + ((event.clientX - drag.startX) / drag.travel) * 100);
                // Completion belongs to pointer-up, never to passing the threshold during a drag.
                changeProgress(next);
            }}
            onPointerUp={(event) => {
                const drag = dragRef.current;
                if (!drag || drag.pointerId !== event.pointerId) return;
                const next = clamp(drag.startProgress + ((event.clientX - drag.startX) / drag.travel) * 100);
                dragRef.current = null;
                setDragging(false);
                releaseCapture(event.currentTarget, event.pointerId);
                finish(next);
            }}
            onPointerCancel={(event) => {
                const drag = dragRef.current;
                if (!drag || drag.pointerId !== event.pointerId) return;
                dragRef.current = null;
                setDragging(false);
                releaseCapture(event.currentTarget, event.pointerId);
                if (!disabled && !readOnly) changeProgress(0);
            }}
            onLostPointerCapture={() => {
                if (!dragRef.current) return;
                dragRef.current = null;
                setDragging(false);
                if (!disabled && !readOnly) changeProgress(0);
            }}
            onKeyDown={(event) => {
                if (blocked || dragging) return;
                if (['ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', 'Escape', 'Enter', ' '].includes(event.key)) {
                    event.preventDefault();
                    if (event.key === 'Home' || event.key === 'Escape') changeProgress(0);
                    else if (event.key === 'End') complete();
                    else if (event.key === 'Enter' || event.key === ' ') finish(current);
                    else {
                        const next = clamp(current + (['ArrowRight', 'ArrowUp', 'PageUp'].includes(event.key) ? 25 : -25));
                        if (next >= 100) complete();
                        else changeProgress(next);
                    }
                }
            }}
        >
            {!loading && (
                <span className="pointer-events-none flex w-full min-w-0 flex-col items-center justify-center text-center" aria-hidden="true">
                    {composition === 'switch' && stage < 50 ? (
                        <>
                            <span
                                className={`block w-full truncate ${swapped ? 'text-caption text-text-base-secondary' : 'text-body text-text-base-primary'}`}
                            >
                                {title}
                            </span>
                            <span
                                className={`block w-full truncate ${swapped ? 'text-body text-text-base-primary-strong' : 'text-caption text-text-base-secondary'}`}
                            >
                                {subtitle}
                            </span>
                        </>
                    ) : (
                        <span className="block w-full truncate text-body text-text-base-primary">{subtitle}</span>
                    )}
                </span>
            )}
            <span className="pointer-events-none absolute inset-0.5" aria-hidden="true">
                <span
                    className={[
                        'absolute inset-y-0 left-0 w-runtime rounded-slider-button-fill bg-slider-button-fill',
                        dragging ? '' : 'transition-slider-button-fill motion-reduce:transition-none',
                    ].join(' ')}
                    style={runtimeVars({ width: `${20 + current * 0.8}%` })}
                >
                    <span
                        className={[
                            'absolute top-1/2 flex size-4 -translate-y-1/2 items-center justify-center',
                            current === 0 ? 'right-1/2 translate-x-1/2' : 'right-slider-button-arrow',
                        ].join(' ')}
                    >
                        <ArrowIcon name="right" size={16} color="currentColor" />
                    </span>
                    {loading && (
                        <span className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2">
                            <ButtonLoader size={20} />
                        </span>
                    )}
                </span>
            </span>
        </div>
    );
};

export const sliderButtonMeta = {
    onProgressChange: { hidden: true },
    onComplete: { hidden: true },
    ariaLabel: { hidden: true },
    className: { hidden: true },
    title: { hideable: true },
    subtitle: { hideable: true },
} satisfies PropMeta<SliderButtonProps>;

export const sliderButtonVariants = [
    { name: 'Switch · at start', element: <SliderButton /> },
    { name: 'Switch · 25%', element: <SliderButton progress={25} readOnly /> },
    { name: 'Fixed · 50%', element: <SliderButton composition="fixed" progress={50} readOnly /> },
    { name: 'Completed · loading', element: <SliderButton progress={100} readOnly /> },
    { name: 'Disabled', element: <SliderButton disabled /> },
] satisfies ComponentVariants;

const PREVIEW_STEPS = [0, 25, 50, 75, 100];
const PREVIEW_COMPOSITIONS = ['switch', 'fixed'] as const;

const Sample = ({ caption, children }: { caption: string; children: ReactNode }) => (
    <section className="grid min-w-0 content-start gap-3">
        <p className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere">{caption}</p>
        {children}
    </section>
);

const Heading = ({ children }: { children: ReactNode }) => (
    <h3 className="m-0 text-body-l font-medium text-text-base-secondary">{children}</h3>
);

const Preview = () => {
    const [cycle, setCycle] = useState(0);
    const [done, setDone] = useState<string[]>([]);
    return (
        <div className="box-border grid w-full gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <Heading>SliderButton · App · все композиции и значения прогресса</Heading>
            {[false, true].map((isDisabled) => (
                <section key={String(isDisabled)} className="grid gap-5">
                    <Heading>{isDisabled ? 'Disabled' : 'Enabled'}</Heading>
                    {PREVIEW_STEPS.map((step) => (
                        <div key={step} className="grid items-start gap-6 tablet:grid-cols-2">
                            {PREVIEW_COMPOSITIONS.map((composition) => (
                                <Sample key={composition} caption={`${composition} · progress=${step}% · ${isDisabled ? 'disabled' : 'enabled'}`}>
                                    <SliderButton composition={composition} progress={step} disabled={isDisabled} readOnly />
                                </Sample>
                            ))}
                        </div>
                    ))}
                </section>
            ))}
            <Heading>Интерактивные примеры</Heading>
            <div className="grid items-start gap-6 tablet:grid-cols-2">
                {PREVIEW_COMPOSITIONS.map((composition) => (
                    <Sample key={composition} caption={`${composition} · перетаскивание / клавиатура`}>
                        <SliderButton
                            key={composition + cycle}
                            composition={composition}
                            onComplete={() => setDone((previous) => [...previous, composition])}
                        />
                    </Sample>
                ))}
            </div>
            <p role="status" className="m-0 text-caption font-regular text-text-base-tertiary wrap-anywhere">
                {done.length ? 'Подтверждено: ' + done.join(', ') : 'Потяните ползунок или используйте стрелки клавиатуры.'}
            </p>
            <div>
                <Button
                    style="secondaryOverlay"
                    size={32}
                    onClick={() => {
                        setCycle((number) => number + 1);
                        setDone([]);
                    }}
                    label="Сбросить оба примера"
                />
            </div>
        </div>
    );
};

export { SliderButton };
export { Preview as SliderButtonPreview };
