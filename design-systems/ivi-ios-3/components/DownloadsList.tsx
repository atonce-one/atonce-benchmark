import { BroadPosterBlock } from './BroadPosterBlock';
import { Section } from './Section';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type DownloadsListItem = {
    posterImage: ImagePath;
    title: Text;
    subtitle: Text;
    duration: Text;
};

type DownloadsListProps = {
    items?: DownloadsListItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const downloadsListDefaultItems: DownloadsListItem[] = [
    {
        posterImage: "/asset-manager/ivi/ios/files/posters/sklif.jpg",
        title: "Склиф",
        subtitle: "2,2 ГБ, русский",
        duration: "83 мин, 18+",
    },
    {
        posterImage: "/asset-manager/ivi/ios/files/posters/ironiya-sudby.jpg",
        title: "Ирония судьбы",
        subtitle: "2,17 ГБ, русский",
        duration: "102 мин, 12+",
    },
];

/**
 * Section. A vertical list of downloaded titles, each a wide poster row with size and duration; not one poster row.
 * Each row is BroadPosterBlock. Do not pick a single row, and do not use it for episodes that are still waiting to download.
 * Copy one of these:
 * - Two downloads — <DownloadsList />.
 * - Single download — <DownloadsList items={[ {posterImage: "/asset-manager/ivi/ios/files/posters/sklif.jpg", title: "Склиф", subtitle: "2,2 ГБ, русский", duration: "83 мин, 18+",}, ]} />.
 * @labels ivi, section
 */
const DownloadsList = ({ items = downloadsListDefaultItems, spacingTop = 0, spacingBottom = 6 }: DownloadsListProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} gap="None">
        <div className="flex flex-col gap-4">
            {items.map((item, index) => (
                <BroadPosterBlock
                    key={index}
                    posterImage={item.posterImage}
                    title={item.title}
                    subtitle={item.subtitle}
                    duration={item.duration}
                    status="default"
                    showPoster={true}
                />
            ))}
        </div>
    </Section>
);

export const downloadsListMeta = {
    items: { label: 'Downloads' },
} satisfies PropMeta<DownloadsListProps>;

export const downloadsListVariants = [
    { name: 'Two downloads', element: <DownloadsList /> },
    {
        name: 'Single download',
        element: (
            <DownloadsList
                items={[
                    {
                        posterImage: "/asset-manager/ivi/ios/files/posters/sklif.jpg",
                        title: "Склиф",
                        subtitle: "2,2 ГБ, русский",
                        duration: "83 мин, 18+",
                    },
                ]}
            />
        ),
    },
    {
        name: 'Long list',
        element: (
            <DownloadsList
                items={[
                    { posterImage: "/asset-manager/ivi/ios/files/posters/sklif.jpg", title: "Склиф", subtitle: "2,2 ГБ, русский", duration: "83 мин, 18+" },
                    { posterImage: "/asset-manager/ivi/ios/files/posters/zolotoe-dno.jpg", title: "Золотое дно", subtitle: "1,8 ГБ, русский", duration: "8 серий, 16+" },
                    { posterImage: "/asset-manager/ivi/ios/files/posters/operativnaya-pamyat.jpg", title: "Оперативная память", subtitle: "3,1 ГБ, русский", duration: "12 серий, 16+" },
                    { posterImage: "/asset-manager/ivi/ios/files/posters/belorussky-vokzal.jpg", title: "Белорусский вокзал", subtitle: "1,4 ГБ, русский", duration: "100 мин, 12+" },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const Preview = () => (
    <div className="bg-surface-base-page">
        <DownloadsList />
    </div>
);

export { DownloadsList };
export { Preview as DownloadsListPreview };
