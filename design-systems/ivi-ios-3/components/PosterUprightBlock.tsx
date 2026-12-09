import { useState } from 'react';
import type { ReactNode } from 'react';
import { Avatar } from './Avatar';
import { DefaultIcon } from './DefaultIcon';
import { useButtonInteraction } from './internal/use-button-interaction';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type PosterUprightBlockStatus = 'default' | 'collection';
type PosterUprightBlockPlatform = 'web' | 'app';

type PosterUprightBlockProps = {
    loading?: 'eager' | 'lazy';
    firstName?: Text;
    lastName?: Text;
    role?: Text;
    photoUrl?: ImagePath;
    status?: PosterUprightBlockStatus;
    photo?: boolean;
    platform?: PosterUprightBlockPlatform;
    className?: Text;
    onClick?: () => void;
    ariaLabel?: Text;
    enabled?: boolean;
};

const NAME_COLOR_CLASS: Record<PosterUprightBlockPlatform, string> = {
    web: 'text-text-base-primary-strong',
    app: 'text-text-base-primary',
};

const ROLE_COLOR_CLASS: Record<PosterUprightBlockStatus, string> = {
    default: 'text-text-base-tertiary',
    collection: 'text-badge-york',
};

/**
 * Part, not a section. One circular person card: a round photo above a two-line name and a role; not the cast tile and not the quantity card.
 * Do not confuse it with Actors (a credit in a cast row) or with FixedSlimPosterBlock (a quantity, not a role).
 * Copy one of these:
 * - With photo — <PosterUprightBlock firstName="Эдвард" lastName="Нортон" role="Актёр" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
 * - Placeholder — <PosterUprightBlock photo={false} />.
 * - Collection role — <PosterUprightBlock firstName="Брэд" lastName="Питт" role="Коллекция" status="collection" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
 * - App platform — <PosterUprightBlock firstName="Брэд" lastName="Питт" role="Актёр" platform="app" photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png" />.
 * @labels ivi, component
 */
const PosterUprightBlock = ({
    loading = 'lazy',
    firstName = 'Эдвард',
    lastName = 'Нортон',
    role = 'Актёр',
    photoUrl,
    status = 'default',
    photo = true,
    platform = 'web',
    className = '',
    onClick,
    ariaLabel,
    enabled = true,
}: PosterUprightBlockProps) => {
    const interaction = useButtonInteraction({
        onClick,
        disabled: !enabled,
        ariaLabel: ariaLabel ?? ([firstName, lastName].filter(Boolean).join(' ') || 'Открыть персону'),
    });

    return (
        <div
            {...interaction}
            className={['flex w-poster-upright flex-col items-center gap-2', className, interaction.className].filter(Boolean).join(' ')}
        >
            <div className="size-poster-upright shrink-0 overflow-hidden rounded-full *:size-poster-upright">
                {photo && photoUrl ? (
                    <Avatar size="flare" loading={loading} imageSrc={photoUrl} />
                ) : (
                    <div className="flex size-full items-center justify-center bg-surface-base-plate p-6">
                        <DefaultIcon name="person" size={56} className="opacity-56" />
                    </div>
                )}
            </div>

            <div className="flex w-full flex-col items-start gap-1 font-sans">
                <div className={`flex flex-col text-body font-medium ${NAME_COLOR_CLASS[platform]}`}>
                    <span className="block h-5 truncate">{firstName}</span>
                    <span className="block h-5 truncate">{lastName}</span>
                </div>
                <span className={`h-4 truncate text-caption font-regular ${ROLE_COLOR_CLASS[status]}`}>{role}</span>
            </div>
        </div>
    );
};

export const posterUprightBlockMeta = {
    loading: { hidden: true },
    lastName: { hideable: true },
    role: { hideable: true },
    photoUrl: { hideable: true, label: 'Photo' },
    photo: { hidden: true },
    className: { hidden: true },
    onClick: { hidden: true },
    ariaLabel: { hidden: true },
    enabled: { hidden: true },
} satisfies PropMeta<PosterUprightBlockProps>;

export const posterUprightBlockVariants = [
    {
        name: 'With photo',
        element: (
            <PosterUprightBlock
                firstName="Эдвард"
                lastName="Нортон"
                role="Актёр"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        ),
    },
    { name: 'Placeholder', element: <PosterUprightBlock firstName="Без" lastName="Фото" role="Режиссёр" photo={false} /> },
    {
        name: 'Collection role',
        element: (
            <PosterUprightBlock
                firstName="Брэд"
                lastName="Питт"
                role="Коллекция"
                status="collection"
                photoUrl="/asset-manager/ivi/ios/files/images/avatar-preview.png"
            />
        ),
    },
    {
        name: 'App platform',
        element: (
            <PosterUprightBlock
                firstName="Брэд"
                lastName="Питт"
                role="Актёр"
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
            <PreviewSection title="With Photo">
                <PosterUprightBlock firstName="Эдвард" lastName="Нортон" role="Актёр" photoUrl={PLACEHOLDER_PHOTO} />
                <PosterUprightBlock firstName="Брэд" lastName="Питт" role="Актёр" photoUrl={PLACEHOLDER_PHOTO} />
            </PreviewSection>
            <PreviewSection title="Placeholder">
                <PosterUprightBlock firstName="Без" lastName="Фото" role="Режиссёр" photo={false} />
            </PreviewSection>
            <PreviewSection title="Status">
                <PosterUprightBlock firstName="Default" lastName="Статус" role="Актёр" status="default" photoUrl={PLACEHOLDER_PHOTO} />
                <PosterUprightBlock firstName="Collection" lastName="Статус" role="Коллекция" status="collection" photoUrl={PLACEHOLDER_PHOTO} />
            </PreviewSection>
            <PreviewSection title="Platform">
                <PosterUprightBlock firstName="Web" lastName="Платформа" role="Актёр" platform="web" photoUrl={PLACEHOLDER_PHOTO} />
                <PosterUprightBlock firstName="App" lastName="Платформа" role="Актёр" platform="app" photoUrl={PLACEHOLDER_PHOTO} />
            </PreviewSection>
            <div className="flex flex-col gap-3">
                <span className="text-callout text-text-base-tertiary">Interaction · active / disabled</span>
                <div className="flex flex-wrap gap-4">
                    <PosterUprightBlock firstName="Брэд" lastName="Питт" photoUrl={PLACEHOLDER_PHOTO} onClick={() => setMessage('Карточка выбрана')} />
                    <PosterUprightBlock
                        firstName="Брэд"
                        lastName="Питт"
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

export { PosterUprightBlock };
export { Preview as PosterUprightBlockPreview };
