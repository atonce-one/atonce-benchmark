import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { TabBarApp } from '@ds/components/TabBarApp';
import { CandidateSwipeProfileDeck } from './components/CandidateSwipeProfileDeck';

/**
 * ## Page: Знакомства актёров
 *
 * Стопка анкет актёров: свайп влево — «Нет», вправо — «Нравится», кнопки под карточкой выполняют тот же свайп.
 */
function ActorDatingScreen() {
    const [, setDecisions] = useState<Record<string, 'like' | 'skip'>>({});

    const onDecision = (profileId: string, decision: 'like' | 'skip') => {
        setDecisions((prev) => ({ ...prev, [profileId]: decision }));
    };

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar showStatusBar showTitle title="Знакомства" surface="opaque" />
            </Sticky>
            <CandidateSwipeProfileDeck
                onDecision={onDecision}
                emptyText="Анкеты закончились"
                emptySubtitle="Загляните позже — новые актёры появляются каждый день"
                likeLabel="Нравится"
                skipLabel="Нет"
                spacingTop={2}
                spacingBottom={6}
            />
            <Sticky side="bottom" stackChildren={false}>
                <TabBarApp activeIndex={0} />
            </Sticky>
        </>
    );
}

export default ActorDatingScreen;
export { ActorDatingScreen };
