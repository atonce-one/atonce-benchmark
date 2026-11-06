import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Cell } from '@ds/components/Cell';
import { CellGroup } from '@ds/components/CellGroup';
import { DefaultIcon } from '@ds/components/DefaultIcon';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Cancel · support
 *
 * Step 6 of 7 of the ivi cancellation retention flow, reason «Технические проблемы».
 * Three support rows instead of cancelling, and a pinned «Всё равно отменить» button.
 */
function CancelSupportScreen() {
    const goBack = () => {
        if (typeof window !== 'undefined') window.history.back();
    };

    // Navigation stubs for the support channels.
    const openSupportChat = () => {};
    const openDeviceCheck = () => {};
    const openFaq = () => {};

    const goToCancelConfirm = () => {
        if (typeof window !== 'undefined') window.location.href = './cancel_confirm';
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar surface="transparent" showBackButton onBackClick={goBack} />
            </Sticky>

            <Section spacingTop={4} spacingBottom={4}>
                <BlockHeader
                    header="Мы исправим проблему"
                    subheader="Или вернём деньги за месяц"
                    size="page"
                    composition="chep"
                    arrowMode="none"
                />
            </Section>

            <CellGroup spacingBottom={4}>
                <Cell
                    title="Чат с поддержкой"
                    actionType="shevron"
                    iconSize={20}
                    leftSide={<DefaultIcon name="support" size={20} />}
                    hasDivider
                    onAction={openSupportChat}
                />
                <Cell
                    title="Проверить устройство"
                    actionType="shevron"
                    iconSize={20}
                    leftSide={<DefaultIcon name="tech_questions" size={20} />}
                    hasDivider
                    onAction={openDeviceCheck}
                />
                <Cell
                    title="Частые вопросы"
                    actionType="shevron"
                    iconSize={20}
                    leftSide={<DefaultIcon name="help" size={20} />}
                    onAction={openFaq}
                />
            </CellGroup>

            <Sticky side="bottom">
                <Section spacingTop={4} spacingBottom={8}>
                    <Button
                        style="player"
                        size={48}
                        fullWidth
                        label="Всё равно отменить"
                        onClick={goToCancelConfirm}
                    />
                </Section>
            </Sticky>
        </>
    );
}

export { CancelSupportScreen };
