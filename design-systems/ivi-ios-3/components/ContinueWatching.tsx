import { BlockHeader } from './BlockHeader';
import { Section } from './Section';
import { Series } from './Series';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type ContinueItem = {
    newLabel?: Text;
    posterUrl: ImagePath;
    title: Text;
    subtitle?: Text;
    remainingTime?: Text;
    progress?: Range<0, 100>;
};

type ContinueWatchingVariant = 'default' | 'feed';

type ContinueWatchingProps = {
    variant?: ContinueWatchingVariant;
    onItemClick?: (index: number) => void;
    onItemAction?: (index: number) => void;
    header?: Text;
    items?: ContinueItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const defaultItems: ContinueItem[] = [
    {
        posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg',
        title: 'Breaking Bad',
        subtitle: 'Season 1, Episode 8',
        remainingTime: '12 min left',
        progress: 65,
    },
    {
        posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg',
        title: 'Interstellar',
        subtitle: '2014',
        remainingTime: '28 min left',
        progress: 35,
    },
    {
        posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg',
        title: 'The Dark Knight',
        subtitle: '2008',
        remainingTime: '18 min left',
        progress: 42,
    },
];

const HEADER_CLASS: Record<ContinueWatchingVariant, string> = {
    default: '',
    feed: 'px-3',
};

// Cards scroll edge to edge; the first and last card keep the page inset.
const CAROUSEL_CLASS: Record<ContinueWatchingVariant, string> = {
    default: '*:first:ml-4 *:last:mr-4',
    feed: 'snap-x snap-proximity *:last:mr-3',
};

/**
 * Section. Full-width shelf: a heading over a sideways row of wide episode cards with time left and a progress bar; not the video player.
 * The card inside the shelf is Series. Do not put Player here.
 * Copy one of these:
 * - Shelf — <ContinueWatching header="Продолжить просмотр" items={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 2', remainingTime: 'осталось 12 мин', progress: 65}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 5', remainingTime: 'осталось 28 мин', progress: 35}, ]} />.
 * - Feed · new episode — <ContinueWatching variant="feed" header="Продолжить просмотр" items={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 2', progress: 25, newLabel: 'New',}, ]} />.
 * - Feed · empty — <ContinueWatching variant="feed" items={[]} />.
 * @labels ivi, section
 */
const ContinueWatching = ({
    variant = 'default',
    onItemClick,
    onItemAction,
    header = 'Continue Watching',
    items = defaultItems,
    spacingTop = 0,
    spacingBottom = 8,
}: ContinueWatchingProps) => {
    const isFeed = variant === 'feed';
    return (
        <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap={isFeed ? 'Medium' : 'Small'} sidePadding={isFeed ? 'None' : 'Default'}>
            <div className={HEADER_CLASS[variant]}>
                <BlockHeader
                    header={header}
                    size={isFeed ? 'elkas' : 'elsys'}
                    composition="tebhat"
                    arrowMode={isFeed ? 'none' : 'outsideTitle'}
                    fullWidth
                />
            </div>
            <Section sidePadding={isFeed ? 'None' : 'Escape'} spacingTop={0} spacingBottom={0} gap="None">
                <div className={`flex w-full gap-2 overflow-x-auto *:shrink-0 *:snap-start ${CAROUSEL_CLASS[variant]}`}>
                    {items.map((item, index) => (
                        <Series
                            key={index}
                            type={isFeed ? 'horizontalPosterFeed' : 'horizontalPosterGak'}
                            newLabel={item.newLabel}
                            onClick={onItemClick ? () => onItemClick(index) : undefined}
                            onContentActionsClick={onItemAction ? () => onItemAction(index) : undefined}
                            posterUrl={item.posterUrl}
                            title={item.title}
                            subtitle={item.subtitle}
                            remainingTime={item.remainingTime}
                            progress={item.progress}
                            showTextBadge={Boolean(item.remainingTime)}
                        />
                    ))}
                </div>
            </Section>
        </Section>
    );
};

export const continueWatchingMeta = {
    onItemClick: { hidden: true },
    onItemAction: { hidden: true },
    header: { hideable: true },
    items: { label: 'Titles' },
} satisfies PropMeta<ContinueWatchingProps>;

export const continueWatchingVariants = [
    {
        name: 'Shelf',
        element: (
            <ContinueWatching
                header="Продолжить просмотр"
                items={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 2', remainingTime: 'осталось 12 мин', progress: 65 },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep5.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 5', remainingTime: 'осталось 28 мин', progress: 35 },
                ]}
            />
        ),
    },
    {
        name: 'Feed · new episode',
        element: (
            <ContinueWatching
                variant="feed"
                header="Продолжить просмотр"
                items={[
                    {
                        posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
                        title: '13 клиническая',
                        subtitle: 'Сезон 1, серия 2',
                        progress: 25,
                        newLabel: 'New',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Feed · several titles',
        element: (
            <ContinueWatching
                variant="feed"
                header="Продолжить просмотр"
                items={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 3', progress: 60 },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep4.jpg', title: '13 клиническая', subtitle: 'Сезон 1, серия 4', progress: 10 },
                ]}
            />
        ),
    },
    { name: 'Feed · empty', element: <ContinueWatching variant="feed" header="Продолжить просмотр" items={[]} /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <ContinueWatching />
        <ContinueWatching
            variant="feed"
            header="Продолжить просмотр"
            items={[
                {
                    posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/poster.jpg',
                    title: '13 клиническая',
                    subtitle: 'Сезон 1, серия 2',
                    progress: 25,
                    newLabel: 'New',
                },
            ]}
        />
        <ContinueWatching variant="feed" header="Продолжить просмотр" items={[]} />
    </div>
);

export { ContinueWatching };
export { Preview as ContinueWatchingPreview };
