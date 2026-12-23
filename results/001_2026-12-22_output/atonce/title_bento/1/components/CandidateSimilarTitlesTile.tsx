import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import type { TextBadgeVariant } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type SimilarTitlesTilePoster = {
    imageSrc: ImagePath;
    title: Text;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
};

type CandidateSimilarTitlesTileProps = {
    title?: Text;
    posters?: SimilarTitlesTilePoster[];
    onPosterClick?: (poster: SimilarTitlesTilePoster) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const DEFAULT_POSTERS: SimilarTitlesTilePoster[] = [
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
        title: 'Inception',
        textBadgeText: 'Hit',
        textBadgeVariant: 'brand',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
        title: 'Interstellar',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
        title: 'Project Hail Mary',
        textBadgeText: 'New',
        textBadgeVariant: 'success',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d163372905984186a09bf555242fe192/content',
        title: 'The Matrix',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content',
        title: 'The Empire Strikes Back',
    },
    {
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
        title: 'The Dark Knight',
    },
];

/**
 * Section. The closing «similar titles» tile of a bento grid: a plate with a small heading and a three-column grid of tappable posters with names; not a bare shelf and not one poster.
 * Each poster and its name are one button that reports the chosen title. Do not confuse it with SimilarContent, which has no plate and no names.
 * Copy one of these:
 * - Default — <CandidateSimilarTitlesTile />.
 * - One row — <CandidateSimilarTitlesTile title="More like this" posters={[ {imageSrc: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content', title: 'Inception', textBadgeText: 'Hit', textBadgeVariant: 'brand'}, {imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', title: 'Interstellar'}, {imageSrc: '/api/v0/assets/by-global-id/gid_asset_d163372905984186a09bf555242fe192/content', title: 'The Matrix'}, ]} />.
 * - Not the last tile — <CandidateSimilarTitlesTile spacingBottom={2} />.
 * @labels ivi, section, candidate
 */
const CandidateSimilarTitlesTile = ({
    title = 'Similar titles',
    posters = DEFAULT_POSTERS,
    onPosterClick,
    spacingTop = 0,
    spacingBottom = 8,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'None',
    className,
    ariaLabelledBy,
}: CandidateSimilarTitlesTileProps) => {
    const titleId = useId();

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
            ariaLabelledBy={ariaLabelledBy ?? (title ? titleId : undefined)}
        >
            <div className="flex flex-col gap-3 rounded-lg bg-surface-base-plate p-4 font-sans">
                {title && (
                    <h2 id={titleId} className="text-body font-medium text-text-base-primary">
                        {title}
                    </h2>
                )}
                <ul className="grid grid-cols-3 gap-2">
                    {posters.map((poster, index) => (
                        <li key={index} className="min-w-0">
                            <button
                                type="button"
                                onClick={() => onPosterClick?.(poster)}
                                className="flex w-full cursor-pointer flex-col gap-1 rounded-md text-left tap-highlight-transparent transition-opacity *:w-full *:min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-base-primary active:opacity-80"
                            >
                                <PosterApp
                                    imageSrc={poster.imageSrc}
                                    alt=""
                                    textBadgeText={poster.textBadgeText}
                                    textBadgeVariant={poster.textBadgeVariant}
                                />
                                <span className="line-clamp-2 text-caption font-regular break-words text-text-base-primary">
                                    {poster.title}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    );
};

export const candidateSimilarTitlesTileMeta = {
    title: { hideable: true },
    posters: { label: 'Posters' },
    onPosterClick: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
    gap: { hidden: true },
    backgroundColor: { hideable: true },
} satisfies PropMeta<CandidateSimilarTitlesTileProps>;

export const candidateSimilarTitlesTileVariants = [
    { name: 'Default', element: <CandidateSimilarTitlesTile /> },
    {
        name: 'One row',
        element: (
            <CandidateSimilarTitlesTile
                title="More like this"
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_b3eea434635a427d8e3de922424016ae/content',
                        title: 'Inception',
                        textBadgeText: 'Hit',
                        textBadgeVariant: 'brand',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                        title: 'Interstellar',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_d163372905984186a09bf555242fe192/content',
                        title: 'The Matrix',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Long names',
        element: (
            <CandidateSimilarTitlesTile
                posters={[
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content',
                        title: 'Star Wars: Episode V — The Empire Strikes Back',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                        title: 'The Super Mario Galaxy Movie',
                        textBadgeText: 'New',
                        textBadgeVariant: 'success',
                    },
                    {
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
                        title: 'The Dark Knight',
                    },
                ]}
            />
        ),
    },
    { name: 'Not the last tile', element: <CandidateSimilarTitlesTile spacingBottom={2} /> },
] satisfies ComponentVariants;

const PreviewGroup = ({ label, children }: { label: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="px-4 text-callout font-medium text-text-base-tertiary">{label}</span>
        {children}
    </div>
);

const Preview = () => {
    const [chosen, setChosen] = useState('');
    return (
        <div className="flex flex-col gap-4 bg-surface-base-page py-4 font-sans">
            <PreviewGroup label="Default · tap a poster">
                <CandidateSimilarTitlesTile spacingBottom={0} onPosterClick={(poster) => setChosen(poster.title)} />
                <span role="status" className="px-4 text-caption text-text-base-secondary">
                    {chosen ? `Chosen: ${chosen}` : 'Nothing chosen yet'}
                </span>
            </PreviewGroup>
            <PreviewGroup label="One row · no badges">
                <CandidateSimilarTitlesTile
                    title="More like this"
                    posters={DEFAULT_POSTERS.slice(3)}
                    onPosterClick={(poster) => setChosen(poster.title)}
                />
            </PreviewGroup>
            <PreviewGroup label="Long names · two lines at most">
                <CandidateSimilarTitlesTile
                    posters={[
                        { ...DEFAULT_POSTERS[4], title: 'Star Wars: Episode V — The Empire Strikes Back' },
                        {
                            imageSrc: '/api/v0/assets/by-global-id/gid_asset_4462633ce4d04309ad582648abc3dd66/content',
                            title: 'The Super Mario Galaxy Movie',
                            textBadgeText: 'New',
                            textBadgeVariant: 'success',
                        },
                        DEFAULT_POSTERS[5],
                    ]}
                    onPosterClick={(poster) => setChosen(poster.title)}
                />
            </PreviewGroup>
        </div>
    );
};

export { CandidateSimilarTitlesTile };
export { Preview as CandidateSimilarTitlesTilePreview };
