import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Cancel confirm
 *
 * Шаг 7 из 7. Честное последнее подтверждение: дата окончания доступа и две равные кнопки.
 */
function CancelConfirmScreen() {
    const handleStay = () => {
        // Заглушка: возврат в приложение с сохранённой подпиской
        if (typeof window !== 'undefined' && window.history.length > 1) {
            window.history.back();
        }
    };

    return (
        <>
            <Sticky side="top">
                <Navbar showStatusBar showBackButton surface="transparent" />
            </Sticky>

            <Section gap="Small" spacingTop={2} spacingBottom={4}>
                <BlockHeader
                    header="Отменить подписку?"
                    subheader="Подписка действует до 25 июня. После этого доступ закроется"
                    size="page"
                    composition="chep"
                    arrowMode="none"
                />
            </Section>

            <Sticky side="bottom">
                <Section gap="Tight" spacingTop={2} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Остаться с Иви" onClick={handleStay} />
                    <Button style="player" size={48} fullWidth label="Отменить подписку" href="./cancel_done" />
                </Section>
            </Sticky>
        </>
    );
}

export { CancelConfirmScreen };
