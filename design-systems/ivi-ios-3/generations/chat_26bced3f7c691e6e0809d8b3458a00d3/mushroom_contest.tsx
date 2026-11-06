import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Widget } from '@ds/components/Widget';
import { FeedPostCard } from '@ds/components/FeedPostCard';
import { TabBarApp } from '@ds/components/TabBarApp';
import { Sticky } from '@ds/components/Sticky';

export default function MushroomContestScreen() {
    const [applied, setApplied] = useState(false);
    const [votes, setVotes] = useState<boolean[]>([false, false, false]);
    const baseVotes = [128, 94, 211];

    const toggleVote = (index: number, value: boolean) => {
        setVotes((prev) => prev.map((v, i) => (i === index ? value : v)));
    };

    const voteText = (index: number) => String(baseVotes[index] + (votes[index] ? 1 : 0));

    const widgetTitle = 'Гриб сезона';
    const widgetSubtitle = 'Пришлите фото своей лучшей находки.\nПриём работ до 30 сентября.';

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Конкурс грибов"
                    onBackClick={() => {}}
                />
            </Sticky>

            <Widget
                title={widgetTitle}
                subtitle={widgetSubtitle}
                config={{ title: widgetTitle, subtitle: widgetSubtitle }}
                buttonLabel={applied ? 'Заявка отправлена' : 'Участвовать'}
                buttonVariant="Primary"
                buttonDisabled={applied}
                onAction={() => setApplied(true)}
            />

            <FeedPostCard
                title="Боровик во мху"
                text="Крепкий белый гриб нашёлся у старой ели на краю поляны."
                metadata={['Анна К.', 'Тверская область']}
                metric={{ kind: 'rating', text: voteText(0) }}
                selected={votes[0]}
                onChange={(value) => toggleVote(0, value)}
            />

            <FeedPostCard
                title="Семейка лисичек"
                text="Двенадцать лисичек в одном месте на хвойной подстилке."
                metadata={['Игорь М.', 'Карелия']}
                metric={{ kind: 'rating', text: voteText(1) }}
                selected={votes[1]}
                onChange={(value) => toggleVote(1, value)}
            />

            <FeedPostCard
                title="Подосиновик-великан"
                text="Шляпка больше корзинки, а ножка толщиной с ладонь."
                metadata={['Ольга С.', '1,2 кг']}
                metric={{ kind: 'rating', text: voteText(2) }}
                selected={votes[2]}
                onChange={(value) => toggleVote(2, value)}
            />

            <Sticky side="bottom">
                <TabBarApp activeIndex={0} showGradient />
            </Sticky>
        </>
    );
}

export { MushroomContestScreen };
