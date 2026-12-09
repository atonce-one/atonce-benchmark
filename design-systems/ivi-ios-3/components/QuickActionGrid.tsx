import { Children, Fragment, isValidElement, useState } from 'react';
import type { Key, ReactElement, ReactNode } from 'react';
import { BlockHeader } from './BlockHeader';
import { DefaultIcon } from './DefaultIcon';
import { DeviceIcon } from './DeviceIcon';
import { QuickActionPlank } from './QuickActionPlank';
import { Section } from './Section';
import type { Color, ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type QuickActionItem = {
    title?: Text;
    subtitle?: Text;
    assetType?: 'empty' | 'vector' | 'raster';
    imageSrc?: ImagePath;
    imageAlt?: Text;
    state?: 'idle' | 'pressed' | 'disabled';
};

type QuickActionGridProps = {
    title?: Text;
    featured?: ReactNode;
    featuredItem?: QuickActionItem;
    items?: QuickActionItem[];
    layout?: 'mosaic' | 'columns';
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
    backgroundColor?: Color;
    sidePadding?: 'Default' | 'None' | 'Escape';
    background?: 'Transparent' | 'Primary' | 'Secondary';
    gap?: 'None' | 'Joined' | 'Tight' | 'Small' | 'Medium' | 'Wide';
    className?: Text;
    ariaLabelledBy?: Text;
    children?: ReactNode;
};

// Mosaic: the third tile spans both rows beside the first two; a narrow container stacks them.
const MOSAIC_TILE_CLASS = [
    'col-start-1 row-start-1 @max-quick-action-grid-narrow:col-auto @max-quick-action-grid-narrow:row-auto',
    'col-start-1 row-start-2 @max-quick-action-grid-narrow:col-auto @max-quick-action-grid-narrow:row-auto',
    'col-start-2 row-span-2 row-start-1 @max-quick-action-grid-narrow:col-auto @max-quick-action-grid-narrow:row-auto',
];

const renderPlank = (item: QuickActionItem, key?: Key) => (
    <QuickActionPlank
        key={key}
        title={item.title}
        subtitle={item.subtitle}
        assetType={item.assetType}
        imageSrc={item.imageSrc}
        imageAlt={item.imageAlt}
        state={item.state}
    />
);

/**
 * Section. A grid of quick-action planks with an optional heading and one wide featured plank; not a single plank.
 * The plank inside is QuickActionPlank. Do not pick one plank instead of the grid.
 * Copy one of these:
 * - Mosaic · featured — <QuickActionGrid spacingBottom={0} featuredItem={{title: 'Поделиться подпиской', subtitle: '4 человека могут смотреть вместе с вами'}} items={[ {title: 'Вход по коду', subtitle: 'Подключить устройство', assetType: 'vector'}, {title: 'Настройка рекомендаций', subtitle: 'Рассказать, что мне нравится', assetType: 'vector'}, {title: 'Подключить телевизор', subtitle: 'Нашли в сети Samsung QLED 65', assetType: 'vector'}, ]} />.
 * - Two columns — <QuickActionGrid title="Две колонки" layout="columns" spacingBottom={0} items={[ {title: 'Вход по коду', subtitle: 'Подключить устройство', assetType: 'vector'}, {title: 'Настройка рекомендаций', subtitle: 'Рассказать, что мне нравится', assetType: 'vector'}, {title: 'Подключить телевизор', subtitle: 'Нашли в сети Samsung QLED 65', assetType: 'vector'}, ]} />.
 * - Plank children · custom icons — <QuickActionGrid />.
 * - Disabled and pressed — <QuickActionGrid title="" spacingBottom={0} items={[ {title: 'Недоступно', state: 'disabled'}, {title: 'Нажатие', state: 'pressed'}, ]} /> (state disabled or pressed).
 * - Empty grid — <QuickActionGrid items={[]} />.
 * @labels ivi, section
 */
const QuickActionGrid = ({
    title = 'Быстрые действия',
    featured,
    featuredItem,
    items,
    children,
    layout = 'mosaic',
    spacingTop = 0,
    spacingBottom = 10,
    sidePadding = 'None',
    gap = 'Tight',
    className = '',
    ...sectionProps
}: QuickActionGridProps) => {
    const tiles: { key: Text; node: ReactNode }[] = [];
    const collectTiles = (nodes: ReactNode, path: string[]) => {
        Children.toArray(nodes).forEach((node, index) => {
            if (node === '') return;
            const pathKey = [...path, String(isValidElement(node) && node.key !== null ? node.key : index)];
            if (isValidElement(node) && node.type === Fragment) {
                collectTiles((node as ReactElement<{ children?: ReactNode }>).props.children, pathKey);
            } else {
                tiles.push({ key: JSON.stringify(pathKey), node });
            }
        });
    };
    collectTiles(items && items.length > 0 ? items.map((item, index) => renderPlank(item, index)) : children, []);
    const featuredNode = featuredItem ? renderPlank(featuredItem) : featured;
    const mosaic = layout === 'mosaic' && tiles.length >= 3;

    return (
        <Section
            {...sectionProps}
            spacingTop={spacingTop}
            spacingBottom={spacingBottom}
            sidePadding={sidePadding}
            gap={gap}
            className={className}
        >
            {title && (
                <div className="min-w-0 px-3">
                    <BlockHeader header={title} size="group" />
                </div>
            )}
            <div className="@container flex flex-col gap-0.5">
                {featuredNode && <div className="min-w-0 *:w-full">{featuredNode}</div>}
                <div className="grid grid-cols-2 items-stretch gap-0.5 @max-quick-action-grid-narrow:grid-cols-1">
                    {tiles.map((tile, index) => (
                        <div
                            key={tile.key}
                            className={`flex min-w-0 *:h-full *:w-full *:min-w-0 ${mosaic ? (MOSAIC_TILE_CLASS[index] ?? '') : ''}`}
                        >
                            {tile.node}
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};

export const quickActionGridMeta = {
    featured: { hidden: true },
    featuredItem: { hideable: true, label: 'Featured' },
    items: { label: 'Tiles' },
    children: { hidden: true },
    className: { hidden: true },
    ariaLabelledBy: { hidden: true },
    title: { hideable: true },
} satisfies PropMeta<QuickActionGridProps>;

export const quickActionGridVariants = [
    {
        name: 'Mosaic · featured',
        element: (
            <QuickActionGrid
                spacingBottom={0}
                featuredItem={{ title: 'Поделиться подпиской', subtitle: '4 человека могут смотреть вместе с вами' }}
                items={[
                    { title: 'Вход по коду', subtitle: 'Подключить устройство', assetType: 'vector' },
                    { title: 'Настройка рекомендаций', subtitle: 'Рассказать, что мне нравится', assetType: 'vector' },
                    { title: 'Подключить телевизор', subtitle: 'Нашли в сети Samsung QLED 65', assetType: 'vector' },
                ]}
            />
        ),
    },
    {
        name: 'Two columns',
        element: (
            <QuickActionGrid
                title="Две колонки"
                layout="columns"
                spacingBottom={0}
                items={[
                    { title: 'Вход по коду', subtitle: 'Подключить устройство', assetType: 'vector' },
                    { title: 'Настройка рекомендаций', subtitle: 'Рассказать, что мне нравится', assetType: 'vector' },
                    { title: 'Подключить телевизор', subtitle: 'Нашли в сети Samsung QLED 65', assetType: 'vector' },
                ]}
            />
        ),
    },
    {
        name: 'Plank children · custom icons',
        element: (
            <QuickActionGrid title="Мои устройства" spacingBottom={0}>
                <QuickActionPlank title="Вход по коду" subtitle="Подключить устройство" assetType="vector" />
                <QuickActionPlank
                    title="Настройка рекомендаций"
                    subtitle="Рассказать, что мне нравится"
                    assetType="vector"
                    icon={<DefaultIcon name="similar" size={32} color="currentColor" className="text-text-base-tertiary" />}
                />
                <QuickActionPlank
                    title="Подключить телевизор"
                    subtitle="Нашли в сети Samsung QLED 65"
                    assetType="vector"
                    icon={<DeviceIcon name="smart_tv" size={32} />}
                />
            </QuickActionGrid>
        ),
    },
    {
        name: 'Disabled and pressed',
        element: (
            <QuickActionGrid
                title=""
                spacingBottom={0}
                items={[
                    { title: 'Недоступно', state: 'disabled' },
                    { title: 'Нажатие', state: 'pressed' },
                ]}
            />
        ),
    },
    { name: 'Empty grid', element: <QuickActionGrid title="Пустая сетка" spacingBottom={0} items={[]} /> },
] satisfies ComponentVariants;

const Preview = () => {
    const [message, setMessage] = useState('');
    const tiles = (
        <>
            <QuickActionPlank
                title="Вход по коду"
                subtitle="Подключить устройство"
                assetType="vector"
                onClick={() => setMessage('Вход по коду')}
            />
            <QuickActionPlank
                title="Настройка рекомендаций"
                subtitle="Рассказать, что мне нравится"
                assetType="vector"
                icon={<DefaultIcon name="similar" size={32} color="currentColor" className="text-text-base-tertiary" />}
            />
            <QuickActionPlank
                title="Подключить телевизор"
                subtitle="Нашли в сети Samsung QLED 65"
                assetType="vector"
                icon={<DeviceIcon name="smart_tv" size={32} />}
            />
        </>
    );
    return (
        <div className="grid gap-8 bg-surface-base-page p-6 font-sans text-text-base-primary">
            <QuickActionGrid
                featured={<QuickActionPlank title="Поделиться подпиской" subtitle="4 человека могут смотреть вместе с вами" fullWidth />}
                spacingBottom={0}
            >
                {tiles}
            </QuickActionGrid>
            <QuickActionGrid title="Две колонки" layout="columns" spacingBottom={0}>
                {tiles}
            </QuickActionGrid>
            <QuickActionGrid title="" spacingBottom={0}>
                <QuickActionPlank title="Недоступно" state="disabled" />
                <QuickActionPlank title="Нажатие" state="pressed" />
            </QuickActionGrid>
            <div className="w-quick-action-grid-preview-narrow max-w-full">
                <QuickActionGrid title="Узкий экран" spacingBottom={0}>
                    {tiles}
                </QuickActionGrid>
            </div>
            <QuickActionGrid title="Вложенные группы" spacingBottom={0}>
                <Fragment key="account">
                    {null}
                    <Fragment key="nested">
                        <QuickActionPlank key="action" title="Аккаунт" />
                    </Fragment>
                    {false}
                    <QuickActionPlank key="settings" title="Настройки" />
                </Fragment>
                <Fragment key="devices">
                    <QuickActionPlank key="action" title="Устройства" />
                </Fragment>
            </QuickActionGrid>
            <QuickActionGrid title="Пустая сетка" spacingBottom={0}>
                {null}
                {false}
            </QuickActionGrid>
            <p role="status">{message}</p>
        </div>
    );
};

export { QuickActionGrid };
export { Preview as QuickActionGridPreview };
