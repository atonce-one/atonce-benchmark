import { useId, useState } from 'react';
import type { ReactNode } from 'react';
import { PosterApp } from '@ds/components/PosterApp';
import { Section } from '@ds/components/Section';
import type { TextBadgeVariant } from '@ds/components/TextBadge';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from '@ds/components/types';

type SimilarTitle = {
    title: Text;
    imageSrc: ImagePath;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
};

type CandidateTitleBentoSimilarProps = {
    header?: Text;
    posters?: SimilarTitle[];
    onPosterClick?: (poster: SimilarTitle) => void;
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    backgroundColor?: Color;
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
};

const MAX_POSTERS = 6;

const DEFAULT_POSTERS: SimilarTitle[] = [
    {
        title: 'Interstellar',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
        textBadgeText: 'Hit',
        textBadgeVariant: 'brand',
    },
    {
        title: 'Project Hail Mary',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content',
        textBadgeText: 'New',
        textBadgeVariant: 'error',
    },
    {
        title: 'The Empire Strikes Back',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content',
    },
    {
        title: 'The Lord of the Rings: The Fellowship of the Ring',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content',
    },
    {
        title: 'The Dark Knight',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content',
    },
    {
        title: 'Avengers: Endgame',
        imageSrc: '/api/v0/assets/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content',
    },
];

/**
 * Section. The closing full-width bento tile of a title page: a heading and a three-column grid of up to six posters with titles of up to two lines; not a page-wide shelf and not one poster.
 * Shares the plate, radius and padding of the other title bento tiles. Do not confuse it with SimilarContent, which has no plate and no titles, or with one PosterApp.
 * Copy one of these:
 * - Default — <CandidateTitleBentoSimilar />.
 * - Short list — <CandidateTitleBentoSimilar header="More like this" posters={[ {title: 'Interstellar', imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content', textBadgeText: 'Hit', textBadgeVariant: 'brand'}, {title: 'The Dark Knight', imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content'}, ]} />.
 * @labels ivi, section, candidate
 */
const CandidateTitleBentoSimilar = ({
    header = 'Similar titles',
    posters = DEFAULT_POSTERS,
    onPosterClick,
    spacingTop = 0,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Transparent',
    backgroundColor,
    gap = 'Medium',
    className,
    ariaLabelledBy,
}: CandidateTitleBentoSimilarProps) => {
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
            ariaLabelledBy={ariaLabelledBy ?? (header ? headerId : undefined)}
        >
            <div className="flex flex-col gap-3 rounded-lg bg-surface-base-plate p-3 font-sans">
                {header && (
                    <h2 id={headerId} className="text-body-large font-medium text-text-base-primary-strong">
                        {header}
                    </h2>
                )}
                <ul className="grid grid-cols-3 gap-x-2 gap-y-3">
                    {posters.slice(0, MAX_POSTERS).map((poster, index) => (
                        <li key={index} className="flex min-w-0 flex-col gap-1.5 *:w-full *:min-w-0">
                            <PosterApp
                                imageSrc={poster.imageSrc}
                                alt={poster.title}
                                ariaLabel={poster.textBadgeText ? `${poster.title}, ${poster.textBadgeText}` : poster.title}
                                textBadgeText={poster.textBadgeText}
                                textBadgeVariant={poster.textBadgeVariant}
                                className="tap-highlight-transparent"
                                onClick={() => onPosterClick?.(poster)}
                            />
                            {/* The poster already announces the title. */}
                            <span aria-hidden="true" className="line-clamp-2 text-caption text-text-base-secondary">
                                {poster.title}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </Section>
    );
};

export const candidateTitleBentoSimilarMeta = {
    header: { hideable: true },
    posters: { label: 'Posters' },
    onPosterClick: { hidden: true },
    spacingTop: { label: 'Top spacing' },
    spacingBottom: { label: 'Bottom spacing' },
    sidePadding: { label: 'Side padding' },
    background: { label: 'Background' },
    backgroundColor: { hideable: true, label: 'Custom background' },
    gap: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
} satisfies PropMeta<CandidateTitleBentoSimilarProps>;

export const candidateTitleBentoSimilarVariants = [
    { name: 'Default', element: <CandidateTitleBentoSimilar /> },
    {
        name: 'Without badges',
        element: (
            <CandidateTitleBentoSimilar
                posters={[
                    { title: 'The Dark Knight', imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content' },
                    { title: 'Avengers: Endgame', imageSrc: '/api/v0/assets/by-global-id/gid_asset_c32637e936b542769f81514dae6f2549/content' },
                    { title: 'Interstellar', imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content' },
                    { title: 'Project Hail Mary', imageSrc: '/api/v0/assets/by-global-id/gid_asset_4255812127674e7388f4d8c394a307e6/content' },
                    { title: 'The Empire Strikes Back', imageSrc: '/api/v0/assets/by-global-id/gid_asset_2b2844bc8a8342748bcee32767afedd4/content' },
                    {
                        title: 'The Lord of the Rings: The Fellowship of the Ring',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_76084a5936cd436aaf43db96c2210a65/content',
                    },
                ]}
            />
        ),
    },
    {
        name: 'Short list',
        element: (
            <CandidateTitleBentoSimilar
                header="More like this"
                posters={[
                    {
                        title: 'Interstellar',
                        imageSrc: '/api/v0/assets/by-global-id/gid_asset_6bd942e5fff0424a9fb20989b25b1ae8/content',
                        textBadgeText: 'Hit',
                        textBadgeVariant: 'brand',
                    },
                    { title: 'The Dark Knight', imageSrc: '/api/v0/assets/by-global-id/gid_asset_1386d69dfcc9412b9adb83934db4a2a1/content' },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const PreviewGroup = ({ title, children }: { title: string; children: ReactNode }) => (
    <div className="flex flex-col gap-3">
        <span className="px-4 text-callout font-medium text-text-base-tertiary">{title}</span>
        {children}
    </div>
);

const Preview = () => {
    const [chosen, setChosen] = useState('Tap a poster');

    return (
        <div className="flex flex-col gap-4 bg-surface-base-page py-4 font-sans">
            <PreviewGroup title="Default · badges, long title, press">
                <CandidateTitleBentoSimilar spacingBottom={0} onPosterClick={(poster) => setChosen(`Chosen: ${poster.title}`)} />
                <span role="status" className="px-4 text-caption text-text-base-secondary">
                    {chosen}
                </span>
            </PreviewGroup>
            <PreviewGroup title="Four posters · aligned left">
                <CandidateTitleBentoSimilar posters={DEFAULT_POSTERS.slice(2).concat()} />
            </PreviewGroup>
            <PreviewGroup title="Two posters">
                <CandidateTitleBentoSimilar header="More like this" posters={DEFAULT_POSTERS.slice(0, 2)} />
            </PreviewGroup>
        </div>
    );
};

export { CandidateTitleBentoSimilar };
export { Preview as CandidateTitleBentoSimilarPreview };
