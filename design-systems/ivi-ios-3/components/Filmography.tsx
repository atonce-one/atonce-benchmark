import { useState } from 'react';
import { PosterApp } from './PosterApp';
import { ScrollableTabs } from './ScrollableTabs';
import { Section } from './Section';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type FilmographyTab = {
    id: Text;
    title: Text;
};

type FilmographyMovie = {
    imageSrc: ImagePath;
    ageValue?: Text;
};

type FilmographyProps = {
    tabs?: FilmographyTab[];
    activeIndex?: number;
    defaultActiveIndex?: number;
    onTabClick?: (index: number) => void;
    movies?: FilmographyMovie[];
    spacingBottom?: Range<0, 12>;
};

const filmographyDefaultTabs: FilmographyTab[] = [
    { id: '1', title: 'Director' },
    { id: '2', title: 'Cinematographer' },
    { id: '3', title: 'Writer' },
    { id: '4', title: 'Editor' },
];

const filmographyDefaultMovies: FilmographyMovie[] = [
    { imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', ageValue: 'TV-MA' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/ironiya-sudby.jpg', ageValue: 'TV-MA' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/domovenok.jpg', ageValue: 'TV-14' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/lysiy-nyan.jpg', ageValue: 'TV-14' },
];

const toAgeBadge = (age?: string) => (age === '0+' || age === '6+' || age === '12+' || age === '16+' || age === '18+' ? age : undefined);

/**
 * Section. A person's filmography: role tabs over a grid of posters; not a cast row and not one poster.
 * Place it on a person page under the hero. Do not replace it with a cast row or with one PosterApp.
 * Copy one of these:
 * - Roles and posters — <Filmography tabs={[ {id: 'director', title: 'Режиссёр'}, {id: 'writer', title: 'Сценарист'}, {id: 'producer', title: 'Продюсер'}, ]} movies={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', ageValue: '16+'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/ironiya-sudby.jpg', ageValue: '12+'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/domovenok.jpg', ageValue: '6+'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/lysiy-nyan.jpg', ageValue: '0+'}, ]} />.
 * - Second role selected — <Filmography tabs={[ {id: 'actor', title: 'Актёр'}, {id: 'director', title: 'Режиссёр'}, ]} defaultActiveIndex={1} movies={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/domovenok.jpg'}, ]} />.
 * - Empty — <Filmography tabs={[]} movies={[]} />.
 * @labels ivi, section
 */
const Filmography = ({
    tabs = filmographyDefaultTabs,
    activeIndex,
    defaultActiveIndex = 0,
    onTabClick,
    movies = filmographyDefaultMovies,
    spacingBottom = 6,
}: FilmographyProps) => (
    <Section spacingBottom={spacingBottom} gap="Wide">
        <div>
            <ScrollableTabs
                tabs={tabs}
                size="small"
                activeIndex={activeIndex}
                defaultActiveIndex={defaultActiveIndex}
                onTabClick={onTabClick}
                ariaLabel="Фильмография по ролям"
                showArrows={false}
            />
        </div>
        <div className="grid grid-cols-3 gap-2 *:w-full *:min-w-0">
            {movies.map((movie, index) => {
                const ageBadgeValue = toAgeBadge(movie.ageValue);
                return (
                    <PosterApp key={index} imageSrc={movie.imageSrc} showAgeBadge={ageBadgeValue !== undefined} ageBadgeValue={ageBadgeValue} />
                );
            })}
        </div>
    </Section>
);

export const filmographyMeta = {
    onTabClick: { hidden: true },
    defaultActiveIndex: { hidden: true },
    tabs: { hideable: true, label: 'Roles' },
    movies: { label: 'Movies' },
} satisfies PropMeta<FilmographyProps>;

export const filmographyVariants = [
    {
        name: 'Roles and posters',
        element: (
            <Filmography
                tabs={[
                    { id: 'director', title: 'Режиссёр' },
                    { id: 'writer', title: 'Сценарист' },
                    { id: 'producer', title: 'Продюсер' },
                ]}
                movies={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg', ageValue: '16+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/ironiya-sudby.jpg', ageValue: '12+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/domovenok.jpg', ageValue: '6+' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/lysiy-nyan.jpg', ageValue: '0+' },
                ]}
            />
        ),
    },
    {
        name: 'Second role selected',
        element: (
            <Filmography
                tabs={[
                    { id: 'actor', title: 'Актёр' },
                    { id: 'director', title: 'Режиссёр' },
                ]}
                defaultActiveIndex={1}
                movies={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/alisa.jpg' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/domovenok.jpg' },
                ]}
            />
        ),
    },
    { name: 'Empty', element: <Filmography tabs={[]} movies={[]} spacingBottom={0} /> },
] satisfies ComponentVariants;

const PREVIEW_TABS: FilmographyTab[] = [
    { id: 'all', title: 'Все' },
    { id: 'saved', title: 'Сохранённые' },
    { id: 'empty', title: 'Без результатов' },
];

const Preview = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const demoMovies = activeIndex === 0 ? filmographyDefaultMovies : activeIndex === 1 ? filmographyDefaultMovies.slice(0, 2) : [];
    return (
        <div className="grid gap-6 bg-surface-base-page p-6">
            <Filmography />
            <Filmography tabs={PREVIEW_TABS} activeIndex={activeIndex} onTabClick={setActiveIndex} movies={demoMovies} />
            <Filmography tabs={[]} movies={[]} spacingBottom={0} />
        </div>
    );
};

export { Filmography };
export { Preview as FilmographyPreview };
