import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { CandidateRetentionMessage } from './components/CandidateRetentionMessage';
import { CandidateRetentionActions } from './components/CandidateRetentionActions';

/**
 * ## Page: Cancel stats
 *
 * Шаг 5 из 7 сценария удержания при отмене подписки Иви: личная статистика просмотра за год.
 */
function CancelStatsScreen() {
    const goBack = () => {
        window.history.back();
    };

    const continueCancel = () => {
        window.location.assign('./cancel_confirm');
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton onBackClick={goBack} showTitle title="Отмена подписки" />
            </Sticky>

            <CandidateRetentionMessage
                icon="none"
                title="За год с Иви вы посмотрели"
                description=""
                spacingTop={4}
                spacingBottom={4}
            />

            <CellGroup sidePadding="Default" spacingTop={0} spacingBottom={4}>
                <Cell size="regular" style="primary" actionType="empty" title="Фильмы" meta="48" hasDivider />
                <Cell size="regular" style="primary" actionType="empty" title="Сериалы" meta="6" hasDivider />
                <Cell size="regular" style="primary" actionType="empty" title="Стоимость одного фильма" meta="около 15 ₽" />
            </CellGroup>

            <CandidateRetentionMessage
                icon="none"
                title="Подписка окупается"
                description=""
                spacingTop={2}
                spacingBottom={2}
            />

            <CandidateRetentionActions
                primaryLabel="Остаться с Иви"
                onPrimary={goBack}
                secondaryLabel="Продолжить отмену"
                onSecondary={continueCancel}
                emphasis="stay"
            />
        </>
    );
}

export { CancelStatsScreen };
