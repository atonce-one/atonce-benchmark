import { BlockHeader } from './BlockHeader';
import { Section } from './Section';
import { Series } from './Series';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';

type Material = {
    posterUrl: ImagePath;
    title: Text;
    duration: Text;
};

type SeriesMaterialsProps = {
    layout?: 'default' | 'detail';
    header?: Text;
    materials?: Material[];
};

const defaultMaterials: Material[] = [
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/trailer1.jpg', title: 'Trailer', duration: '42 min' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/trailer2.jpg', title: 'Trailer', duration: '2 min' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg', title: 'Teaser Scene', duration: '1 min' },
    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/trailer3.jpg', title: 'Trailer', duration: '1 min' },
];

/**
 * Section. A trailers-and-more shelf: a heading over a row of trailer cards; not the player and not the episode list.
 * Do not put the player here, and do not use it as the season episode list.
 * Copy one of these:
 * - Trailers — <SeriesMaterials header="Трейлеры и доп. материалы" materials={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg', title: 'Трейлер', duration: '2 мин'}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: 'Тизер', duration: '1 мин'}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: 'Со съёмок', duration: '4 мин'}, ]} />.
 * - Detail page — <SeriesMaterials layout="detail" header="Трейлеры" materials={[ {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg', title: 'Трейлер', duration: '2 мин'}, {posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: 'Тизер', duration: '1 мин'}, ]} />.
 * - No materials — <SeriesMaterials materials={[]} />.
 * @labels ivi, section
 */
const SeriesMaterials = ({ layout = 'default', header = 'Trailers & More', materials = defaultMaterials }: SeriesMaterialsProps) => {
    const isDetail = layout === 'detail';
    return (
        <Section spacingTop={isDetail ? 0 : 6} spacingBottom={isDetail ? 8 : 6} gap={isDetail ? 'Medium' : 'Small'}>
            <div>
                <BlockHeader header={header} size={isDetail ? 'section' : 'elkas'} composition="tebhat" arrowMode="none" />
            </div>
            <Section sidePadding="Escape" spacingTop={0} spacingBottom={0} gap="None">
                <div className="flex w-full gap-2 overflow-x-auto *:shrink-0 *:snap-start *:first:ml-4 *:last:mr-4">
                    {materials.map((material, index) => (
                        <Series key={index} type="trailer" posterUrl={material.posterUrl} title={material.title} duration={material.duration} />
                    ))}
                </div>
            </Section>
        </Section>
    );
};

export const seriesMaterialsMeta = {
    header: { hideable: true },
    materials: { label: 'Trailers' },
} satisfies PropMeta<SeriesMaterialsProps>;

export const seriesMaterialsVariants = [
    {
        name: 'Trailers',
        element: (
            <SeriesMaterials
                header="Трейлеры и доп. материалы"
                materials={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg', title: 'Трейлер', duration: '2 мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep1.jpg', title: 'Тизер', duration: '1 мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep2.jpg', title: 'Со съёмок', duration: '4 мин' },
                ]}
            />
        ),
    },
    {
        name: 'Detail page',
        element: (
            <SeriesMaterials
                layout="detail"
                header="Трейлеры"
                materials={[
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/teaser.jpg', title: 'Трейлер', duration: '2 мин' },
                    { posterUrl: '/asset-manager/ivi/ios/files/13klinicheskaya/ep3.jpg', title: 'Тизер', duration: '1 мин' },
                ]}
            />
        ),
    },
    { name: 'No materials', element: <SeriesMaterials header="Трейлеры" materials={[]} /> },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <SeriesMaterials />
        <SeriesMaterials layout="detail" />
    </div>
);

export { SeriesMaterials };
export { Preview as SeriesMaterialsPreview };
