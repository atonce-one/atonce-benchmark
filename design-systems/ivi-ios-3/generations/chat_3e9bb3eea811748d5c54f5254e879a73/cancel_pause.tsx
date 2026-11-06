import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRetentionMessage } from './components/CandidateRetentionMessage';
import { CandidateChoiceList } from './components/CandidateChoiceList';
import { CandidateRetentionActions } from './components/CandidateRetentionActions';

const PERIOD_LABEL: Record<string, string> = {
    '1': '1 месяц',
    '2': '2 месяца',
    '3': '3 месяца',
};

export default function CancelPauseScreen() {
    const [months, setMonths] = useState<string>('1');

    const goBack = () => {
        window.history.back();
    };

    const goToStats = () => {
        window.location.assign('./cancel_stats');
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton onBackClick={goBack} showTitle title="Отмена подписки" />
            </Sticky>
            <CandidateRetentionMessage
                icon="none"
                title="Поставьте подписку на паузу"
                description="Заморозьте подписку на 1–3 месяца. История и рекомендации сохранятся, а деньги списываться не будут"
            />
            <CandidateChoiceList
                title="На сколько заморозить подписку?"
                options={[
                    { id: '1', title: '1 месяц' },
                    { id: '2', title: '2 месяца' },
                    { id: '3', title: '3 месяца' },
                ]}
                value={months}
                onChange={setMonths}
                sidePadding="Default"
            />
            <CandidateRetentionActions
                primaryLabel={`Заморозить на ${PERIOD_LABEL[months] ?? '1 месяц'}`}
                onPrimary={goBack}
                secondaryLabel="Нет, отменить подписку"
                onSecondary={goToStats}
            />
        </>
    );
}

export { CancelPauseScreen };
