import type { ReactNode } from 'react';
import type { ComponentVariants, PropMeta, Text } from './types';

type AwardsType =
    | 'berlin'
    | 'british-afta'
    | 'cannes'
    | 'cesar'
    | 'default'
    | 'emmy'
    | 'golden-globe'
    | 'malina'
    | 'mtv'
    | 'nika'
    | 'oscar'
    | 'saguild'
    | 'saturn'
    | 'venecia';
type AwardsVariant = 'gold' | 'silver';
type AwardsSizeCodename = 'torhen' | 'artos' | 'cregan';

type AwardsProps = {
    type?: AwardsType;
    variant?: AwardsVariant;
    size?: AwardsSize;
    year?: Text;
    nomination?: Text;
    showLabel?: boolean;
    className?: Text;
};

const awardLabels: Record<string, string> = {
    berlin: 'Берлинале',
    'british-afta': 'BAFTA',
    cannes: 'Канны',
    cesar: 'Сезар',
    default: 'Награда',
    emmy: 'Эмми',
    'golden-globe': 'Золотой глобус',
    malina: 'Золотая малина',
    mtv: 'MTV',
    nika: 'Ника',
    oscar: 'Оскар',
    saguild: 'Гильдия актёров',
    saturn: 'Сатурн',
    venecia: 'Венеция',
};

const GAP_CLASS: Record<AwardsSizeCodename, string> = {
    torhen: 'gap-3',
    artos: 'gap-2',
    cregan: 'gap-1.5',
};

const IMAGE_CLASS: Record<AwardsSizeCodename, string> = {
    torhen: 'size-16',
    artos: 'size-12',
    cregan: 'size-8',
};

const LABEL_CLASS: Record<AwardsSizeCodename, string> = {
    torhen: 'text-body font-medium',
    artos: 'text-caption font-medium',
    cregan: 'text-label font-medium',
};

const DETAIL_CLASS: Record<AwardsSizeCodename, string> = {
    torhen: 'text-caption font-regular',
    artos: 'text-label',
    cregan: 'text-label',
};

const LABEL_COLOR_CLASS: Record<AwardsVariant, string> = {
    gold: 'text-awards-gold',
    silver: 'text-awards-silver',
};

const AWARDS_SIZE_CODENAME = {
    large: 'torhen',
    medium: 'artos',
    small: 'cregan',
} as const satisfies Record<string, AwardsSizeCodename>;

type AwardsSizeName = keyof typeof AWARDS_SIZE_CODENAME;
type AwardsSize = AwardsSizeName | AwardsSizeCodename;

const toAwardsSizeCodename = (value: AwardsSize): AwardsSizeCodename =>
    value in AWARDS_SIZE_CODENAME ? AWARDS_SIZE_CODENAME[value as AwardsSizeName] : (value as AwardsSizeCodename);

/**
 * Part, not a section. One award medal with an optional name, nomination and year; not a subscription glyph and not a rating chip.
 * Sits in the awards row of a title or a person. Do not confuse it with a subscription benefit or with RatingPlate.
 * Sizes: large, medium, small. Older codenames still work: torhen = large, artos = medium, cregan = small.
 * Copy one of these:
 * - Medal — <Awards type="oscar" />.
 * - Gold with label — <Awards type="oscar" variant="gold" showLabel />.
 * - Silver with label — <Awards type="oscar" variant="silver" showLabel />.
 * - Large · nomination and year — <Awards type="emmy" size="large" showLabel year="2023" />.
 * - Small — <Awards type="cannes" size="small" showLabel />.
 * @labels ivi, component
 */
const Awards = ({ type = 'oscar', variant = 'gold', size: sizeProp = 'medium', year, nomination, showLabel = false, className = '' }: AwardsProps) => {
    const size = toAwardsSizeCodename(sizeProp);
    const imageSrc = `/asset-manager/ivi/ios/files/images/awards/${type}-${variant}.png`;
    const label = awardLabels[type] || awardLabels['default'];

    return (
        <div className={`flex items-center ${GAP_CLASS[size]} ${className}`}>
            <img src={imageSrc} alt={label} className={`shrink-0 object-contain ${IMAGE_CLASS[size]}`} />
            {(showLabel || year || nomination) && (
                <div className="flex min-w-0 flex-col gap-0.5 font-sans">
                    {showLabel && <span className={`${LABEL_CLASS[size]} ${LABEL_COLOR_CLASS[variant]}`}>{label}</span>}
                    {nomination && <span className={`truncate text-text-base-secondary ${DETAIL_CLASS[size]}`}>{nomination}</span>}
                    {year && <span className={`text-text-base-secondary ${DETAIL_CLASS[size]}`}>{year}</span>}
                </div>
            )}
        </div>
    );
};

export const awardsMeta = {
    showLabel: { hidden: true },
    className: { hidden: true },
    year: { hideable: true },
    nomination: { hideable: true },
    size: { label: 'Medal size' },
} satisfies PropMeta<AwardsProps>;

export const awardsVariants = [
    { name: 'Medal', element: <Awards type="oscar" /> },
    { name: 'Gold with label', element: <Awards type="oscar" variant="gold" showLabel /> },
    { name: 'Silver with label', element: <Awards type="oscar" variant="silver" showLabel /> },
    { name: 'Large · nomination and year', element: <Awards type="emmy" size="torhen" showLabel nomination="Лучшая драма" year="2023" /> },
    { name: 'Small · cregan', element: <Awards type="cannes" size="cregan" showLabel /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="font-sans text-callout leading-preview-label font-medium text-text-base-tertiary">{title}</span>
        <div className="flex flex-wrap items-center gap-6">{children}</div>
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-page p-6">
        <PreviewGroup title="Medals">
            <Awards type="oscar" />
            <Awards type="cannes" />
            <Awards type="emmy" />
            <Awards type="nika" />
        </PreviewGroup>
        <PreviewGroup title="Gold vs Silver">
            <Awards type="oscar" variant="gold" showLabel />
            <Awards type="oscar" variant="silver" showLabel />
        </PreviewGroup>
        <PreviewGroup title="Sizes">
            <Awards type="cannes" size="torhen" showLabel />
            <Awards type="cannes" size="artos" showLabel />
            <Awards type="cannes" size="cregan" showLabel />
        </PreviewGroup>
        <PreviewGroup title="With nomination & year">
            <Awards type="emmy" size="torhen" showLabel nomination="Лучшая драма" year="2023" />
        </PreviewGroup>
    </div>
);

export { Awards };
export { Preview as AwardsPreview };
