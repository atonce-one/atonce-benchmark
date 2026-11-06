import { BlockHeader } from './BlockHeader';
import { Section } from './Section';
import { Tile } from './Tile';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type GenreItem = {
    title: Text;
    iconSrc: ImagePath;
};

type GenresFilterProps = {
    header?: Text;
    genres?: GenreItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const genresFilterDefaultGenres: GenreItem[] = [
    { title: 'Comedy', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_comedy_32.svg' },
    { title: 'Drama', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_drama_32.svg' },
    { title: 'Action', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_action_32.svg' },
    { title: 'Horror', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_horror_32.svg' },
    { title: 'Sci-Fi', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_fantastic_32.svg' },
    { title: 'Romance', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_melodrama_32.svg' },
    { title: 'Mystery', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_detective_32.svg' },
    { title: 'Adventure', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_adventure_32.svg' },
];

/**
 * Section. A headed row of genre tiles with an icon and a name; not the genre glyph alone and not category chips.
 * A genres heading over a horizontal row of tiles. Do not pick one GenreIcon, and do not use CategoryTabs.
 * Copy one of these:
 * - Default genres — <GenresFilter />.
 * - Short row — <GenresFilter genres />.
 * @labels ivi, section
 */
const GenresFilter = ({
    header = 'Genres',
    genres = genresFilterDefaultGenres,
    spacingTop = 0,
    spacingBottom = 0,
}: GenresFilterProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} sidePadding="None" gap="Small">
        <div className="px-4">
            <BlockHeader header={header} size="elsys" composition="tebhat" arrowMode="none" />
        </div>
        <div className="flex gap-2 overflow-x-auto px-4 *:shrink-0">
            {genres.map((genre, index) => (
                <Tile key={index} type="tornor" contentType="icon" iconSrc={genre.iconSrc} title={genre.title} />
            ))}
        </div>
    </Section>
);

export const genresFilterMeta = {
    header: { hideable: true },
    genres: { label: 'Genres' },
} satisfies PropMeta<GenresFilterProps>;

export const genresFilterVariants = [
    { name: 'Default genres', element: <GenresFilter /> },
    {
        name: 'Russian copy',
        element: (
            <GenresFilter
                header="Жанры"
                genres={[
                    { title: 'Комедии', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_comedy_32.svg' },
                    { title: 'Драмы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_drama_32.svg' },
                    { title: 'Боевики', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_action_32.svg' },
                    { title: 'Ужасы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_horror_32.svg' },
                    { title: 'Фантастика', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_fantastic_32.svg' },
                ]}
            />
        ),
    },
    {
        name: 'Short row',
        element: (
            <GenresFilter
                header="Популярные жанры"
                genres={[
                    { title: 'Детективы', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_detective_32.svg' },
                    { title: 'Приключения', iconSrc: '/asset-manager/ivi/ios/files/images/icons/genre_adventure_32.svg' },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <GenresFilter />
    </div>
);

export { GenresFilter };
export { Preview as GenresFilterPreview };
