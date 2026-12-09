import { useState } from 'react';
import { Section } from './Section';
import { SimpleTile } from './SimpleTile';
import type { ComponentVariants, ImagePath, PropMeta, Range, Text } from './types';

type CategoryTabsVariant = 'default' | 'subscription' | 'feed';

type CategoryTabItem = {
    emphasis?: 'default' | 'outlined';
    label: Text;
    status?: 'idle' | 'selected';
    showIcon?: boolean;
    iconSrc?: ImagePath;
};

type CategoryTabsProps = {
    imageSrc?: ImagePath;
    variant?: CategoryTabsVariant;
    onItemClick?: (index: number) => void;
    items?: CategoryTabItem[];
    spacingTop?: Range<0, 12>;
    spacingBottom?: Range<0, 12>;
};

const categoryTabsDefaultItems: CategoryTabItem[] = [
    { label: 'All', status: 'selected', showIcon: false },
    { label: 'Series', status: 'idle', showIcon: true, iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_crown.svg' },
    { label: 'Movies', status: 'idle', showIcon: true, iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_popcorn.svg' },
    { label: 'Kids', status: 'idle', showIcon: true, iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_dinosaur.svg' },
];

const SECTION_CLASS: Record<CategoryTabsVariant, string> = {
    default: '',
    subscription: '',
    feed: 'relative isolate',
};

const ROW_CLASS: Record<CategoryTabsVariant, string> = {
    default: 'px-4',
    subscription: 'scrollbar-none px-3',
    feed: 'relative px-3',
};

/**
 * Section. A sideways row of category chips, with or without an icon; not genre tiles and not one tab button.
 * The chip inside the row is SimpleTile. Do not confuse it with GenresFilter or with one ScrollableTabs button.
 * Copy one of these:
 * - With icons — <CategoryTabs items={[ {label: 'Все', status: 'selected', showIcon: false}, {label: 'Сериалы', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_crown.svg'}, {label: 'Фильмы', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_popcorn.svg'}, {label: 'Детям', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_dinosaur.svg'}, ]} /> (status selected).
 * - Subscription — <CategoryTabs variant="subscription" items={[ {label: 'Сериалы', status: 'selected', showIcon: false}, {label: 'Фильмы', showIcon: false}, {label: 'Мини-драмы', showIcon: false}, {label: 'Детям', showIcon: false}, ]} /> (status selected).
 * - Feed — <CategoryTabs variant="feed" items={[ {label: 'Всё', status: 'selected'}, {label: 'Сериалы'}, {label: 'Фильмы'}, {label: 'Мини-драмы', emphasis: 'outlined'}, {label: 'Мелодрамы'}, ]} /> (status selected).
 * @labels ivi, section
 */
const CategoryTabs = ({
    variant = 'default',
    imageSrc,
    onItemClick,
    items = categoryTabsDefaultItems,
    spacingTop = 0,
    spacingBottom = 0,
}: CategoryTabsProps) => (
    <Section spacingTop={spacingTop} spacingBottom={spacingBottom} sidePadding="None" gap="None" className={SECTION_CLASS[variant]}>
        {variant === 'feed' && imageSrc && (
            <img
                className="pointer-events-none absolute -top-category-tabs-ambient-offset left-0 -z-1 h-category-tabs-ambient-h w-full object-cover blur-category-tabs-ambient"
                src={imageSrc}
                alt=""
                aria-hidden="true"
            />
        )}
        <div
            className={`flex gap-2 overflow-x-auto *:shrink-0 ${ROW_CLASS[variant]}`}
            role="group"
            aria-label="Категории контента"
        >
            {items.map((item, index) => (
                <SimpleTile
                    key={index}
                    label={item.label}
                    variant={variant === 'feed' ? 'feed' : 'default'}
                    emphasis={item.emphasis}
                    className={
                        variant === 'subscription' && item.status === 'selected'
                            ? 'bg-category-tabs-selected shadow-category-tabs-selected'
                            : undefined
                    }
                    onClick={onItemClick ? () => onItemClick(index) : undefined}
                    status={item.status}
                    showIcon={item.showIcon ?? (variant === 'feed' ? false : undefined)}
                    iconSrc={item.iconSrc}
                />
            ))}
        </div>
    </Section>
);

export const categoryTabsMeta = {
    variant: { label: 'Style' },
    onItemClick: { hidden: true },
    items: { label: 'Categories' },
    imageSrc: { hideable: true, label: 'Ambient image' },
} satisfies PropMeta<CategoryTabsProps>;

export const categoryTabsVariants = [
    {
        name: 'With icons',
        element: (
            <CategoryTabs
                items={[
                    { label: 'Все', status: 'selected', showIcon: false },
                    { label: 'Сериалы', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_crown.svg' },
                    { label: 'Фильмы', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_popcorn.svg' },
                    { label: 'Детям', iconSrc: '/asset-manager/ivi/ios/files/images/filter/filter_dinosaur.svg' },
                ]}
            />
        ),
    },
    {
        name: 'Subscription',
        element: (
            <CategoryTabs
                variant="subscription"
                items={[
                    { label: 'Сериалы', status: 'selected', showIcon: false },
                    { label: 'Фильмы', showIcon: false },
                    { label: 'Мини-драмы', showIcon: false },
                    { label: 'Детям', showIcon: false },
                ]}
            />
        ),
    },
    {
        name: 'Feed',
        element: (
            <CategoryTabs
                variant="feed"
                items={[
                    { label: 'Всё', status: 'selected' },
                    { label: 'Сериалы' },
                    { label: 'Фильмы' },
                    { label: 'Мини-драмы', emphasis: 'outlined' },
                    { label: 'Мелодрамы' },
                ]}
            />
        ),
    },
] satisfies ComponentVariants;

const SUBSCRIPTION_LABELS = ['Сериалы', 'Фильмы', 'Мини-драмы', 'Детям'];
const FEED_LABELS = ['Всё', 'Сериалы', 'Фильмы', 'Мини-драмы', 'Мелодрамы'];

const Preview = () => {
    const [selected, setSelected] = useState(0);
    return (
        <div className="bg-surface-base-page">
            <CategoryTabs />
            <CategoryTabs
                variant="subscription"
                items={SUBSCRIPTION_LABELS.map((label, index) => ({
                    label,
                    status: index === selected ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={setSelected}
            />
            <CategoryTabs
                variant="feed"
                items={FEED_LABELS.map((label, index) => ({
                    label,
                    status: selected === index ? 'selected' : 'idle',
                    showIcon: false,
                    emphasis: index === 3 ? 'outlined' : 'default',
                }))}
                onItemClick={setSelected}
                spacingTop={4}
            />
        </div>
    );
};

export { CategoryTabs };
export { Preview as CategoryTabsPreview };
