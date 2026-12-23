import { useId, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import type { TextBadgeVariant } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type CaptionedPoster = {
    imageSrc: ImagePath;
    title: Text;
    caption: Text;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
    onClick?: () => void;
};

type CandidateCaptionedPosterShelfProps = {
    header?: Text;
    subheader?: Text;
    posters?: CaptionedPoster[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const captionedPosterShelfDefaultPosters: CaptionedPoster[] = [
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
        title: 'Project Hail Mary',
        caption: '12\u00a0March',
        textBadgeText: 'Premiere',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
        title: 'The Super Mario Galaxy Movie',
        caption: '18\u00a0March',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
        title: 'Dune: Part Two',
        caption: '24\u00a0March',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
        title: 'Oppenheimer',
        caption: '29\u00a0March',
    },
];

const CAROUSEL =
    'flex w-full list-none items-start gap-2 overflow-x-auto scrollbar-none *:shrink-0 *:first:ml-4 *:last:mr-4';
const CARD = 'flex w-full min-w-0 flex-col gap-2 text-left font-sans';
const CARD_PRESSABLE =
    'cursor-pointer rounded-md border-0 bg-transparent p-0 tap-highlight-transparent active:opacity-80 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text-base-primary';

const PosterCard = ({ imageSrc, title, caption, textBadgeText, textBadgeVariant = 'brand', onClick }: CaptionedPoster) => {
    const content = (
        <>
            <PosterApp
                imageSrc={imageSrc}
                alt=""
                width={152}
                showTextBadge={Boolean(textBadgeText)}
                textBadgeText={textBadgeText}
                textBadgeVariant={textBadgeVariant}
                showSubscriptionBadge={false}
                showAgeBadge={false}
            />
            <span className="flex w-full min-w-0 flex-col">
                <span className="line-clamp-2 text-body font-medium text-text-base-primary">{title}</span>
                <span className="truncate text-caption font-regular text-text-base-secondary">{caption}</span>
            </span>
        </>
    );

    if (onClick)
        return (
            <button type="button" className={`${CARD} ${CARD_PRESSABLE}`} onClick={onClick}>
                {content}
            </button>
        );

    return <div className={CARD}>{content}</div>;
};

/**
 * Section. A titled edge-to-edge shelf of vertical posters with a visible title and one caption line under each; not a shelf of bare artwork.
 * Use it when a release date, a genre or a recommendation reason must be readable. For posters without text, top-10 or audio take PosterShelf.
 * Posters are informational; a poster becomes a button only when it has its own onClick.
 * Copy one of these:
 * - Premieres with dates — <CandidateCaptionedPosterShelf header="Premieres this month" posters={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content', title: 'Project Hail Mary', caption: '12 March', textBadgeText: 'Premiere'}, ]} />.
 * - Recommendations — <CandidateCaptionedPosterShelf header="Picked for you" subheader="Based on what you watch" posters={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content', title: 'Oppenheimer', caption: 'You like biographies'}, ]} />.
 * @labels ivi, section, candidate
 */
const CandidateCaptionedPosterShelf = ({
    header = 'Premieres this month',
    subheader,
    posters = captionedPosterShelfDefaultPosters,
    spacingTop = 0,
    spacingBottom = 8,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Small',
    className,
    ariaLabelledBy,
}: CandidateCaptionedPosterShelfProps) => {
    const headerId = useId();
    if (posters.length === 0) return null;

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? headerId}
        >
            <div id={headerId}>
                <BlockHeader
                    header={header}
                    subheader={subheader}
                    size="title-medium-relaxed"
                    composition={subheader ? 'subheader' : 'plain'}
                    arrowMode="none"
                    fullWidth
                />
            </div>
            <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                <ul role="list" className={CAROUSEL}>
                    {posters.map((poster, index) => (
                        <li key={index} className="w-poster-slim">
                            <PosterCard {...poster} />
                        </li>
                    ))}
                </ul>
            </Section>
        </Section>
    );
};

export const candidateCaptionedPosterShelfMeta = {
    subheader: { hideable: true },
    posters: { label: 'Posters' },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateCaptionedPosterShelfProps>;

export const candidateCaptionedPosterShelfVariants = [
    {
        name: 'Premieres with dates',
        element: (
            <CandidateCaptionedPosterShelf
                header="Premieres this month"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        title: 'Project Hail Mary',
                        caption: '12\u00a0March',
                        textBadgeText: 'Premiere',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                        title: 'The Super Mario Galaxy Movie',
                        caption: '18\u00a0March',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
                        title: 'Dune: Part Two',
                        caption: '24\u00a0March',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Recommendations · subheader',
        element: (
            <CandidateCaptionedPosterShelf
                header="Picked for you"
                subheader="Based on what you watch"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                        title: 'Oppenheimer',
                        caption: 'You like biographies',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2c76f61fad224736b5a4d96b9c999fbf/content',
                        title: 'Spider-Man: Into the Spider-Verse',
                        caption: 'You like animation',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
                        title: 'Cinema Paradiso',
                        caption: 'You like classics',
                    },
                ]}
            />
        ),
    },
    {
        name: 'New titles · genres and badges',
        element: (
            <CandidateCaptionedPosterShelf
                header="New in your subscription"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
                        title: 'Dune: Part Two',
                        caption: 'Science fiction',
                        textBadgeText: 'New',
                        textBadgeVariant: 'success',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        title: 'Project Hail Mary',
                        caption: 'Adventure',
                        textBadgeText: 'New',
                        textBadgeVariant: 'success',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                        title: 'Oppenheimer',
                        caption: 'Biography',
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewLabel = ({ text }: { text: Text }) => (
    <span className="px-4 pb-3 font-sans text-callout font-medium text-text-base-tertiary">{text}</span>
);

const Preview = () => {
    const [opened, setOpened] = useState('');
    return (
        <div className="flex flex-col bg-surface-base-page">
            <PreviewLabel text="Informational · release dates" />
            <CandidateCaptionedPosterShelf />
            <PreviewLabel text="Subheader · recommendation reasons" />
            <CandidateCaptionedPosterShelf
                header="Picked for you"
                subheader="Based on what you watch"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                        title: 'Oppenheimer',
                        caption: 'You like biographies',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2c76f61fad224736b5a4d96b9c999fbf/content',
                        title: 'Spider-Man: Into the Spider-Verse',
                        caption: 'Because you watched The Super Mario Galaxy Movie',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
                        title: 'Cinema Paradiso',
                        caption: 'You like classics',
                    },
                ]}
            />
            <PreviewLabel text={opened ? `Pressable · opened ${opened}` : 'Pressable · tap a poster'} />
            <CandidateCaptionedPosterShelf
                header="New in your subscription"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bc00ea1647634fa79bccbabcbeaa11b6/content',
                        title: 'Dune: Part Two',
                        caption: 'Science fiction',
                        textBadgeText: 'New',
                        textBadgeVariant: 'success',
                        onClick: () => setOpened('Dune: Part Two'),
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        title: 'Project Hail Mary',
                        caption: 'Adventure',
                        onClick: () => setOpened('Project Hail Mary'),
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_182e4876147d4be189580fc0bfcb2a47/content',
                        title: 'Oppenheimer',
                        caption: 'Biography',
                        onClick: () => setOpened('Oppenheimer'),
                    },
                ]}
            />
        </div>
    );
};

export { CandidateCaptionedPosterShelf };
export { Preview as CandidateCaptionedPosterShelfPreview };
