import type { ComponentVariants, ImagePath, PropMeta, Text } from '@ds/components/types';

type BroadcastBadge = 'live' | 'soon';

type BroadcastCardProps = {
    imageSrc: ImagePath;
    title: Text;
    meta?: Text;
    badge?: Text;
    badgeTone?: BroadcastBadge;
};

/**
 * Part, not a section. One live-broadcast card: a still, a badge, a title and an episode line; not a movie poster and not a channel.
 * Search puts two of these in a row under «Онлайн-трансляции». Do not replace the pair with PosterShelf.
 * Copy one of these:
 * - On air — <BroadcastCard imageSrc="/asset-manager/ivi/ios/files/images/screens/broadcast_zimorodok.png" title="Зимородок" badge="в эфире" meta="Серия 45, сезон 2" />.
 * @labels ivi, component
 */
const BADGE_CLASS: Record<BroadcastBadge, string> = {
    live: 'bg-surface-brand-primary',
    soon: 'bg-surface-base-elevated',
};

const BroadcastCard = ({ imageSrc, title, meta, badge, badgeTone = 'live' }: BroadcastCardProps) => (
    <div className="flex w-44 shrink-0 flex-col gap-2">
        <div className="relative overflow-hidden rounded-lg">
            <img src={imageSrc} alt="" className="block aspect-video w-full object-cover" />
            {badge ? (
                <span
                    className={`absolute top-2 left-2 rounded-md px-2 py-1 font-sans text-micro font-medium text-text-base-primary ${BADGE_CLASS[badgeTone]}`}
                >
                    {badge}
                </span>
            ) : null}
        </div>
        <div className="flex flex-col">
            <p className="m-0 truncate font-sans text-body font-medium text-text-base-primary">{title}</p>
            {meta ? <p className="m-0 truncate font-sans text-caption text-text-base-secondary">{meta}</p> : null}
        </div>
    </div>
);

export const broadcastCardMeta = {
    imageSrc: { label: 'Still' },
    title: { label: 'Title' },
    meta: { label: 'Episode' },
    badge: { label: 'Badge' },
} satisfies PropMeta<BroadcastCardProps>;

export const broadcastCardVariants = [
    {
        name: 'On air',
        element: (
            <BroadcastCard
                imageSrc="/asset-manager/ivi/ios/files/images/screens/broadcast_zimorodok.png"
                title="Зимородок"
                badge="в эфире"
                meta="Серия 45, сезон 2"
            />
        ),
    },
] satisfies ComponentVariants;

export { BroadcastCard };
export default BroadcastCard;
