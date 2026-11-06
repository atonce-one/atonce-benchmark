import { useState } from 'react';
import { Section } from './Section';
import type { ComponentVariants, PropMeta, Range, Text } from './types';

type SlidePointsProps = {
    count: Range<0, 50>;
    activeIndex?: Range<0, 50>;
    onChange?: (index: number) => void;
    disabled?: boolean;
    label?: Text;
};

type PointState = 'active' | 'idle';

const POINT_CLASS = 'block size-1 flex-none rounded-full';

const POINT_STATE_CLASS: Record<PointState, string> = {
    active: 'bg-text-base-primary',
    idle: 'bg-surface-base-weak-selected',
};

const BUTTON_CLASS = 'relative cursor-pointer appearance-none border-0 p-0 before:absolute before:-inset-1 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-surface-brand-primary disabled:cursor-default disabled:opacity-40';

/**
 * Part, not a section. A row of pagination dots under media; not the carousel and not the player.
 * They show the current slide under a frame or a slider. Do not replace a carousel or a player with the dots.
 * Copy one of these:
 * - Five slides — <SlidePoints count={5} />.
 * - Middle active — <SlidePoints count={3} activeIndex={1} />.
 * - Single slide — <SlidePoints count={1} />.
 * - Interactive — <SlidePoints count={5} activeIndex={2} />.
 * - Disabled — <SlidePoints count={5} activeIndex={2} disabled />.
 * @labels ivi, component
 */
const SlidePoints = ({ count, activeIndex = 0, onChange, disabled = false, label = 'Слайды' }: SlidePointsProps) => {
    const total = Number.isFinite(count) ? Math.max(0, Math.min(50, Math.floor(count))) : 0;
    const active = Number.isFinite(activeIndex) ? Math.max(0, Math.min(total - 1, Math.floor(activeIndex))) : 0;
    if (!total) return null;
    return (
        <div className="flex h-1 items-center justify-center gap-2" role="group" aria-label={label}>
            {Array.from({ length: total }, (_, index) => {
                const stateClass = POINT_STATE_CLASS[index === active ? 'active' : 'idle'];
                const pointLabel = 'Слайд ' + (index + 1) + ' из ' + total;
                const current = index === active ? 'step' : undefined;
                return onChange ? (
                    <button
                        key={index}
                        type="button"
                        disabled={disabled}
                        className={[POINT_CLASS, stateClass, BUTTON_CLASS].join(' ')}
                        aria-label={pointLabel}
                        aria-current={current}
                        onClick={() => {
                            if (!disabled) onChange(index);
                        }}
                    />
                ) : (
                    <span key={index} className={[POINT_CLASS, stateClass].join(' ')} aria-label={pointLabel} aria-current={current} />
                );
            })}
        </div>
    );
};

export const slidePointsMeta = {
    count: { label: 'Slides' },
    activeIndex: { label: 'Active slide' },
    onChange: { hidden: true },
    disabled: { hidden: true },
    label: { hidden: true },
} satisfies PropMeta<SlidePointsProps>;

export const slidePointsVariants = [
    { name: 'Five slides', element: <SlidePoints count={5} /> },
    { name: 'Middle active', element: <SlidePoints count={3} activeIndex={1} /> },
    { name: 'Single slide', element: <SlidePoints count={1} /> },
    { name: 'Interactive', element: <SlidePoints count={5} activeIndex={2} onChange={() => undefined} /> },
    { name: 'Disabled', element: <SlidePoints count={5} activeIndex={2} onChange={() => undefined} disabled /> },
] satisfies ComponentVariants;

const Preview = () => {
    const [active, setActive] = useState(0);
    return (
        <Section background="Primary" spacingTop={4} gap="Wide">
            <SlidePoints count={5} activeIndex={active} onChange={setActive} />
            <SlidePoints count={3} activeIndex={1} />
            <SlidePoints count={1} />
            <SlidePoints count={5} activeIndex={2} onChange={setActive} disabled />
        </Section>
    );
};

export { SlidePoints };
export { Preview as SlidePointsPreview };
