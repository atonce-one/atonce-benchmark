import { useId, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type StoriesRailSidePadding = 'Default' | 'None' | 'Escape';
type StoriesRailBackground = 'Transparent' | 'Primary' | 'Secondary';
type StoriesRailGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
type StoryStatus = 'unseen' | 'seen';

type StoriesRailStory = {
    id: Text;
    title: Text;
    imageSrc: ImagePath;
    seen?: boolean;
};

type CandidateStoriesRailProps = {
    header?: Text;
    stories?: StoriesRailStory[];
    seenIds?: Text[];
    onClick?: (id: Text) => void;
    onChange?: (seenIds: Text[]) => void;
    seenLabel?: Text;
    unseenLabel?: Text;
    ariaLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: StoriesRailSidePadding;
    background?: StoriesRailBackground;
    backgroundColor?: Color;
    gap?: StoriesRailGap;
    className?: Text;
};

const storiesRailDefaultStories: StoriesRailStory[] = [
    {
        id: 'severance',
        title: 'Severance in 2\u00a0minutes',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1322dc25ec5e44dfa60f0d6ab880e16d/content',
    },
    {
        id: 'the-bear',
        title: 'A day inside The Bear',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_8ef444c2782e4488ba2f4c2090247e47/content',
    },
    {
        id: 'the-penguin',
        title: 'Who is The Penguin?',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c979ba88f0094ddd8441193c7133ae8d/content',
    },
    {
        id: 'oppenheimer',
        title: 'Filming the big blast',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d68ff625d79f4400bdc655fa789d7b40/content',
    },
    {
        id: 'everything-everywhere',
        title: 'Every world explained',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_80bbf2647abf4ece918806c03add315e/content',
        seen: true,
    },
    {
        id: 'poor-things',
        title: 'Poor Things: the looks',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5bf2553c56e24cc4bbda541d405524b8/content',
        seen: true,
    },
];

// The outline (2px) and its inset (2px) sit inside rounded-lg, so the cover inside them is rounded-md.
const OUTLINE_CLASS: Record<StoryStatus, string> = {
    unseen: 'border-border-brand-primary',
    seen: 'border-border-overlay-medium',
};

// Vertical padding leaves room for the focus outline, which the scroller would otherwise clip.
const ROW_CLASS =
    '-my-1 flex w-full items-start gap-2 overflow-x-auto py-1 scrollbar-none snap-x snap-proximity *:shrink-0 *:snap-start';

/**
 * Section. A sideways row of portrait story covers with a caption over each, outlined as unseen or seen; not a poster shelf and not the story viewer.
 * Tapping a cover reports its id and marks it as seen. Do not use PosterShelf for stories, and do not put a full-screen viewer here.
 * Without seenIds the section keeps the seen state itself; with seenIds the page owns it and updates it from onChange.
 * Copy one of these:
 * - With heading — <CandidateStoriesRail header="Stories" />.
 * - Without heading — <CandidateStoriesRail header="" />.
 * - Seen state from the page — <CandidateStoriesRail seenIds={['severance', 'the-bear']} />.
 * @labels ivi, section, candidate
 */
const CandidateStoriesRail = ({
    header = 'Stories',
    stories = storiesRailDefaultStories,
    seenIds,
    onClick,
    onChange,
    seenLabel = 'seen',
    unseenLabel = 'not seen yet',
    ariaLabel = 'Stories',
    spacingTop = 0,
    spacingBottom = 8,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Small',
    className,
}: CandidateStoriesRailProps) => {
    const headingId = useId();
    const [openedIds, setOpenedIds] = useState<Text[]>([]);

    if (stories.length === 0) return null;

    const isSeen = (story: StoriesRailStory) =>
        seenIds ? seenIds.includes(story.id) : Boolean(story.seen) || openedIds.includes(story.id);

    const openStory = (story: StoriesRailStory) => {
        if (!isSeen(story)) {
            const currentIds = seenIds ?? stories.filter(isSeen).map(({ id }) => id);
            if (!seenIds) setOpenedIds((ids) => [...ids, story.id]);
            onChange?.([...currentIds, story.id]);
        }
        onClick?.(story.id);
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
            ariaLabelledBy={header ? headingId : undefined}
        >
            {header && (
                <div id={headingId}>
                    <BlockHeader header={header} size="body-large-medium-relaxed" composition="plain" arrowMode="none" fullWidth />
                </div>
            )}
            <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                <ul role="list" aria-label={header ? undefined : ariaLabel} className={ROW_CLASS}>
                    {stories.map((story, index) => {
                        const seen = isSeen(story);
                        return (
                            // Each item carries the 16px gutter in front of its cover, so snapping stops at the gutter.
                            // It overlaps the previous cover, hence no pointer events outside the button.
                            <li
                                key={story.id}
                                className={`pointer-events-none pl-4 ${index > 0 ? '-ml-4' : ''} ${index === stories.length - 1 ? 'pr-4' : ''}`}
                            >
                                <button
                                    type="button"
                                    aria-label={`${story.title}, ${seen ? seenLabel : unseenLabel}`}
                                    onClick={() => openStory(story)}
                                    className="group tap-highlight-transparent pointer-events-auto block cursor-pointer appearance-none rounded-lg border-0 bg-transparent p-0 text-left font-sans focus-visible:outline-2 focus-visible:outline-text-base-primary"
                                >
                                    <span
                                        className={`block rounded-lg border-2 border-solid p-0.5 transition-transform duration-120 ease-out group-active:scale-96 motion-reduce:transition-none ${OUTLINE_CLASS[seen ? 'seen' : 'unseen']}`}
                                    >
                                        <span className="relative block overflow-hidden rounded-md bg-surface-base-plate">
                                            {story.imageSrc && (
                                                <img
                                                    src={story.imageSrc}
                                                    alt=""
                                                    draggable={false}
                                                    loading={index < 4 ? 'eager' : 'lazy'}
                                                    className="absolute inset-0 size-full object-cover"
                                                />
                                            )}
                                            <span className="absolute inset-0 bg-shorts-scrim-bottom" />
                                            {/* 80px of free artwork + a 64px caption zone: a 96×144 cover. */}
                                            <span className="block h-20" />
                                            <span className="relative flex h-16 items-end px-2 pb-2">
                                                <span className="line-clamp-2 w-20 break-words text-footnote font-medium text-text-base-primary">
                                                    {story.title}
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
    stories: { label: 'Stories' },
    seenIds: { hidden: true },
    onClick: { hidden: true },
    onChange: { hidden: true },
    seenLabel: { hidden: true },
    unseenLabel: { hidden: true },
    ariaLabel: { hidden: true },
    backgroundColor: { hideable: true },
    className: { hidden: true },
} satisfies PropMeta<CandidateStoriesRailProps>;

export const candidateStoriesRailVariants = [
    { name: 'With heading', element: <CandidateStoriesRail header="Stories" /> },
    { name: 'Without heading', element: <CandidateStoriesRail header="" /> },
    {
        name: 'All seen',
        element: (
            <CandidateStoriesRail
                header="Stories"
                seenIds={['severance', 'the-bear', 'the-penguin', 'oppenheimer', 'everything-everywhere', 'poor-things']}
            />
        ),
    },
    {
        name: 'Two stories',
        element: (
            <CandidateStoriesRail
                header="New this week"
                stories={[
                    {
                        id: 'anora',
                        title: 'Who’s who in Anora',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_fa7dd4d961e5436284097cf3c15dd776/content',
                    },
                    {
                        id: 'the-bear',
                        title: 'A day inside The Bear',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_8ef444c2782e4488ba2f4c2090247e47/content',
                        seen: true,
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewControlled = () => {
    const [seenIds, setSeenIds] = useState<Text[]>(['severance']);
    return <CandidateStoriesRail header="Seen state from the page" seenIds={seenIds} onChange={setSeenIds} />;
};

const Preview = () => (
    <div className="bg-surface-base-page py-4">
        <CandidateStoriesRail />
        <CandidateStoriesRail header="" />
        <PreviewControlled />
        <CandidateStoriesRail
            header="Long caption and no artwork"
            stories={[
                {
                    id: 'anora',
                    title: 'Everyone you will meet in Anora and how they are connected',
                    imageSrc: '/api/v0/assets/by-global-id/gid_asset_fa7dd4d961e5436284097cf3c15dd776/content',
                },
                { id: 'premieres', title: 'Premieres in June', imageSrc: '' },
            ]}
        />
    </div>
);

export { CandidateStoriesRail };
export { Preview as CandidateStoriesRailPreview };
