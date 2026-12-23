import { useId, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { Section } from '@ds/components/Section';
import { runtimeVars } from '@ds/components/internal/runtime';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type StoryStatus = 'new' | 'viewed';

type StoryItem = {
    id: Text;
    title: Text;
    imageSrc: ImagePath;
    viewed?: boolean;
    enabled?: boolean;
};

type CandidateStoriesRailProps = {
    header?: Text;
    stories?: StoryItem[];
    width?: number;
    onStoryClick?: (id: string) => void;
    ariaLabel?: Text;
    newStoryLabel?: Text;
    viewedStoryLabel?: Text;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
};

const RING_CLASS: Record<StoryStatus, string> = {
    new: 'border-2 border-current text-text-brand-primary',
    viewed: 'border border-border-overlay-medium',
};

const TITLE_CLASS: Record<StoryStatus, string> = {
    new: 'text-text-base-primary',
    viewed: 'text-text-base-secondary',
};

const DEFAULT_STORIES: StoryItem[] = [
    {
        id: 'poor-things-on-set',
        title: 'Poor Things: on set',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5bf2553c56e24cc4bbda541d405524b8/content',
    },
    {
        id: 'interstellar-explained',
        title: 'Interstellar explained',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
    },
    {
        id: 'family-film-night',
        title: 'Family film night',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content',
    },
    {
        id: 'severance-recap',
        title: 'Severance in a minute',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4b3efec047df45e5bc4b7970011fb3fb/content',
        viewed: true,
    },
    {
        id: 'stephen-king-on-screen',
        title: 'Stephen King on screen',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
        viewed: true,
    },
    {
        id: 'white-lotus-guests',
        title: 'White Lotus: the guests',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_650bec89675c439db637acf3306831c7/content',
        viewed: true,
    },
];

/**
 * Section. A full-width row of compact portrait story covers with a new or viewed ring, scrolling sideways edge to edge; not a poster shelf and not a story viewer.
 * Each cover is one button that reports its id through onStoryClick; the screen opens the story and marks it viewed. For films to watch take PosterShelf.
 * Copy one of these:
 * - New and viewed — <CandidateStoriesRail />.
 * - Without heading — <CandidateStoriesRail header="" />.
 * - Tight under a rubricator — <CandidateStoriesRail header="" spacingTop={0} spacingBottom={6} />.
 * @labels ivi, section, candidate
 */
const CandidateStoriesRail = ({
    header = 'Stories',
    stories = DEFAULT_STORIES,
    width = 100,
    onStoryClick,
    ariaLabel = 'Stories',
    newStoryLabel = 'New story',
    viewedStoryLabel = 'Viewed story',
    spacingTop = 0,
    spacingBottom = 8,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Small',
    className,
}: CandidateStoriesRailProps) => {
    const headerId = useId();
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
            ariaLabelledBy={header ? headerId : undefined}
        >
            {header && (
                <div id={headerId}>
                    <BlockHeader header={header} size="body-large-medium-relaxed" composition="plain" arrowMode="none" fullWidth />
                </div>
            )}
            <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                {/* The ring lies inside the button box; py-1 leaves room for the focus outline inside the scroller. */}
                <div
                    role="list"
                    aria-label={header || ariaLabel}
                    className="scrollbar-none flex w-full items-start gap-2 overflow-x-auto py-1 *:shrink-0 *:first:ml-4 *:last:mr-4"
                >
                    {stories.map(({ id, title, imageSrc, viewed = false, enabled = true }) => {
                        const status: StoryStatus = viewed ? 'viewed' : 'new';
                        return (
                            <div key={id} role="listitem" className="w-runtime" style={runtimeVars({ width })}>
                                <button
                                    type="button"
                                    disabled={!enabled}
                                    aria-label={`${viewed ? viewedStoryLabel : newStoryLabel}: ${title}`}
                                    onClick={() => onStoryClick?.(id)}
                                    className="relative block w-full cursor-pointer rounded-lg border-0 bg-transparent p-1 text-left font-sans tap-highlight-transparent transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary enabled:active:scale-95 enabled:active:opacity-80 disabled:cursor-default disabled:opacity-48"
                                >
                                    <span className="relative block aspect-poster w-full overflow-hidden rounded-md bg-surface-base-weak-plate">
                                        {imageSrc && (
                                            <img
                                                src={imageSrc}
                                                alt=""
                                                loading="lazy"
                                                decoding="async"
                                                className="absolute inset-0 h-full w-full object-cover"
                                            />
                                        )}
                                        <span className="absolute inset-x-0 bottom-0 block">
                                            <span className="-mb-px block h-10 bg-linear-to-t from-surface-base-page to-transparent" />
                                            <span className="block bg-surface-base-page px-1.5 pb-1.5">
                                                <span className={`line-clamp-2 text-caption font-medium break-words ${TITLE_CLASS[status]}`}>
                                                    {title}
                                                </span>
                                            </span>
                                        </span>
                                    </span>
                                    <span
                                        aria-hidden="true"
                                        className={`pointer-events-none absolute inset-0 rounded-lg ${RING_CLASS[status]}`}
                                    />
                                </button>
                            </div>
                        );
                    })}
                </div>
            </Section>
        </Section>
    );
};

export const candidateStoriesRailMeta = {
    header: { hideable: true },
    stories: { label: 'Stories' },
    width: { label: 'Cover width' },
    onStoryClick: { hidden: true },
    ariaLabel: { hidden: true },
    newStoryLabel: { hidden: true },
    viewedStoryLabel: { hidden: true },
    className: { hidden: true },
} satisfies PropMeta<CandidateStoriesRailProps>;

export const candidateStoriesRailVariants = [
    { name: 'New and viewed', element: <CandidateStoriesRail header="Stories" /> },
    { name: 'Without heading', element: <CandidateStoriesRail header="" /> },
    {
        name: 'All viewed',
        element: (
            <CandidateStoriesRail
                header="Stories"
                stories={[
                    {
                        id: 'severance-recap',
                        title: 'Severance in a minute',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4b3efec047df45e5bc4b7970011fb3fb/content',
                        viewed: true,
                    },
                    {
                        id: 'interstellar-explained',
                        title: 'Interstellar explained',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                        viewed: true,
                    },
                    {
                        id: 'family-film-night',
                        title: 'Family film night',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content',
                        viewed: true,
                    },
                    {
                        id: 'stephen-king-on-screen',
                        title: 'Stephen King on screen',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d22c5b48013d4a18a9caabd75ea576c5/content',
                        viewed: true,
                    },
                ]}
            />
        ),
    },
    {
        name: 'Disabled · long caption',
        element: (
            <CandidateStoriesRail
                header="Stories"
                stories={[
                    {
                        id: 'project-hail-mary',
                        title: 'Project Hail Mary: from the novel to the big screen',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                    },
                    {
                        id: 'poor-things-on-set',
                        title: 'Poor Things: on set',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5bf2553c56e24cc4bbda541d405524b8/content',
                        enabled: false,
                    },
                    {
                        id: 'white-lotus-guests',
                        title: 'White Lotus: the guests',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_650bec89675c439db637acf3306831c7/content',
                        viewed: true,
                        enabled: false,
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewHeading = ({ title }: { title: string }) => (
    <span className="px-4 pb-3 text-callout font-medium text-text-base-tertiary">{title}</span>
);

const Preview = () => {
    const [stories, setStories] = useState(DEFAULT_STORIES);
    const openStory = (id: string) =>
        setStories((items) => items.map((item) => (item.id === id ? { ...item, viewed: true } : item)));

    return (
        <div className="flex flex-col bg-surface-base-page py-6 font-sans">
            <PreviewHeading title="New and viewed · tap a story to mark it viewed" />
            <CandidateStoriesRail stories={stories} onStoryClick={openStory} />
            <PreviewHeading title="Without heading" />
            <CandidateStoriesRail header="" />
            <PreviewHeading title="All viewed" />
            <CandidateStoriesRail stories={DEFAULT_STORIES.map((story) => ({ ...story, viewed: true }))} />
            <PreviewHeading title="Disabled" />
            <CandidateStoriesRail stories={DEFAULT_STORIES.map((story) => ({ ...story, enabled: false }))} />
            <PreviewHeading title="Long caption · no artwork" />
            <CandidateStoriesRail
                header=""
                stories={[
                    {
                        id: 'project-hail-mary',
                        title: 'Project Hail Mary: from the novel to the big screen',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                    },
                    { id: 'premieres', title: 'Premieres this week', imageSrc: '' },
                ]}
            />
        </div>
    );
};

export { CandidateStoriesRail };
export { Preview as CandidateStoriesRailPreview };
