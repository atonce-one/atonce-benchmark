import React, { useState } from 'react';
import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRetentionMessage } from './components/CandidateRetentionMessage';
import { CandidateChoiceList } from './components/CandidateChoiceList';
import { CandidateRetentionActions } from './components/CandidateRetentionActions';

function routeFor(reason: string): string {
    if (reason === 'expensive') return 'cancel_offer?reason=expensive';
    if (reason === 'nothing') return 'cancel_offer?reason=nothing';
    if (reason === 'rarely') return 'cancel_pause';
    if (reason === 'tech') return 'cancel_offer?reason=tech';
    return 'cancel_stats';
}

/**
 * ## Page: Cancel reason
 *
 * Шаг 2 из 7: одна причина отмены, затем переход к подходящему предложению.
 */
function CancelReasonScreen() {
    const [reason, setReason] = useState<string>('');

    const goBack = () => window.history.back();

    const handleContinue = () => {
        if (!reason) return;
        window.location.href = routeFor(reason);
    };

    return (
        <>
            <Sticky side="top" disableBodyPadding stackChildren={false}>
                <Navbar
                    showStatusBar
                    showBackButton
                    showTitle
                    title="Отмена подписки"
                    surface="opaque"
                    onBackClick={goBack}
                />
            </Sticky>
            <CandidateRetentionMessage
                icon="none"
                title="Почему вы хотите отменить подписку?"
                description="Шаг 2 из 7. От ответа зависит, что мы сможем вам предложить"
                spacingTop={12}
                spacingBottom={4}
            />
            <CandidateChoiceList
                title=""
                sidePadding="Default"
                value={reason}
                onChange={setReason}
                options={[
                    { id: 'expensive', title: 'Дорого' },
                    { id: 'nothing', title: 'Нечего смотреть' },
                    { id: 'rarely', title: 'Смотрю редко' },
                    { id: 'tech', title: 'Технические проблемы' },
                    { id: 'other_service', title: 'Ушёл к другому сервису' },
                    { id: 'other', title: 'Другое' },
                ]}
            />
            <CandidateRetentionActions
                primaryLabel="Продолжить"
                primaryDisabled={!reason}
                onPrimary={handleContinue}
                secondaryLabel="Остаться с Иви"
                onSecondary={goBack}
            />
        </>
    );
}

export default CancelReasonScreen;
export { CancelReasonScreen };
