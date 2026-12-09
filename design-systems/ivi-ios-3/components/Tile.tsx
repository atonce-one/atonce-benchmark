import { useState } from 'react';
import type { ReactNode } from 'react';
import { Avatar } from './Avatar';
import type { GenreName } from './GenreIcon';
import { useButtonInteraction } from './internal/use-button-interaction';
import type { Color, ComponentVariants, ImagePath, PropMeta, Text } from './types';

type TileTypeCodename = 'compact' | 'regular' | 'tornor';

type TileProps = {
    type?: TileType;
    contentType?: 'avatar' | 'icon';
    title?: Text;
    avatarLetter?: Text;
    avatarColor?: Color;
    avatarImage?: ImagePath;
    genre?: GenreName;
    iconSrc?: ImagePath;
    showNotification?: boolean;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};

const TILE_SIZE_CLASS: Record<TileTypeCodename, string> = {
    compact: 'h-tile-compact-h',
    regular: 'h-tile-regular-h',
    tornor: 'h-tile-tornor-h',
};

const CONTENT_CLASS: Record<TileTypeCodename, string> = {
    compact: 'top-1/2 h-tile-content-h -translate-y-1/2',
    regular: 'top-1/2 -mt-1.5 h-tile-content-h -translate-y-1/2',
    tornor: 'top-4 h-auto',
};

const TEXT_WRAPPER_CLASS: Record<TileTypeCodename, string> = {
    compact: 'h-5',
    regular: 'h-10',
    tornor: 'h-4',
};

const TITLE_CLASS: Record<TileTypeCodename, string> = {
    compact: 'block text-body whitespace-nowrap',
    regular: 'line-clamp-2 text-body whitespace-normal wrap-break-word',
    tornor: 'block text-caption whitespace-nowrap',
};

// Scale feedback only when the tile acts as a button.
const PRESS_CLASS = {
    static: '',
    interactive: 'hover:scale-102 active:scale-98 aria-disabled:scale-100',
};

const TILE_TYPE_CODENAME = {
    small: 'tornor',
} as const satisfies Record<string, TileTypeCodename>;

type TileTypeName = keyof typeof TILE_TYPE_CODENAME;
type TileType = TileTypeName | TileTypeCodename;

const toTileTypeCodename = (value: TileType): TileTypeCodename =>
    value in TILE_TYPE_CODENAME ? TILE_TYPE_CODENAME[value as TileTypeName] : (value as TileTypeCodename);

/**
 * Part, not a section. One small fixed-width tile with a centred avatar or icon above a title; not a poster and not a category chip.
 * Do not confuse it with a poster or with the chip SimpleTile.
 * For an icon tile pass genre (any GenreIcon name); the tile picks the icon file itself.
 * Types: compact, regular, small. Older codename still works: tornor = small.
 * Copy one of these:
 * - Compact · letter — <Tile type="compact" />.
 * - Regular · two lines — <Tile type="regular" avatarColor="#a869f0" />.
 * - Small — <Tile type="small" avatarColor="#00a5ff" />.
 * - Image avatar — <Tile title="Анна" avatarImage="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
 * - Icon — <Tile contentType="icon" />.
 * - Genre icon — <Tile type="small" contentType="icon" genre="comedy" title="Комедии" />.
 * - Notification — <Tile showNotification />.
 * - Disabled — <Tile enabled={false} />.
 * @labels ivi, component
 */
const Tile = ({
    type: typeProp = 'compact',
    contentType = 'avatar',
    title = 'One Line Title L...',
    avatarLetter = 'R',
    avatarColor,
    avatarImage,
    genre,
    iconSrc = '/asset-manager/ivi/ios/files/images/icons/other_genres_32.svg',
    showNotification = false,
    className = '',
    onClick,
    ariaLabel,
    enabled = true,
}: TileProps) => {
    const type = toTileTypeCodename(typeProp);
    const isMultiLine = type === 'regular';
    const displayTitle = isMultiLine && title === 'One Line Title L...' ? 'Two Line Title with Two Lines' : title;

    const interaction = useButtonInteraction({
        onClick,
        disabled: !enabled,
        ariaLabel: ariaLabel ?? displayTitle,
    });

    return (
        <div
            {...interaction}
            className={[
                'relative w-tile shrink-0 rounded-lg bg-surface-base-plate font-sans transition-transform duration-200 motion-reduce:transition-none',
                TILE_SIZE_CLASS[type],
                PRESS_CLASS[onClick ? 'interactive' : 'static'],
                className,
                interaction.className,
            ]
                .filter(Boolean)
                .join(' ')}
        >
            {showNotification && (
                <div className="absolute top-1.5 right-1.5 z-1 size-2.5 rounded-full bg-surface-brand-primary shadow-tile-notification" />
            )}

            <div className={`absolute inset-x-2 flex flex-col items-center gap-2 ${CONTENT_CLASS[type]}`}>
                {contentType === 'avatar' ? (
                    <Avatar
                        size="snowey"
                        imageSrc={avatarImage}
                        letter={avatarImage ? undefined : avatarLetter}
                        letterColor={avatarColor}
                        fallbackImageSrc=""
                    />
                ) : (
                    <div className="flex size-8 shrink-0 items-center justify-center">
                        <img src={genre ? `/asset-manager/ivi/ios/files/images/icons/genre_${genre === 'minidrama' ? `${genre}_24` : `${genre}_32`}.svg` : iconSrc} alt="" className="size-8 opacity-56" />
                    </div>
                )}

                <div className={`w-full overflow-hidden ${TEXT_WRAPPER_CLASS[type]}`}>
                    <span className={`overflow-hidden text-center font-medium text-ellipsis text-text-base-primary ${TITLE_CLASS[type]}`}>
                        {displayTitle}
                    </span>
                </div>
            </div>
        </div>
    );
};

export const tileMeta = {
    type: { label: 'Size' },
    contentType: { label: 'Content' },
    className: { hidden: true },
    onClick: { hidden: true },
    ariaLabel: { hidden: true },
    showNotification: { label: 'Notification dot', hideable: true },
    enabled: { hidden: true },
    avatarColor: { label: 'Letter colour' },
    avatarImage: { hideable: true },
    genre: { label: 'Genre', hideable: true },
    iconSrc: { hidden: true },
    avatarLetter: { hideable: true },
} satisfies PropMeta<TileProps>;

export const tileVariants = [
    { name: 'Compact · letter', element: <Tile type="compact" title="Профиль" avatarLetter="А" /> },
    { name: 'Regular · two lines', element: <Tile type="regular" title="Настройки детского профиля" avatarLetter="Д" avatarColor="#a869f0" /> },
    { name: 'Tornor', element: <Tile type="tornor" title="Мои покупки" avatarLetter="М" avatarColor="#00a5ff" /> },
    {
        name: 'Image avatar',
        element: (
            <Tile title="Анна" avatarImage="/asset-manager/ivi/ios/files/images/avatar-preview.png" />
        ),
    },
    { name: 'Icon', element: <Tile contentType="icon" title="Добавить профиль" /> },
    { name: 'Notification', element: <Tile title="Уведомления" avatarLetter="У" showNotification /> },
    { name: 'Disabled', element: <Tile title="Открыть профиль" avatarLetter="А" enabled={false} onClick={() => {}} /> },
] satisfies ComponentVariants;

const AVATAR_PLACEHOLDER = '/asset-manager/ivi/ios/files/images/avatar-preview.png';

const PreviewSection = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="text-callout font-medium text-text-base-tertiary">{title}</span>
        <div className="flex flex-wrap items-start gap-4">{children}</div>
    </div>
);

const Preview = () => {
    const [message, setMessage] = useState('Выберите карточку мышью или клавиатурой');
    return (
        <div className="flex flex-col gap-8 bg-surface-base-page p-6 font-sans">
            <PreviewSection title="Types">
                <Tile type="compact" title="Compact" avatarLetter="C" />
                <Tile type="regular" title="Regular Two Line Title" avatarLetter="R" />
                <Tile type="tornor" title="Tornor" avatarLetter="T" />
            </PreviewSection>
            <PreviewSection title="Content">
                <Tile contentType="avatar" title="Letter avatar" avatarLetter="A" avatarColor="#00a5ff" />
                <Tile contentType="avatar" title="Image avatar" avatarImage={AVATAR_PLACEHOLDER} />
                <Tile contentType="icon" title="Icon tile" />
            </PreviewSection>
            <PreviewSection title="Notification">
                <Tile title="With dot" avatarLetter="N" showNotification />
            </PreviewSection>
            <div className="flex flex-col gap-3">
                <span className="text-callout text-text-base-tertiary">Interaction · active / disabled</span>
                <div className="flex flex-wrap gap-4">
                    <Tile title="Открыть профиль" avatarLetter="A" onClick={() => setMessage('Карточка выбрана')} />
                    <Tile title="Открыть профиль" avatarLetter="A" enabled={false} onClick={() => setMessage('Недоступное действие')} />
                </div>
                <span role="status" className="text-caption text-text-base-secondary">
                    {message}
                </span>
            </div>
        </div>
    );
};

export { Tile };
export { Preview as TilePreview };
