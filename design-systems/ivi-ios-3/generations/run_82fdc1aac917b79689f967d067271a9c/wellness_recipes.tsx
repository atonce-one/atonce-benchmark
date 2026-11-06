import { useState } from 'react';
import { StatusBar } from '@ds/components/StatusBar';
import { Sticky } from '@ds/components/Sticky';
import { Navbar } from '@ds/components/Navbar';
import { CategoryTabs } from '@ds/components/CategoryTabs';
import { Section } from '@ds/components/Section';
import { PromoCard } from '@ds/components/PromoCard';
import { FeedPostCard } from '@ds/components/FeedPostCard';
import { TabBarApp } from '@ds/components/TabBarApp';

/**
 * ## Page: Рецепты
 *
 * Chips for meal categories, one recipe of the day, two recipe cards with time and calories.
 */
function WellnessRecipesScreen() {
    const [category, setCategory] = useState(0);
    const [oatsSaved, setOatsSaved] = useState(false);
    const [salmonSaved, setSalmonSaved] = useState(false);

    return (
        <>
            <Sticky side="top" zIndex={20}>
                <StatusBar layout="compact" surface="opaque" />
            </Sticky>

            <Navbar
                showStatusBar={false}
                showBackButton={false}
                showTitle
                title="Рецепты"
                titleSize="pageLarge"
                spacingTop={2}
                spacingBottom={2}
            />

            <CategoryTabs
                variant="feed"
                spacingTop={2}
                spacingBottom={6}
                items={['Завтрак', 'Обед', 'Ужин', 'Перекусы', 'Вегетарианское'].map((label, index) => ({
                    label,
                    status: index === category ? 'selected' : 'idle',
                    showIcon: false,
                }))}
                onItemClick={setCategory}
            />

            <Section sidePadding="None" spacingBottom={10} gap="None">
                <PromoCard
                    variant="editorial"
                    badgeText="РЕЦЕПТ ДНЯ"
                    title="Боул с киноа и авокадо"
                    text={'Тёплая киноа, хрустящие овощи и\u00A0лёгкая заправка из\u00A0лимона. Сытно и\u00A0спокойно для\u00A0обеда'}
                    actionTitle="Готовить"
                    loading="eager"
                />
            </Section>

            <FeedPostCard
                title="Овсянка с ягодами"
                text={'Нежная овсянка на\u00A0растительном молоке с\u00A0голубикой, малиной и\u00A0ложкой орехов'}
                metadata={['15\u00A0мин', '420\u00A0ккал']}
                selected={oatsSaved}
                onChange={setOatsSaved}
            />

            <FeedPostCard
                title="Лосось с овощами"
                text={'Запечённый лосось с\u00A0брокколи и\u00A0молодым картофелем. Всё готовится на\u00A0одном противне'}
                metadata={['25\u00A0мин', '510\u00A0ккал']}
                selected={salmonSaved}
                onChange={setSalmonSaved}
            />

            <Sticky side="bottom" zIndex={10}>
                <TabBarApp activeIndex={2} />
            </Sticky>
        </>
    );
}

export { WellnessRecipesScreen };
