import { BlockHeader } from '@ds/components/BlockHeader';
import { Button } from '@ds/components/Button';
import { Navbar } from '@ds/components/Navbar';
import { Section } from '@ds/components/Section';
import { Sticky } from '@ds/components/Sticky';

/**
 * ## Page: Promo success
 *
 * Экран успеха после применения промокода: заголовок, одна строка о выгоде,
 * одна кнопка «Смотреть», закреплённая снизу.
 */
function PromoSuccessScreen() {
    const handleWatch = () => {
        // Основное действие: начать просмотр. Дальнейшая навигация не планируется.
    };

    return (
        <>
            <Sticky side="top">
                <Navbar
                    showStatusBar
                    surface="transparent"
                    showBackButton={false}
                    showExtraButton
                    extraButtonIcon="close"
                    onExtraClick={() => window.history.back()}
                />
            </Sticky>

            <Section gap="Tight" spacingTop={4} spacingBottom={6}>
                <BlockHeader header="Промокод применён" size="page" arrowMode="none" />
                <BlockHeader header="30 дней подписки Иви бесплатно" size="elsys" arrowMode="none" />
            </Section>

            <Sticky side="bottom">
                <Section spacingTop={2} spacingBottom={4}>
                    <Button style="primary" size={48} fullWidth label="Смотреть" onClick={handleWatch} />
                </Section>
            </Sticky>
        </>
    );
}

export { PromoSuccessScreen };
