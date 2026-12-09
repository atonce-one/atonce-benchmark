import type { TextBadgeVariant } from './TextBadge';
import { BlockHeader } from './BlockHeader';
import { PosterApp } from './PosterApp';
import { Section } from './Section';
import type { ComponentVariants, ImagePath, PropMeta, Text } from './types';


type PosterItem = {
    imageSrc: ImagePath;
    textBadgeText?: Text;
    textBadgeVariant?: TextBadgeVariant;
};

type SimilarContentProps = {
    layout?: 'default' | 'detail';
    header?: Text;
    posters?: PosterItem[];
};

const similarContentDefaultPosters: PosterItem[] = [
    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', textBadgeText: 'ivi Series', textBadgeVariant: 'hanoi' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg', textBadgeText: 'ivi Series', textBadgeVariant: 'hanoi' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/izumrudny-gorod.jpg' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/sama-vinovata.jpg' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/zhenskoe-delo.jpg' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/ronin.jpg' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/vozmezdiye.jpg' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/zhelty-glaz-tigra.jpg' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/chernobyl-zona.jpg', textBadgeText: 'Hit', textBadgeVariant: 'madrid' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/dva-kapitana.jpg' },
    { imageSrc: '/asset-manager/ivi/ios/files/posters/uroki-himii.jpg' },
];

/**
 * Section. A «more like this» shelf: a heading over a grid of posters; not the feedback question and not one poster.
 * Badges are optional. Do not confuse it with RecommendationFeedback or with one PosterApp.
 * Copy one of these:
 * - Default — <SimilarContent />.
 * - Detail page — <SimilarContent layout="detail" />.
 * - Short list — <SimilarContent header="Похожие сериалы" posters={[ {imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', textBadgeText: 'Сериал Иви', textBadgeVariant: 'error'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg'}, {imageSrc: '/asset-manager/ivi/ios/files/posters/chernobyl-zona.jpg', textBadgeText: 'Хит', textBadgeVariant: 'brand'}, ]} />.
 * @labels ivi, section
 */
const SimilarContent = ({ layout = 'default', header = 'More Like This', posters = similarContentDefaultPosters }: SimilarContentProps) => (
    <Section spacingTop={layout === 'detail' ? 0 : 6} spacingBottom={layout === 'detail' ? 8 : 6} gap={layout === 'detail' ? 'Medium' : 'Small'}>
        <div>
            <BlockHeader header={header} size={layout === 'detail' ? 'section' : 'elkas'} composition="tebhat" arrowMode="none" />
        </div>
        <div className="grid grid-cols-3 gap-2 *:w-full *:min-w-0">
            {posters.map((poster, index) => (
                <PosterApp
                    key={index}
                    imageSrc={poster.imageSrc}
                    showTextBadge={Boolean(poster.textBadgeText)}
                    textBadgeText={poster.textBadgeText}
                    textBadgeVariant={poster.textBadgeVariant}
                />
            ))}
        </div>
    </Section>
);

export const similarContentMeta = {
    layout: { label: 'Layout' },
    header: { hideable: true },
    posters: { label: 'Posters' },
} satisfies PropMeta<SimilarContentProps>;

export const similarContentVariants = [
    { name: 'Default', element: <SimilarContent header="Похожие" /> },
    { name: 'Detail page', element: <SimilarContent layout="detail" header="Смотрите также" /> },
    {
        name: 'Short list',
        element: (
            <SimilarContent
                header="Похожие сериалы"
                posters={[
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg', textBadgeText: 'Сериал Иви', textBadgeVariant: 'hanoi' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/sklif.jpg' },
                    { imageSrc: '/asset-manager/ivi/ios/files/posters/chernobyl-zona.jpg', textBadgeText: 'Хит', textBadgeVariant: 'madrid' },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <SimilarContent />
        <SimilarContent layout="detail" />
    </div>
);

export { SimilarContent };
export { Preview as SimilarContentPreview };
