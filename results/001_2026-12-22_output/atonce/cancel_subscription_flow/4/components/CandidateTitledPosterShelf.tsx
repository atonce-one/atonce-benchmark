import { useId, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import type { TextBadgeVariant } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, ImagePath, Multiline, PropMeta, Range, Text } from '@ds/components/types';

type AgeValue = '0+' | '6+' | '12+' | '16+' | '18+';

type TitledPoster = {
    imageSrc: ImagePath;
    alt?: Text;
    title: Text;
    subtitle?: Text;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
    ageValue?: AgeValue;
    onClick?: () => void;
};

type CandidateTitledPosterShelfProps = {
    title?: Text;
    subtitle?: Multiline;
    posters?: TitledPoster[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
};

const defaultPosters: TitledPoster[] = [
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
        alt: 'Project Hail Mary poster',
        title: 'Project Hail Mary',
        subtitle: '5 June',
        textBadgeText: 'Premiere',
        ageValue: '12+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
        alt: 'The Super Mario Galaxy Movie poster',
        title: 'The Super Mario Galaxy Movie',
        subtitle: '9 June',
        ageValue: '6+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_9c53a8b5392e4350b7b3d7f47fc587ca/content',
        alt: 'Michael poster',
        title: 'Michael',
        subtitle: '14 June',
        ageValue: '16+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_07f69baa87614d038c648594c04c3431/content',
        alt: 'Remarkably Bright Creatures poster',
        title: 'Remarkably Bright Creatures',
        subtitle: '20 June',
        ageValue: '12+',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_f98957f789cf4e90bc83c2e53f6bc00c/content',
        alt: 'Swapped poster',
        title: 'Swapped',
        subtitle: '27 June',
        ageValue: '6+',
    },
];

// Two whole posters and a cut-off third on every iPhone width; the same width as the subscription PosterShelf.
const POSTER_WIDTH = 143;

// The vertical padding leaves room for the focus ring, which the scroller would otherwise clip.
const ROW =
    'scrollbar-none -my-1 flex w-full items-stretch gap-2 overflow-x-auto py-1 *:shrink-0 *:first:ml-4 *:last:mr-4';

const CARD = 'flex w-fit flex-col justify-start gap-2 font-sans';

const PRESSABLE =
    'cursor-pointer rounded-lg border-0 bg-transparent p-0 text-left tap-highlight-transparent active:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary';

const PosterCard = ({ poster }: { poster: TitledPoster }) => {
    const content = (
        <>
            <PosterApp
                imageSrc={poster.imageSrc}
                alt={poster.alt ?? ''}
                width={POSTER_WIDTH}
                showTextBadge={Boolean(poster.textBadgeText)}
                textBadgeText={poster.textBadgeText}
                textBadgeVariant={poster.textBadgeVariant ?? 'brand'}
                showSubscriptionBadge={false}
                showAgeBadge={Boolean(poster.ageValue)}
                ageBadgeValue={poster.ageValue}
            />
            {/* Zero own width plus a full minimum: the text never makes the card wider than its poster. */}
            <span className="flex w-0 min-w-full flex-col gap-0.5">
                <span className="line-clamp-2 break-words text-body font-medium text-text-base-primary">{poster.title}</span>
                {poster.subtitle && (
                    <span className="truncate text-caption font-regular text-text-base-secondary">{poster.subtitle}</span>
                )}
            </span>
        </>
    );

    if (poster.onClick)
        return (
            <button type="button" className={`${CARD} ${PRESSABLE}`} onClick={poster.onClick}>
                {content}
            </button>
        );

    return <div className={CARD}>{content}</div>;
};

/**
 * Section. A titled sideways shelf of vertical posters with a title and one secondary line under each; not a shelf of bare artwork.
 * The heading has no arrow, because the shelf leads nowhere. For posters without text, or a shelf that opens a list, take PosterShelf.
 * Posters are static; one becomes a button only when it gets onClick. An empty list renders nothing.
 * Copy one of these:
 * - Premieres — <CandidateTitledPosterShelf />.
 * - Personal picks — <CandidateTitledPosterShelf title="Picked for you" subtitle="Based on what you watch and rate" posters={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', alt: 'Interstellar poster', title: 'Interstellar', subtitle: '98% match', ageValue: '12+'}, {imageSrc: '/api/v0/assets/by-global-id/gid_asset_c310f7f9fa364a27add3cc02e39fd6d2/content', alt: 'Whiplash poster', title: 'Whiplash', subtitle: '96% match', ageValue: '16+'}, ]} /> (five or more posters).
 * - Without supporting line — <CandidateTitledPosterShelf title="Premieres this month" subtitle="" />.
 * @labels ivi, section, candidate
 */
const CandidateTitledPosterShelf = ({
    title = 'Premieres this month',
    subtitle = 'Included in your subscription',
    posters = defaultPosters,
    spacingTop = 0,
    spacingBottom = 8,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Medium',
    className,
}: CandidateTitledPosterShelfProps) => {
    const headingId = useId();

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
            ariaLabelledBy={title ? headingId : undefined}
        >
            {title && (
                <div id={headingId}>
                    <BlockHeader
                        header={title}
                        size="section"
                        composition={subtitle ? 'subheader' : 'plain'}
                        subheader={subtitle || undefined}
                        arrowMode="none"
                        fullWidth
                    />
                </div>
            )}
            <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                <div className={ROW} role="list">
                    {posters.map((poster, index) => (
                        <div key={index} className="flex" role="listitem">
                            <PosterCard poster={poster} />
                        </div>
                    ))}
                </div>
            </Section>
        </Section>
    );
};

export const candidateTitledPosterShelfMeta = {
    title: { hideable: true },
    subtitle: { hideable: true, label: 'Supporting line' },
    posters: { label: 'Posters' },
    className: { hidden: true },
} satisfies PropMeta<CandidateTitledPosterShelfProps>;

export const candidateTitledPosterShelfVariants = [
    {
        name: 'Premieres',
        element: <CandidateTitledPosterShelf title="Premieres this month" subtitle="Included in your subscription" />,
    },
    {
        name: 'Personal picks',
        element: (
            <CandidateTitledPosterShelf
                title="Picked for you"
                subtitle="Based on what you watch and rate"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                        alt: 'Interstellar poster',
                        title: 'Interstellar',
                        subtitle: '98% match',
                        ageValue: '12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c310f7f9fa364a27add3cc02e39fd6d2/content',
                        alt: 'Whiplash poster',
                        title: 'Whiplash',
                        subtitle: '96% match',
                        ageValue: '16+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_bf67a249c2244930b454266537f49253/content',
                        alt: 'Parasite poster',
                        title: 'Parasite',
                        subtitle: '94% match',
                        ageValue: '18+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_e2c072fe32ba4a1c8d104c90aed539c1/content',
                        alt: 'Miracle in Cell No. 7 poster',
                        title: 'Miracle in Cell No. 7',
                        subtitle: '91% match',
                        ageValue: '16+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5c59a42e9639450ab96dd32b1d2c05d0/content',
                        alt: 'The Legend of Hei poster',
                        title: 'The Legend of Hei',
                        subtitle: '89% match',
                        ageValue: '6+',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Long titles',
        element: (
            <CandidateTitledPosterShelf
                title="Coming soon"
                subtitle=""
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_23b8bfac1e9248478c3d69c946cb8f39/content',
                        alt: 'Chainsaw Man – The Movie: Reze Arc poster',
                        title: 'Chainsaw Man – The Movie: Reze Arc, Extended Edition',
                        subtitle: '3 June, in the original language',
                        textBadgeText: 'New',
                        ageValue: '18+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_3447abff801042e9906aa2a9fada643a/content',
                        alt: 'The Punisher: One Last Kill poster',
                        title: 'The Punisher: One Last Kill',
                        subtitle: '11 June',
                        ageValue: '18+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_fd96943f60c94b93879c7d7b2a78abf6/content',
                        alt: 'Protector poster',
                        title: 'Protector',
                        subtitle: '16 June',
                        ageValue: '16+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_acaa4243f4254d4dae731b2ec70f9e66/content',
                        alt: 'Voicemails for Isabelle poster',
                        title: 'Voicemails for Isabelle',
                        subtitle: '22 June',
                        ageValue: '12+',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_f98957f789cf4e90bc83c2e53f6bc00c/content',
                        alt: 'Swapped poster',
                        title: 'Swapped',
                        subtitle: '27 June',
                        ageValue: '6+',
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewLabel = ({ text }: { text: Text }) => (
    <span className="px-4 text-callout font-medium text-text-base-tertiary">{text}</span>
);

const Preview = () => {
    const [opened, setOpened] = useState('');

    return (
        <div className="flex flex-col gap-3 bg-surface-base-page py-6 font-sans">
            <PreviewLabel text="Premieres" />
            <CandidateTitledPosterShelf />
            <PreviewLabel text="Personal picks" />
            {candidateTitledPosterShelfVariants[1].element}
            <PreviewLabel text="Long titles, no supporting line" />
            {candidateTitledPosterShelfVariants[2].element}
            <PreviewLabel text={opened ? `Pressable: ${opened}` : 'Pressable'} />
            <CandidateTitledPosterShelf
                posters={defaultPosters.map((poster) => ({ ...poster, onClick: () => setOpened(poster.title) }))}
            />
            <PreviewLabel text="Empty list: nothing is rendered" />
            <CandidateTitledPosterShelf posters={[]} />
        </div>
    );
};

export { CandidateTitledPosterShelf };
export { Preview as CandidateTitledPosterShelfPreview };
