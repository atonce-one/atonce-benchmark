import type { ReactNode } from 'react';
import { Section } from '@ds/components/Section';
import { SlimPosterBlock } from '@ds/components/SlimPosterBlock';
import type { Color, ComponentVariants, PropMeta, Range, Text } from '@ds/components/types';

type CandidateBentoGridSidePadding = 'Default' | 'None' | 'Escape';
type CandidateBentoGridBackground = 'Transparent' | 'Primary' | 'Secondary';
type CandidateBentoGridGap = 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';

type CandidateBentoGridProps = {
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    sidePadding?: CandidateBentoGridSidePadding;
    background?: CandidateBentoGridBackground;
    backgroundColor?: Color;
    gap?: CandidateBentoGridGap;
    className?: Text;
    ariaLabelledBy?: Text;
    children?: ReactNode;
};

// Same scale as Section, applied to rows and columns alike: the grid is the only child of the section body.
const GRID_GAP_CLASS: Record<CandidateBentoGridGap, string> = {
    None: 'gap-0',
    Joined: 'gap-0.5',
    Tight: 'gap-2',
    Small: 'gap-3',
    Medium: 'gap-4',
    Wide: 'gap-5',
};

/**
 * Section. A two-column bento grid that only places tiles of one or two columns with one equal 8px gap; not a tile, not a shelf, and it draws no surface or heading of its own.
 * Tiles are direct children. A tile takes one column by default and both columns with col-span-2 on its own root; half-width tiles in one row stretch to equal height.
 * Copy one of these:
 * - Full and half tiles — <CandidateBentoGrid><div className="col-span-2 rounded-lg bg-surface-base-plate p-4">Synopsis</div><div className="rounded-lg bg-surface-base-plate p-4">Rating</div><div className="rounded-lg bg-surface-base-plate p-4">Details</div></CandidateBentoGrid>.
 * - Last block above the tab bar — <CandidateBentoGrid spacingTop={4} spacingBottom={8} />.
 * - Continues another grid — <CandidateBentoGrid spacingTop={2} />.
 * @labels ivi, section, candidate
 */
const CandidateBentoGrid = ({
    spacingTop = 4,
    spacingBottom = 6,
    sidePadding = 'Default',
    background = 'Primary',
    backgroundColor,
    gap = 'Tight',
    className = '',
    ariaLabelledBy,
    children,
}: CandidateBentoGridProps) => (
    <Section
        spacingTop={spacingTop}
        spacingBottom={spacingBottom}
        sidePadding={sidePadding}
        background={background}
        backgroundColor={backgroundColor}
        gap="None"
        className={className}
        ariaLabelledBy={ariaLabelledBy}
    >
        <div className={`grid grid-cols-2 items-stretch *:min-w-0 ${GRID_GAP_CLASS[gap] ?? GRID_GAP_CLASS.Tight}`}>{children}</div>
    </Section>
);

export const candidateBentoGridMeta = {
    spacingTop: { label: 'Spacing top' },
    spacingBottom: { label: 'Spacing bottom' },
    sidePadding: { label: 'Side padding' },
    backgroundColor: { hideable: true, label: 'Custom colour' },
    gap: { label: 'Tile gap' },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
    children: { hidden: true },
} satisfies PropMeta<CandidateBentoGridProps>;

export const candidateBentoGridVariants = [
    {
        name: 'Full and half tiles',
        element: (
            <CandidateBentoGrid>
                <div className="col-span-2 flex flex-col gap-1 rounded-lg bg-surface-base-plate p-4">
                    <div className="text-body font-bold text-text-base-primary">Synopsis</div>
                    <div className="text-caption text-text-base-secondary">
                        A surgeon takes a job at a hospital where patients are treated for more than illness.
                    </div>
                </div>
                <div className="flex flex-col gap-1 rounded-lg bg-surface-base-plate p-4">
                    <div className="text-body font-bold text-text-base-primary">Rating</div>
                    <div className="text-caption text-text-base-secondary">8.2 on ivi</div>
                </div>
                <div className="flex flex-col gap-1 rounded-lg bg-surface-base-plate p-4">
                    <div className="text-body font-bold text-text-base-primary">Details</div>
                    <div className="text-caption text-text-base-secondary">Country: Russia</div>
                    <div className="text-caption text-text-base-secondary">Audio: Russian</div>
                    <div className="text-caption text-text-base-secondary">Picture: 4K, HDR</div>
                </div>
            </CandidateBentoGrid>
        ),
    },
    {
        name: 'Half tiles · equal height',
        element: (
            <CandidateBentoGrid>
                <div className="rounded-lg bg-surface-base-plate p-4 text-caption text-text-base-primary">Download</div>
                <div className="rounded-lg bg-surface-base-plate p-4 text-caption text-text-base-primary">
                    Add to your list and we will tell you when a new episode is out
                </div>
            </CandidateBentoGrid>
        ),
    },
    {
        name: 'Rail inside a full tile',
        element: (
            <CandidateBentoGrid>
                <div className="col-span-2 flex flex-col gap-3 rounded-lg bg-surface-base-plate p-4">
                    <div className="text-body font-bold text-text-base-primary">Similar titles</div>
                    <div className="flex gap-2 overflow-x-auto">
                        <div className="shrink-0">
                            <SlimPosterBlock
                                type="poster"
                                posterImage="/api/v0/assets/by-global-id/gid_asset_5f6c1cc7c8594e42bfda4385dacb1896/content"
                                title="Succession"
                                subtitle="Subscription"
                                textBadge=""
                            />
                        </div>
                        <div className="shrink-0">
                            <SlimPosterBlock
                                type="poster"
                                posterImage="/api/v0/assets/by-global-id/gid_asset_4b3efec047df45e5bc4b7970011fb3fb/content"
                                title="Severance"
                                subtitle="Subscription"
                                textBadge=""
                            />
                        </div>
                        <div className="shrink-0">
                            <SlimPosterBlock
                                type="poster"
                                posterImage="/asset-manager/ivi/ios/files/posters/sklif.jpg"
                                title="Sklif"
                                subtitle="Free"
                                textBadge=""
                            />
                        </div>
                        <div className="shrink-0">
                            <SlimPosterBlock
                                type="poster"
                                posterImage="/asset-manager/ivi/ios/files/posters/chernobyl-zona.jpg"
                                title="Chernobyl"
                                subtitle="Free"
                                textBadge=""
                            />
                        </div>
                    </div>
                </div>
            </CandidateBentoGrid>
        ),
    },
] satisfies ComponentVariants;

const PreviewHeading = ({ children }: { children: ReactNode }) => (
    <div className="px-4 text-caption text-text-base-secondary">{children}</div>
);

const PreviewTile = ({ title, lines = [], full = false, children }: { title: Text; lines?: Text[]; full?: boolean; children?: ReactNode }) => (
    <div className={`flex flex-col gap-1 rounded-lg bg-surface-base-plate p-4 ${full ? 'col-span-2' : ''}`}>
        <div className="text-body font-bold text-text-base-primary">{title}</div>
        {lines.map((line) => (
            <div key={line} className="text-caption text-text-base-secondary">
                {line}
            </div>
        ))}
        {children}
    </div>
);

const PREVIEW_POSTERS = [
    { image: '/api/v0/assets/by-global-id/gid_asset_5f6c1cc7c8594e42bfda4385dacb1896/content', title: 'Succession', subtitle: 'Subscription' },
    { image: '/api/v0/assets/by-global-id/gid_asset_4b3efec047df45e5bc4b7970011fb3fb/content', title: 'Severance', subtitle: 'Subscription' },
    { image: '/asset-manager/ivi/ios/files/posters/sklif.jpg', title: 'Sklif', subtitle: 'Free' },
    { image: '/asset-manager/ivi/ios/files/posters/chernobyl-zona.jpg', title: 'Chernobyl', subtitle: 'Free' },
];

const Preview = () => (
    <div className="flex flex-col gap-2 bg-surface-base-page py-6 font-sans">
        <PreviewHeading>Full-width and half-width tiles</PreviewHeading>
        <CandidateBentoGrid>
            <PreviewTile full title="13 Clinical" lines={['2022, thriller, mystery', '18+, 8 episodes']} />
            <PreviewTile title="Rating" lines={['8.2 on ivi']} />
            <PreviewTile title="Details" lines={['Country: Russia', 'Audio: Russian', 'Subtitles: English', 'Picture: 4K, HDR']} />
            <PreviewTile
                full
                title="Synopsis"
                lines={['A surgeon takes a job at a hospital where patients are treated for more than illness.']}
            />
            <PreviewTile full title="Similar titles">
                <div className="flex gap-2 overflow-x-auto pt-2">
                    {PREVIEW_POSTERS.map((poster) => (
                        <div key={poster.title} className="shrink-0">
                            <SlimPosterBlock
                                type="poster"
                                posterImage={poster.image}
                                title={poster.title}
                                subtitle={poster.subtitle}
                                textBadge=""
                            />
                        </div>
                    ))}
                </div>
            </PreviewTile>
        </CandidateBentoGrid>
        <PreviewHeading>Half-width tiles, equal height</PreviewHeading>
        <CandidateBentoGrid>
            <PreviewTile title="Download" />
            <PreviewTile title="My list" lines={['We will tell you when a new episode is out']} />
        </CandidateBentoGrid>
    </div>
);

export { CandidateBentoGrid };
export { Preview as CandidateBentoGridPreview };
