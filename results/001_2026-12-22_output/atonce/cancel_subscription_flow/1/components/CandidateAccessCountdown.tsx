import { BlockHeader } from '@ds/components/BlockHeader';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import { runtimeVars } from '@ds/components/internal/runtime';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type SidePadding = 'Default' | 'None' | 'Escape';
type SectionBackground = 'Transparent' | 'Primary' | 'Secondary';
type SectionGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
type AccessState = 'normal' | 'low' | 'lastDay';

type CandidateAccessCountdownProps = {
    daysLeft?: Range<0, 366>;
    totalDays?: Range<1, 366>;
    caption?: Text;
    endText?: Text;
    startLabel?: Text;
    endLabel?: Text;
    lowThreshold?: Range<1, 14>;
    ariaLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: SidePadding;
    background?: SectionBackground;
    backgroundColor?: Color;
    gap?: SectionGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

const NUMBER_CLASS: Record<AccessState, string> = {
    normal: 'text-text-base-primary',
    low: 'text-text-brand-primary',
    lastDay: 'text-text-brand-primary',
};

const DEFAULT_CAPTION: Record<AccessState, string> = {
    normal: 'days left',
    low: 'days left',
    lastDay: 'Last day',
};

const accessState = (days: number, lowThreshold: number): AccessState => {
    if (days <= 1) return 'lastDay';
    return days <= lowThreshold ? 'low' : 'normal';
};

const usedPercent = (days: number, total: number) => (total > 0 ? Math.min(100, Math.max(0, ((total - days) / total) * 100)) : 100);

/**
 * Section. A rounded plate with a large count of paid days left, the access end date and a thin bar of the period used; not a subscription card.
 * Display only: it has no button and no link. Do not use it as a tariff, and do not confuse it with StorageUsageBar or with playback progress.
 * The state follows daysLeft: up to lowThreshold days adds the warning accent, and 1 or 0 is the last day.
 * Copy one of these:
 * - Normal remainder — <CandidateAccessCountdown daysLeft={12} totalDays={30} endText="Access until 5 July" startLabel="5 June" endLabel="5 July" />.
 * - Few days left — <CandidateAccessCountdown daysLeft={3} totalDays={30} endText="Access until 5 July" startLabel="5 June" endLabel="5 July" />.
 * - Last day — <CandidateAccessCountdown daysLeft={1} totalDays={30} endText="Access ends tonight, 5 July" startLabel="5 June" endLabel="5 July" />.
 * - Yearly plan — <CandidateAccessCountdown daysLeft={214} totalDays={365} endText="Access until 4 February 2027" startLabel="4 February 2026" endLabel="4 February 2027" />.
 * @labels ivi, section, candidate
 */
const CandidateAccessCountdown = ({
    daysLeft = 12,
    totalDays = 30,
    caption,
    endText = 'Access until 5\u00A0July',
    startLabel = '5\u00A0June',
    endLabel = '5\u00A0July',
    lowThreshold = 5,
    ariaLabel,
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background,
    backgroundColor,
    gap = 'Medium',
    className = '',
    ariaLabelledBy,
}: CandidateAccessCountdownProps) => {
    const days = Number.isFinite(daysLeft) ? Math.max(0, Math.ceil(daysLeft)) : 0;
    const state = accessState(days, lowThreshold);
    const shownDays = Math.max(1, days);
    const used = usedPercent(days, totalDays);
    const period = startLabel && endLabel ? `Paid period from ${startLabel} to ${endLabel}` : 'Paid period';
    const remainder = state === 'lastDay' ? 'last day of access' : `${shownDays} of ${totalDays} days left`;
    const barLabel = ariaLabel ?? `${period}: ${Math.round(used)}% used, ${remainder}`;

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
            <div className="box-border flex w-full min-w-0 flex-col gap-4 rounded-lg bg-surface-base-plate p-4 font-sans">
                <div className="flex min-w-0 items-center gap-3">
                    <span className={`shrink-0 text-hero font-bold ${NUMBER_CLASS[state]}`}>{shownDays}</span>
                    <div className="min-w-0 flex-1">
                        <BlockHeader
                            header={caption || DEFAULT_CAPTION[state]}
                            size="section"
                            composition={endText ? 'subheader' : 'plain'}
                            subheader={endText}
                        />
                    </div>
                    {state !== 'normal' && (
                        <span className="flex shrink-0 self-start" aria-hidden="true">
                            <SymbolIcon name="warning" size={20} color="currentColor" className="text-text-brand-primary" />
                        </span>
                    )}
                </div>
                <div className="flex w-full min-w-0 flex-col gap-2">
                    <div className="flex h-1 w-full overflow-hidden rounded-full bg-surface-base-selected" role="img" aria-label={barLabel}>
                        <span
                            className="block h-full w-runtime shrink-0 rounded-full bg-surface-brand-primary"
                            style={runtimeVars({ width: `${used}%` })}
                            aria-hidden="true"
                        />
                    </div>
                    {(startLabel || endLabel) && (
                        <div className="flex justify-between gap-2 text-caption font-regular text-text-base-secondary" aria-hidden="true">
                            <span>{startLabel}</span>
                            <span>{endLabel}</span>
                        </div>
                    )}
                </div>
            </div>
        </Section>
    );
};

export const candidateAccessCountdownMeta = {
    daysLeft: { label: 'Days left' },
    totalDays: { label: 'Days in period' },
    caption: { label: 'Number caption' },
    endText: { label: 'End date line', hideable: true },
    startLabel: { label: 'Bar start', hideable: true },
    endLabel: { label: 'Bar end', hideable: true },
    lowThreshold: { label: 'Warn from, days' },
    ariaLabel: { hidden: true },
    backgroundColor: { hideable: true, label: 'Custom colour' },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateAccessCountdownProps>;

export const candidateAccessCountdownVariants = [
    {
        name: 'Normal remainder',
        element: (
            <CandidateAccessCountdown
                daysLeft={12}
                totalDays={30}
                endText={'Access until 5\u00A0July'}
                startLabel={'5\u00A0June'}
                endLabel={'5\u00A0July'}
                spacingBottom={0}
            />
        ),
    },
    {
        name: 'Few days left',
        element: (
            <CandidateAccessCountdown
                daysLeft={3}
                totalDays={30}
                endText={'Access until 5\u00A0July'}
                startLabel={'5\u00A0June'}
                endLabel={'5\u00A0July'}
                spacingBottom={0}
            />
        ),
    },
    {
        name: 'Last day',
        element: (
            <CandidateAccessCountdown
                daysLeft={1}
                totalDays={30}
                endText={'Access ends tonight, 5\u00A0July'}
                startLabel={'5\u00A0June'}
                endLabel={'5\u00A0July'}
                spacingBottom={0}
            />
        ),
    },
    {
        name: 'Yearly plan',
        element: (
            <CandidateAccessCountdown
                daysLeft={214}
                totalDays={365}
                endText={'Access until 4\u00A0February 2027'}
                startLabel={'4\u00A0February 2026'}
                endLabel={'4\u00A0February 2027'}
                spacingBottom={0}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="box-border flex w-full flex-col gap-6 bg-surface-base-page py-6 font-sans">
        {candidateAccessCountdownVariants.map((variant) => (
            <div key={variant.name} className="flex min-w-0 flex-col gap-3">
                <div className="px-4">
                    <BlockHeader header={variant.name} size="group" />
                </div>
                {variant.element}
            </div>
        ))}
    </div>
);

export { CandidateAccessCountdown };
export { Preview as CandidateAccessCountdownPreview };
