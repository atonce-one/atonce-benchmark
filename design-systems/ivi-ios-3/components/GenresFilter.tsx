import { BlockHeader } from './BlockHeader';
import { Section } from './Section';
import type { GenreName } from './GenreIcon';
import { Tile } from './Tile';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type GenreItem = {
    title: Text;
    genre?: GenreName;
    iconSrc?: ImagePath;
};

type GenresFilterProps = {
    header?: Text;
    genres?: GenreItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const genresFilterDefaultGenres: GenreItem[] = [
    { title: 'Комедии', genre: 'comedy' },
    { title: 'Драмы', genre: 'drama' },
    { title: 'Боевики', genre: 'action' },
    { title: 'Ужасы', genre: 'horror' },
    { title: 'Фантастика', genre: 'fantastic' },
    { title: 'Мелодрамы', genre: 'melodrama' },
    { title: 'Детективы', genre: 'detective' },
    { title: 'Приключения', genre: 'adventure' },
];

/**
 * Section. A headed row of genre tiles with an icon and a name; not the genre glyph alone and not category chips.
 * A genres heading over a horizontal row of tiles. Each item takes a genre (any GenreIcon name); the tile picks the icon file itself. Do not pick one GenreIcon, and do not use CategoryTabs.
 * Copy one of these:
 * - Default genres — <GenresFilter />.
 * - Short row — <GenresFilter header="Популярные жанры" genres={[ {title: 'Детективы', genre: 'detective'}, {title: 'Приключения', genre: 'adventure'}, ]} />.
 * @labels ivi, section
 */
const GenresFilter = ({
    header = 'Жанры',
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
                <Tile key={index} type="tornor" contentType="icon" genre={genre.genre} iconSrc={genre.iconSrc} title={genre.title} />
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
                    { title: 'Комедии', genre: 'comedy' },
                    { title: 'Драмы', genre: 'drama' },
                    { title: 'Боевики', genre: 'action' },
                    { title: 'Ужасы', genre: 'horror' },
                    { title: 'Фантастика', genre: 'fantastic' },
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
                    { title: 'Детективы', genre: 'detective' },
                    { title: 'Приключения', genre: 'adventure' },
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
