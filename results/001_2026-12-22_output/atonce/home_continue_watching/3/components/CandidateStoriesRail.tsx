import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '@ds/components/Button';
import { Section } from '@ds/components/Section';
import { SymbolIcon } from '@ds/components/SymbolIcon';
import type { Color, ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type Story = {
    id: Text;
    caption: Text;
    previewSrc: ImagePath;
    imageSrc: ImagePath;
    title: Text;
    text: Multiline;
    actionLabel?: Text;
    actionHref?: Text;
    seen?: boolean;
};

type StoriesRailLabels = {
    previous: Text;
    next: Text;
    finish: Text;
    close: Text;
    seen: Text;
    unseen: Text;
};

type CandidateStoriesRailProps = {
    stories?: Story[];
    onStorySeen?: (id: string) => void;
    onActionClick?: (id: string) => void;
    ariaLabel?: Text;
    labels?: Partial<StoriesRailLabels>;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

type StoryViewerProps = {
    story: Story;
    index: number;
    total: number;
    ariaLabel: Text;
    labels: StoriesRailLabels;
    onPrevious: () => void;
    onNext: () => void;
    onClose: () => void;
    onAction: () => void;
    onExit: () => void;
};

type StoryState = 'unseen' | 'seen';

const OUTLINE_CLASS: Record<StoryState, string> = {
    unseen: 'border-current text-text-brand-primary',
    seen: 'border-border-overlay-medium',
};

const CAPTION_CLASS: Record<StoryState, string> = {
    unseen: 'text-text-base-primary',
    seen: 'text-text-base-secondary',
};

const SEGMENT_CLASS: Record<'passed' | 'ahead', string> = {
    passed: 'bg-surface-brand-primary',
    ahead: 'border border-border-overlay-medium bg-surface-base-plate',
};

const TAP_ZONE = 'flex-auto cursor-pointer border-0 bg-transparent p-0 tap-highlight-transparent';

const defaultLabels: StoriesRailLabels = {
    previous: 'Previous story',
    next: 'Next story',
    finish: 'Finish stories',
    close: 'Close stories',
    seen: 'seen',
    unseen: 'new',
};

const defaultStories: Story[] = [
    {
        id: 'dune-part-two',
        caption: 'Return to Arrakis',
        previewSrc: '/api/v0/assets/by-global-id/gid_asset_bab881d9b04347c98a3464bf73c75a8a/content',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
        title: 'Dune: Part Two',
        text: 'Paul Atreides joins the Fremen',
        actionLabel: 'Watch',
    },
    {
        id: 'severance',
        caption: 'A day at Lumon',
        previewSrc: '/api/v0/assets/by-global-id/gid_asset_4b3efec047df45e5bc4b7970011fb3fb/content',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
        title: 'Severance',
        text: 'Work and home never meet',
        actionLabel: 'Watch',
    },
    {
        id: 'the-penguin',
        caption: 'Gotham after dark',
        previewSrc: '/api/v0/assets/by-global-id/gid_asset_c979ba88f0094ddd8441193c7133ae8d/content',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_576a27f9d0f041a88d71a9749c86317f/content',
        title: 'The Penguin',
        text: 'Oz Cobb makes his move on the city',
        actionLabel: 'Watch',
    },
    {
        id: 'poor-things',
        caption: 'Meet Bella Baxter',
        previewSrc: '/api/v0/assets/by-global-id/gid_asset_81c588dbcdd943f188dd70649688a475/content',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5bf2553c56e24cc4bbda541d405524b8/content',
        title: 'Poor Things',
        text: 'Emma Stone sees the world for the first time',
        seen: true,
    },
    {
        id: 'the-last-of-us',
        caption: 'On the road west',
        previewSrc: '/api/v0/assets/by-global-id/gid_asset_c8d07accb8b34a478ad190d0e2c27bb6/content',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c8d07accb8b34a478ad190d0e2c27bb6/content',
        title: 'The Last of Us',
        text: 'Joel and Ellie cross a ruined country',
        actionLabel: 'Watch',
        seen: true,
    },
    {
        id: 'leon',
        caption: 'Nineties classic',
        previewSrc: '/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_76a5ee6cfe50402fa0231a327022bcce/content',
        title: 'Léon: The Professional',
        text: 'A hitman, a girl and a house plant',
        actionLabel: 'Watch',
        seen: true,
    },
];

/* A modal <dialog> lives in the browser's top layer: it covers Sticky chrome whatever its z-index
   and keeps the page behind it inert. The dialog box itself is empty, the fixed panel fills the screen. */
const StoryViewer = ({ story, index, total, ariaLabel, labels, onPrevious, onNext, onClose, onAction, onExit }: StoryViewerProps) => {
    const titleId = useId();
    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const panelRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        const root = document.documentElement;
        const wasLocked = root.classList.contains('overflow-hidden');
        if (dialog && !dialog.open) dialog.showModal();
        panelRef.current?.focus();
        root.classList.add('overflow-hidden');
        return () => {
            dialog?.close();
            if (!wasLocked) root.classList.remove('overflow-hidden');
            onExit();
        };
        // The viewer is mounted once per opening; onExit only reads a ref.
    }, []);

    useEffect(() => {
        const dialog = dialogRef.current;
        const handleKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
            }
            if (event.key === 'ArrowRight') onNext();
            if (event.key === 'ArrowLeft') onPrevious();
        };
        const handleCancel = (event: Event) => {
            event.preventDefault();
            onClose();
        };
        document.addEventListener('keydown', handleKey);
        dialog?.addEventListener('cancel', handleCancel);
        return () => {
            document.removeEventListener('keydown', handleKey);
            dialog?.removeEventListener('cancel', handleCancel);
        };
    });

    return (
        <dialog ref={dialogRef} aria-labelledby={titleId} className="border-0 bg-transparent p-0 font-sans">
            <div ref={panelRef} tabIndex={-1} className="fixed inset-0 overflow-hidden bg-surface-base-page outline-none">
                <div className="absolute inset-0">
                    <img key={story.id} className="block size-full object-cover" src={story.imageSrc} alt="" />
                </div>

                <div className="absolute inset-x-0 top-0 pt-status-bar">
                    <div className="flex items-center gap-3 px-4 pt-3">
                        <div
                            role="progressbar"
                            aria-label={ariaLabel}
                            aria-valuemin={1}
                            aria-valuemax={total}
                            aria-valuenow={index + 1}
                            aria-valuetext={`${index + 1} / ${total}`}
                            className="flex min-w-0 flex-auto items-center gap-1 rounded-full bg-surface-base-page p-1.5"
                        >
                            {Array.from({ length: total }, (_, segment) => (
                                <span key={segment} className={`h-1 flex-auto rounded-full ${SEGMENT_CLASS[segment <= index ? 'passed' : 'ahead']}`} />
                            ))}
                        </div>
                        <div className="relative z-3 flex-none">
                            <Button
                                style="secondaryBlur"
                                size={48}
                                rounding="pill"
                                iconMode="onlyIcon"
                                icon={<SymbolIcon name="close" size={20} />}
                                ariaLabel={labels.close}
                                onClick={onClose}
                            />
                        </div>
                    </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 px-4 pb-8">
                    <div className="flex flex-col gap-4 rounded-lg bg-surface-base-plate p-4">
                        <div aria-live="polite" className="flex flex-col gap-1">
                            <h2 id={titleId} className="line-clamp-2 text-subtitle font-medium text-text-base-primary">
                                {story.title}
                            </h2>
                            <p className="line-clamp-2 text-callout font-regular text-text-base-secondary">{story.text}</p>
                        </div>
                        {story.actionLabel && (
                            <div className="relative z-3">
                                <Button style="primary" size={48} fullWidth label={story.actionLabel} href={story.actionHref} onClick={onAction} />
                            </div>
                        )}
                    </div>
                </div>

                {/* The tap zones lie over the artwork and the text; only the z-3 buttons rise above them. */}
                <div className="absolute inset-0 flex">
                    <button type="button" className={TAP_ZONE} aria-label={labels.previous} aria-disabled={index === 0} onClick={onPrevious} />
                    <button type="button" className={TAP_ZONE} aria-label={index === total - 1 ? labels.finish : labels.next} onClick={onNext} />
                </div>
            </div>
        </dialog>
    );
};

/**
 * Section. An edge-to-edge sideways row of small story previews that open in a full-screen story viewer; not a poster shelf, not a promo carousel and not the shorts feed.
 * The viewer belongs to this section and covers pinned chrome; do not add a second overlay. Do not confuse it with PosterShelf, PromoSlider or ShortsFeed. An empty list draws nothing.
 * Copy one of these:
 * - New and seen — <CandidateStoriesRail />.
 * - One new story — <CandidateStoriesRail stories={[ {id: 'dune-part-two', caption: 'Return to Arrakis', previewSrc: '/api/v0/assets/by-global-id/gid_asset_bab881d9b04347c98a3464bf73c75a8a/content', imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content', title: 'Dune: Part Two', text: 'Paul Atreides joins the Fremen', actionLabel: 'Watch', actionHref: '#',}, ]} />.
 * - Seen · no action — <CandidateStoriesRail stories={[ {id: 'poor-things', caption: 'Meet Bella Baxter', previewSrc: '/api/v0/assets/by-global-id/gid_asset_81c588dbcdd943f188dd70649688a475/content', imageSrc: '/api/v0/assets/by-global-id/gid_asset_5bf2553c56e24cc4bbda541d405524b8/content', title: 'Poor Things', text: 'Emma Stone sees the world for the first time', seen: true,}, ]} /> (seen true; no actionLabel).
 * @labels ivi, section, candidate
 */
const CandidateStoriesRail = ({
    stories = defaultStories,
    onStorySeen,
    onActionClick,
    ariaLabel = 'Stories',
    labels,
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'None',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateStoriesRailProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [openedIds, setOpenedIds] = useState<string[]>([]);
    const triggerRef = useRef<HTMLButtonElement | null>(null);

    if (stories.length === 0) return null;

    const text: StoriesRailLabels = { ...defaultLabels, ...labels };
    const isSeen = (story: Story) => Boolean(story.seen) || openedIds.includes(story.id);
    const openStory = openIndex === null ? undefined : stories[openIndex];

    const showStory = (index: number) => {
        const story = stories[index];
        if (!story) return;
        setOpenIndex(index);
        if (!isSeen(story)) {
            setOpenedIds((ids) => [...ids, story.id]);
            onStorySeen?.(story.id);
        }
    };

    const closeViewer = () => setOpenIndex(null);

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
            <ul aria-label={ariaLabel} className="flex gap-3 overflow-x-auto overflow-y-hidden scrollbar-none px-4 py-0.5 font-sans">
                {stories.map((story, index) => {
                    const state: StoryState = isSeen(story) ? 'seen' : 'unseen';
                    return (
                        <li key={story.id} className="w-18 shrink-0">
                            <button
                                type="button"
                                aria-label={`${story.caption}, ${text[state]}`}
                                aria-haspopup="dialog"
                                className="flex w-full cursor-pointer flex-col gap-1.5 rounded-lg border-0 bg-transparent p-0 text-left tap-highlight-transparent transition-transform active:scale-95 active:bg-surface-base-plate"
                                onClick={(event) => {
                                    triggerRef.current = event.currentTarget;
                                    showStory(index);
                                }}
                            >
                                <span className={`block h-20 w-full rounded-lg border-2 p-0.5 ${OUTLINE_CLASS[state]}`}>
                                    <img
                                        className="block size-full rounded-md object-cover"
                                        src={story.previewSrc}
                                        alt=""
                                        loading={index < 5 ? 'eager' : 'lazy'}
                                    />
                                </span>
                                <span className={`line-clamp-2 text-footnote font-medium ${CAPTION_CLASS[state]}`}>{story.caption}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>

            {openStory && openIndex !== null && (
                <StoryViewer
                    story={openStory}
                    index={openIndex}
                    total={stories.length}
                    ariaLabel={ariaLabel}
                    labels={text}
                    onPrevious={() => showStory(openIndex - 1)}
                    onNext={() => (openIndex >= stories.length - 1 ? closeViewer() : showStory(openIndex + 1))}
                    onClose={closeViewer}
                    onAction={() => {
                        onActionClick?.(openStory.id);
                        // A link must stay mounted for the browser to follow it.
                        if (!openStory.actionHref) closeViewer();
                    }}
                    onExit={() => triggerRef.current?.focus({ preventScroll: true })}
                />
            )}
        </Section>
    );
};

export const candidateStoriesRailMeta = {
    stories: { label: 'Stories' },
    onStorySeen: { hidden: true },
    onActionClick: { hidden: true },
    ariaLabel: { hidden: true },
    labels: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateStoriesRailProps>;

export const candidateStoriesRailVariants = [
    {
        name: 'New and seen',
        element: <CandidateStoriesRail />,
    },
    {
        name: 'One new story',
        element: (
            <CandidateStoriesRail
                stories={[
                    {
                        id: 'dune-part-two',
                        caption: 'Return to Arrakis',
                        previewSrc: '/api/v0/assets/by-global-id/gid_asset_bab881d9b04347c98a3464bf73c75a8a/content',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
                        title: 'Dune: Part Two',
                        text: 'Paul Atreides joins the Fremen',
                        actionLabel: 'Watch',
                        actionHref: '#',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Seen · no action',
        element: (
            <CandidateStoriesRail
                stories={[
                    {
                        id: 'poor-things',
                        caption: 'Meet Bella Baxter',
                        previewSrc: '/api/v0/assets/by-global-id/gid_asset_81c588dbcdd943f188dd70649688a475/content',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5bf2553c56e24cc4bbda541d405524b8/content',
                        title: 'Poor Things',
                        text: 'Emma Stone sees the world for the first time',
                        seen: true,
                    },
                    {
                        id: 'severance',
                        caption: 'A day at Lumon',
                        previewSrc: '/api/v0/assets/by-global-id/gid_asset_4b3efec047df45e5bc4b7970011fb3fb/content',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_cc6a4acebe834eec8aaa2a27e8ab33cc/content',
                        title: 'Severance',
                        text: 'Work and home never meet',
                        seen: true,
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_HEADING = 'px-4 font-sans text-callout font-medium text-text-base-secondary';

const Preview = () => (
    <div className="flex flex-col gap-3 bg-surface-base-page py-6">
        <span className={PREVIEW_HEADING}>New and seen, tap a story to open the viewer</span>
        <CandidateStoriesRail />
        <span className={PREVIEW_HEADING}>All new</span>
        <CandidateStoriesRail stories={defaultStories.map((story) => ({ ...story, seen: false }))} />
        <span className={PREVIEW_HEADING}>All seen</span>
        <CandidateStoriesRail stories={defaultStories.map((story) => ({ ...story, seen: true }))} />
    </div>
);

export { CandidateStoriesRail };
export { Preview as CandidateStoriesRailPreview };
