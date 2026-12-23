import { BlockHeader } from '@ds/components/BlockHeader';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { TextBadge } from '@ds/components/TextBadge';
import { runtimeVars } from '@ds/components/internal/runtime';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type DaysLeftTone = 'normal' | 'warning' | 'ended';

type CandidateDaysLeftMeterProps = {
    daysLeft?: number;
    totalDays?: number;
    warningDays?: Range<0, 31>;
    label?: Text;
    unit?: Text;
    unitSingular?: Text;
    endDate?: Text;
    dateLabel?: Text;
    endedDateLabel?: Text;
    warningText?: Text;
    endedText?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const NUMBER_TONE_CLASS: Record<DaysLeftTone, string> = {
    normal: 'text-text-base-primary',
    warning: 'text-text-base-primary',
    ended: 'text-text-base-tertiary',
};

// The fill is drawn with currentColor, so the tone is a text colour.
const FILL_TONE_CLASS: Record<DaysLeftTone, string> = {
    normal: 'text-text-base-primary',
    warning: 'text-text-brand-primary',
    ended: 'text-text-base-tertiary',
};

const toWholeDays = (value: number) => (Number.isFinite(value) ? Math.max(0, Math.ceil(value)) : 0);

/**
 * Section. Paid subscription time left on one plate: a large number of days, the date access ends and a thin meter of the period; not a subscription card and not the storage meter.
 * Informational only, it has no controls. The tone follows daysLeft: normal, warning at warningDays or fewer, ended at 0. Do not use it for playback progress.
 * Copy one of these:
 * - Normal — <CandidateDaysLeftMeter daysLeft={18} totalDays={30} endDate="12 December" />.
 * - Last days — <CandidateDaysLeftMeter daysLeft={2} totalDays={30} endDate="12 December" />.
 * - Ended — <CandidateDaysLeftMeter daysLeft={0} totalDays={30} endDate="12 December" />.
 * - After cancelling — <CandidateDaysLeftMeter label="You can keep watching for" daysLeft={18} totalDays={30} endDate="12 December" dateLabel="Access until" />.
 * @labels ivi, section, candidate
 */
const CandidateDaysLeftMeter = ({
    daysLeft = 18,
    totalDays = 30,
    warningDays = 3,
    label = 'Subscription time left',
    unit = 'days',
    unitSingular = 'day',
    endDate = '12 December',
    dateLabel = 'Access ends',
    endedDateLabel = 'Access ended',
    warningText = 'Ends soon',
    endedText = 'Ended',
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Medium',
    className,
    ariaLabelledBy,
}: CandidateDaysLeftMeterProps) => {
    const days = toWholeDays(daysLeft);
    const total = Math.max(1, toWholeDays(totalDays));
    const filledDays = Math.min(days, total);
    const share = (filledDays / total) * 100;
    const tone: DaysLeftTone = days === 0 ? 'ended' : days <= warningDays ? 'warning' : 'normal';
    const unitText = days === 1 ? unitSingular : unit;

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
            <div className="flex w-full min-w-0 flex-col gap-4 rounded-lg bg-surface-base-plate p-4 font-sans text-text-base-primary">
                <div className="flex min-w-0 flex-col gap-1">
                    <div className="flex min-w-0 items-center justify-between gap-3">
                        <p className="m-0 min-w-0 text-body-l font-regular text-text-base-secondary">{label}</p>
                        {tone === 'warning' && warningText && (
                            <div className="shrink-0">
                                <TextBadge
                                    appearance="text"
                                    variant="error"
                                    size="medium"
                                    icon={<SymbolIcon name="warning" size={12} color="currentColor" />}
                                    label={warningText}
                                />
                            </div>
                        )}
                        {tone === 'ended' && endedText && (
                            <div className="shrink-0">
                                <TextBadge variant="neutral" size="medium" label={endedText} />
                            </div>
                        )}
                    </div>
                    <p className="m-0 flex min-w-0 items-baseline gap-2">
                        <span className={`shrink-0 text-hero font-bold whitespace-nowrap ${NUMBER_TONE_CLASS[tone]}`}>{days}</span>{' '}
                        <span className="min-w-0 text-body-l font-medium text-text-base-secondary">{unitText}</span>
                    </p>
                </div>
                <div
                    className="h-1.5 w-full overflow-hidden rounded-full bg-surface-base-selected"
                    role="meter"
                    aria-label={label}
                    aria-valuemin={0}
                    aria-valuemax={total}
                    aria-valuenow={filledDays}
                    aria-valuetext={`${days} ${unitText}`}
                >
                    {tone !== 'ended' && (
                        <span
                            className={`block h-full w-runtime min-w-1.5 rounded-full bg-current ${FILL_TONE_CLASS[tone]}`}
                            style={runtimeVars({ width: `${share}%` })}
                            aria-hidden="true"
                        />
                    )}
                </div>
                {endDate && (
                    <p className="m-0 flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-body-l">
                        <span className="font-regular text-text-base-secondary">
                            {tone === 'ended' ? endedDateLabel : dateLabel}
                        </span>{' '}
                        <span className="font-medium text-text-base-primary">{endDate}</span>
                    </p>
                )}
            </div>
        </Section>
    );
};

export const candidateDaysLeftMeterMeta = {
    daysLeft: { label: 'Days left' },
    totalDays: { label: 'Days in the period' },
    warningDays: { label: 'Warn from, days' },
    unitSingular: { label: 'Unit for one day' },
    endDate: { label: 'Access end date', hideable: true },
    dateLabel: { label: 'Date label' },
    endedDateLabel: { label: 'Date label when ended' },
    warningText: { label: 'Last days badge', hideable: true },
    endedText: { label: 'Ended badge', hideable: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateDaysLeftMeterProps>;

export const candidateDaysLeftMeterVariants = [
    { name: 'Normal', element: <CandidateDaysLeftMeter daysLeft={18} totalDays={30} endDate="12 December" /> },
    { name: 'Last days', element: <CandidateDaysLeftMeter daysLeft={2} totalDays={30} endDate="12 December" /> },
    { name: 'Ended', element: <CandidateDaysLeftMeter daysLeft={0} totalDays={30} endDate="12 December" /> },
    {
        name: 'After cancelling',
        element: (
            <CandidateDaysLeftMeter
                label="You can keep watching for"
                daysLeft={18}
                totalDays={30}
                endDate="12 December"
                dateLabel="Access until"
            />
        ),
    },
    { name: 'Annual plan', element: <CandidateDaysLeftMeter daysLeft={214} totalDays={365} endDate="30 September 2026" /> },
] satisfies ComponentVariants;

const PREVIEW_CASES: { title: Text; props: CandidateDaysLeftMeterProps }[] = [
    { title: 'Normal', props: {} },
    { title: 'Last days', props: { daysLeft: 2 } },
    { title: 'Last day', props: { daysLeft: 1 } },
    { title: 'Ended', props: { daysLeft: 0 } },
    { title: 'After cancelling', props: { label: 'You can keep watching for', dateLabel: 'Access until' } },
    { title: 'Annual plan', props: { daysLeft: 214, totalDays: 365, endDate: '30 September 2026' } },
    { title: 'More days than the period', props: { daysLeft: 45, totalDays: 30, endDate: '8 January' } },
];

const Preview = () => (
    <div className="flex w-full flex-col gap-2 bg-surface-base-page py-6">
        {PREVIEW_CASES.map((item) => (
            <div key={item.title} className="flex flex-col gap-3">
                <div className="px-4">
                    <BlockHeader header={item.title} size="section" />
                </div>
                <CandidateDaysLeftMeter {...item.props} />
            </div>
        ))}
    </div>
);

export type { CandidateDaysLeftMeterProps };
export { CandidateDaysLeftMeter };
export { Preview as CandidateDaysLeftMeterPreview };
