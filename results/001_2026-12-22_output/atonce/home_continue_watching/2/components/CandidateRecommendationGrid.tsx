import { useId, useState } from 'react';
import { BlockHeader } from '@ds/components/BlockHeader';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import type { TextBadgeVariant } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type AgeValue = '0+' | '6+' | '12+' | '16+' | '18+';

type RecommendationFilm = {
    id?: Text;
    imageSrc: ImagePath;
    title: Text;
    metadata?: Text;
    ageBadgeValue?: AgeValue;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
};

type CandidateRecommendationGridProps = {
    header?: Text;
    films?: RecommendationFilm[];
    onFilmClick?: (film: RecommendationFilm) => void;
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
        id: 'interstellar',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
        title: 'Interstellar',
        metadata: '2014, sci-fi',
        ageBadgeValue: '12+',
    },
    {
        id: 'project-hail-mary',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
        title: 'Project Hail Mary',
        metadata: '2026, sci-fi',
        ageBadgeValue: '12+',
        textBadgeText: 'New',
        textBadgeVariant: 'success',
    },
    {
        id: 'cinema-paradiso',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
        title: 'Cinema Paradiso',
        metadata: '1988, drama',
    },
    {
        id: 'oldboy',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content',
        title: 'Oldboy',
        metadata: '2003, thriller',
        ageBadgeValue: '18+',
    },
];

const getFilmLabel = ({ title, metadata, textBadgeText, ageBadgeValue }: RecommendationFilm) =>
    [title, metadata, textBadgeText, ageBadgeValue].filter(Boolean).join(', ');

/**
 * Section. A vertical two-column grid of film snippets: poster, title and one metadata line, with an optional heading; not a sideways shelf and not a grid of bare posters.
 * Each snippet is one button that reports its film. Without header the grid continues the list above it, for example after an inserted shelf. Do not confuse it with PosterShelf or SimilarContent.
 * Copy one of these:
 * - First row — <CandidateRecommendationGrid header="Recommended for you" films={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', title: 'Interstellar', metadata: '2014, sci-fi', ageBadgeValue: '12+'}, {imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content', title: 'Project Hail Mary', metadata: '2026, sci-fi', textBadgeText: 'New', textBadgeVariant: 'success'}, ]} />.
 * - Continuation — <CandidateRecommendationGrid films={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content', title: 'Cinema Paradiso', metadata: '1988, drama'}, {imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content', title: 'Oldboy', metadata: '2003, thriller', ageBadgeValue: '18+'}, ]} />.
 * @labels ivi, section, candidate
 */
const CandidateRecommendationGrid = ({
    header,
    films = recommendationGridDefaultFilms,
    onFilmClick,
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
                    <BlockHeader header={header} size="body-large-medium-relaxed" composition="plain" arrowMode="none" />
                </div>
            )}
            <ul className="grid grid-cols-2 gap-x-2 gap-y-4">
                {films.map((film, index) => (
                    <li key={film.id ?? index} className="min-w-0">
                        <button
                            type="button"
                            aria-label={getFilmLabel(film)}
                            onClick={() => onFilmClick?.(film)}
                            className="flex w-full cursor-pointer flex-col gap-2 rounded-md text-left font-sans tap-highlight-transparent transition-opacity focus-visible:outline-2 focus-visible:outline-text-base-primary active:opacity-72"
                        >
                            <div className="w-full *:w-full *:min-w-0">
                                <PosterApp
                                    imageSrc={film.imageSrc}
                                    ageBadgeValue={film.ageBadgeValue}
                                    textBadgeText={film.textBadgeText}
                                    textBadgeVariant={film.textBadgeVariant}
                                />
                            </div>
                            <div className="w-full min-w-0">
                                <div className="truncate text-body font-medium text-text-base-primary">{film.title}</div>
                                {film.metadata && (
                                    <div className="truncate text-caption font-regular text-text-base-tertiary">{film.metadata}</div>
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
    onFilmClick: { hidden: true },
    backgroundColor: { hideable: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateRecommendationGridProps>;

export const candidateRecommendationGridVariants = [
    {
        name: 'First row · heading',
        element: (
            <CandidateRecommendationGrid
                header="Recommended for you"
                films={[
                    {
                        id: 'interstellar',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                        title: 'Interstellar',
                        metadata: '2014, sci-fi',
                        ageBadgeValue: '12+',
                    },
                    {
                        id: 'project-hail-mary',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
                        title: 'Project Hail Mary',
                        metadata: '2026, sci-fi',
                        ageBadgeValue: '12+',
                        textBadgeText: 'New',
                        textBadgeVariant: 'success',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Continuation · no heading',
        element: (
            <CandidateRecommendationGrid
                films={[
                    {
                        id: 'cinema-paradiso',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_52733d8dc7294d739315fcf6c912fa7b/content',
                        title: 'Cinema Paradiso',
                        metadata: '1988, drama',
                    },
                    {
                        id: 'oldboy',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_41a48446df7f43e2a68b00d75d570a72/content',
                        title: 'Oldboy',
                        metadata: '2003, thriller',
                        ageBadgeValue: '18+',
                    },
                    {
                        id: 'sunset-boulevard',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content',
                        title: 'Sunset Boulevard',
                        metadata: '1950, film noir',
                    },
                    {
                        id: 'radical',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b9d7291b7dec47349fa36fd4910030f7/content',
                        title: 'Radical',
                        metadata: '2023, drama',
                        textBadgeText: 'Hit',
                        textBadgeVariant: 'brand',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Long text · truncated',
        element: (
            <CandidateRecommendationGrid
                header="Anime films"
                films={[
                    {
                        id: 'violet-evergarden',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_f57077c478d74146b3dd30ebfd8d51f9/content',
                        title: 'Violet Evergarden: The Movie',
                        metadata: '2020, anime, drama, melodrama, fantasy',
                    },
                    {
                        id: 'perfect-blue',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_5eb9a322931d4fccaf4ef060eaa00c7b/content',
                        title: 'Perfect Blue',
                        metadata: '1998, anime',
                        ageBadgeValue: '18+',
                    },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PREVIEW_CONTINUATION: RecommendationFilm[] = [
    {
        id: 'violet-evergarden',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_f57077c478d74146b3dd30ebfd8d51f9/content',
        title: 'Violet Evergarden: The Movie',
        metadata: '2020, anime, drama, melodrama, fantasy',
    },
    {
        id: 'a-silent-voice',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d5511cb70a514bce841303b2227b176c/content',
        title: 'A Silent Voice',
        metadata: '2016, anime',
        ageBadgeValue: '16+',
    },
    {
        id: 'sunset-boulevard',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_07428f912e1e4116a6c04448cf795e63/content',
        title: 'Sunset Boulevard',
        metadata: '1950, film noir',
    },
    {
        id: 'radical',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b9d7291b7dec47349fa36fd4910030f7/content',
        title: 'Radical',
        metadata: '2023, drama',
        textBadgeText: 'Hit',
        textBadgeVariant: 'brand',
    },
];

const PreviewLabel = ({ text }: { text: string }) => (
    <div className="px-4 pb-3 text-callout font-medium text-text-base-tertiary">{text}</div>
);

const Preview = () => {
    const [message, setMessage] = useState('Tap a film or choose one with the keyboard');
    const handleFilmClick = (film: RecommendationFilm) => setMessage(`Selected: ${film.title}`);

    return (
        <div className="bg-surface-base-page py-4 font-sans">
            <div role="status" className="px-4 pb-6 text-caption text-text-base-secondary">
                {message}
            </div>
            <PreviewLabel text="With heading · one row" />
            <CandidateRecommendationGrid
                header="Recommended for you"
                films={recommendationGridDefaultFilms.slice(0, 2)}
                onFilmClick={handleFilmClick}
            />
            <PreviewLabel text="Without heading · continuation, truncated text" />
            <CandidateRecommendationGrid films={PREVIEW_CONTINUATION} onFilmClick={handleFilmClick} />
        </div>
    );
};

export { CandidateRecommendationGrid };
export { Preview as CandidateRecommendationGridPreview };
