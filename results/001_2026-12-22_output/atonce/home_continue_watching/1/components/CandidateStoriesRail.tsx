import { useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type StoryItem = {
    id: Text;
    imageSrc: ImagePath;
    title: Text;
    viewed?: boolean;
};

type StoriesRailSidePadding = 'Default' | 'None' | 'Escape';
type StoriesRailBackground = 'Transparent' | 'Primary' | 'Secondary';
type StoriesRailGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
type StoryState = 'new' | 'viewed';

type CandidateStoriesRailProps = {
    header?: Text;
    items?: StoryItem[];
    onItemClick?: (id: string, index: number) => void;
    ariaLabel?: Text;
    ariaNewLabel?: Text;
    ariaViewedLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: StoriesRailSidePadding;
    background?: StoriesRailBackground;
    backgroundColor?: Color;
    gap?: StoriesRailGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

const defaultItems: StoryItem[] = [
    {
        id: 'arrakis',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_a53b86adf274497c92031debfd868b97/content',
        title: 'Guide to Arrakis',
    },
    {
        id: 'hathaway',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b7edd3c208d1428aaf8837c9ed830163/content',
        title: 'Hathaway’s best roles',
    },
    {
        id: 'the-bear',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_7750f28884e548e18baa511f480dba59/content',
        title: 'On set with The Bear',
    },
    {
        id: 'fallout',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_9feb7cc70f674e29892b9a803c91ad10/content',
        title: 'Fallout in five facts',
        viewed: true,
    },
    {
        id: 'freeman',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2a3ae5007c1b4b57aaec00b1b5ba03f2/content',
        title: 'Freeman’s top films',
        viewed: true,
    },
    {
        id: 'oppenheimer',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bf6ac4ea76bc4bb18af3e35e262b50a4/content',
        title: 'Filming Oppenheimer',
        viewed: true,
    },
];

const FRAME_CLASS: Record<StoryState, string> = {
    new: 'border-border-brand-primary',
    viewed: 'border-border-overlay-medium',
};

/**
 * Section. Edge-to-edge sideways row of small vertical story covers with a caption on the artwork and a new or viewed outline; not a poster shelf and not the full-screen story viewer.
 * Lighter and smaller than PosterShelf. Do not use it for recommendations, and do not open a player inside it.
 * Copy one of these:
 * - Home · no heading — <CandidateStoriesRail />.
 * - With heading — <CandidateStoriesRail header="Stories" />.
 * - Own stories — <CandidateStoriesRail items={[ {id: 'arrakis', imageSrc: '/api/v0/assets/by-global-id/gid_asset_a53b86adf274497c92031debfd868b97/content', title: 'Guide to Arrakis'}, {id: 'fallout', imageSrc: '/api/v0/assets/by-global-id/gid_asset_9feb7cc70f674e29892b9a803c91ad10/content', title: 'Fallout in five facts', viewed: true}, ]} />.
 * @labels ivi, section, candidate
 */
const CandidateStoriesRail = ({
    header,
    items = defaultItems,
    onItemClick,
    ariaLabel = 'Stories',
    ariaNewLabel = 'new story',
    ariaViewedLabel = 'viewed',
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Small',
    className,
    ariaLabelledBy,
}: CandidateStoriesRailProps) => {
    // Stories opened here join the ones the data already marks as viewed.
    const [openedIds, setOpenedIds] = useState<string[]>([]);

    const openStory = (id: string, index: number) => {
        setOpenedIds((ids) => (ids.includes(id) ? ids : [...ids, id]));
        onItemClick?.(id, index);
    };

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
            {header ? <BlockHeader header={header} size="body-large-medium-relaxed" composition="plain" arrowMode="none" fullWidth /> : null}
            <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                {/* The 4px block padding keeps the focus outline from being clipped; the negative margin gives it back. */}
                <ul
                    aria-label={header || ariaLabel}
                    className="-my-1 flex w-full gap-2 overflow-x-auto py-1 scrollbar-none *:shrink-0 *:first:ml-4 *:last:mr-4"
                >
                    {items.map((item, index) => {
                        const viewed = Boolean(item.viewed) || openedIds.includes(item.id);
                        return (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    aria-label={`${item.title}, ${viewed ? ariaViewedLabel : ariaNewLabel}`}
                                    onClick={() => openStory(item.id, index)}
                                    className="group tap-highlight-transparent block cursor-pointer appearance-none border-0 bg-transparent p-0 text-left font-sans focus-visible:outline-none"
                                >
                                    <span
                                        className={`block rounded-lg border-2 border-solid p-0.5 transition-transform duration-120 ease-out group-active:scale-96 group-focus-visible:outline-2 group-focus-visible:outline-offset-1 group-focus-visible:outline-text-base-primary motion-reduce:transition-none ${FRAME_CLASS[viewed ? 'viewed' : 'new']}`}
                                    >
                                        {/* 96×136 cover: 80px of clear artwork above a caption zone that always holds two lines. */}
                                        <span className="relative block overflow-hidden rounded-md bg-surface-base-plate px-2 pt-20 pb-2">
                                            {item.imageSrc ? (
                                                <img
                                                    src={item.imageSrc}
                                                    alt=""
                                                    draggable={false}
                                                    className="absolute inset-0 size-full object-cover"
                                                />
                                            ) : null}
                                            <span className="pointer-events-none absolute inset-0 bg-shorts-scrim-bottom" />
                                            <span className="relative flex h-12 w-20 items-end">
                                                <span className="-mx-1 line-clamp-2 min-w-0 flex-1 break-words text-label font-medium text-text-base-primary">
                                                    {item.title}
                                                </span>
                                            </span>
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </Section>
        </Section>
    );
};

export const candidateStoriesRailMeta = {
    header: { hideable: true },
    items: { label: 'Stories' },
    onItemClick: { hidden: true },
    ariaLabel: { hidden: true },
    ariaNewLabel: { hidden: true },
    ariaViewedLabel: { hidden: true },
    backgroundColor: { hideable: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateStoriesRailProps>;

export const candidateStoriesRailVariants = [
    { name: 'Home · no heading', element: <CandidateStoriesRail /> },
    { name: 'With heading', element: <CandidateStoriesRail header="Stories" /> },
    {
        name: 'All new',
        element: (
            <CandidateStoriesRail
                items={[
                    {
                        id: 'parasite',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_891f2f8467414aa6a014a233eca98aea/content',
                        title: 'Secrets of Parasite',
                    },
                    {
                        id: 'johansson',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_9d4172335905451896f4dfeb8d92a11e/content',
                        title: 'Scarlett’s best films',
                    },
                    {
                        id: 'poor-things',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_a412d446779e42a6836e1f622a9df121/content',
                        title: 'Why watch Poor Things',
                    },
                    {
                        id: 'pitt',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b91948ed072743e08c211c710f6ccb55/content',
                        title: 'Brad Pitt: five roles',
                    },
                ]}
            />
        ),
    },
    {
        name: 'All viewed',
        element: (
            <CandidateStoriesRail
                items={[
                    {
                        id: 'penguin',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3ce1795ece414b678935669f2249998d/content',
                        title: 'Who is The Penguin',
                        viewed: true,
                    },
                    {
                        id: 'damon',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bb3152b9787745aca56b145d067b8751/content',
                        title: 'Matt Damon in space',
                        viewed: true,
                    },
                    {
                        id: 'succession',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c4bf98d03a294e47aa635842dc707d6d/content',
                        title: 'Succession on set',
                        viewed: true,
                    },
                    {
                        id: 'dune-set',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_e1f0aa44113a467ab9fb647985a39192/content',
                        title: 'How Dune was filmed',
                        viewed: true,
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => {
    const [chosenId, setChosenId] = useState('');
    return (
        <div className="flex flex-col gap-6 bg-surface-base-page py-6">
            <div>
                <div className="px-4 pb-3">
                    <BlockHeader header="Home row, no heading" size="group" />
                </div>
                <CandidateStoriesRail onItemClick={(id) => setChosenId(id)} spacingBottom={2} />
                <p className="px-4 text-caption text-text-base-secondary">
                    {chosenId ? `Chosen story: ${chosenId}` : 'Tap a new story to mark it as viewed'}
                </p>
            </div>
            <div>
                <div className="px-4 pb-3">
                    <BlockHeader header="With a heading" size="group" />
                </div>
                <CandidateStoriesRail header="Stories" />
            </div>
            <div>
                <div className="px-4 pb-3">
                    <BlockHeader header="Long caption and missing artwork" size="group" />
                </div>
                <CandidateStoriesRail
                    items={[
                        {
                            id: 'long',
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_891f2f8467414aa6a014a233eca98aea/content',
                            title: 'Everything you missed in the final scene of Parasite',
                        },
                        { id: 'no-artwork', imageSrc: '', title: 'New this week', viewed: true },
                    ]}
                />
            </div>
        </div>
    );
};

export { CandidateStoriesRail };
export { Preview as CandidateStoriesRailPreview };
