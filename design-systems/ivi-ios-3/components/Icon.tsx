import type { ReactNode } from 'react';
import { AdvantageIcon } from './AdvantageIcon';
import { ArrowIcon } from './ArrowIcon';
import { ContentTypeIcon } from './ContentTypeIcon';
import { DefaultIcon } from './DefaultIcon';
import type { DefaultIconName } from './DefaultIcon';
import { DeviceIcon } from './DeviceIcon';
import { GenreIcon } from './GenreIcon';
import { GradeIcon } from './GradeIcon';
import { OtherIcon } from './OtherIcon';
import { PaymentIcon } from './PaymentIcon';
import { PlayerIcon } from './PlayerIcon';
import { PlayerSecondaryIcon } from './PlayerSecondaryIcon';
import { QualityIcon } from './QualityIcon';
import { SymbolIcon } from './SymbolIcon';
import type { Color, ComponentVariants, PropMeta, Text } from './types';

type IconProps = {
    name: DefaultIconName;
    size?: 8 | 12 | 16 | 20 | 32 | 40 | 56 | 64 | 72;
    bg?: 'light' | 'dark';
    color?: Color;
    className?: Text;
};

/**
 * Part, not a section. The general ivi interface icon, the same set as DefaultIcon; not a genre, arrow, player or status symbol.
 * Same family as DefaultIcon. Do not choose it when the screen needs a genre, an arrow, a player control or a status symbol.
 * name is any glyph from this component's union. Copy a row for the size or the tint:
 * - Search · 20 — <Icon name="search" size={20} />.
 * - Tinted · tertiary — <Icon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" />.
 * @labels ivi, icon
 */
const Icon = (props: IconProps) => <DefaultIcon {...props} />;

export const iconMeta = {
    name: { label: 'Icon' },
    bg: { label: 'Close circle background' },
    size: { hidden: true },
    color: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<IconProps>;

export const iconVariants = [
    { name: 'Search · 20', element: <Icon name="search" size={20} /> },
    { name: 'Download · 20', element: <Icon name="download" size={20} /> },
    { name: 'Settings · 20', element: <Icon name="settings" size={20} /> },
    { name: 'Tinted · tertiary', element: <Icon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ label, children }: { label: Text; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="text-callout font-medium text-text-base-tertiary">{label}</span>
        <div className="flex flex-wrap items-center gap-3 text-text-base-primary">{children}</div>
    </div>
);

const Preview = () => (
    <div className="flex flex-col gap-8 bg-surface-base-plate p-6 font-sans">
        <PreviewGroup label="Feed · semantic ink and reaction direction">
            <ContentTypeIcon name="blinking_eyes" size={12} color="currentColor" className="text-text-info-primary" />
            <ContentTypeIcon name="magnet" size={12} color="currentColor" className="text-text-kids-primary" />
            <ContentTypeIcon name="balloon" size={12} color="currentColor" className="text-text-kids-primary" />
            <OtherIcon name="reposition_ivi" size={12} color="currentColor" className="text-text-brand-primary" />
            <GradeIcon name="thumb_down_solid" size={32} />
            <GradeIcon name="thumb_up_solid" size={32} />
        </PreviewGroup>
        <PreviewGroup label="Иконки · белый 56%; иллюстрации · исходные цвета">
            <DeviceIcon name="smart_tv" size={32} color="currentColor" className="text-icon-base-tertiary" />
            <PaymentIcon name="qr_code" size={32} color="currentColor" className="text-icon-base-tertiary" />
            <DefaultIcon name="similar" size={32} color="currentColor" className="text-icon-base-tertiary" />
            <OtherIcon name="popcorn" size={32} color="currentColor" className="text-icon-base-tertiary" />
            <OtherIcon name="sim_megafon" size={32} color="currentColor" className="text-icon-base-tertiary" />
        </PreviewGroup>
        <PreviewGroup label="Icon families (size 24/20)">
            <DefaultIcon name="search" size={20} />
            <DefaultIcon name="home" size={20} />
            <DefaultIcon name="menu" size={20} />
            <SymbolIcon name="close" size={20} />
            <SymbolIcon name="success" size={20} />
            <ArrowIcon name="left" size={20} />
            <ArrowIcon name="right" size={20} />
            <PlayerIcon name="play" size={32} />
            <PlayerSecondaryIcon name="settings" size={20} />
            <GradeIcon name="heart" size={20} />
            <GenreIcon name="comedy" size={24} />
            <DeviceIcon name="mobile" size={20} />
            <PaymentIcon name="card" size={20} />
            <AdvantageIcon name="no_ads" size={20} />
            <QualityIcon name="4k" size={32} />
        </PreviewGroup>
        <PreviewGroup label="Sizes (DefaultIcon · search)">
            <DefaultIcon name="search" size={16} />
            <DefaultIcon name="search" size={20} />
            <DefaultIcon name="search" size={32} />
            <DefaultIcon name="search" size={40} />
            <DefaultIcon name="search" size={56} />
        </PreviewGroup>
        <PreviewGroup label="DefaultIcon · close_circle (bg light / dark)">
            <DefaultIcon name="close_circle" size={12} bg="light" />
            <DefaultIcon name="close_circle" size={12} bg="dark" />
        </PreviewGroup>
    </div>
);

export { Icon };
export { Preview as IconPreview };
