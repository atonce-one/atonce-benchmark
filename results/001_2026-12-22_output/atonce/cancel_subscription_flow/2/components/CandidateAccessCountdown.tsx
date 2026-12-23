import { BlockHeader } from '@ds/components/BlockHeader';
import { runtimeVars } from '@ds/components/internal/runtime';
import type { ComponentVariants, PropMeta, Text } from '@ds/components/types';

type AccessTone = 'normal' | 'endingSoon';

type CandidateAccessCountdownProps = {
    daysLeft?: number;
    unit?: Text;
    text?: Text;
    periodDays?: number;
    startLabel?: Text;
    endLabel?: Text;
    endingSoonDays?: number;
    ariaLabel?: Text;
    className?: Text;
};

const FILL_TONE_CLASS: Record<AccessTone, string> = {
    normal: 'bg-surface-success-primary',
    endingSoon: 'bg-surface-brand-primary',
};

const toWholeDays = (value: number) => (Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0);

const toShare = (days: number, period: number) =>
    Number.isFinite(period) && period > 0 ? Math.min(100, Math.max(0, (days / period) * 100)) : 0;

/**
 * Part, not a section. A plate with a large number of paid days left, the access end date and a thin bar of the remaining period; not the subscription card.
 * It fills the Section that holds it and has no actions. Do not use it for downloads storage or for playback progress.
 * The lit part of the bar is the time still paid for, so it sits against the end caption. It turns to the brand colour at endingSoonDays or fewer.
 * Copy one of these:
 * - Normal — <CandidateAccessCountdown daysLeft={12} unit="days left" text="Access until 12 December" periodDays={30} startLabel="12 Nov" endLabel="12 Dec" />.
 * - Ending soon — <CandidateAccessCountdown daysLeft={3} unit="days left" text="Access until 12 December" periodDays={30} startLabel="12 Nov" endLabel="12 Dec" />.
 * - Last day — <CandidateAccessCountdown daysLeft={1} unit="day left" text="Access until 12 December" periodDays={30} startLabel="12 Nov" endLabel="12 Dec" />.
 * - Yearly plan — <CandidateAccessCountdown daysLeft={214} unit="days left" text="Access until 14 July 2027" periodDays={365} startLabel="14 Jul 2026" endLabel="14 Jul 2027" />.
 * - Without captions — <CandidateAccessCountdown daysLeft={12} unit="days left" text="Access until 12 December" periodDays={30} startLabel="" endLabel="" />.
 * @labels ivi, component, candidate
 */
const CandidateAccessCountdown = ({
    daysLeft = 12,
    unit = 'days left',
    text = 'Access until 12 December',
    periodDays = 30,
    startLabel = '12 Nov',
    endLabel = '12 Dec',
    endingSoonDays = 5,
    ariaLabel = 'Paid access remaining',
    className = '',
}: CandidateAccessCountdownProps) => {
    const days = toWholeDays(daysLeft);
    const share = toShare(days, periodDays);
    const percent = Math.round(share);
    const tone: AccessTone = days <= endingSoonDays ? 'endingSoon' : 'normal';
    const hasCaptions = Boolean(startLabel || endLabel);
    return (
        <div className={`flex w-full min-w-0 flex-col gap-4 rounded-lg bg-surface-base-weak-plate p-4 font-sans ${className}`}>
            <div className="flex w-full flex-col gap-1">
                <p className="m-0 flex w-full items-baseline gap-2 text-text-base-primary">
                    <span className="shrink-0 text-hero font-bold">{days}</span>
                    <span className="min-w-0 text-subtitle font-bold">{unit}</span>
                </p>
                {text && <p className="m-0 w-full text-body font-regular text-text-base-primary">{text}</p>}
            </div>
            <div className="flex w-full flex-col gap-2">
                <div
                    className="flex h-1 w-full justify-end overflow-hidden rounded-full bg-surface-base-selected"
                    role="progressbar"
                    aria-label={ariaLabel}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percent}
                    aria-valuetext={`${days} ${unit}, ${percent}%`}
                >
                    <span
                        className={`block h-full w-runtime shrink-0 rounded-full ${FILL_TONE_CLASS[tone]}`}
                        style={runtimeVars({ width: `${share}%` })}
                        aria-hidden="true"
                    />
                </div>
                {hasCaptions && (
                    <div className="flex w-full justify-between gap-2 text-caption font-regular text-text-base-tertiary">
                        <span>{startLabel}</span>
                        <span>{endLabel}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export const candidateAccessCountdownMeta = {
    daysLeft: { label: 'Days left' },
    text: { label: 'End date' },
    periodDays: { label: 'Period, days' },
    startLabel: { label: 'Start caption', hideable: true },
    endLabel: { label: 'End caption', hideable: true },
    endingSoonDays: { label: 'Ending soon from, days' },
    ariaLabel: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<CandidateAccessCountdownProps>;

export const candidateAccessCountdownVariants = [
    {
        name: 'Normal',
        element: (
            <CandidateAccessCountdown
                daysLeft={12}
                unit="days left"
                text="Access until 12 December"
                periodDays={30}
                startLabel="12 Nov"
                endLabel="12 Dec"
            />
        ),
    },
    {
        name: 'Ending soon',
        element: (
            <CandidateAccessCountdown
                daysLeft={3}
                unit="days left"
                text="Access until 12 December"
                periodDays={30}
                startLabel="12 Nov"
                endLabel="12 Dec"
            />
        ),
    },
    {
        name: 'Last day',
        element: (
            <CandidateAccessCountdown
                daysLeft={1}
                unit="day left"
                text="Access until 12 December"
                periodDays={30}
                startLabel="12 Nov"
                endLabel="12 Dec"
            />
        ),
    },
    {
        name: 'Yearly plan',
        element: (
            <CandidateAccessCountdown
                daysLeft={214}
                unit="days left"
                text="Access until 14 July 2027"
                periodDays={365}
                startLabel="14 Jul 2026"
                endLabel="14 Jul 2027"
            />
        ),
    },
    {
        name: 'Without captions',
        element: (
            <CandidateAccessCountdown
                daysLeft={12}
                unit="days left"
                text="Access until 12 December"
                periodDays={30}
                startLabel=""
                endLabel=""
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_CASES: { title: Text; daysLeft: number; unit: Text }[] = [
    { title: 'Normal', daysLeft: 12, unit: 'days left' },
    { title: 'Ending soon', daysLeft: 3, unit: 'days left' },
    { title: 'Last day', daysLeft: 1, unit: 'day left' },
    { title: 'Full period', daysLeft: 30, unit: 'days left' },
    { title: 'Access ended', daysLeft: 0, unit: 'days left' },
];

const Preview = () => (
    <div className="flex w-full flex-col gap-8 bg-surface-base-page px-4 py-6">
        {PREVIEW_CASES.map((item) => (
            <div key={item.title} className="flex flex-col gap-4">
                <BlockHeader header={item.title} size="section" />
                <CandidateAccessCountdown daysLeft={item.daysLeft} unit={item.unit} />
            </div>
        ))}
        <div className="flex flex-col gap-4">
            <BlockHeader header="Yearly plan" size="section" />
            <CandidateAccessCountdown
                daysLeft={214}
                text="Access until 14 July 2027"
                periodDays={365}
                startLabel="14 Jul 2026"
                endLabel="14 Jul 2027"
            />
        </div>
        <div className="flex flex-col gap-4">
            <BlockHeader header="Without captions" size="section" />
            <CandidateAccessCountdown startLabel="" endLabel="" />
        </div>
    </div>
);

export { CandidateAccessCountdown };
export { Preview as CandidateAccessCountdownPreview };
