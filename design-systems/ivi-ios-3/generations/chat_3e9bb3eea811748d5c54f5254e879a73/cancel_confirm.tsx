import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CandidateRetentionMessage } from './components/CandidateRetentionMessage';
import { CandidateRetentionActions } from './components/CandidateRetentionActions';

/**
 * ## Page: Отмена подписки — подтверждение (шаг 6 из 7)
 *
 * Последнее подтверждение: предупреждение, дата окончания доступа и две равные кнопки.
 */
function CancelConfirmScreen() {
    const goBack = () => {
        window.history.back();
    };

    const goToFarewell = () => {
        window.location.assign('cancel_farewell');
    };

    return (
        <>
            <Sticky side="top" stackChildren={false}>
                <Navbar showStatusBar showBackButton onBackClick={goBack} />
            </Sticky>
            <CandidateRetentionMessage
                icon="warning"
                title="Отменить подписку?"
                description="Доступ сохранится до 12 июня, потом списания прекратятся"
            />
            <CandidateRetentionActions
                emphasis="equal"
                primaryLabel="Остаться с Иви"
                onPrimary={goBack}
                secondaryLabel="Отменить подписку"
                onSecondary={goToFarewell}
            />
        </>
    );
}

export { CancelConfirmScreen };
