import { useState } from 'react';
import type { ReactNode } from 'react';
import { Avatar } from './Avatar';
import { DefaultIcon } from './DefaultIcon';
import { useButtonInteraction } from './internal/use-button-interaction';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type FixedSlimPosterBlockSizeCodename = 'alra' | 'compact';
type FixedSlimPosterBlockPlatform = 'web' | 'app';

type FixedSlimPosterBlockProps = {
    loading?: 'eager' | 'lazy';
    name?: Text;
    surname?: Text;
    quantity?: Text;
    photoUrl?: ImagePath;
    photo?: boolean;
    size?: FixedSlimPosterBlockSize;
    platform?: FixedSlimPosterBlockPlatform;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};

// The first child is the avatar or the placeholder plate; both take the card width.
const CONTAINER_SIZE_CLASS: Record<FixedSlimPosterBlockSizeCodename, string> = {
    alra: 'w-fixed-slim-poster-alra *:first:size-fixed-slim-poster-alra',
    compact: 'w-fixed-slim-poster-compact *:first:size-fixed-slim-poster-compact',
};

const LINE_SIZE_CLASS: Record<FixedSlimPosterBlockSizeCodename, string> = {
    alra: 'h-4 text-caption',
    compact: 'h-fixed-slim-poster-line-compact text-nano',
};

const NAME_COLOR_CLASS: Record<FixedSlimPosterBlockPlatform, string> = {
    web: 'text-text-base-primary-strong',
    app: 'text-text-base-primary',
};

const FIXED_SLIM_POSTER_BLOCK_SIZE_CODENAME = {
    regular: 'alra',
} as const satisfies Record<string, FixedSlimPosterBlockSizeCodename>;

type FixedSlimPosterBlockSizeName = keyof typeof FIXED_SLIM_POSTER_BLOCK_SIZE_CODENAME;
type FixedSlimPosterBlockSize = FixedSlimPosterBlockSizeName | FixedSlimPosterBlockSizeCodename;

const toFixedSlimPosterBlockSizeCodename = (value: FixedSlimPosterBlockSize): FixedSlimPosterBlockSizeCodename =>
    value in FIXED_SLIM_POSTER_BLOCK_SIZE_CODENAME ? FIXED_SLIM_POSTER_BLOCK_SIZE_CODENAME[value as FixedSlimPosterBlockSizeName] : (value as FixedSlimPosterBlockSizeCodename);

/**
 * Part, not a section. One compact person card: a round photo above the name, surname and a quantity; not the cast tile and not the upright role card.
 * The extra line is a quantity, not a role. Do not confuse it with Actors (a credit, about 72px, inside a cast row) or with PosterUprightBlock (a role under the name).
 * Sizes: regular, compact. Older codename still works: alra = regular.
 * Copy one of these:
 * - With photo — <FixedSlimPosterBlock name="Эдвард" surname="Нортон" quantity="12 фильмов" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
 * - Compact — <FixedSlimPosterBlock name="Эдвард" surname="Нортон" quantity="12 фильмов" size="compact" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
 * - Placeholder — <FixedSlimPosterBlock photo={false} />.
 * - Placeholder · compact — <FixedSlimPosterBlock photo={false} size="compact" />.
 * - App platform — <FixedSlimPosterBlock name="Брэд" surname="Питт" quantity="5 фильмов" platform="app" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
 * @labels ivi, component
 */
const FixedSlimPosterBlock = ({
    loading = 'lazy',
    name = 'Name',
    surname = 'Surname',
    quantity = 'Quantity',
    photoUrl,
    photo = true,
    size: sizeProp = 'regular',
    platform = 'web',
    className = '',
    onClick,
    ariaLabel,
    enabled = true,
}: FixedSlimPosterBlockProps) => {
    const size = toFixedSlimPosterBlockSizeCodename(sizeProp);
    const line = `m-0 w-full truncate font-sans ${LINE_SIZE_CLASS[size]}`;
    const textClasses = `${line} font-medium ${NAME_COLOR_CLASS[platform]}`;
    const quantityClasses = `${line} font-regular text-text-base-tertiary`;
    const iconSize = size === 'compact' ? 40 : 56;

    const interaction = useButtonInteraction({
        onClick,
        disabled: !enabled,
        ariaLabel: ariaLabel ?? ([name, surname].filter(Boolean).join(' ') || 'Открыть персону'),
    });

    return (
        <div
            {...interaction}
            className={['flex flex-col items-start gap-2', CONTAINER_SIZE_CLASS[size], className, interaction.className]
                .filter(Boolean)
                .join(' ')}
        >
            {photo && photoUrl ? (
                <Avatar size="flare" loading={loading} imageSrc={photoUrl} />
            ) : (
                <div className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-base-plate">
                    <DefaultIcon name="person" size={iconSize} />
                </div>
            )}
            <div className="flex w-full flex-col items-start">
                <p className={textClasses}>{name}</p>
                <p className={textClasses}>{surname}</p>
                <p className={quantityClasses}>{quantity}</p>
            </div>
        </div>
    );
};

export const fixedSlimPosterBlockMeta = {
    loading: { hidden: true },
    className: { hidden: true },
    onClick: { hidden: true },
    ariaLabel: { hidden: true },
    enabled: { hidden: true },
    photo: { hidden: true },
    photoUrl: { hideable: true, label: 'Photo' },
    surname: { hideable: true },
    quantity: { hideable: true },
} satisfies PropMeta<FixedSlimPosterBlockProps>;

export const fixedSlimPosterBlockVariants = [
    {
        name: 'With photo',
        element: (
            <FixedSlimPosterBlock
                name="Эдвард"
                surname="Нортон"
                quantity="12 фильмов"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        ),
    },
    {
        name: 'Compact',
        element: (
            <FixedSlimPosterBlock
                name="Эдвард"
                surname="Нортон"
                quantity="12 фильмов"
                size="compact"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        ),
    },
    { name: 'Placeholder', element: <FixedSlimPosterBlock name="Без" surname="Фото" quantity="0 фильмов" photo={false} /> },
    {
        name: 'Placeholder · compact',
        element: <FixedSlimPosterBlock name="Без" surname="Фото" quantity="0 фильмов" photo={false} size="compact" />,
    },
    {
        name: 'App platform',
        element: (
            <FixedSlimPosterBlock
                name="Брэд"
                surname="Питт"
                quantity="5 фильмов"
                platform="app"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        ),
    },
] satisfies ComponentVariants;

const PLACEHOLDER_PHOTO = '/asset-manager/ivi/ios/files/images/avatar-preview.png';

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
            <PreviewSection title="Sizes">
                <FixedSlimPosterBlock name="Эдвард" surname="Нортон" quantity="12 фильмов" size="alra" photoUrl={PLACEHOLDER_PHOTO} />
                <FixedSlimPosterBlock name="Эдвард" surname="Нортон" quantity="12 фильмов" size="compact" photoUrl={PLACEHOLDER_PHOTO} />
            </PreviewSection>
            <PreviewSection title="Placeholder">
                <FixedSlimPosterBlock name="Без" surname="Фото" quantity="0 фильмов" photo={false} />
                <FixedSlimPosterBlock name="Без" surname="Фото" quantity="0 фильмов" photo={false} size="compact" />
            </PreviewSection>
            <PreviewSection title="Platform">
                <FixedSlimPosterBlock name="Web" surname="Пример" quantity="5 фильмов" platform="web" photoUrl={PLACEHOLDER_PHOTO} />
                <FixedSlimPosterBlock name="App" surname="Пример" quantity="5 фильмов" platform="app" photoUrl={PLACEHOLDER_PHOTO} />
            </PreviewSection>
            <div className="flex flex-col gap-3">
                <span className="text-callout text-text-base-tertiary">Interaction · active / disabled</span>
                <div className="flex flex-wrap gap-4">
                    <FixedSlimPosterBlock name="Брэд" surname="Питт" photoUrl={PLACEHOLDER_PHOTO} onClick={() => setMessage('Карточка выбрана')} />
                    <FixedSlimPosterBlock
                        name="Брэд"
                        surname="Питт"
                        photoUrl={PLACEHOLDER_PHOTO}
                        enabled={false}
                        onClick={() => setMessage('Недоступное действие')}
                    />
                </div>
                <span role="status" className="text-caption text-text-base-secondary">
                    {message}
                </span>
            </div>
        </div>
    );
};

export { FixedSlimPosterBlock };
export { Preview as FixedSlimPosterBlockPreview };
