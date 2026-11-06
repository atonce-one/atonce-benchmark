import { Navbar } from '@ds/components/Navbar';
import { Sticky } from '@ds/components/Sticky';
import { CellGroup } from '@ds/components/CellGroup';
import { Cell } from '@ds/components/Cell';
import { CandidateRetentionMessage } from './components/CandidateRetentionMessage';
import { CandidateRetentionActions } from './components/CandidateRetentionActions';

/**
 * ## Page: Подписка отменена
 * Шаг 7 из 7 сценария отмены: прощание и лёгкий путь назад.
 */
function CancelFarewellScreen() {
    const goBack = () => window.history.back();

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    showBackButton={false}
                    showTitle
                    title="Отмена подписки"
                    showCloseButton
                    closeButtonPosition="right"
                    onCloseClick={goBack}
                />
            </Sticky>

            <CandidateRetentionMessage
                icon="none"
                title="Подписка отменена"
                description="Доступ сохранится до 12 июня"
                spacingTop={4}
                spacingBottom={6}
            />

            <CellGroup density="subscription" appearance="outlined" sidePadding="Default" spacingBottom={6}>
                <Cell
                    title="Вернитесь со скидкой 50% на первый месяц"
                    promoText="30 дней"
                    promoVariant="shendi"
                    promoIcon={null}
                    promoLinePosition="above"
                    actionType="buttonDown"
                    buttonText="Вернуться"
                    buttonStyle="primary"
                    onAction={goBack}
                />
            </CellGroup>

            <CellGroup sidePadding="Default" spacingBottom={4}>
                <Cell size="medium" title="Списки и прогресс просмотра сохранятся" actionType="empty" />
                <Cell size="medium" title="Уведомлять о премьерах" actionType="switcher" defaultChecked={false} />
            </CellGroup>

            <CandidateRetentionActions primaryLabel="На главную" onPrimary={goBack} secondaryLabel="" />
        </>
    );
}

export { CancelFarewellScreen };
