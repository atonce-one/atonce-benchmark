import { useId, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type PremiereShelfSidePadding = 'Default' | 'None' | 'Escape';
type PremiereShelfBackground = 'Transparent' | 'Primary' | 'Secondary';
type PremiereShelfGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type Premiere = {
    imageSrc: ImagePath;
    releaseDate: Text;
    title: Text;
    metaText?: Text;
    onClick?: () => void;
};

type CandidatePremiereShelfProps = {
    title?: Text;
    subtitle?: Multiline;
    premieres?: Premiere[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: PremiereShelfSidePadding;
    background?: PremiereShelfBackground;
    backgroundColor?: Color;
    gap?: PremiereShelfGap;
    className?: Text;
    ariaLabelledBy?: Text;
};

const POSTER_WIDTH = 143;

const ROW_CLASS =
    'm-0 flex w-full list-none items-start gap-2 overflow-x-auto p-0 scrollbar-none *:shrink-0 *:first:ml-4 *:last:mr-4';

const CARD_CLASS = 'flex w-min flex-col gap-2 text-left font-sans';

const CARD_BUTTON_CLASS =
    'cursor-pointer rounded-md border-0 bg-transparent p-0 tap-highlight-transparent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text-base-primary';

const DEFAULT_PREMIERES: Premiere[] = [
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
        releaseDate: '6\u00a0November',
        title: 'Project Hail Mary',
        metaText: 'Sci-fi, 12+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
        releaseDate: '11\u00a0November',
        title: 'The Super Mario Galaxy Movie',
        metaText: 'Animation, 6+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_9c53a8b5392e4350b7b3d7f47fc587ca/content',
        releaseDate: '14\u00a0November',
        title: 'Michael',
        metaText: 'Biopic, 16+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_07f69baa87614d038c648594c04c3431/content',
        releaseDate: '20\u00a0November',
        title: 'Remarkably Bright Creatures',
        metaText: 'Drama, 12+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3447abff801042e9906aa2a9fada643a/content',
        releaseDate: '25\u00a0November',
        title: 'The Punisher: One Last Kill',
        metaText: 'Action, 18+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_f98957f789cf4e90bc83c2e53f6bc00c/content',
        releaseDate: '28\u00a0November',
        title: 'Swapped',
        metaText: 'Animation, 6+',
    },
];

const PremiereCard = ({ imageSrc, releaseDate, title, metaText, onClick }: Premiere) => {
    const content = (
        <>
            <PosterApp
                imageSrc={imageSrc}
                alt={title}
                width={POSTER_WIDTH}
                textBadgeText={releaseDate}
                textBadgeVariant="brand"
                className="bg-surface-base-weak-plate"
            />
            <span className="flex w-0 min-w-full flex-col gap-0.5">
                <span className="line-clamp-2 text-callout font-medium text-text-base-primary">{title}</span>
                {metaText && <span className="truncate text-caption text-text-base-secondary">{metaText}</span>}
            </span>
        </>
    );

    if (!onClick) return <div className={CARD_CLASS}>{content}</div>;

    return (
        <button
            type="button"
            className={`${CARD_CLASS} ${CARD_BUTTON_CLASS}`}
            aria-label={[title, releaseDate, metaText].filter(Boolean).join(', ')}
            onClick={onClick}
        >
            {content}
        </button>
    );
};

/**
 * Section. A titled edge-to-edge shelf of upcoming premieres: poster with a release-date badge, title and one metadata line; not a watchlist or top-10 shelf.
 * The card inside is PosterApp with text under it. The heading has no arrow; a card is a button only when its item has onClick. For posters without dates and titles take PosterShelf.
 * Copy one of these:
 * - Premieres this month — <CandidatePremiereShelf title="Premieres this month" />.
 * - With subtitle — <CandidatePremiereShelf title="Premieres you’ll miss" subtitle="Included in your subscription" />.
 * - Own premieres — <CandidatePremiereShelf title="Coming soon" premieres={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content', releaseDate: '6 November', title: 'Project Hail Mary', metaText: 'Sci-fi, 12+'}, ]} />.
 * @labels ivi, section, candidate
 */
const CandidatePremiereShelf = ({
    title = 'Premieres this month',
    subtitle,
    premieres = DEFAULT_PREMIERES,
    spacingTop = 0,
    spacingBottom = 8,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Small',
    className,
    ariaLabelledBy,
}: CandidatePremiereShelfProps) => {
    const headingId = useId();

    if (premieres.length === 0) return null;

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? headingId}
        >
            <div id={headingId}>
                <BlockHeader
                    header={title}
                    subheader={subtitle}
                    size="section"
                    composition={subtitle ? 'subheader' : 'plain'}
                    arrowMode="none"
                    fullWidth
                />
            </div>
            <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                <ul className={ROW_CLASS}>
                    {premieres.map((premiere, index) => (
                        <li key={index}>
                            <PremiereCard {...premiere} />
                        </li>
                    ))}
                </ul>
            </Section>
        </Section>
    );
};

export const candidatePremiereShelfMeta = {
    subtitle: { hideable: true },
    premieres: { label: 'Premieres' },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidatePremiereShelfProps>;

export const candidatePremiereShelfVariants = [
    { name: 'Premieres this month', element: <CandidatePremiereShelf title="Premieres this month" /> },
    {
        name: 'With subtitle',
        element: <CandidatePremiereShelf title="Premieres you’ll miss" subtitle="Included in your subscription" />,
    },
    {
        name: 'Short row',
        element: (
            <CandidatePremiereShelf
                title="Coming this week"
                premieres={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_fd96943f60c94b93879c7d7b2a78abf6/content',
                        releaseDate: '4\u00a0November',
                        title: 'Protector',
                        metaText: 'Action, 16+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_19f7deb33acd4b8284c813b712677820/content',
                        releaseDate: '7\u00a0November',
                        title: 'I Swear',
                        metaText: 'Drama, 16+',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Long titles',
        element: (
            <CandidatePremiereShelf
                title="More premieres"
                premieres={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_23b8bfac1e9248478c3d69c946cb8f39/content',
                        releaseDate: '13\u00a0November',
                        title: 'Chainsaw Man — The Movie: Reze Arc, Extended Edition',
                        metaText: 'Anime, 18+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content',
                        releaseDate: '19\u00a0November',
                        title: 'Spider-Man: Across the Spider-Verse, Extended Edition',
                        metaText: 'Animation, superheroes, adventure, 12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_acaa4243f4254d4dae731b2ec70f9e66/content',
                        releaseDate: '27\u00a0November',
                        title: 'Voicemails for Isabelle',
                        metaText: 'Romance, 12+',
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewLabel = ({ text }: { text: string }) => (
    <span className="block px-4 pb-3 text-caption text-text-base-tertiary">{text}</span>
);

const Preview = () => {
    const [message, setMessage] = useState('Tap a premiere');
    return (
        <div className="bg-surface-base-page py-4 font-sans">
            <PreviewLabel text="Default" />
            <CandidatePremiereShelf />
            <PreviewLabel text="With subtitle" />
            <CandidatePremiereShelf title="Premieres you’ll miss" subtitle="Included in your subscription" />
            <PreviewLabel text="Short row" />
            <CandidatePremiereShelf title="Coming this week" premieres={DEFAULT_PREMIERES.slice(0, 2)} />
            <PreviewLabel text="Long titles" />
            <CandidatePremiereShelf
                title="More premieres"
                premieres={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_23b8bfac1e9248478c3d69c946cb8f39/content',
                        releaseDate: '13\u00a0November',
                        title: 'Chainsaw Man — The Movie: Reze Arc, Extended Edition',
                        metaText: 'Anime, 18+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_206c91afe07c4cd7b4ed239401988476/content',
                        releaseDate: '19\u00a0November',
                        title: 'Spider-Man: Across the Spider-Verse, Extended Edition',
                        metaText: 'Animation, superheroes, adventure, 12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_acaa4243f4254d4dae731b2ec70f9e66/content',
                        releaseDate: '27\u00a0November',
                        title: 'Voicemails for Isabelle',
                        metaText: 'Romance, 12+',
                    },
                ]}
            />
            <PreviewLabel text="Interactive cards" />
            <CandidatePremiereShelf
                title="Coming soon"
                spacingBottom={2}
                premieres={DEFAULT_PREMIERES.map((premiere) => ({
                    ...premiere,
                    onClick: () => setMessage(`Opened: ${premiere.title}`),
                }))}
            />
            <span role="status" className="block px-4 text-caption text-text-base-secondary">
                {message}
            </span>
        </div>
    );
};

export { CandidatePremiereShelf };
export { Preview as CandidatePremiereShelfPreview };
