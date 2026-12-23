import { useId } from 'react';
import type { TextBadgeVariant } from '@ds/components/TextBadge';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type RecommendationFilm = {
    imageSrc: ImagePath;
    title: Text;
    subtitle?: Text;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
    ariaLabel?: Text;
    onClick?: () => void;
};

type CandidateRecommendationGridProps = {
    header?: Text;
    films?: RecommendationFilm[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const recommendationGridDefaultFilms: RecommendationFilm[] = [
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content',
        title: 'The Wild Robot',
        subtitle: '2024, Animation',
        textBadgeText: 'New',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
        title: 'The Super Mario Galaxy Movie',
        subtitle: '2026, Animation',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
        title: 'Cinema Paradiso',
        subtitle: '1988, Drama',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content',
        title: 'Oldboy',
        subtitle: '2003, Thriller',
    },
];

const CARD = [
    'flex w-full min-w-0 cursor-pointer flex-col gap-2 rounded-lg text-left font-sans',
    'tap-highlight-transparent transition-opacity active:opacity-80 motion-reduce:transition-none',
    'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-text-base-primary',
].join(' ');

const getFilmLabel = ({ ariaLabel, title, subtitle, textBadgeText }: RecommendationFilm) =>
    ariaLabel ?? [title, subtitle, textBadgeText].filter(Boolean).join(', ');

/**
 * Section. A two-column grid of recommended films: vertical poster, title and one metadata line per card, with an optional heading; not a sideways shelf and not a poster-only grid.
 * Without header it continues the same list after another block. Do not confuse it with SimilarContent (three columns, no text) or with PosterShelf (scrolls sideways).
 * Copy one of these:
 * - First row with heading — <CandidateRecommendationGrid header="Recommended for you" films={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content', title: 'The Wild Robot', subtitle: '2024, Animation', textBadgeText: 'New'}, {imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content', title: 'The Super Mario Galaxy Movie', subtitle: '2026, Animation'}, ]} />.
 * - Continuation without heading — <CandidateRecommendationGrid films={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content', title: 'Cinema Paradiso', subtitle: '1988, Drama'}, {imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content', title: 'Oldboy', subtitle: '2003, Thriller'}, ]} />.
 * - Empty, draws nothing — <CandidateRecommendationGrid films={[]} />.
 * @labels ivi, section, candidate
 */
const CandidateRecommendationGrid = ({
    header,
    films = recommendationGridDefaultFilms,
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Small',
    className,
    ariaLabelledBy,
}: CandidateRecommendationGridProps) => {
    const headerId = useId();

    if (films.length === 0) return null;

    return (
        <Section
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            background={background}
            backgroundColor={backgroundColor}
            gap={gap}
            className={className}
            ariaLabelledBy={ariaLabelledBy ?? (header ? headerId : undefined)}
        >
            {header && (
                <div id={headerId}>
                    <BlockHeader header={header} size="body-large-medium" composition="plain" arrowMode="none" />
                </div>
            )}
            <ul className="grid grid-cols-2 gap-4">
                {films.map((film, index) => (
                    <li key={index} className="min-w-0">
                        <button type="button" className={CARD} aria-label={getFilmLabel(film)} onClick={film.onClick}>
                            <div className="relative aspect-152/232 w-full *:size-full">
                                <PosterApp
                                    imageSrc={film.imageSrc}
                                    alt=""
                                    showTextBadge={Boolean(film.textBadgeText)}
                                    textBadgeText={film.textBadgeText}
                                    textBadgeVariant={film.textBadgeVariant ?? 'brand'}
                                />
                            </div>
                            <div className="flex w-full min-w-0 flex-col gap-0.5">
                                <span className="line-clamp-2 text-body font-medium text-text-base-primary-strong">{film.title}</span>
                                {film.subtitle && (
                                    <span className="truncate text-caption font-regular text-text-base-tertiary">{film.subtitle}</span>
                                )}
                            </div>
                        </button>
                    </li>
                ))}
            </ul>
        </Section>
    );
};

export const candidateRecommendationGridMeta = {
    header: { hideable: true },
    films: { label: 'Films' },
    backgroundColor: { hideable: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateRecommendationGridProps>;

export const candidateRecommendationGridVariants = [
    {
        name: 'First row with heading',
        element: (
            <CandidateRecommendationGrid
                header="Recommended for you"
                films={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d6395cbc7e9c4bd79ee612d85a4b06b7/content',
                        title: 'The Wild Robot',
                        subtitle: '2024, Animation',
                        textBadgeText: 'New',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                        title: 'The Super Mario Galaxy Movie',
                        subtitle: '2026, Animation',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Continuation without heading',
        element: (
            <CandidateRecommendationGrid
                films={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
                        title: 'Cinema Paradiso',
                        subtitle: '1988, Drama',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content',
                        title: 'Oldboy',
                        subtitle: '2003, Thriller',
                        textBadgeText: '4K',
                        textBadgeVariant: 'info',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d5511cb70a514bce841303b2227b176c/content',
                        title: 'A Silent Voice: The Movie',
                        subtitle: '2016, Anime',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content',
                        title: 'Sunset Boulevard',
                        subtitle: '1950, Film noir',
                    },
                ]}
            />
        ),
    },
    { name: 'Empty, draws nothing', element: <CandidateRecommendationGrid films={[]} /> },
] satisfies ComponentVariants;

const PREVIEW_LABEL = 'px-4 pb-3 text-callout font-medium text-text-base-tertiary';

const Preview = () => (
    <div className="bg-surface-base-page py-6 font-sans">
        <div className={PREVIEW_LABEL}>With heading</div>
        <CandidateRecommendationGrid header="Recommended for you" films={recommendationGridDefaultFilms.slice(0, 2)} />
        <div className={PREVIEW_LABEL}>Continuation, no heading</div>
        <CandidateRecommendationGrid
            films={[
                {
                    imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
                    title: 'Cinema Paradiso',
                    subtitle: '1988, Drama',
                },
                {
                    imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content',
                    title: 'Oldboy',
                    subtitle: '2003, Thriller',
                    textBadgeText: '4K',
                    textBadgeVariant: 'info',
                },
                {
                    imageSrc: '/api/v0/assets/by-global-id/gid_asset_d5511cb70a514bce841303b2227b176c/content',
                    title: 'A Silent Voice: The Movie',
                    subtitle: '2016, Anime',
                },
            ]}
        />
        <div className={PREVIEW_LABEL}>Empty list draws nothing</div>
        <CandidateRecommendationGrid header="Recommended for you" films={[]} />
    </div>
);

export { CandidateRecommendationGrid };
export { Preview as CandidateRecommendationGridPreview };
