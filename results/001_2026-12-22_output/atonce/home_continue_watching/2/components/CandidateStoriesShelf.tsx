import { useId, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type StoryItem = {
    id: Text;
    title: Text;
    imageSrc: ImagePath;
    viewed?: boolean;
};

type StoryState = 'unseen' | 'viewed';

type CandidateStoriesShelfProps = {
    header?: Text;
    stories?: StoryItem[];
    onStoryClick?: (id: Text) => void;
    ariaLabel?: Text;
    unseenLabel?: Text;
    viewedLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const defaultStories: StoryItem[] = [
    {
        id: 'severance-trailer',
        title: 'Severance: the trailer',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_af039aa6dc30416e8f708bcd990fc5a0/content',
    },
    {
        id: 'scarlett-roles',
        title: 'Scarlett’s best roles',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_9d4172335905451896f4dfeb8d92a11e/content',
    },
    {
        id: 'white-lotus-set',
        title: 'On set: The White Lotus',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3be22fd75c8b476e8bb878b5532d4ac5/content',
    },
    {
        id: 'last-of-us-recap',
        title: 'The Last of Us: recap',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_f9ebe0d17a0c4ca283d3ab4ff2ea0a46/content',
        viewed: true,
    },
    {
        id: 'weekend-cartoons',
        title: 'Weekend cartoons',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_224fe22bf63e4ca89b12cb6acbd8cc7d/content',
    },
    {
        id: 'breaking-bad-deleted',
        title: 'Deleted scenes',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_82bc8db073264f198ec503a2381660ca/content',
        viewed: true,
    },
    {
        id: 'freeman-films',
        title: 'Freeman’s top films',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2a3ae5007c1b4b57aaec00b1b5ba03f2/content',
        viewed: true,
    },
];

// Both outlines are 2px thick, so a tile keeps its size when a story becomes viewed.
const OUTLINE_CLASS: Record<StoryState, string> = {
    unseen: 'bg-surface-brand-primary p-0.5',
    viewed: 'border-2 border-solid border-border-overlay-medium',
};

const CAPTION_CLASS: Record<StoryState, string> = {
    unseen: 'text-text-base-primary',
    viewed: 'text-text-base-secondary',
};

/**
 * Section. A compact edge-to-edge row of small story previews with a viewed or unseen outline and a short caption; not a poster shelf and not the full-screen story viewer.
 * Goes between the genre row and the recommendations. A tap marks the story as viewed and reports its id. Do not use it for films: PosterShelf is the film shelf.
 * Copy one of these:
 * - With heading — <CandidateStoriesShelf header="Stories" />.
 * - Without heading — <CandidateStoriesShelf header="" />.
 * - Tighter under chips — <CandidateStoriesShelf header="" spacingTop={2} spacingBottom={4} />.
 * @labels ivi, section, candidate
 */
const CandidateStoriesShelf = ({
    header = 'Stories',
    stories = defaultStories,
    onStoryClick,
    ariaLabel = 'Stories',
    unseenLabel = 'new',
    viewedLabel = 'viewed',
    spacingTop = 0,
    spacingBottom = 5,
    sidePadding = 'None',
    background = 'Transparent',
    backgroundColor,
    gap = 'Small',
    className,
    ariaLabelledBy,
}: CandidateStoriesShelfProps) => {
    const headingId = useId();
    const [openedIds, setOpenedIds] = useState<Text[]>([]);

    const handleStoryClick = (id: Text) => {
        setOpenedIds((ids) => (ids.includes(id) ? ids : [...ids, id]));
        onStoryClick?.(id);
    };

    if (stories.length === 0) return null;

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? (header ? headingId : undefined)}
        >
            {header && (
                <div id={headingId} className="px-4">
                    <BlockHeader header={header} size="body-large-medium-relaxed" composition="plain" arrowMode="none" />
                </div>
            )}
            {/* The 12px row padding plus the 4px focus inset of each button make the 16px page gutter. */}
            <ul
                aria-label={header ? undefined : ariaLabel}
                className="m-0 flex list-none items-start overflow-x-auto px-3 py-0 scrollbar-none"
            >
                {stories.map((story) => {
                    const state: StoryState = story.viewed || openedIds.includes(story.id) ? 'viewed' : 'unseen';
                    return (
                        <li key={story.id} className="flex flex-none">
                            <button
                                type="button"
                                aria-label={`${story.title}, ${state === 'viewed' ? viewedLabel : unseenLabel}`}
                                onClick={() => handleStoryClick(story.id)}
                                className="group tap-highlight-transparent flex flex-none cursor-pointer appearance-none flex-col items-start gap-1.5 rounded-lg border-0 bg-transparent p-1 text-left font-sans focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text-base-primary"
                            >
                                <span
                                    className={`block flex-none rounded-lg transition-transform duration-120 ease-out group-active:scale-96 motion-reduce:transition-none ${OUTLINE_CLASS[state]}`}
                                >
                                    <span className="block rounded-md bg-surface-base-page p-0.5">
                                        <img
                                            src={story.imageSrc}
                                            alt=""
                                            draggable={false}
                                            className="block h-20 w-23 rounded-md bg-surface-base-plate object-cover"
                                        />
                                    </span>
                                </span>
                                <span className={`line-clamp-2 w-25 text-caption font-medium ${CAPTION_CLASS[state]}`}>{story.title}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </Section>
    );
};

export const candidateStoriesShelfMeta = {
    header: { hideable: true },
    stories: { label: 'Stories' },
    onStoryClick: { hidden: true },
    ariaLabel: { hidden: true },
    unseenLabel: { hidden: true },
    viewedLabel: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateStoriesShelfProps>;

export const candidateStoriesShelfVariants = [
    { name: 'With heading', element: <CandidateStoriesShelf header="Stories" /> },
    { name: 'Without heading', element: <CandidateStoriesShelf header="" /> },
    {
        name: 'All viewed',
        element: (
            <CandidateStoriesShelf
                header="Stories"
                stories={[
                    {
                        id: 'poor-things-detail',
                        title: 'Poor Things in detail',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_a6eb1f3e15a7490697ad2b034a27efb9/content',
                        viewed: true,
                    },
                    {
                        id: 'brad-pitt-roles',
                        title: 'Brad Pitt’s best roles',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b91948ed072743e08c211c710f6ccb55/content',
                        viewed: true,
                    },
                    {
                        id: 'white-lotus-teaser',
                        title: 'The White Lotus teaser',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_8cb1e98bf4d74e2297c07cbf87d5a7e6/content',
                        viewed: true,
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const previewLongStories: StoryItem[] = [
    {
        id: 'long-caption',
        title: 'Everything we know about the new season of The White Lotus',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_e955dcc3f16a440481ce474373317248/content',
    },
    {
        id: 'short-caption',
        title: 'Premieres',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_edde0da703d145aa882b85ba710b8849/content',
    },
];

const Preview = () => {
    const [lastOpened, setLastOpened] = useState('');
    return (
        <div className="flex flex-col gap-6 bg-surface-base-page py-4">
            <div>
                <CandidateStoriesShelf onStoryClick={setLastOpened} />
                <div className="px-4 text-caption text-text-base-secondary" aria-live="polite">
                    {lastOpened ? `Opened: ${lastOpened}` : 'Tap a story to mark it as viewed'}
                </div>
            </div>
            <div>
                <div className="px-4">
                    <BlockHeader header="Without heading" size="group" />
                </div>
                <CandidateStoriesShelf header="" spacingTop={2} />
            </div>
            <div>
                <div className="px-4">
                    <BlockHeader header="Long and short captions" size="group" />
                </div>
                <CandidateStoriesShelf header="" spacingTop={2} stories={previewLongStories} />
            </div>
        </div>
    );
};

export { CandidateStoriesShelf };
export { Preview as CandidateStoriesShelfPreview };
