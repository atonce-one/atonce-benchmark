import { useState } from 'react';
import type { ReactNode } from 'react';
import { ContentTypeIcon } from './ContentTypeIcon';
import { useButtonInteraction } from './internal/use-button-interaction';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type ContentTypeIconName =
    | 'magnet'
    | 'balloon'
    | 'puzzle'
    | 'blinking_eyes'
    | 'unicorn'
    | 'meteorite'
    | 'matchstick'
    | 'happy_face'
    | 'whirlpool'
    | 'cookie'
    | 'cherry'
    | 'medal'
    | 'parchment'
    | 'oscar'
    | 'wreath_duo';
type SimpleTileVariant = 'default' | 'feed';
type SimpleTileStatus = 'idle' | 'selected';

type SimpleTileProps = {
    variant?: SimpleTileVariant;
    emphasis?: 'default' | 'outlined';
    label: Text;
    status?: SimpleTileStatus;
    showIcon?: boolean;
    iconName?: ContentTypeIconName;
    iconSrc?: ImagePath;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};

const FILL_CLASS: Record<SimpleTileVariant, Record<SimpleTileStatus, string>> = {
    default: {
        idle: 'bg-simpletile-bg-idle',
        selected: 'bg-simpletile-bg-selected',
    },
    feed: {
        idle: 'bg-simpletile-bg-idle',
        selected: 'bg-simpletile-feed-bg-selected',
    },
};

// Hover fills apply only while the tile acts as an enabled button.
const HOVER_CLASS: Record<SimpleTileVariant, Record<SimpleTileStatus, string>> = {
    default: {
        idle: 'hover:bg-simpletile-bg-idle-hover aria-disabled:bg-simpletile-bg-idle',
        selected: 'hover:bg-simpletile-bg-selected-hover aria-disabled:bg-simpletile-bg-selected',
    },
    feed: {
        idle: 'hover:bg-simpletile-bg-idle-hover aria-disabled:bg-simpletile-bg-idle',
        selected: '',
    },
};

const LABEL_COLOR_CLASS: Record<SimpleTileVariant, Record<SimpleTileStatus, string>> = {
    default: { idle: 'text-text-base-primary', selected: 'text-text-base-primary' },
    feed: { idle: 'text-text-base-secondary', selected: 'text-text-base-primary' },
};

const EMPHASIS_CLASS = {
    default: '',
    outlined: 'inset-ring-2 inset-ring-border-inverse-primary',
};

/**
 * Part, not a section. One compact chip with an optional leading icon and a label; not the category row.
 * No icon unless iconName or iconSrc is set. matchstick is one content-type picture, not a filler. CategoryTabs is the row of these chips.
 * Copy one of these:
 * - Idle — <SimpleTile label="Комедии" iconName="happy_face" />.
 * - Selected — <SimpleTile label="Награды" iconName="medal" status="selected" />.
 * - No icon — <SimpleTile label="Все жанры" showIcon={false} />.
 * - Feed · selected — <SimpleTile variant="feed" label="Всё" status="selected" showIcon={false} />.
 * - Feed · outlined — <SimpleTile variant="feed" emphasis="outlined" label="Мини-драмы" showIcon={false} />.
 * - Disabled — <SimpleTile label="Выбрать жанр" enabled={false} onClick={() => {}} />.
 * @labels ivi, component
 */
const SimpleTile = ({
    label,
    variant = 'default',
    emphasis = 'default',
    status = 'idle',
    showIcon,
    iconName,
    iconSrc,
    className = '',
    onClick,
    ariaLabel,
    enabled = true,
}: SimpleTileProps) => {
    const renderIcon = () => {
        if (showIcon === false) return null;
        if (iconSrc) {
            return <img src={iconSrc} alt="" className="size-5 shrink-0" />;
        }
        if (!iconName) return null;
        return <ContentTypeIcon name={iconName} size={20} className="shrink-0" />;
    };

    const interaction = useButtonInteraction({
        onClick,
        disabled: !enabled,
        ariaLabel: ariaLabel ?? label,
        pressed: status === 'selected',
    });

    return (
        <div
            {...interaction}
            className={[
                'flex items-center gap-2 rounded-md px-4 py-2.5 font-sans transition-colors duration-200 motion-reduce:transition-none',
                FILL_CLASS[variant][status],
                onClick ? HOVER_CLASS[variant][status] : '',
                EMPHASIS_CLASS[emphasis],
                className,
                interaction.className,
            ]
                .filter(Boolean)
                .join(' ')}
        >
            {renderIcon()}
            <span className={`text-body font-medium whitespace-nowrap ${LABEL_COLOR_CLASS[variant][status]}`}>{label}</span>
        </div>
    );
};

export const simpleTileMeta = {
    variant: { label: 'Style' },
    emphasis: { label: 'Emphasis' },
    className: { hidden: true },
    onClick: { hidden: true },
    ariaLabel: { hidden: true },
    showIcon: { hidden: true },
    enabled: { hidden: true },
    iconName: { label: 'Icon' },
    iconSrc: { hideable: true, label: 'Custom icon' },
} satisfies PropMeta<SimpleTileProps>;

export const simpleTileVariants = [
    { name: 'Idle', element: <SimpleTile label="Комедии" iconName="happy_face" /> },
    { name: 'Selected', element: <SimpleTile label="Награды" iconName="medal" status="selected" /> },
    { name: 'No icon', element: <SimpleTile label="Все жанры" showIcon={false} /> },
    { name: 'Feed · selected', element: <SimpleTile variant="feed" label="Всё" status="selected" showIcon={false} /> },
    { name: 'Feed · outlined', element: <SimpleTile variant="feed" emphasis="outlined" label="Мини-драмы" showIcon={false} /> },
    { name: 'Disabled', element: <SimpleTile label="Выбрать жанр" enabled={false} onClick={() => {}} /> },
] satisfies ComponentVariants;

const PreviewSection = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="text-callout font-medium text-text-base-tertiary">{title}</span>
        <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
);

const Preview = () => {
    const [message, setMessage] = useState('Выберите карточку мышью или клавиатурой');
    const [selected, setSelected] = useState(false);
    return (
        <div className="flex flex-col gap-8 bg-surface-base-page p-6 font-sans">
            <PreviewSection title="States">
                <SimpleTile label="Idle" status="idle" />
                <SimpleTile label="Selected" status="selected" />
            </PreviewSection>
            <PreviewSection title="Icons">
                <SimpleTile label="Magnet" iconName="magnet" />
                <SimpleTile label="Cookie" iconName="cookie" />
                <SimpleTile label="Medal" iconName="medal" status="selected" />
                <SimpleTile label="No icon" showIcon={false} />
            </PreviewSection>
            <div className="flex flex-col gap-3">
                <span className="text-callout text-text-base-tertiary">Interaction · active / disabled</span>
                <div className="flex flex-wrap gap-4">
                    <SimpleTile
                        label="Выбрать жанр"
                        status={selected ? 'selected' : 'idle'}
                        onClick={() => {
                            setSelected((value) => !value);
                            setMessage('Карточка выбрана');
                        }}
                    />
                    <SimpleTile
                        label="Выбрать жанр"
                        status={selected ? 'selected' : 'idle'}
                        enabled={false}
                        onClick={() => setMessage('Недоступное действие')}
                    />
                </div>
                <span role="status" className="text-caption text-text-base-secondary">
                    {message}
                </span>
            </div>
            <div className="flex flex-wrap gap-2">
                <SimpleTile variant="feed" label="Всё" status="selected" showIcon={false} />
                <SimpleTile variant="feed" label="Фильмы" showIcon={false} />
                <SimpleTile variant="feed" emphasis="outlined" label="Мини-драмы" showIcon={false} />
                <SimpleTile variant="feed" label="Недоступно" enabled={false} onClick={() => {}} showIcon={false} />
            </div>
        </div>
    );
};

export { SimpleTile };
export { Preview as SimpleTilePreview };
